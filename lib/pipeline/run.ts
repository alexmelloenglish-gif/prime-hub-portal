import { Prisma } from '@prisma/client'
import { getPrismaClient } from '@/lib/prisma'
import { ModelGenerationError, runPromptFour, runPromptOne, runPromptThree, runPromptTwo } from './prompts'
import { evaluateClassReportGate, evaluatePromptOneGate, qualityGateErrorMessage, QualityGateRejectedError, type QualityGateAssessment } from './quality-gate'
import {
  SHARED_LEARNING_MACHINE_CONTRACT_VERSION,
  SHARED_LEARNING_MACHINE_EXECUTION_MODE,
  SHARED_LEARNING_MACHINE_VERSION,
  buildSharedLearningMachineExecutionOptions,
  type SharedLearningMachineExecutionOptions,
} from '@/lib/learning-machine/shared-run-contract'
import {
  checkpointLearningMachine,
  recordLearningMachineTrigger,
} from '@/lib/learning-machine/run-history'
import {
  claimFailedSharedRun,
  resolveUniqueSharedRunConflict,
} from '@/lib/learning-machine/behavioral-boundary'
import {
  canonicalAuthorityPayloadHashForPipelineRun,
  executeCanonicalContinuation,
  preparePipelineCanonicalAuthorityValidationTask,
} from '@/lib/learning-machine/canonical-continuation'
import type {
  CoachingGuidanceOutput,
  ClassReportOutput,
  EvidenceCandidateOutput,
  LessonTranscriptInput,
  PipelineResult,
  PortfolioPatchOutput,
  PromptOneOutput,
  PromptTwoInput,
} from './contracts'

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

function getStableSourceFileId(input: LessonTranscriptInput): string | undefined {
  const metadata = asRecord(input.metadata)
  return asOptionalString(metadata.sourceFileId)
}

function createBaseIdempotencyKey(input: LessonTranscriptInput): string {
  const sourceFileId = getStableSourceFileId(input)
  if (sourceFileId) return `drive:${sourceFileId}`
  return `${normalizeEmail(input.studentEmail)}:${input.lessonId}:${input.transcriptId || input.externalMeetingId || 'transcript'}`
}

function createIdempotencyKey(input: LessonTranscriptInput, attemptNumber: number): string {
  const base = createBaseIdempotencyKey(input)
  return attemptNumber === 1 ? base : `${base}:attempt:${attemptNumber}`
}

function isUniqueConstraintError(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002'
}

function safeArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
}

function asOptionalString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined
}

function asAttendanceStatus(value: unknown): LessonTranscriptInput['attendanceStatus'] {
  return value === 'attended' || value === 'missed' || value === 'cancelled' || value === 'rescheduled' ? value : 'unknown'
}

function buildStoredInputMetadata(input: LessonTranscriptInput): Prisma.InputJsonValue {
  return {
    ...(input.metadata || {}),
    _pipelineInput: {
      studentId: input.studentId ?? null,
      studentName: input.studentName ?? null,
      teacherId: input.teacherId ?? null,
      teacherName: input.teacherName ?? null,
      program: input.program ?? null,
      classDate: input.classDate ?? null,
      transcriptId: input.transcriptId ?? null,
      source: input.source ?? 'google_meet',
      effectiveAt: input.effectiveAt ?? null,
      recordedAt: input.recordedAt ?? null,
      attendanceStatus: input.attendanceStatus ?? 'unknown',
      attendanceSource: input.attendanceSource ?? null,
      externalMeetingId: input.externalMeetingId ?? null,
    },
  } as Prisma.InputJsonValue
}

function rebuildInput(run: { studentEmail: string; lessonId: string }, transcript: { externalId: string | null; content: string; source: string; effectiveAt: Date | null; recordedAt: Date | null; metadata: Prisma.JsonValue | null }): LessonTranscriptInput {
  const metadata = asRecord(transcript.metadata)
  const stored = asRecord(metadata._pipelineInput)
  const source = stored.source === 'manual_upload' || stored.source === 'api' ? stored.source : transcript.source === 'manual_upload' || transcript.source === 'api' ? transcript.source : 'google_meet'
  return {
    lessonId: run.lessonId,
    studentEmail: normalizeEmail(run.studentEmail),
    studentId: asOptionalString(stored.studentId),
    studentName: asOptionalString(stored.studentName),
    teacherId: asOptionalString(stored.teacherId),
    teacherName: asOptionalString(stored.teacherName),
    program: asOptionalString(stored.program),
    classDate: asOptionalString(stored.classDate),
    transcriptId: asOptionalString(stored.transcriptId) || transcript.externalId || undefined,
    transcript: transcript.content,
    source,
    effectiveAt: asOptionalString(stored.effectiveAt) || transcript.effectiveAt?.toISOString(),
    recordedAt: asOptionalString(stored.recordedAt) || transcript.recordedAt?.toISOString(),
    attendanceStatus: asAttendanceStatus(stored.attendanceStatus),
    attendanceSource: asOptionalString(stored.attendanceSource),
    externalMeetingId: asOptionalString(stored.externalMeetingId),
    metadata,
  }
}

// ---------------------------------------------------------------------------
// Trusted-source heuristic
// A run is trusted (no identity gate) when:
//   1. Prompt 1 declared authority_status === 'authoritative', OR
//   2. Source is google_meet with valid Drive provenance (sourceFileId present)
// Any other combination goes to the identity review queue as before.
// ---------------------------------------------------------------------------
function isTrustedSource(input: LessonTranscriptInput, authorityStatus: string): boolean {
  if (authorityStatus === 'authoritative') return true
  if (input.source === 'google_meet' && !!getStableSourceFileId(input)) return true
  return false
}

// ---------------------------------------------------------------------------
// Publication policy
// Normal (non-high-risk) runs are auto-published.
// A run requires human publication review when coaching marks it as a
// pedagogical decision that also requires human review.
// ---------------------------------------------------------------------------
function shouldRequirePublicationReview(coaching: CoachingGuidanceOutput): boolean {
  return coaching.is_pedagogical_decision
}

function persistedSharedExecutionOptions(
  run: {
    executionMode: string
    normalizedRunIdentity: string | null
  },
  triggerOrigin: SharedLearningMachineExecutionOptions['triggerOrigin'],
  requestedBy?: string,
): SharedLearningMachineExecutionOptions | undefined {
  if (run.executionMode !== SHARED_LEARNING_MACHINE_EXECUTION_MODE) return undefined
  if (!run.normalizedRunIdentity) {
    throw new Error('Shared runner normalized identity is missing')
  }
  return {
    executionMode: SHARED_LEARNING_MACHINE_EXECUTION_MODE,
    normalizedRunIdentity: run.normalizedRunIdentity,
    triggerOrigin,
    requestedBy,
    machineVersion: SHARED_LEARNING_MACHINE_VERSION,
    machineContractVersion: SHARED_LEARNING_MACHINE_CONTRACT_VERSION,
  }
}

async function recordSharedTriggerIfNeeded(
  pipelineRunId: string,
  options?: SharedLearningMachineExecutionOptions,
) {
  if (!options) return
  await recordLearningMachineTrigger(pipelineRunId, options)
}

type ContinuationResult = {
  report?: ClassReportOutput
  coaching?: CoachingGuidanceOutput
  qualityGate: QualityGateAssessment
  validationTaskId?: string
}

async function persistQualityGateRejection(runId: string, stage: string, assessment: QualityGateAssessment) {
  const prisma = getPrismaClient()
  const message = qualityGateErrorMessage(assessment)
  await prisma.pipelineEvent.upsert({
    where: { pipelineRunId_eventType_aggregateId: { pipelineRunId: runId, eventType: 'QualityGateRejected', aggregateId: `${runId}:${stage}` } },
    update: {
      payload: {
        stage,
        cognitiveStatus: assessment.cognitiveStatus,
        reasons: assessment.reasons,
        candidateCount: assessment.candidateCount,
        substantiveCandidateCount: assessment.substantiveCandidateCount,
        persistedEvidenceCount: assessment.persistedEvidenceCount,
      },
    },
    create: {
      pipelineRunId: runId,
      eventType: 'QualityGateRejected',
      aggregateType: 'PipelineQualityGate',
      aggregateId: `${runId}:${stage}`,
      payload: {
        stage,
        cognitiveStatus: assessment.cognitiveStatus,
        reasons: assessment.reasons,
        candidateCount: assessment.candidateCount,
        substantiveCandidateCount: assessment.substantiveCandidateCount,
        persistedEvidenceCount: assessment.persistedEvidenceCount,
      },
    },
  })
  await prisma.pipelineRun.update({
    where: { id: runId },
    data: { status: 'not_proven', completedAt: null, errorCode: 'QUALITY_GATE_NOT_PROVEN', errorMessage: message },
  })
}

function normalizePromptOneArtifact(promptOne: PromptOneOutput): PromptOneOutput {
  // Normalize model alias drift in the saved artifact itself so the
  // quality gate (which intentionally stays strict) can trace candidates:
  // source_span object -> string, provenance {source_type, extraction_method}
  // -> {origin, source_reference}, and evidence_id -> evidence_candidate_id.
  return {
    ...promptOne,
    evidence_candidates: (promptOne.evidence_candidates || []).map((candidate, index) => {
      const raw = candidate as EvidenceCandidateOutput & { evidence_id?: unknown; candidate_id?: unknown }
      const spanValue: unknown = raw.source_span
      const sourceSpanText = (() => {
        if (typeof spanValue === 'string') return spanValue
        if (spanValue && typeof spanValue === 'object') {
          const span = spanValue as { speaker?: unknown; excerpt?: unknown; text?: unknown; start_text?: unknown; end_text?: unknown }
          const text =
            asOptionalString(span.excerpt) ||
            asOptionalString(span.text) ||
            [asOptionalString(span.start_text), asOptionalString(span.end_text)].filter(Boolean).join(' ')
          const parts = [asOptionalString(span.speaker), text].filter(Boolean)
          return parts.length ? parts.join(': ') : JSON.stringify(spanValue)
        }
        return spanValue
      })()
      const prov = (raw.provenance || {}) as { origin?: unknown; source_reference?: unknown; source_type?: unknown; extraction_method?: unknown }
      return {
        ...raw,
        evidence_candidate_id:
          asOptionalString(raw.evidence_candidate_id) ||
          asOptionalString(raw.candidate_id) ||
          asOptionalString(raw.evidence_id) ||
          `evidence-candidate-${index + 1}`,
        source_span: sourceSpanText as EvidenceCandidateOutput['source_span'],
        provenance: {
          ...raw.provenance,
          origin: asOptionalString(prov.origin) || asOptionalString(prov.source_type) || 'transcript',
          source_reference:
            asOptionalString(prov.source_reference) ||
            asOptionalString(raw.source_transcript_id) ||
            asOptionalString(prov.extraction_method) ||
            'prompt_1',
        },
      }
    }),
  }
}

async function persistPromptOne(runId: string, transcriptId: string, promptOne: PromptOneOutput): Promise<number> {
  const prisma = getPrismaClient()
  return prisma.$transaction(async (tx) => {
    // The model may emit aliases instead of the canonical contract fields
    // (observed in the EM-01 synthetic runs: candidates carry `candidate_id`
    // and no `evidence_type`; signals carry `signal_proposal_id`, `rationale`
    // and `evidence_references`; insights carry `summary`/`details` and
    // `related_evidence_references`). Normalize defensively so no required
    // column ever receives `undefined`; fall back to stable index-based keys
    // and neutral defaults when the model provides neither field.
    const asStringArray = (value: unknown): string[] =>
      Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
    const normalizedCandidates = promptOne.evidence_candidates.map((candidate, index) => {
      const raw = candidate as EvidenceCandidateOutput & {
        candidate_id?: unknown
        category?: unknown
        type?: unknown
      }
      const candidateKey =
        asOptionalString(raw.evidence_candidate_id) ||
        asOptionalString(raw.candidate_id) ||
        asOptionalString((raw as { evidence_id?: unknown }).evidence_id) ||
        `evidence-candidate-${index + 1}`
      const category =
        asOptionalString(raw.evidence_type) ||
        asOptionalString(raw.category) ||
        asOptionalString(raw.type) ||
        'unspecified'
      // `source_span` may arrive as an object ({ speaker, excerpt|text }) while
      // the column is String?; serialize objects so Prisma never rejects them.
      const sourceSpan = (() => {
        const value: unknown = raw.source_span
        if (typeof value === 'string') return value
        if (value && typeof value === 'object') {
          const span = value as { speaker?: unknown; excerpt?: unknown; text?: unknown; start_text?: unknown; end_text?: unknown }
          const spanText =
            asOptionalString(span.excerpt) ||
            asOptionalString(span.text) ||
            [asOptionalString(span.start_text), asOptionalString(span.end_text)].filter(Boolean).join(' ')
          const parts = [asOptionalString(span.speaker), spanText].filter(Boolean)
          return parts.length ? parts.join(': ') : JSON.stringify(value)
        }
        return undefined
      })()
      return { candidate, candidateKey, category, sourceSpan }
    })
    for (const { candidate, candidateKey, category, sourceSpan } of normalizedCandidates) {
      await tx.evidenceCandidate.upsert({
        where: { pipelineRunId_candidateKey: { pipelineRunId: runId, candidateKey } },
        update: {
          sourceSpan,
          observation: candidate.content,
          category,
          state: candidate.candidate_status,
          requiresReview: candidate.requires_human_review,
        },
        create: {
          pipelineRunId: runId,
          transcriptId,
          candidateKey,
          sourceSpan,
          observation: candidate.content,
          category,
          state: candidate.candidate_status,
          requiresReview: candidate.requires_human_review,
        },
      })
    }
    const normalizedSignals = promptOne.learning_signal_proposals.map((signal, index) => {
      const raw = signal as typeof signal & {
        signal_proposal_id?: unknown
        rationale?: unknown
        evidence_references?: unknown
        target_skill?: unknown
        competency_area?: unknown
      }
      const canonicalIds = asStringArray(raw.evidence_reference_ids)
      const signalText =
        asOptionalString(raw.signal) ||
        asOptionalString(raw.target_skill) ||
        asOptionalString(raw.competency_area) ||
        ''
      return {
        signal,
        signalText,
        proposalKey:
          asOptionalString(raw.proposal_id) ||
          asOptionalString(raw.signal_proposal_id) ||
          `learning-signal-${index + 1}`,
        rationale: asOptionalString(raw.detection_rationale) || asOptionalString(raw.rationale) || '',
        evidenceIds: canonicalIds.length ? canonicalIds : asStringArray(raw.evidence_references),
      }
    })
    for (const { signal, signalText, proposalKey, rationale, evidenceIds } of normalizedSignals) {
      await tx.learningSignalProposal.upsert({
        where: { pipelineRunId_proposalKey: { pipelineRunId: runId, proposalKey } },
        update: {
          signal: signalText,
          rationale,
          evidenceIds,
          proposedState: signal.candidate_status,
          requiresReview: signal.requires_human_review,
        },
        create: {
          pipelineRunId: runId,
          proposalKey,
          signal: signalText,
          rationale,
          evidenceIds,
          proposedState: signal.candidate_status,
          requiresReview: signal.requires_human_review,
        },
      })
    }
    const normalizedInsights = promptOne.teacher_insight_proposals.map((insight) => {
      const raw = insight as typeof insight & {
        summary?: unknown
        details?: unknown
        title?: unknown
        content?: unknown
        related_evidence_references?: unknown
      }
      const text =
        asOptionalString(raw.insight) ||
        asOptionalString(raw.content) ||
        [asOptionalString(raw.summary), asOptionalString(raw.details)].filter(Boolean).join(' \u2014 ') ||
        asOptionalString(raw.title) ||
        ''
      const canonicalIds = asStringArray(raw.evidence_reference_ids)
      return {
        insight,
        text,
        evidenceIds: canonicalIds.length ? canonicalIds : asStringArray(raw.related_evidence_references),
      }
    })
    for (const { insight, text, evidenceIds } of normalizedInsights) {
      await tx.teacherInsightProposal.upsert({
        where: { pipelineRunId: runId },
        update: {
          text,
          evidenceIds,
          signalIds: [],
          authorType: insight.author_type,
          isOfficial: false,
          requiresReview: true,
          status: 'proposed',
        },
        create: {
          pipelineRunId: runId,
          text,
          evidenceIds,
          signalIds: [],
          authorType: insight.author_type,
          isOfficial: false,
          requiresReview: true,
          status: 'proposed',
        },
      })
    }
    await tx.pipelineEvent.upsert({
      where: { pipelineRunId_eventType_aggregateId: { pipelineRunId: runId, eventType: 'Prompt1ArtifactCreated', aggregateId: transcriptId } },
      update: { payload: { schemaVersion: promptOne.schema_version, authorityStatus: promptOne.authority_status, candidateCount: promptOne.evidence_candidates.length, generationStatus: promptOne.generationStatus || 'not_proven', generationProvenance: promptOne.generationProvenance || null } },
      create: {
        pipelineRunId: runId,
        eventType: 'Prompt1ArtifactCreated',
        aggregateType: 'Prompt1Artifact',
        aggregateId: transcriptId,
        payload: { schemaVersion: promptOne.schema_version, authorityStatus: promptOne.authority_status, candidateCount: promptOne.evidence_candidates.length, generationStatus: promptOne.generationStatus || 'not_proven', generationProvenance: promptOne.generationProvenance || null },
      },
    })
    return promptOne.evidence_candidates.length
  })
}

async function applyPortfolioPatch(input: LessonTranscriptInput, runId: string, patch: Awaited<ReturnType<typeof runPromptThree>>) {
  const prisma = getPrismaClient()
  const projectionKey = 'student-dashboard'
  return prisma.$transaction(async (tx) => {
    const current = await tx.portfolioProjection.findUnique({
      where: { studentEmail_projectionKey: { studentEmail: normalizeEmail(input.studentEmail), projectionKey } },
    })
    const currentVersion = current?.version || 0
    const currentState = current?.projection && typeof current.projection === 'object' && !Array.isArray(current.projection)
      ? current.projection as Record<string, unknown>
      : {}
    const appliedKeys = Array.isArray(currentState.appliedOperationKeys) ? currentState.appliedOperationKeys.filter((key): key is string => typeof key === 'string') : []
    if (appliedKeys.includes(patch.operation_key)) return { status: 'duplicate_ignored' as const, version: currentVersion }
    if (currentVersion !== patch.base_projection_version) return { status: 'version_rejected' as const, version: currentVersion }

    const next: Record<string, unknown> = {
      ...currentState,
      classReports: { ...(currentState.classReports && typeof currentState.classReports === 'object' && !Array.isArray(currentState.classReports) ? currentState.classReports as Record<string, unknown> : {}) },
      attendedClasses: Array.isArray(currentState.attendedClasses) ? [...currentState.attendedClasses] : [],
      vocabulary: { ...(currentState.vocabulary && typeof currentState.vocabulary === 'object' && !Array.isArray(currentState.vocabulary) ? currentState.vocabulary as Record<string, unknown> : {}) },
      corrections: { ...(currentState.corrections && typeof currentState.corrections === 'object' && !Array.isArray(currentState.corrections) ? currentState.corrections as Record<string, unknown> : {}) },
      appliedOperationKeys: [...appliedKeys, patch.operation_key],
    }
    for (const operation of patch.operations) {
      const parameters = operation.parameters
      if (operation.type === 'append_class_report_reference') {
        if (parameters.class_report_state !== 'projection_published') continue
        const reportId = String(parameters.report_id)
        ;(next.classReports as Record<string, unknown>)[reportId] = parameters
      }
      if (operation.type === 'append_unique_date') {
        const key = String(parameters.deduplication_key || parameters.date)
        if (!(next.attendedClasses as unknown[]).some((entry) => typeof entry === 'object' && entry !== null && (entry as Record<string, unknown>).deduplication_key === key)) next.attendedClasses = [...(next.attendedClasses as unknown[]), parameters]
      }
      if (operation.type === 'merge_unique_vocabulary_item') (next.vocabulary as Record<string, unknown>)[String(parameters.normalized_key || parameters.item)] = parameters
      if (operation.type === 'merge_unique_correction') (next.corrections as Record<string, unknown>)[String(parameters.normalized_key || parameters.original)] = parameters
      if (operation.type === 'conditional_update_projection') next[operation.target] = parameters
      if (operation.type === 'upsert_attendance_projection') next.attendance = parameters
    }
    const nextVersion = patch.expected_projection_version
    if (current) {
      const updated = await tx.portfolioProjection.updateMany({
        where: { id: current.id, version: currentVersion },
        data: { projection: next as Prisma.InputJsonValue, sourceRunId: runId, version: nextVersion },
      })
      if (updated.count !== 1) return { status: 'version_rejected' as const, version: currentVersion }
    } else {
      await tx.portfolioProjection.create({
        data: { studentEmail: normalizeEmail(input.studentEmail), projectionKey, projection: next as Prisma.InputJsonValue, sourceRunId: runId, version: nextVersion },
      })
    }
    return { status: 'applied' as const, version: nextVersion }
  })
}

// ---------------------------------------------------------------------------
// continueAfterReview
// Runs Prompts 2-4, persists artifacts.
// After Prompt 4:
//   - Normal path  → calls publishAfterReview internally (no human gate)
//   - Exception    → creates publication_review_required task as before
// ---------------------------------------------------------------------------
async function continueAfterReview(
  runId: string,
  normalizedInput: LessonTranscriptInput,
  transcriptId: string,
  promptOne: PromptOneOutput,
  persistedEvidenceCount: number,
  executionOptions?: SharedLearningMachineExecutionOptions,
): Promise<ContinuationResult> {
  const prisma = getPrismaClient()
  if (executionOptions) {
    await checkpointLearningMachine({
      pipelineRunId: runId,
      stage: 'draft_generation',
      status: 'processing',
      resumePoint: 'draft_generation',
    })
  }
  const promptOneGate = evaluatePromptOneGate({ promptOne, persistedEvidenceCount })
  if (!promptOneGate.allowed) {
    await persistQualityGateRejection(runId, 'prompt-1', promptOneGate)
    return { qualityGate: promptOneGate }
  }
  const promptTwoInput: PromptTwoInput = {
    report_context: {
      lesson_id: normalizedInput.lessonId,
      student_id: normalizedInput.studentId || normalizedInput.studentEmail,
      student_name: normalizedInput.studentName,
      teacher_id: normalizedInput.teacherId,
      teacher_name: normalizedInput.teacherName,
      program: normalizedInput.program,
      class_date: normalizedInput.classDate,
      attendance_status: normalizedInput.attendanceStatus,
      attendance_source: normalizedInput.attendanceSource,
      transcript_id: normalizedInput.transcriptId || transcriptId,
      report_id: `class-report-${normalizedInput.lessonId}`,
      effective_at: normalizedInput.effectiveAt,
      generated_at: new Date().toISOString(),
    },
    source_status: {
      lesson_status: 'LessonCompleted',
      evidence_status: null,
      evidence_classification_status: null,
      evidence_persistence_status: null,
      teacher_insight_status: null,
      pedagogical_decision_status: null,
      educational_action_status: null,
      ser_status: null,
    },
    authorized_facts: [],
    validated_evidence: [],
    published_teacher_insight: null,
    non_authoritative_proposals: {
      evidence_candidates: promptOne.evidence_candidates,
      learning_signal_proposals: promptOne.learning_signal_proposals,
      teacher_insight_proposals: promptOne.teacher_insight_proposals,
      presentation_candidates: promptOne.presentation_candidates,
    },
    validated_learning_content: {
      vocabulary: [],
      corrections: [],
      grammar_focus: [],
      questions: [],
    },
  }
  const report = await runPromptTwo(promptTwoInput)
  const reportGate = evaluateClassReportGate({ report, promptOneGate })
  if (!reportGate.allowed) {
    await prisma.classReportProjection.upsert({
      where: { studentEmail_lessonId: { studentEmail: normalizedInput.studentEmail, lessonId: normalizedInput.lessonId } },
      update: {
        pipelineRunId: runId,
        studentId: report.studentId,
        generatedAt: new Date(report.generatedAt),
        promptVersion: report.promptVersion,
        projectionVersion: report.projectionVersion,
        sourceReferences: report.sourceReferences as unknown as Prisma.InputJsonValue,
        content: { ...report, documentStatus: 'draft', contentStatus: 'draft', implementationStatus: 'not_proven' } as unknown as Prisma.InputJsonValue,
        documentStatus: 'draft',
        implementationStatus: 'not_proven',
      },
      create: {
        pipelineRunId: runId,
        reportId: report.reportId,
        studentEmail: normalizedInput.studentEmail,
        studentId: report.studentId,
        lessonId: normalizedInput.lessonId,
        generatedAt: new Date(report.generatedAt),
        promptVersion: report.promptVersion,
        projectionVersion: report.projectionVersion,
        sourceReferences: report.sourceReferences as unknown as Prisma.InputJsonValue,
        sourceSnapshot: promptTwoInput as unknown as Prisma.InputJsonValue,
        content: { ...report, documentStatus: 'draft', contentStatus: 'draft', implementationStatus: 'not_proven' } as unknown as Prisma.InputJsonValue,
        documentStatus: 'draft',
        implementationStatus: 'not_proven',
      },
    })
    await persistQualityGateRejection(runId, 'prompt-2', reportGate)
    return { report, qualityGate: reportGate }
  }

  await prisma.classReportProjection.upsert({
    where: { studentEmail_lessonId: { studentEmail: normalizedInput.studentEmail, lessonId: normalizedInput.lessonId } },
    update: {
      pipelineRunId: runId,
      studentId: report.studentId,
      generatedAt: new Date(report.generatedAt),
      promptVersion: report.promptVersion,
      projectionVersion: report.projectionVersion,
      sourceReferences: report.sourceReferences as unknown as Prisma.InputJsonValue,
      content: report as unknown as Prisma.InputJsonValue,
      documentStatus: report.documentStatus,
      implementationStatus: report.implementationStatus,
    },
    create: {
      pipelineRunId: runId,
      reportId: report.reportId,
      studentEmail: normalizedInput.studentEmail,
      studentId: report.studentId,
      lessonId: normalizedInput.lessonId,
      generatedAt: new Date(report.generatedAt),
      promptVersion: report.promptVersion,
      projectionVersion: report.projectionVersion,
      sourceReferences: report.sourceReferences as unknown as Prisma.InputJsonValue,
      sourceSnapshot: promptTwoInput as unknown as Prisma.InputJsonValue,
      content: report as unknown as Prisma.InputJsonValue,
      documentStatus: report.documentStatus,
      implementationStatus: report.implementationStatus,
    },
  })
  const currentPortfolio = await prisma.portfolioProjection.findUnique({
    where: { studentEmail_projectionKey: { studentEmail: normalizedInput.studentEmail, projectionKey: 'student-dashboard' } },
  })
  const projectionVersion = currentPortfolio?.version || 0
  const patch = await runPromptThree({
    lesson: normalizedInput,
    report,
    promptOne,
    portfolio_projection_context: {
      portfolio_id: currentPortfolio?.id || `portfolio-${normalizedInput.studentEmail}`,
      student_id: normalizedInput.studentId || normalizedInput.studentEmail,
      projection_version: projectionVersion,
      last_applied_source_event_id: undefined,
      requested_by: 'portfolio-projection-service',
    },
    authorized_source_records: {
      lesson: { lesson_id: normalizedInput.lessonId, state: 'LessonCompleted', source_event: 'LessonCompleted', source_event_id: `evt-lesson-completed-${normalizedInput.lessonId}` },
      ...(normalizedInput.attendanceSource && normalizedInput.attendanceStatus !== 'unknown' ? { attendance: { attendance_status: normalizedInput.attendanceStatus, source: normalizedInput.attendanceSource, is_authorized: true } } : {}),
      class_report: { report_id: report.reportId, lesson_id: report.lessonId, state: report.documentStatus === 'published' ? 'projection_published' : 'projection_draft', content_reference: `${report.reportId}#content-v1`, generated_at: report.generatedAt },
    },
  })
  await prisma.pipelineRun.update({ where: { id: runId }, data: { promptThreeSchemaVersion: patch.patch_schema_version, promptThreeArtifact: patch as unknown as Prisma.InputJsonValue, portfolioPatchId: patch.patch_id, portfolioApplyStatus: 'pending_publication' } })
  const coaching = await runPromptFour({
    lesson: normalizedInput,
    report,
    promptOne,
    portfolio_projection: currentPortfolio?.projection && typeof currentPortfolio.projection === 'object' && !Array.isArray(currentPortfolio.projection) ? currentPortfolio.projection as Record<string, unknown> : undefined,
    validated_evidence: [],
    validated_learning_signals: [],
    published_teacher_insight: null,
    class_report_reference: { report_id: report.reportId, state: report.documentStatus === 'published' ? 'projection_published' : 'projection_draft', content_reference: `${report.reportId}#content-v1` },
  })
  await prisma.coachingGuidance.upsert({
    where: { pipelineRunId: runId },
    update: { studentEmail: normalizedInput.studentEmail, studentId: coaching.student_id, teacherId: coaching.teacher_id, content: coaching, recommendationStatus: coaching.recommendationStatus, isPedagogicalDecision: coaching.is_pedagogical_decision, requiresHumanReview: coaching.requiresHumanReview, sourceReferences: coaching.source_references as unknown as Prisma.InputJsonValue, documentStatus: coaching.documentStatus, implementationStatus: coaching.implementationStatus },
    create: { pipelineRunId: runId, studentEmail: normalizedInput.studentEmail, studentId: coaching.student_id, teacherId: coaching.teacher_id, content: coaching, recommendationStatus: coaching.recommendationStatus, isPedagogicalDecision: coaching.is_pedagogical_decision, requiresHumanReview: coaching.requiresHumanReview, sourceReferences: coaching.source_references as unknown as Prisma.InputJsonValue, documentStatus: coaching.documentStatus, implementationStatus: coaching.implementationStatus },
  })

  // Shared-runner mode materializes the official Teacher Intelligence
  // ValidationTask and stops there. Legacy mode preserves its historical
  // exception-only ReviewTask publication gate.
  if (executionOptions) {
    const validationTask = await preparePipelineCanonicalAuthorityValidationTask(runId)
    await prisma.pipelineEvent.createMany({ data: [
      { pipelineRunId: runId, eventType: 'ClassReportProjectionDrafted', aggregateType: 'ClassReportProjection', aggregateId: normalizedInput.lessonId, payload: { documentStatus: report.documentStatus, requiresHumanReview: true, validationTaskId: validationTask.id } },
      { pipelineRunId: runId, eventType: 'PortfolioProjectionPatchProposed', aggregateType: 'PortfolioProjection', aggregateId: normalizedInput.studentEmail, payload: { operationCount: patch.operations.length, patchId: patch.patch_id, operationKey: patch.operation_key, applyStatus: 'pending_teacher_authority', validationTaskId: validationTask.id } },
      { pipelineRunId: runId, eventType: 'AIRecommendationGenerated', aggregateType: 'CoachingGuidance', aggregateId: runId, payload: { recommendationStatus: coaching.recommendationStatus, isPedagogicalDecision: coaching.is_pedagogical_decision, requiresHumanReview: coaching.requiresHumanReview, validationTaskId: validationTask.id } },
    ], skipDuplicates: true })
    await checkpointLearningMachine({
      pipelineRunId: runId,
      stage: 'awaiting_teacher_authority',
      status: 'awaiting_teacher_authority',
      resumePoint: 'awaiting_teacher_authority',
      payload: {
        validationTaskId: validationTask.id,
        normalizedRunIdentity: executionOptions.normalizedRunIdentity,
      },
    })
    return { report, coaching, qualityGate: reportGate, validationTaskId: validationTask.id }
  }

  if (shouldRequirePublicationReview(coaching)) {
    const publicationTask = await createReviewTask(runId, normalizedInput, 'publication_review_required')
    await prisma.pipelineEvent.createMany({ data: [
      { pipelineRunId: runId, eventType: 'ClassReportProjectionDrafted', aggregateType: 'ClassReportProjection', aggregateId: normalizedInput.lessonId, payload: { documentStatus: report.documentStatus, requiresHumanReview: true, publicationReviewTaskId: publicationTask.id } },
      { pipelineRunId: runId, eventType: 'PortfolioProjectionPatchProposed', aggregateType: 'PortfolioProjection', aggregateId: normalizedInput.studentEmail, payload: { operationCount: patch.operations.length, patchId: patch.patch_id, operationKey: patch.operation_key, applyStatus: 'pending_publication_review' } },
      { pipelineRunId: runId, eventType: 'AIRecommendationGenerated', aggregateType: 'CoachingGuidance', aggregateId: runId, payload: { recommendationStatus: coaching.recommendationStatus, isPedagogicalDecision: coaching.is_pedagogical_decision, requiresHumanReview: coaching.requiresHumanReview } },
    ], skipDuplicates: true })
    return { report, coaching, qualityGate: reportGate }
  }

  // Normal legacy path: auto-publish without human gate
  await prisma.pipelineEvent.createMany({ data: [
    { pipelineRunId: runId, eventType: 'ClassReportProjectionDrafted', aggregateType: 'ClassReportProjection', aggregateId: normalizedInput.lessonId, payload: { documentStatus: report.documentStatus, requiresHumanReview: false, autoPublish: true } },
    { pipelineRunId: runId, eventType: 'PortfolioProjectionPatchProposed', aggregateType: 'PortfolioProjection', aggregateId: normalizedInput.studentEmail, payload: { operationCount: patch.operations.length, patchId: patch.patch_id, operationKey: patch.operation_key, applyStatus: 'pending_auto_publish' } },
    { pipelineRunId: runId, eventType: 'AIRecommendationGenerated', aggregateType: 'CoachingGuidance', aggregateId: runId, payload: { recommendationStatus: coaching.recommendationStatus, isPedagogicalDecision: coaching.is_pedagogical_decision, requiresHumanReview: false } },
  ], skipDuplicates: true })
  // Publish directly — synthetic task id keeps the same code path in publishAfterReview
  await publishAfterReview(runId, normalizedInput, `auto-publish-${runId}`, 'system', 'auto-publish: trusted source, non-pedagogical-decision')
  return { report, coaching, qualityGate: reportGate }
}

async function publishAfterReview(
  runId: string,
  normalizedInput: LessonTranscriptInput,
  reviewTaskId: string,
  reviewerId: string,
  reason?: string,
  options?: {
    finalizeRun?: boolean
    finalizeReviewTask?: boolean
    authorityStatus?: string
  },
): Promise<{
  report: ClassReportOutput
  coaching?: CoachingGuidanceOutput
  portfolioApplyStatus: string
  portfolioVersion: number
}> {
  const prisma = getPrismaClient()
  const projection = await prisma.classReportProjection.findUnique({
    where: {
      studentEmail_lessonId: {
        studentEmail: normalizedInput.studentEmail,
        lessonId: normalizedInput.lessonId,
      },
    },
  })
  const coachingProjection = await prisma.coachingGuidance.findUnique({
    where: { pipelineRunId: runId },
  })
  const run = await prisma.pipelineRun.findUnique({
    where: { id: runId },
    select: {
      promptOneArtifact: true,
      promptThreeArtifact: true,
      portfolioPatchId: true,
      transcript: { select: { id: true } },
    },
  })
  if (!projection || !run) throw new Error('Draft publication artifacts not found')

  const report = asRecord(projection.content) as unknown as ClassReportOutput
  const promptOne = asRecord(run.promptOneArtifact) as unknown as PromptOneOutput
  const patch = asRecord(run.promptThreeArtifact) as unknown as PortfolioPatchOutput
  if (
    !report.reportId
    || !['draft', 'published'].includes(report.documentStatus)
    || !patch.patch_id
    || !Array.isArray(patch.operations)
  ) {
    throw new Error('Publication artifacts are invalid')
  }

  const persistedEvidenceCount = run.transcript
    ? await prisma.evidenceCandidate.count({
        where: { transcriptId: run.transcript.id },
      })
    : 0
  const promptOneGate = evaluatePromptOneGate({ promptOne, persistedEvidenceCount })
  const reportGate = evaluateClassReportGate({ report, promptOneGate })
  if (!reportGate.allowed) {
    await persistQualityGateRejection(runId, 'publication', reportGate)
    throw new QualityGateRejectedError(reportGate)
  }

  const publishedReport: ClassReportOutput = {
    ...report,
    documentStatus: 'published',
    contentStatus: 'validated',
    generationStatus: report.generationStatus || 'model_generated',
    implementationStatus: 'proven',
  }
  if (projection.documentStatus !== 'published') {
    await prisma.classReportProjection.update({
      where: { id: projection.id },
      data: {
        content: publishedReport as unknown as Prisma.InputJsonValue,
        documentStatus: 'published',
        implementationStatus: 'proven',
      },
    })
  }

  const publishedPatch: PortfolioPatchOutput = {
    ...patch,
    operations: patch.operations.map((operation) =>
      operation.type === 'append_class_report_reference'
        ? {
            ...operation,
            parameters: {
              ...operation.parameters,
              class_report_state: 'projection_published',
            },
          }
        : operation
    ),
    documentStatus: 'draft',
    implementationStatus: 'proven',
  }
  const portfolioApply = await applyPortfolioPatch(
    normalizedInput,
    runId,
    publishedPatch,
  )
  if (portfolioApply.status === 'version_rejected') {
    throw new Error('Portfolio projection version conflict; publication was not applied')
  }

  const finalizeRun = options?.finalizeRun ?? true
  await prisma.pipelineRun.update({
    where: { id: runId },
    data: {
      status: finalizeRun ? 'completed' : 'finalizing',
      completedAt: finalizeRun ? new Date() : null,
      promptThreeArtifact: publishedPatch as unknown as Prisma.InputJsonValue,
      portfolioApplyStatus: portfolioApply.status,
      authorityStatus: options?.authorityStatus ?? 'non_authoritative',
      errorCode: null,
      errorMessage: null,
    },
  })

  const isHumanReview = !reviewTaskId.startsWith('auto-publish-')
  const finalizeReviewTask = options?.finalizeReviewTask ?? true
  if (isHumanReview && finalizeReviewTask) {
    await prisma.reviewTask.update({
      where: { id: reviewTaskId },
      data: {
        decision: 'approved',
        reviewerId,
        reviewedAt: new Date(),
        reason: reason?.trim() || null,
        stage: 'completed',
      },
    })
  }

  await prisma.pipelineEvent.createMany({
    data: [
      {
        pipelineRunId: runId,
        eventType: 'ClassReportProjectionPublished',
        aggregateType: 'ClassReportProjection',
        aggregateId: projection.reportId,
        payload: {
          reviewerId,
          reviewTaskId,
          documentStatus: 'published',
          reason: reason || null,
          autoPublished: !isHumanReview,
        },
      },
      {
        pipelineRunId: runId,
        eventType: 'PortfolioProjectionUpdated',
        aggregateType: 'PortfolioProjection',
        aggregateId: normalizedInput.studentEmail,
        payload: {
          reviewerId,
          reviewTaskId,
          patchId: publishedPatch.patch_id,
          operationKey: publishedPatch.operation_key,
          applyStatus: portfolioApply.status,
          projectionVersion: portfolioApply.version,
        },
      },
    ],
    skipDuplicates: true,
  })

  return {
    report: publishedReport,
    coaching: coachingProjection?.content as CoachingGuidanceOutput | undefined,
    portfolioApplyStatus: portfolioApply.status,
    portfolioVersion: portfolioApply.version,
  }
}

async function createReviewTask(runId: string, input: LessonTranscriptInput, stage: 'identity_review_required' | 'publication_review_required') {
  const prisma = getPrismaClient()
  const task = await prisma.reviewTask.upsert({
    where: { pipelineRunId_stage: { pipelineRunId: runId, stage } },
    update: {
      studentEmail: normalizeEmail(input.studentEmail),
      lessonId: input.lessonId,
    },
    create: {
      pipelineRunId: runId,
      studentEmail: normalizeEmail(input.studentEmail),
      lessonId: input.lessonId,
      stage,
    },
  })
  await prisma.pipelineRun.update({ where: { id: runId }, data: { status: stage === 'identity_review_required' ? 'awaiting_review' : 'awaiting_publication_review', completedAt: null } })
  await prisma.pipelineEvent.upsert({
    where: { pipelineRunId_eventType_aggregateId: { pipelineRunId: runId, eventType: 'HumanReviewRequired', aggregateId: task.id } },
    update: { payload: { stage: task.stage, reviewTaskId: task.id, authorityStatus: 'non_authoritative' } },
    create: { pipelineRunId: runId, eventType: 'HumanReviewRequired', aggregateType: 'ReviewTask', aggregateId: task.id, payload: { stage: task.stage, reviewTaskId: task.id, authorityStatus: 'non_authoritative' } },
  })
  return task
}

export async function processLessonTranscript(
  input: LessonTranscriptInput,
  executionOptions?: SharedLearningMachineExecutionOptions,
): Promise<PipelineResult> {
  const prisma = getPrismaClient()
  let normalizedInput: LessonTranscriptInput = { ...input, studentEmail: normalizeEmail(input.studentEmail), source: input.source ?? 'google_meet' }
  const sourceFileId = getStableSourceFileId(normalizedInput)
  const baseIdempotencyKey = createBaseIdempotencyKey(normalizedInput)
  const existingBySourceFile = sourceFileId
    ? await prisma.transcript.findUnique({
        where: { sourceFileId },
        include: { pipelineRuns: { orderBy: { attemptNumber: 'desc' }, take: 1 } },
      })
    : null
  if (existingBySourceFile && (existingBySourceFile.source !== 'google_meet' || existingBySourceFile.studentEmail !== normalizedInput.studentEmail)) {
    throw new Error('sourceFileId is already bound to a different student')
  }

  const existingShared = executionOptions
    ? await prisma.pipelineRun.findUnique({
        where: { normalizedRunIdentity: executionOptions.normalizedRunIdentity },
        include: { transcript: true },
      })
    : null
  if (
    existingShared
    && (
      existingShared.studentEmail !== normalizedInput.studentEmail
      || existingShared.lessonId !== normalizedInput.lessonId
    )
  ) {
    throw new Error('normalized run identity is already bound to a different learner or lesson')
  }

  const existingByKey = existingBySourceFile || existingShared
    ? null
    : await prisma.pipelineRun.findUnique({
        where: { idempotencyKey: baseIdempotencyKey },
        include: { transcript: true },
      })
  const existing = existingShared || existingBySourceFile?.pipelineRuns[0] || existingByKey
  const retryTranscript = existingShared?.transcript || existingBySourceFile || existingByKey?.transcript

  if (retryTranscript) {
    // All subsequent identity/idempotency decisions must be based on the
    // preserved Transcript that the runner will actually process, not on a
    // newer Drive export supplied by a later trigger.
    normalizedInput = rebuildInput(
      { studentEmail: retryTranscript.studentEmail, lessonId: retryTranscript.lessonId },
      retryTranscript,
    )
    if (executionOptions) {
      const triggerOrigin = executionOptions.triggerOrigin
      const requestedBy = executionOptions.requestedBy
      if (existing?.executionMode === SHARED_LEARNING_MACHINE_EXECUTION_MODE) {
        const persistedOptions = persistedSharedExecutionOptions(
          existing,
          triggerOrigin,
          requestedBy,
        )
        if (!persistedOptions) {
          throw new Error('Existing shared-run identity could not be restored from its preserved PipelineRun')
        }
        executionOptions = persistedOptions
      } else if (existing && existing.status !== 'failed') {
        // A legacy non-failed run is not a Shared Machine execution. Do not
        // append a Shared trigger event or claim a new identity for that run.
        executionOptions = undefined
      } else {
        executionOptions = buildSharedLearningMachineExecutionOptions({
          transcript: normalizedInput,
          triggerOrigin,
          requestedBy,
        })
      }
    }
  }

  if (existing?.status === 'completed') {
    await recordSharedTriggerIfNeeded(existing.id, executionOptions)
    const storedReport = await prisma.classReportProjection.findUnique({
      where: {
        studentEmail_lessonId: {
          studentEmail: normalizedInput.studentEmail,
          lessonId: normalizedInput.lessonId,
        },
      },
    })
    const storedCoaching = await prisma.coachingGuidance.findUnique({
      where: { pipelineRunId: existing.id },
    })
    return {
      pipelineRunId: existing.id,
      status: existing.status,
      duplicate: true,
      report: (storedReport?.content || undefined) as PipelineResult['report'],
      coaching: (storedCoaching?.content || undefined) as PipelineResult['coaching'],
    }
  }

  if (existing?.status === 'awaiting_review') {
    await recordSharedTriggerIfNeeded(existing.id, executionOptions)
    const task = await prisma.reviewTask.findFirst({
      where: { pipelineRunId: existing.id, stage: 'identity_review_required' },
    })
    return {
      pipelineRunId: existing.id,
      status: existing.status,
      duplicate: true,
      reviewTaskId: task?.id,
      nextReviewStage: task?.stage,
    }
  }

  if (existing?.status === 'awaiting_teacher_authority') {
    await recordSharedTriggerIfNeeded(existing.id, executionOptions)
    const task = await prisma.validationTask.findUnique({
      where: {
        type_entityType_entityId: {
          type: 'canonical_learning_record_authority',
          entityType: 'PipelineRun',
          entityId: existing.id,
        },
      },
    })
    return {
      pipelineRunId: existing.id,
      status: existing.status,
      duplicate: true,
      validationTaskId: task?.id,
      nextReviewStage: 'teacher_authority_validation',
    }
  }

  if (existing?.status === 'awaiting_publication_review') {
    await recordSharedTriggerIfNeeded(existing.id, executionOptions)
    const task = await prisma.reviewTask.findFirst({
      where: { pipelineRunId: existing.id, stage: 'publication_review_required' },
    })
    return {
      pipelineRunId: existing.id,
      status: existing.status,
      duplicate: true,
      reviewTaskId: task?.id,
      nextReviewStage: task?.stage,
    }
  }

  const isDraftGenerationResumeExisting =
    existing?.status === 'not_proven' && existing.resumePoint === 'draft_generation'
  if (existing && existing.status !== 'failed' && !isDraftGenerationResumeExisting) {
    await recordSharedTriggerIfNeeded(existing.id, executionOptions)
    return { pipelineRunId: existing.id, status: existing.status, duplicate: true }
  }

  const sharedSameExecutionResume = Boolean(
    executionOptions
      && (existing?.status === 'failed'
        || (existing?.status === 'not_proven' && existing.resumePoint === 'draft_generation'))
      && existing.executionMode === SHARED_LEARNING_MACHINE_EXECUTION_MODE,
  )
  const attemptNumber = sharedSameExecutionResume
    ? existing!.attemptNumber
    : existing?.status === 'failed'
      ? existing.attemptNumber + 1
      : 1
  const idempotencyKey = executionOptions
    ? executionOptions.normalizedRunIdentity
    : createIdempotencyKey(normalizedInput, attemptNumber)

  let run
  let transcript

  if (sharedSameExecutionResume && existing && retryTranscript) {
    normalizedInput = rebuildInput(
      { studentEmail: retryTranscript.studentEmail, lessonId: retryTranscript.lessonId },
      retryTranscript,
    )
    const resumeClaim = await claimFailedSharedRun({
      claim: async () => (
        await prisma.pipelineRun.updateMany({
          where: {
            id: existing.id,
            status: { in: ['failed', 'not_proven'] },
            executionMode: SHARED_LEARNING_MACHINE_EXECUTION_MODE,
          },
          data: {
            status: 'processing',
            errorCode: null,
            errorMessage: null,
            completedAt: null,
          },
        })
      ).count,
      readCurrent: () => prisma.pipelineRun.findUnique({
        where: { id: existing.id },
      }),
    })
    if (!resumeClaim.claimed) {
      await recordSharedTriggerIfNeeded(existing.id, executionOptions)
      return {
        pipelineRunId: existing.id,
        status: resumeClaim.current.status,
        duplicate: true,
      }
    }
    run = resumeClaim.current
    transcript = retryTranscript
  } else if (retryTranscript && existing?.status === 'failed') {
    normalizedInput = rebuildInput(
      { studentEmail: retryTranscript.studentEmail, lessonId: retryTranscript.lessonId },
      retryTranscript,
    )
    try {
      run = await prisma.pipelineRun.create({
        data: {
          idempotencyKey,
          transcriptId: retryTranscript.id,
          attemptNumber,
          studentEmail: normalizedInput.studentEmail,
          lessonId: normalizedInput.lessonId,
          status: 'received',
          executionMode: executionOptions?.executionMode ?? 'legacy',
          normalizedRunIdentity: executionOptions?.normalizedRunIdentity ?? null,
          machineVersion: executionOptions?.machineVersion ?? null,
          machineContractVersion: executionOptions?.machineContractVersion ?? null,
          currentStage: executionOptions ? 'received' : null,
          resumePoint: executionOptions ? 'prompt_1' : null,
        },
      })
      transcript = retryTranscript
    } catch (error) {
      const concurrent = await resolveUniqueSharedRunConflict({
        error,
        isUniqueConstraintError,
        loadExisting: () => executionOptions
          ? prisma.pipelineRun.findUnique({
              where: { normalizedRunIdentity: executionOptions.normalizedRunIdentity },
            })
          : prisma.pipelineRun.findUnique({ where: { idempotencyKey } }),
      })
      if (concurrent.studentEmail !== normalizedInput.studentEmail) {
        throw new Error('idempotency identity is already bound to a different student')
      }
      return { pipelineRunId: concurrent.id, status: concurrent.status, duplicate: true }
    }
  } else if (retryTranscript && !existing) {
    // A durable Transcript without any PipelineRun is an orphaned source, not a
    // successfully processed lesson. Reuse that immutable transcript and create
    // its first attempt instead of trying to insert a duplicate sourceFileId.
    normalizedInput = rebuildInput(
      { studentEmail: retryTranscript.studentEmail, lessonId: retryTranscript.lessonId },
      retryTranscript,
    )
    try {
      run = await prisma.pipelineRun.create({
        data: {
          idempotencyKey,
          transcriptId: retryTranscript.id,
          attemptNumber: 1,
          studentEmail: normalizedInput.studentEmail,
          lessonId: normalizedInput.lessonId,
          status: 'received',
          executionMode: executionOptions?.executionMode ?? 'legacy',
          normalizedRunIdentity: executionOptions?.normalizedRunIdentity ?? null,
          machineVersion: executionOptions?.machineVersion ?? null,
          machineContractVersion: executionOptions?.machineContractVersion ?? null,
          currentStage: executionOptions ? 'received' : null,
          resumePoint: executionOptions ? 'prompt_1' : null,
        },
      })
      transcript = retryTranscript
    } catch (error) {
      const concurrent = await resolveUniqueSharedRunConflict({
        error,
        isUniqueConstraintError,
        loadExisting: () => executionOptions
          ? prisma.pipelineRun.findUnique({
              where: { normalizedRunIdentity: executionOptions.normalizedRunIdentity },
            })
          : prisma.pipelineRun.findUnique({ where: { idempotencyKey } }),
      })
      if (concurrent.studentEmail !== normalizedInput.studentEmail) {
        throw new Error('idempotency identity is already bound to a different student')
      }
      return { pipelineRunId: concurrent.id, status: concurrent.status, duplicate: true }
    }
  } else if (!existing) {
    const metadata = buildStoredInputMetadata(normalizedInput)
    try {
      const createdTranscript = await prisma.transcript.create({
        data: {
          sourceFileId: sourceFileId || null,
          externalId: normalizedInput.transcriptId || normalizedInput.externalMeetingId,
          studentEmail: normalizedInput.studentEmail,
          lessonId: normalizedInput.lessonId,
          source: normalizedInput.source || 'google_meet',
          content: normalizedInput.transcript,
          metadata,
          effectiveAt: normalizedInput.effectiveAt ? new Date(normalizedInput.effectiveAt) : null,
          recordedAt: normalizedInput.recordedAt ? new Date(normalizedInput.recordedAt) : null,
          pipelineRuns: {
            create: {
              idempotencyKey,
              attemptNumber: 1,
              studentEmail: normalizedInput.studentEmail,
              lessonId: normalizedInput.lessonId,
              status: 'received',
              executionMode: executionOptions?.executionMode ?? 'legacy',
              normalizedRunIdentity: executionOptions?.normalizedRunIdentity ?? null,
              machineVersion: executionOptions?.machineVersion ?? null,
              machineContractVersion: executionOptions?.machineContractVersion ?? null,
              currentStage: executionOptions ? 'received' : null,
              resumePoint: executionOptions ? 'prompt_1' : null,
            },
          },
        },
        include: { pipelineRuns: true },
      })
      transcript = createdTranscript
      run = createdTranscript.pipelineRuns[0]
    } catch (error) {
      const concurrent = await resolveUniqueSharedRunConflict({
        error,
        isUniqueConstraintError,
        loadExisting: () => executionOptions
          ? prisma.pipelineRun.findUnique({
              where: { normalizedRunIdentity: executionOptions.normalizedRunIdentity },
            })
          : prisma.pipelineRun.findUnique({ where: { idempotencyKey } }),
      })
      if (concurrent.studentEmail !== normalizedInput.studentEmail) {
        throw new Error('idempotency identity is already bound to a different student')
      }
      return { pipelineRunId: concurrent.id, status: concurrent.status, duplicate: true }
    }
  }

  if (!run || !transcript) throw new Error('Pipeline attempt initialization failed')
  await recordSharedTriggerIfNeeded(run.id, executionOptions)
  const resumePointAtStart =
    executionOptions && sharedSameExecutionResume
      ? run.resumePoint
      : executionOptions
        ? 'prompt_1'
        : null

  try {
    if (executionOptions && resumePointAtStart === 'awaiting_identity_review') {
      const task = await prisma.reviewTask.findFirst({
        where: { pipelineRunId: run.id, stage: 'identity_review_required' },
      })
      return {
        pipelineRunId: run.id,
        status: 'awaiting_review',
        duplicate: true,
        reviewTaskId: task?.id,
        nextReviewStage: task?.stage,
      }
    }

    if (executionOptions && resumePointAtStart === 'awaiting_teacher_authority') {
      const task = await prisma.reviewTask.findFirst({
        where: { pipelineRunId: run.id, stage: 'publication_review_required' },
      })
      return {
        pipelineRunId: run.id,
        status: 'awaiting_publication_review',
        duplicate: true,
        reviewTaskId: task?.id,
        nextReviewStage: task?.stage,
      }
    }

    if (
      executionOptions
      && (
        resumePointAtStart === 'canonicalization'
        || resumePointAtStart === 'canonical_verification'
        || resumePointAtStart === 'canonical_projections'
        || resumePointAtStart === 'communication_projection'
      )
    ) {
      await prisma.pipelineRun.update({
        where: { id: run.id },
        data: { status: 'failed' },
      })
      return {
        pipelineRunId: run.id,
        status: 'failed',
        duplicate: true,
      }
    }

    let promptOne: PromptOneOutput
    let persistedEvidenceCount: number

    if (executionOptions && resumePointAtStart === 'draft_generation') {
      promptOne = normalizePromptOneArtifact(asRecord(run.promptOneArtifact) as unknown as PromptOneOutput)
      if (!promptOne.schema_version || !Array.isArray(promptOne.evidence_candidates)) {
        throw new Error('Shared runner draft resume requires the persisted Prompt 1 artifact')
      }
      persistedEvidenceCount = await prisma.evidenceCandidate.count({
        where: { transcriptId: transcript.id },
      })
    } else {
      if (executionOptions) {
        await checkpointLearningMachine({
          pipelineRunId: run.id,
          stage: 'prompt_1',
          status: 'processing',
          resumePoint: 'prompt_1',
        })
      } else {
        await prisma.pipelineRun.update({
          where: { id: run.id },
          data: { status: 'processing', errorCode: null, errorMessage: null },
        })
      }
      promptOne = await runPromptOne(normalizedInput, transcript.id)
      promptOne = normalizePromptOneArtifact(promptOne)
      await prisma.pipelineRun.update({
        where: { id: run.id },
        data: {
          promptOneSchemaVersion: promptOne.schema_version,
          promptOneArtifact: promptOne as unknown as Prisma.InputJsonValue,
          authorityStatus: promptOne.authority_status,
        },
      })
      persistedEvidenceCount = await persistPromptOne(run.id, transcript.id, promptOne)
    }

    // Identity check: trusted sources skip the identity review queue.
    if (isTrustedSource(normalizedInput, promptOne.authority_status)) {
      const result = await continueAfterReview(
        run.id,
        normalizedInput,
        transcript.id,
        promptOne,
        persistedEvidenceCount,
        executionOptions,
      )
      const updatedRun = await prisma.pipelineRun.findUnique({
        where: { id: run.id },
        select: { status: true },
      })
      const finalStatus =
        updatedRun?.status || (result.qualityGate.allowed ? 'completed' : 'not_proven')
      if (!result.qualityGate.allowed) {
        return {
          pipelineRunId: run.id,
          status: 'not_proven',
          duplicate: false,
          report: result.report,
          coaching: result.coaching,
        }
      }
      if (finalStatus === 'awaiting_teacher_authority') {
        return {
          pipelineRunId: run.id,
          status: finalStatus,
          duplicate: false,
          validationTaskId: result.validationTaskId,
          nextReviewStage: 'teacher_authority_validation',
          report: result.report,
          coaching: result.coaching,
        }
      }
      if (finalStatus === 'awaiting_publication_review') {
        const publicationTask = await prisma.reviewTask.findFirst({
          where: { pipelineRunId: run.id, stage: 'publication_review_required' },
        })
        return {
          pipelineRunId: run.id,
          status: finalStatus,
          duplicate: false,
          reviewTaskId: publicationTask?.id,
          nextReviewStage: publicationTask?.stage,
          report: result.report,
          coaching: result.coaching,
        }
      }
      return {
        pipelineRunId: run.id,
        status: finalStatus,
        duplicate: false,
        report: result.report,
        coaching: result.coaching,
      }
    }

    const reviewTask = await createReviewTask(
      run.id,
      normalizedInput,
      'identity_review_required',
    )
    if (executionOptions) {
      await checkpointLearningMachine({
        pipelineRunId: run.id,
        stage: 'awaiting_identity_review',
        status: 'awaiting_review',
        resumePoint: 'awaiting_identity_review',
        payload: { reviewTaskId: reviewTask.id },
      })
    }
    return {
      pipelineRunId: run.id,
      status: 'awaiting_review',
      duplicate: false,
      reviewTaskId: reviewTask.id,
      nextReviewStage: reviewTask.stage,
    }
  } catch (error) {
    if (isUniqueConstraintError(error) && sourceFileId) {
      const concurrent = await prisma.pipelineRun.findUnique({ where: { idempotencyKey } })
      if (concurrent && concurrent.id !== run.id) {
        if (concurrent.studentEmail !== normalizedInput.studentEmail) {
          throw new Error('sourceFileId is already bound to a different student')
        }
        return { pipelineRunId: concurrent.id, status: concurrent.status, duplicate: true }
      }
    }
    const isModelFailure = error instanceof ModelGenerationError
    const message = error instanceof Error ? error.message : 'Unknown pipeline failure'
    if (isModelFailure) {
      const aggregateId = `${run.id}:${error.stage}`
      await prisma.pipelineEvent.upsert({
        where: { pipelineRunId_eventType_aggregateId: { pipelineRunId: run.id, eventType: 'ModelGenerationFailed', aggregateId } },
        update: {
          payload: {
            provider: error.provider,
            model: error.model || null,
            requestId: error.requestId || null,
            promptVersion: error.promptVersion,
            startedAt: error.startedAt,
            completedAt: error.completedAt,
            artifactId: error.artifactId || null,
            validationStatus: 'invalid',
            stage: error.stage,
            code: error.code,
            httpStatus: error.httpStatus || null,
            attempts: error.attempts,
          },
        },
        create: {
          pipelineRunId: run.id,
          eventType: 'ModelGenerationFailed',
          aggregateType: 'ModelGeneration',
          aggregateId,
          payload: {
            provider: error.provider,
            model: error.model || null,
            requestId: error.requestId || null,
            promptVersion: error.promptVersion,
            startedAt: error.startedAt,
            completedAt: error.completedAt,
            artifactId: error.artifactId || null,
            validationStatus: 'invalid',
            stage: error.stage,
            code: error.code,
            httpStatus: error.httpStatus || null,
            attempts: error.attempts,
          },
        },
      })
    }
    await prisma.pipelineRun.update({
      where: { id: run.id },
      data: {
        status: 'failed',
        errorCode: isModelFailure ? 'MODEL_PROVIDER_FAILED' : 'PIPELINE_FAILED',
        errorMessage: message,
      },
    })
    throw error
  }
}

export type AdminPipelineRetryResult = PipelineResult & {
  errorCode?: string
}

export async function retryFailedPipelineRun(input: {
  sourceFileId?: string
  expectedPipelineRunId: string
  requestedBy: string
}): Promise<AdminPipelineRetryResult> {
  const prisma = getPrismaClient()
  const sourceFileId = input.sourceFileId?.trim() || ''
  const expectedPipelineRunId = input.expectedPipelineRunId.trim()
  if (!expectedPipelineRunId) {
    throw new Error('expectedPipelineRunId is required')
  }

  const latest = await prisma.pipelineRun.findUnique({
    where: { id: expectedPipelineRunId },
    include: { transcript: true },
  })
  const transcript = latest?.transcript
  if (!latest || !transcript) throw new Error('Pipeline transcript not found')

  const newestAttempt = await prisma.pipelineRun.findFirst({
    where: { transcriptId: transcript.id },
    orderBy: { attemptNumber: 'desc' },
    select: { id: true },
  })
  if (newestAttempt?.id !== expectedPipelineRunId) {
    throw new Error('Latest pipeline run changed; refresh before retrying')
  }
  if (sourceFileId && transcript.sourceFileId !== sourceFileId) {
    throw new Error('sourceFileId does not match the preserved pipeline transcript')
  }
  const isDraftGenerationResume =
    latest.status === 'not_proven' && latest.resumePoint === 'draft_generation'
  if (latest.status !== 'failed' && !isDraftGenerationResume) {
    throw new Error('Only the latest failed pipeline run can be retried')
  }

  const rebuilt = rebuildInput(latest, transcript)
  const retryInput: LessonTranscriptInput = {
    ...rebuilt,
    metadata: {
      ...asRecord(rebuilt.metadata),
      ...(transcript.sourceFileId
        ? { sourceFileId: transcript.sourceFileId }
        : sourceFileId
          ? { sourceFileId }
          : {}),
    },
  }

  if (latest.executionMode === SHARED_LEARNING_MACHINE_EXECUTION_MODE) {
    if (!latest.normalizedRunIdentity) {
      throw new Error('Shared runner failed run is missing normalized identity')
    }

    const derived = buildSharedLearningMachineExecutionOptions({
      transcript: retryInput,
      triggerOrigin: 'retry',
      requestedBy: input.requestedBy,
    })
    if (derived.normalizedRunIdentity !== latest.normalizedRunIdentity) {
      throw new Error('Stored shared-run identity no longer matches the preserved transcript')
    }

    const retryExecutionOptions = persistedSharedExecutionOptions(
      latest,
      'retry',
      input.requestedBy,
    )
    if (!retryExecutionOptions) {
      throw new Error('Shared runner retry options could not be restored')
    }

    await recordSharedTriggerIfNeeded(latest.id, retryExecutionOptions)

    const canonicalResume = new Set([
      'canonicalization',
      'canonical_verification',
      'canonical_projections',
      'communication_projection',
    ])

    let result: PipelineResult
    try {
      if (latest.resumePoint && canonicalResume.has(latest.resumePoint)) {
        const resumeClaim = await claimFailedSharedRun({
          claim: async () => (
            await prisma.pipelineRun.updateMany({
              where: {
                id: latest.id,
                status: 'failed',
                executionMode: SHARED_LEARNING_MACHINE_EXECUTION_MODE,
              },
              data: {
                status: 'processing',
                errorCode: null,
                errorMessage: null,
                completedAt: null,
              },
            })
          ).count,
          readCurrent: () => prisma.pipelineRun.findUnique({
            where: { id: latest.id },
          }),
        })
        if (!resumeClaim.claimed) {
          return {
            pipelineRunId: latest.id,
            status: resumeClaim.current.status,
            duplicate: true,
            errorCode: resumeClaim.current.errorCode || undefined,
          }
        }

        const authorityEvent = await prisma.pipelineEvent.findFirst({
          where: {
            pipelineRunId: latest.id,
            eventType: 'PublicationReviewApproved',
          },
          orderBy: { createdAt: 'desc' },
          select: { aggregateId: true },
        })
        if (!authorityEvent) {
          throw new Error('Shared runner canonical resume requires the persisted Teacher Authority event')
        }
        const authorityTask = await prisma.reviewTask.findUnique({
          where: { id: authorityEvent.aggregateId },
        })
        if (
          !authorityTask
          || authorityTask.pipelineRunId !== latest.id
          || authorityTask.decision !== 'approved'
          || !authorityTask.reviewerId
          || !authorityTask.reviewedAt
        ) {
          throw new Error('Shared runner canonical resume requires the persisted Teacher Authority decision')
        }

        let learnerProducts:
          | Awaited<ReturnType<typeof publishAfterReview>>
          | undefined
        await executeCanonicalContinuation({
          pipelineRunId: latest.id,
          reviewTaskId: authorityTask.id,
          reviewerRef: authorityTask.reviewerId,
          decisionTimestamp: authorityTask.reviewedAt,
          communicationProjection: async () => {
            learnerProducts = await publishAfterReview(
              latest.id,
              retryInput,
              authorityTask.id,
              authorityTask.reviewerId!,
              authorityTask.reason ?? undefined,
              {
                finalizeRun: false,
                finalizeReviewTask: false,
                authorityStatus: 'teacher_authorized',
              },
            )
            return {
              classReportPublished: true,
              portfolioApplyStatus: learnerProducts.portfolioApplyStatus,
              portfolioVersion: learnerProducts.portfolioVersion,
            }
          },
        })
        await prisma.reviewTask.update({
          where: { id: authorityTask.id },
          data: { stage: 'completed' },
        })
        result = {
          pipelineRunId: latest.id,
          status: 'completed',
          duplicate: false,
          reviewTaskId: authorityTask.id,
          report: learnerProducts?.report,
          coaching: learnerProducts?.coaching,
        }
      } else {
        result = await processLessonTranscript(retryInput, retryExecutionOptions)
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown shared-runner resume failure'
      await prisma.pipelineRun.update({
        where: { id: latest.id },
        data: {
          status: 'failed',
          errorCode: 'SHARED_RUNNER_RESUME_FAILED',
          errorMessage: message,
        },
      })
      throw error
    }

    await prisma.pipelineEvent.upsert({
      where: {
        pipelineRunId_eventType_aggregateId: {
          pipelineRunId: latest.id,
          eventType: 'PipelineRetryRequested',
          aggregateId: `${latest.id}:${latest.resumePoint ?? 'unknown'}`,
        },
      },
      update: {
        payload: {
          previousPipelineRunId: latest.id,
          attemptNumber: latest.attemptNumber,
          requestedBy: input.requestedBy,
          retryMode: 'same_execution_resume',
          resumePoint: latest.resumePoint,
        },
      },
      create: {
        pipelineRunId: latest.id,
        eventType: 'PipelineRetryRequested',
        aggregateType: 'PipelineRun',
        aggregateId: `${latest.id}:${latest.resumePoint ?? 'unknown'}`,
        payload: {
          previousPipelineRunId: latest.id,
          attemptNumber: latest.attemptNumber,
          requestedBy: input.requestedBy,
          retryMode: 'same_execution_resume',
          resumePoint: latest.resumePoint,
        },
      },
    })

    const resumedRun = await prisma.pipelineRun.findUniqueOrThrow({
      where: { id: latest.id },
    })
    return {
      ...result,
      pipelineRunId: latest.id,
      errorCode: resumedRun.errorCode || undefined,
    }
  }

  let result: PipelineResult | null = null
  let executionError: unknown
  try {
    result = await processLessonTranscript(retryInput)
  } catch (error) {
    executionError = error
  }

  const attemptedRun = await prisma.pipelineRun.findFirst({
    where: { transcriptId: transcript.id },
    orderBy: { attemptNumber: 'desc' },
  })
  if (!attemptedRun || attemptedRun.id === expectedPipelineRunId) {
    if (executionError) throw executionError
    throw new Error('Legacy pipeline retry did not create a new attempt')
  }

  await prisma.pipelineEvent.upsert({
    where: {
      pipelineRunId_eventType_aggregateId: {
        pipelineRunId: attemptedRun.id,
        eventType: 'PipelineRetryRequested',
        aggregateId: expectedPipelineRunId,
      },
    },
    update: {
      payload: {
        previousPipelineRunId: expectedPipelineRunId,
        attemptNumber: attemptedRun.attemptNumber,
        requestedBy: input.requestedBy,
        retryMode: 'canonical_stored_transcript',
      },
    },
    create: {
      pipelineRunId: attemptedRun.id,
      eventType: 'PipelineRetryRequested',
      aggregateType: 'PipelineRun',
      aggregateId: expectedPipelineRunId,
      payload: {
        previousPipelineRunId: expectedPipelineRunId,
        attemptNumber: attemptedRun.attemptNumber,
        requestedBy: input.requestedBy,
        retryMode: 'canonical_stored_transcript',
      },
    },
  })

  if (result?.pipelineRunId === attemptedRun.id) {
    return { ...result, errorCode: attemptedRun.errorCode || undefined }
  }
  return {
    pipelineRunId: attemptedRun.id,
    status: attemptedRun.status,
    duplicate: false,
    errorCode: attemptedRun.errorCode || undefined,
  }
}

export async function listPendingReviewTasks() {
  const prisma = getPrismaClient()
  const tasks = await prisma.reviewTask.findMany({
    where: {
      stage: { in: ['identity_review_required', 'publication_review_required', 'processing_approved'] },
      // Synthetic integration/validation identities must never surface as real human work in Production.
      NOT: { studentEmail: { endsWith: '@invalid.test' } },
    },
    orderBy: { createdAt: 'asc' },
    include: { pipelineRun: { select: { status: true, createdAt: true, authorityStatus: true, transcript: { select: { externalId: true, source: true, effectiveAt: true, recordedAt: true, metadata: true } } } } },
  })
  return tasks.map((task) => ({
    id: task.id,
    pipelineRunId: task.pipelineRunId,
    studentEmail: task.studentEmail,
    lessonId: task.lessonId,
    stage: task.stage,
    decision: task.decision,
    reason: task.reason,
    createdAt: task.createdAt.toISOString(),
    pipelineStatus: task.pipelineRun.status,
    authorityStatus: task.pipelineRun.authorityStatus,
    source: task.pipelineRun.transcript?.source || 'unknown',
    transcriptId: task.pipelineRun.transcript?.externalId || null,
    effectiveAt: task.pipelineRun.transcript?.effectiveAt?.toISOString() || null,
  }))
}

export async function reviewPipelineRun(input: { pipelineRunId: string; decision: 'approved' | 'rejected'; reason?: string; reviewerId: string }): Promise<PipelineResult> {
  const prisma = getPrismaClient()
  const run = await prisma.pipelineRun.findUnique({ where: { id: input.pipelineRunId }, include: { transcript: true, reviewTasks: { orderBy: { createdAt: 'desc' } } } })
  if (!run || !run.transcript) throw new Error('Pipeline run or transcript not found')

  const task = run.reviewTasks.find((item) => item.stage === 'identity_review_required')
    || run.reviewTasks.find((item) => item.stage === 'publication_review_required')
    || run.reviewTasks.find((item) => item.stage === 'processing_approved' && run.status === 'failed')
  if (!task) {
    const completedTask = run.reviewTasks.find((item) => item.stage === 'completed' || item.stage === 'review_rejected' || item.stage === 'publication_rejected')
    if (completedTask) return { pipelineRunId: run.id, status: run.status, duplicate: true, reviewTaskId: completedTask.id, nextReviewStage: completedTask.stage }
    throw new Error('No active review task found')
  }

  const reviewedAt = new Date()
  const isPublicationReview = task.stage === 'publication_review_required'
  const isContinuationRetry = task.stage === 'processing_approved'
  const rejectionStage = isPublicationReview ? 'publication_rejected' : 'review_rejected'
  if (input.decision === 'rejected') {
    await prisma.reviewTask.update({ where: { id: task.id }, data: { decision: 'rejected', reason: input.reason?.trim() || null, reviewerId: input.reviewerId, reviewedAt, stage: rejectionStage } })
    await prisma.pipelineRun.update({ where: { id: run.id }, data: { status: rejectionStage, completedAt: reviewedAt } })
    await prisma.pipelineEvent.upsert({
      where: { pipelineRunId_eventType_aggregateId: { pipelineRunId: run.id, eventType: isPublicationReview ? 'PublicationReviewRejected' : 'HumanReviewRejected', aggregateId: task.id } },
      update: { payload: { reviewTaskId: task.id, reviewerId: input.reviewerId, reason: input.reason || null } },
      create: { pipelineRunId: run.id, eventType: isPublicationReview ? 'PublicationReviewRejected' : 'HumanReviewRejected', aggregateType: 'ReviewTask', aggregateId: task.id, payload: { reviewTaskId: task.id, reviewerId: input.reviewerId, reason: input.reason || null } },
    })
    return { pipelineRunId: run.id, status: rejectionStage, duplicate: false, reviewTaskId: task.id, nextReviewStage: rejectionStage }
  }

  const normalizedInput = rebuildInput(run, run.transcript)
  const sharedResumeOptions = persistedSharedExecutionOptions(
    run,
    'resume',
    input.reviewerId,
  )
  if (isPublicationReview) {
    const authorityBinding = sharedResumeOptions
      ? await canonicalAuthorityPayloadHashForPipelineRun(run.id)
      : null

    await prisma.reviewTask.update({
      where: { id: task.id },
      data: {
        decision: 'approved',
        reason: input.reason?.trim() || null,
        reviewerId: input.reviewerId,
        reviewedAt,
        stage: sharedResumeOptions ? 'canonicalizing' : 'publishing',
      },
    })
    await prisma.pipelineRun.update({
      where: { id: run.id },
      data: {
        status: sharedResumeOptions ? 'canonicalizing' : 'publishing',
        completedAt: null,
      },
    })
    await prisma.pipelineEvent.upsert({
      where: {
        pipelineRunId_eventType_aggregateId: {
          pipelineRunId: run.id,
          eventType: 'PublicationReviewApproved',
          aggregateId: task.id,
        },
      },
      update: {
        payload: {
          reviewTaskId: task.id,
          reviewerId: input.reviewerId,
          reason: input.reason || null,
          canonicalAuthorityPayloadHash: authorityBinding?.hash ?? null,
          sharedLearningMachine: Boolean(sharedResumeOptions),
        },
      },
      create: {
        pipelineRunId: run.id,
        eventType: 'PublicationReviewApproved',
        aggregateType: 'ReviewTask',
        aggregateId: task.id,
        payload: {
          reviewTaskId: task.id,
          reviewerId: input.reviewerId,
          reason: input.reason || null,
          canonicalAuthorityPayloadHash: authorityBinding?.hash ?? null,
          sharedLearningMachine: Boolean(sharedResumeOptions),
        },
      },
    })

    if (sharedResumeOptions) {
      let learnerProducts:
        | Awaited<ReturnType<typeof publishAfterReview>>
        | undefined
      try {
        await executeCanonicalContinuation({
          pipelineRunId: run.id,
          reviewTaskId: task.id,
          reviewerRef: input.reviewerId,
          decisionTimestamp: reviewedAt,
          communicationProjection: async () => {
            learnerProducts = await publishAfterReview(
              run.id,
              normalizedInput,
              task.id,
              input.reviewerId,
              input.reason,
              {
                finalizeRun: false,
                finalizeReviewTask: false,
                authorityStatus: 'teacher_authorized',
              },
            )
            return {
              classReportPublished: true,
              portfolioApplyStatus: learnerProducts.portfolioApplyStatus,
              portfolioVersion: learnerProducts.portfolioVersion,
            }
          },
        })
        await prisma.reviewTask.update({
          where: { id: task.id },
          data: { stage: 'completed' },
        })
        return {
          pipelineRunId: run.id,
          status: 'completed',
          duplicate: false,
          reviewTaskId: task.id,
          report: learnerProducts?.report,
          coaching: learnerProducts?.coaching,
        }
      } catch (error) {
        const message = error instanceof Error
          ? error.message
          : 'Unknown shared-runner canonical continuation failure'
        await prisma.pipelineRun.update({
          where: { id: run.id },
          data: {
            status: 'failed',
            errorCode: 'SHARED_RUNNER_CANONICAL_CONTINUATION_FAILED',
            errorMessage: message,
          },
        })
        throw error
      }
    }

    try {
      const result = await publishAfterReview(run.id, normalizedInput, task.id, input.reviewerId, input.reason)
      return { pipelineRunId: run.id, status: 'completed', duplicate: false, reviewTaskId: task.id, report: result.report, coaching: result.coaching }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown publication failure'
      await prisma.pipelineRun.update({ where: { id: run.id }, data: { status: 'failed', errorCode: 'PIPELINE_PUBLICATION_FAILED', errorMessage: message } })
      await prisma.reviewTask.update({ where: { id: task.id }, data: { stage: 'publication_review_required' } })
      throw error
    }
  }

  const promptOne = asRecord(run.promptOneArtifact) as unknown as PromptOneOutput
  if (!promptOne.schema_version || !Array.isArray(promptOne.evidence_candidates)) throw new Error('Prompt 1 artifact is missing or invalid')
  if (!isContinuationRetry) {
    await prisma.reviewTask.update({ where: { id: task.id }, data: { decision: 'approved', reason: input.reason?.trim() || null, reviewerId: input.reviewerId, reviewedAt, stage: 'processing_approved' } })
    await prisma.pipelineRun.update({ where: { id: run.id }, data: { status: 'processing', completedAt: null } })
    await prisma.pipelineEvent.upsert({
      where: { pipelineRunId_eventType_aggregateId: { pipelineRunId: run.id, eventType: 'HumanReviewApproved', aggregateId: task.id } },
      update: { payload: { reviewTaskId: task.id, reviewerId: input.reviewerId, reason: input.reason || null } },
      create: { pipelineRunId: run.id, eventType: 'HumanReviewApproved', aggregateType: 'ReviewTask', aggregateId: task.id, payload: { reviewTaskId: task.id, reviewerId: input.reviewerId, reason: input.reason || null } },
    })
  } else {
    await prisma.pipelineRun.update({ where: { id: run.id }, data: { status: 'processing', completedAt: null } })
  }

  try {
    const persistedEvidenceCount = await prisma.evidenceCandidate.count({ where: { transcriptId: run.transcript.id } })
    const result = await continueAfterReview(run.id, normalizedInput, run.transcript.id, promptOne, persistedEvidenceCount, sharedResumeOptions)
    const updatedRun = await prisma.pipelineRun.findUnique({ where: { id: run.id }, select: { status: true } })
    const finalStatus = updatedRun?.status || (result.qualityGate.allowed ? 'completed' : 'not_proven')
    if (!result.qualityGate.allowed) {
      return { pipelineRunId: run.id, status: 'not_proven', duplicate: false, report: result.report, coaching: result.coaching }
    }
    if (finalStatus === 'awaiting_publication_review') {
      const publicationTask = await prisma.reviewTask.findFirst({ where: { pipelineRunId: run.id, stage: 'publication_review_required' } })
      return { pipelineRunId: run.id, status: finalStatus, duplicate: false, reviewTaskId: publicationTask?.id, nextReviewStage: publicationTask?.stage, report: result.report, coaching: result.coaching }
    }
    return { pipelineRunId: run.id, status: finalStatus, duplicate: false, report: result.report, coaching: result.coaching }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown pipeline failure after identity review'
    await prisma.pipelineRun.update({
      where: { id: run.id },
      data: {
        status: 'failed',
        errorCode: 'PIPELINE_REVIEW_CONTINUATION_FAILED',
        errorMessage: message,
      },
    })
    await prisma.reviewTask.update({ where: { id: task.id }, data: { stage: 'processing_approved' } })
    throw error
  }
}

export function parseTranscriptPayload(body: unknown): LessonTranscriptInput {
  if (!body || typeof body !== 'object') throw new Error('Invalid JSON payload')
  const payload = body as Record<string, unknown>
  const lessonId = typeof payload.lessonId === 'string' ? payload.lessonId : ''
  const studentEmail = typeof payload.studentEmail === 'string' ? payload.studentEmail : ''
  const transcript = typeof payload.transcript === 'string' ? payload.transcript : ''
  if (!lessonId || !studentEmail || !transcript) throw new Error('lessonId, studentEmail and transcript are required')
  const source = payload.source === 'manual_upload' || payload.source === 'api' ? payload.source : 'google_meet'
  const metadata = payload.metadata && typeof payload.metadata === 'object' && !Array.isArray(payload.metadata)
    ? payload.metadata as Record<string, unknown>
    : undefined
  const sourceFileId = asOptionalString(metadata?.sourceFileId)
  const sourceMimeType = asOptionalString(metadata?.sourceMimeType)
  const triageStatus = asOptionalString(metadata?.triageStatus)
  const ingestionMode = asOptionalString(metadata?.ingestionMode)
  const sourceExtractionMode = asOptionalString(metadata?.sourceExtractionMode)
  const sourceTabId = asOptionalString(metadata?.sourceTabId)
  const sourceTabTitle = asOptionalString(metadata?.sourceTabTitle)
  const notesExcludedFromEvidence = metadata?.notesExcludedFromEvidence === true
  const carriesDriveProvenance = Boolean(sourceFileId || sourceMimeType || triageStatus)
  if (source === 'google_meet' && carriesDriveProvenance) {
    if (!sourceFileId) throw new Error('metadata.sourceFileId is required for Drive-origin Google Meet ingestion')
    if (sourceMimeType !== 'application/vnd.google-apps.document') throw new Error('Only Google Docs transcripts may enter the Drive-origin ingestion path')
    if (triageStatus !== 'usable_transcript') throw new Error('Only triageStatus=usable_transcript may enter the Drive-origin ingestion path')

    if (ingestionMode === 'drive-reconciliation-cron-v2') {
      if (sourceExtractionMode !== 'google_docs_transcript_tab_v1' && sourceExtractionMode !== 'google_docs_legacy_single_body_v1') {
        throw new Error('Drive reconciliation v2 requires an explicit transcript extraction mode')
      }
      if (sourceExtractionMode === 'google_docs_transcript_tab_v1') {
        if (!sourceTabId) throw new Error('Tabbed Google Docs ingestion requires metadata.sourceTabId')
        const normalizedSourceTabTitle = sourceTabTitle
          ?.normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, ' ')
          .trim()
        if (!normalizedSourceTabTitle || !['transcript', 'transcricao'].includes(normalizedSourceTabTitle)) {
          throw new Error('Tabbed Google Docs ingestion requires a Transcript/Transcrição source tab')
        }
        if (!notesExcludedFromEvidence) throw new Error('Tabbed Google Docs ingestion must prove notes were excluded from evidence')
      }
    }
  }
  return {
    lessonId,
    studentEmail,
    studentId: typeof payload.studentId === 'string' ? payload.studentId : undefined,
    studentName: typeof payload.studentName === 'string' ? payload.studentName : undefined,
    teacherId: typeof payload.teacherId === 'string' ? payload.teacherId : undefined,
    teacherName: typeof payload.teacherName === 'string' ? payload.teacherName : undefined,
    program: typeof payload.program === 'string' ? payload.program : undefined,
    classDate: typeof payload.classDate === 'string' ? payload.classDate : typeof payload.lessonDate === 'string' ? payload.lessonDate : undefined,
    transcriptId: typeof payload.transcriptId === 'string' ? payload.transcriptId : undefined,
    transcript,
    source,
    effectiveAt: typeof payload.effectiveAt === 'string' ? payload.effectiveAt : undefined,
    recordedAt: typeof payload.recordedAt === 'string' ? payload.recordedAt : undefined,
    attendanceStatus: payload.attendanceStatus === 'attended' || payload.attendanceStatus === 'missed' || payload.attendanceStatus === 'cancelled' || payload.attendanceStatus === 'rescheduled' ? payload.attendanceStatus : 'unknown',
    attendanceSource: typeof payload.attendanceSource === 'string' ? payload.attendanceSource : undefined,
    externalMeetingId: typeof payload.externalMeetingId === 'string' ? payload.externalMeetingId : undefined,
    metadata,
  }
}

export function summarizeReferences(value: unknown): string[] {
  return safeArray(value)
}
