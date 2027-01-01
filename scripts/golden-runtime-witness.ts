// @ts-nocheck
// Runtime witness harness: runtime assertions validate behavior; product TypeScript remains gated separately.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { assertRuntimeWitnessEnvironment } from './runtime-witness-database-guard.mjs'
import fs from 'node:fs'
import path from 'node:path'

const STUDENT_ID = 'stu_runtime_witness_synthetic'
const STUDENT_EMAIL = 'golden.learner@invalid.test'
const LESSON_ID = 'synthetic-golden-runtime-lesson-v1'
const TRANSCRIPT_ID = 'synthetic-golden-runtime-transcript-v1'
const SOURCE_FILE_ID = 'synthetic-golden-runtime-source-v1'
const TEACHER_EMAIL = 'golden.teacher@invalid.test'
const FIXED_TIME = '2026-11-06T04:00:00.000Z'

function safeRef(value) {
  return createHash('sha256').update(String(value)).digest('hex').slice(0, 16)
}

function readPromptInput(body) {
  const text = body?.contents?.[0]?.parts?.[0]?.text || ''
  const marker = 'ENTRADA JSON:\n'
  const index = text.lastIndexOf(marker)
  if (index < 0) return {}
  return JSON.parse(text.slice(index + marker.length))
}

function promptOneFixture(input) {
  return {
    schema_version: 'phase-b-prompt-1.v3',
    artifact_status: 'draft',
    authority_status: 'non_authoritative',
    implementation_status: 'not_proven',
    lesson_input: {
      lesson_id: input.lessonId,
      student_id: input.studentId,
      student_name: input.studentName,
      teacher_id: input.teacherId,
      teacher_name: input.teacherName,
      transcript_id: input.transcriptId,
      program: input.program,
      class_date: input.classDate,
      effective_at: input.effectiveAt,
      recorded_at: input.recordedAt,
      attendance_status: input.attendanceStatus || 'unknown',
      attendance_source: input.attendanceSource || 'unknown',
    },
    lesson_observations: [{
      observation_id: 'obs-golden-1',
      source_span: 'Learner: No, I did not. I went to school and drank water.',
      observation: 'Learner repaired a past answer and reused irregular past forms in a personal sentence.',
      observation_type: 'language_use',
      evidence_candidate_ids: ['ev-golden-1'],
      confidence: 0.99,
    }],
    evidence_candidates: [{
      evidence_candidate_id: 'ev-golden-1',
      student_id: input.studentId,
      lesson_id: input.lessonId,
      source_transcript_id: input.transcriptId,
      source_span: 'Learner: No, I did not. I went to school and drank water.',
      content: 'Learner repaired a past answer and reused irregular past forms in a personal sentence.',
      evidence_type: 'observable_language_performance',
      provenance: {
        origin: 'runtime-witness-fixture',
        captured_at: FIXED_TIME,
        source_reference: SOURCE_FILE_ID,
      },
      candidate_status: 'proposed',
      requires_human_review: true,
      pedagogical_relevance_candidate: true,
    }],
    evidence_references: [{
      evidence_reference_id: 'eref-golden-1',
      evidence_candidate_id: 'ev-golden-1',
      relationship_type: 'supports',
    }],
    learning_signal_proposals: [{
      proposal_id: 'signal-golden-1',
      student_id: input.studentId,
      signal_type: 'past_simple_retrieval',
      signal: 'Past Simple retrieval is emerging across personal contexts.',
      evidence_reference_ids: ['eref-golden-1'],
      detection_rationale: 'The learner self-corrected and reused irregular past forms in one preserved transcript.',
      candidate_status: 'proposed',
      is_official: false,
      requires_human_review: true,
      confidence: 0.96,
    }],
    teacher_insight_proposals: [{
      insight_proposal_id: 'insight-golden-1',
      student_id: input.studentId,
      lesson_id: input.lessonId,
      insight: 'Preserve first-attempt evidence separately from the corrected final answer and verify retrieval again.',
      basis: 'One self-correction plus reuse of went and drank in the preserved transcript.',
      evidence_reference_ids: ['eref-golden-1'],
      is_official: false,
      requires_human_review: true,
      author_type: 'ai',
    }],
    presentation_candidates: {
      class_report_facts: ['Learner repaired a past answer and reused went and drank in a personal sentence.'],
      student_facing_summary: 'Learner practised Past Simple through a real personal example and corrected one answer.',
      vocabulary_candidates: ['retrieval', 'went', 'drank'],
      grammar_focus_candidates: ['Did + base form', 'Past Simple short answers'],
      homework_recommendation: {
        mode: 'short_retrieval',
        task: 'Tell one new past story and ask two did-questions.',
        is_official: false,
        requires_teacher_review: true,
      },
    },
    domain_transition_requests: [],
    official_actions: [],
    ser_update: {
      requested: false,
      reason: 'No canonical mutation is authorized in Prompt 1.',
      new_ser_version_created: false,
    },
    learning_journey_update: {
      requested: false,
      reason: 'No official Learning Journey transition is authorized in Prompt 1.',
    },
    institutional_memory_update: {
      requested: false,
      reason: 'Institutional preservation requires its authorized service.',
    },
    traceability: {
      architecture_principles: ['AP-004', 'AP-005', 'AP-006', 'AP-008'],
      business_rules_candidates: ['BR-SIGNAL-001'],
      invariants_checked: ['INV-001', 'INV-002', 'INV-012', 'INV-013'],
    },
  }
}

function promptTwoFixture(input) {
  const context = input.report_context
  const evidence = input.validated_evidence || []
  const candidateEvidence = input.non_authoritative_proposals?.evidence_candidates || []
  const sourceEvidenceIds = evidence.length
    ? evidence.map((item) => item.evidence_id)
    : candidateEvidence.map((item) => item.evidence_candidate_id)
  const evidenceHighlights = evidence.length
    ? evidence.map((item) => item.content)
    : candidateEvidence.map((item) => item.content)
  const sourceReferences = evidence.length
    ? evidence.map((item) => item.source_reference)
    : candidateEvidence.map((item) => item.provenance?.source_reference).filter(Boolean)
  return {
    reportId: context.report_id,
    lessonId: context.lesson_id,
    studentId: context.student_id,
    generatedAt: context.generated_at,
    promptVersion: 'prompt-2.v2.0',
    projectionVersion: 'projection-1',
    authorityStatus: 'non_authoritative',
    sourceReferences,
    title: 'Golden Runtime Class Report',
    markdown: '# Golden Runtime Class Report\n\nLearner repaired a past answer and reused irregular past forms in a personal sentence.\n\nNext: retrieve the same pattern in a new story.',
    summary: 'Learner repaired a past answer and reused irregular past forms in a meaningful personal sentence.',
    evidenceHighlights: evidenceHighlights.length
      ? evidenceHighlights
      : ['Learner repaired a past answer and reused irregular past forms in a personal sentence.'],
    grammarFocus: ['Did + base form', 'Past Simple short answers'],
    vocabulary: ['retrieval', 'went', 'drank'],
    corrections: [{
      original: 'Did you rode?',
      improved: 'Did you ride?',
      explanation: 'Use the base form after did.',
      evidenceIds: sourceEvidenceIds,
    }],
    homeworkRecommendation: 'Tell one real past story and ask two did-questions.',
    teacherInsight: null,
    teacherInsightStatus: 'omitted',
    sourceEvidenceIds,
    documentStatus: 'draft',
    contentStatus: 'validated',
    implementationStatus: 'not_proven',
  }
}

function promptThreeFixture(input) {
  const context = input.portfolio_projection_context
  const report = input.report
  return {
    patch_schema_version: 'portfolio-projection-patch.v3',
    patch_id: 'patch-synthetic-golden-runtime-v1',
    operation_key: `${context.student_id}|${input.lesson.lessonId}|${report.reportId}`,
    portfolio_id: context.portfolio_id,
    student_id: context.student_id,
    base_projection_version: context.projection_version,
    expected_projection_version: context.projection_version + 1,
    idempotency: {
      strategy: 'operation_key',
      duplicate_behavior: 'return_noop_without_reapplying_operations',
    },
    source_references: [{
      source_type: 'class_report_projection',
      source_id: report.reportId,
    }],
    operations: [
      {
        operation_id: 'op-golden-report',
        type: 'append_class_report_reference',
        target: 'class_reports',
        precondition: 'class_report.state == projection_published',
        parameters: {
          report_id: report.reportId,
          lesson_id: input.lesson.lessonId,
          class_report_state: 'projection_published',
          content_reference: `${report.reportId}#content-v1`,
          ordering_key: FIXED_TIME,
        },
        idempotent: true,
      },
      {
        operation_id: 'op-golden-vocabulary',
        type: 'merge_unique_vocabulary_item',
        target: 'vocabulary',
        parameters: {
          item: 'retrieval',
          normalized_key: 'retrieval',
          meaning: 'remembering and producing language again',
        },
        idempotent: true,
      },
    ],
    excluded_operations: [{
      type: 'create_ser_version',
      status: 'rejected',
      reason: 'Projection cannot create SER state.',
    }],
    validation: {
      authorization: 'passed',
      projection_version: 'checked',
      idempotency_key: 'checked',
      deduplication: 'checked',
      ordering: 'checked',
      history_preserved: 'checked',
      referential_integrity: 'checked',
    },
    documentStatus: 'draft',
    implementationStatus: 'not_proven',
  }
}

function promptFourFixture(input) {
  return {
    coaching_guidance_id: 'coaching-synthetic-golden-runtime-v1',
    student_id: input.lesson.studentId,
    teacher_id: input.lesson.teacherId,
    studentSnapshot: [
      'Learner repaired a Past Simple answer and reused went and drank.',
      'Independent retrieval should be checked again in a new context.',
    ],
    topTeachingPriorities: [{
      priority_id: 'priority-golden-1',
      text: 'Verify Past Simple retrieval before giving a model.',
      basis: ['ev-golden-1'],
      authority: 'recommendation_only',
    }],
    recurringErrorsToRecycle: [{
      text: 'Did + base form',
      sourceIds: ['ev-golden-1'],
    }],
    vocabularyToRecycle: ['retrieval', 'went', 'drank'],
    recommendedNextClassStrategy: 'Ask for a new real past story, wait for first-attempt retrieval, then contrast Do and Did.',
    suggestedHomeworkStrategy: 'Tell one short past story and write two did-questions.',
    teacherAlert: 'Recommendation only; Teacher Authority is required before canonical publication.',
    recommendationStatus: 'ai_proposed',
    is_pedagogical_decision: false,
    requiresHumanReview: true,
    source_references: [{
      source_type: 'ClassReportProjection',
      source_id: input.report.reportId,
    }],
    proposed_actions: [{
      action_proposal_id: 'action-golden-1',
      text: 'Golden retrieval check — Tell one real past story, ask two did-questions and retry one answer independently.',
      state: 'proposal_only',
      educational_action_created: false,
      requires_teacher_decision: true,
    }],
    domain_events_emitted: [],
    pedagogical_decision_created: false,
    educational_action_created: false,
    ser_changed: false,
    learning_journey_changed: false,
    institutional_memory_changed: false,
    documentStatus: 'draft',
    implementationStatus: 'not_proven',
  }
}

let mockedProviderRequestCount = 0
globalThis.fetch = async (_url, init = {}) => {
  mockedProviderRequestCount += 1
  const request = JSON.parse(String(init.body || '{}'))
  const system = request?.systemInstruction?.parts?.[0]?.text || ''
  const input = readPromptInput(request)
  let output
  if (system.includes('PROMPT 1')) output = promptOneFixture(input)
  else if (system.includes('PROMPT 2')) output = promptTwoFixture(input)
  else if (system.includes('PROMPT 3')) output = promptThreeFixture(input)
  else if (system.includes('PROMPT 4')) output = promptFourFixture(input)
  else throw new Error(`Unexpected network call in runtime witness: ${system.slice(0, 80)}`)

  return new Response(JSON.stringify({
    candidates: [{ content: { parts: [{ text: JSON.stringify(output) }] } }],
  }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  })
}

async function main() {
assertRuntimeWitnessEnvironment(process.env)
process.env.GOOGLE_AI_STUDIO_API_KEY = 'runtime-witness-mocked-provider'
process.env.PRIME_PIPELINE_MODEL = 'runtime-witness-deterministic'
delete process.env.FIREBASE_PROJECT_ID
delete process.env.FIREBASE_CLIENT_EMAIL
delete process.env.FIREBASE_PRIVATE_KEY

const [
  { executeSharedLearningMachine },
  { getPrismaClient },
  { mergeCanonicalLearningIntelligenceRows },
  { runG2RuntimeProof },
  { runG3RuntimeProof },
  { runG4RuntimeProof },
  { runG5RuntimeProof },
  { recordTeacherAuthorityDecision },
  { finalizeSharedLearningMachineAfterTeacherAuthority },
] = await Promise.all([
  import('../lib/learning-machine/shared-runner.ts'),
  import('../lib/prisma.ts'),
  import('../lib/canonical-dashboard-bridge.ts'),
  import('../lib/g2-runtime-proof.ts'),
  import('../lib/g3-runtime-proof.ts'),
  import('../lib/g4-runtime-proof.ts'),
  import('../lib/g5-runtime-proof.ts'),
  import('../lib/teacher-authority-decision.ts'),
  import('../lib/pipeline/run.ts'),
])

const prisma = getPrismaClient()
const teacher = await prisma.user.upsert({
  where: { email: TEACHER_EMAIL },
  update: { role: 'teacher', name: 'Golden Runtime Teacher' },
  create: {
    email: TEACHER_EMAIL,
    role: 'teacher',
    name: 'Golden Runtime Teacher',
  },
})

const transcript = {
  lessonId: LESSON_ID,
  studentEmail: STUDENT_EMAIL,
  studentId: STUDENT_ID,
  studentName: 'Synthetic Learner',
  teacherId: teacher.id,
  teacherName: 'Golden Runtime Teacher',
  program: 'English Learning — Golden Runtime Witness',
  classDate: '2026-09-25',
  transcriptId: TRANSCRIPT_ID,
  transcript: [
    'Teacher: Did you go to school yesterday?',
    'Learner: I do not... No, I did not.',
    'Teacher: Tell me one thing you did.',
    'Learner: I went to school and drank water.',
  ].join('\n'),
  source: 'google_meet',
  effectiveAt: FIXED_TIME,
  recordedAt: FIXED_TIME,
  attendanceStatus: 'attended',
  attendanceSource: 'runtime_witness_fixture',
  metadata: {
    sourceFileId: SOURCE_FILE_ID,
    sourceMimeType: 'application/vnd.google-apps.document',
    triageStatus: 'usable_transcript',
    witness: 'isolated_disposable_postgres',
  },
}

const first = await executeSharedLearningMachine({
  triggerOrigin: 'manual',
  requestedBy: teacher.id,
  transcript,
})

assert.equal(first.duplicate, false)
assert.equal(first.status, 'awaiting_teacher_authority')
assert.ok(first.validationTaskId, 'Shared machine must create an official ValidationTask')

const runBeforeApproval = await prisma.pipelineRun.findUnique({
  where: { id: first.pipelineRunId },
  include: { reviewTasks: true, transcript: true },
})
assert.ok(runBeforeApproval)
assert.equal(runBeforeApproval.executionMode, 'shared_learning_machine')
assert.equal(runBeforeApproval.resumePoint, 'awaiting_teacher_authority')
assert.equal(runBeforeApproval.authorityStatus, 'non_authoritative')
assert.equal(runBeforeApproval.completedAt, null)
assert.equal(runBeforeApproval.reviewTasks.length, 0, 'Shared runner must not expose a duplicate ReviewTask authority surface')
const classReportsBeforeApproval = await prisma.classReportProjection.findMany({
  where: { pipelineRunId: first.pipelineRunId },
})
assert.equal(classReportsBeforeApproval.length, 1)
assert.equal(classReportsBeforeApproval[0].documentStatus, 'draft')
assert.equal(classReportsBeforeApproval[0].implementationStatus, 'not_proven')

const authorityTaskBeforeApproval = await prisma.validationTask.findUnique({
  where: { id: first.validationTaskId },
})
assert.ok(authorityTaskBeforeApproval)
assert.equal(authorityTaskBeforeApproval.type, 'canonical_learning_record_authority')
assert.equal(authorityTaskBeforeApproval.entityType, 'PipelineRun')
assert.equal(authorityTaskBeforeApproval.entityId, first.pipelineRunId)
assert.equal(authorityTaskBeforeApproval.status, 'pending')
assert.ok(authorityTaskBeforeApproval.suggestedValue)
assert.ok(authorityTaskBeforeApproval.evidence && typeof authorityTaskBeforeApproval.evidence === 'object')
assert.ok(authorityTaskBeforeApproval.evidence.authorityPayloadHash)

const reviewedAt = new Date(FIXED_TIME)
const authorityDecision = await recordTeacherAuthorityDecision({
  taskId: authorityTaskBeforeApproval.id,
  reviewerId: teacher.id,
  decision: 'approved',
  decidedAt: reviewedAt,
  reason: 'Golden runtime witness: explicit isolated Teacher Intelligence authority approval.',
})
assert.equal(authorityDecision.idempotentReplay, false)
const authorityReplay = await recordTeacherAuthorityDecision({
  taskId: authorityTaskBeforeApproval.id,
  reviewerId: teacher.id,
  decision: 'approved',
  decidedAt: reviewedAt,
  reason: 'Golden runtime witness: explicit isolated Teacher Intelligence authority approval.',
})
assert.equal(authorityReplay.idempotentReplay, true)
const authorityTask = authorityDecision.task
const authorityEvents = await prisma.pipelineEvent.findMany({
  where: {
    pipelineRunId: first.pipelineRunId,
    eventType: 'TeacherAuthorityDecisionRecorded',
    aggregateId: authorityTask.id,
  },
})
assert.equal(authorityEvents.length, 1)
assert.equal(authorityEvents[0].payload.authorityPayloadHash, authorityTaskBeforeApproval.evidence.authorityPayloadHash)
assert.equal(authorityTask.reviewerId, teacher.id)
assert.equal(authorityTask.status, 'approved')
assert.equal(authorityTask.decision, 'approved')
assert.ok(authorityTask.reviewedAt)

const g2 = await runG2RuntimeProof(authorityTask.id)
assert.equal(g2.replay.idempotentReplay, true)
assert.equal(g2.atomicity.noPartialState, true)

const g3 = await runG3RuntimeProof(authorityTask.id)
assert.equal(g3.status, 'PASS')

const g4 = await runG4RuntimeProof(authorityTask.id)
assert.equal(g4.projectionStatus, 'VERIFIED')

const g5 = await runG5RuntimeProof(authorityTask.id)
assert.equal(g5.projectionStatus, 'VERIFIED')

const expiredLeaseMarker = {
  kind: 'prime_teacher_authority_finalization_lease_v1',
  token: 'synthetic-expired-finalization-lease',
  acquiredAt: '2026-11-06T03:00:00.000Z',
  expiresAt: '2026-11-06T03:10:00.000Z',
}
await prisma.pipelineRun.update({
  where: { id: first.pipelineRunId },
  data: {
    status: 'finalizing',
    currentStage: 'communication_projection',
    resumePoint: 'communication_projection',
    finalManifest: expiredLeaseMarker,
    completedAt: null,
  },
})

let staleLeaseReclaimed = false
let releaseCommunicationProjection!: () => void
let markCommunicationProjectionStarted!: () => void
const communicationProjectionStarted = new Promise<void>((resolve) => {
  markCommunicationProjectionStarted = resolve
})
const communicationProjectionRelease = new Promise<void>((resolve) => {
  releaseCommunicationProjection = resolve
})
const firstFinalizationAttempt = finalizeSharedLearningMachineAfterTeacherAuthority({
  validationTaskId: authorityTask.id,
  afterCommunicationProjection: async () => {
    const activeLeaseRun = await prisma.pipelineRun.findUniqueOrThrow({
      where: { id: first.pipelineRunId },
    })
    const activeLease = activeLeaseRun.finalManifest as Record<string, unknown> | null
    staleLeaseReclaimed = Boolean(
      activeLease
      && activeLease.kind === 'prime_teacher_authority_finalization_lease_v1'
      && activeLease.token !== expiredLeaseMarker.token,
    )
    assert.equal(staleLeaseReclaimed, true, 'An expired finalization lease must be atomically reclaimed before publication.')
    markCommunicationProjectionStarted()
    await communicationProjectionRelease
    throw new Error('Synthetic forced communication-projection failure')
  },
})
await communicationProjectionStarted

// While the first finalizer owns the conditional claim, a concurrent caller
// must observe finalizing and return duplicate without publishing a second time.
const concurrentFinalization = await finalizeSharedLearningMachineAfterTeacherAuthority({
  validationTaskId: authorityTask.id,
})
assert.equal(concurrentFinalization.status, 'finalizing')
assert.equal(concurrentFinalization.duplicate, true)
releaseCommunicationProjection()

let forcedCommunicationFailure: Error | null = null
try {
  await firstFinalizationAttempt
} catch (error) {
  forcedCommunicationFailure = error instanceof Error ? error : new Error(String(error))
}
assert.match(forcedCommunicationFailure?.message ?? '', /Synthetic forced communication-projection failure/)

const failedFinalizationRun = await prisma.pipelineRun.findUniqueOrThrow({
  where: { id: first.pipelineRunId },
})
assert.equal(failedFinalizationRun.status, 'failed')
assert.equal(failedFinalizationRun.resumePoint, 'communication_projection')
assert.equal(failedFinalizationRun.errorCode, 'TEACHER_AUTHORITY_FINALIZATION_FAILED')
const publishedClassReportCountAfterFailure = await prisma.classReportProjection.count({
  where: { pipelineRunId: first.pipelineRunId },
})
assert.equal(
  publishedClassReportCountAfterFailure,
  1,
  'The forced post-publication failure must preserve the already-published Class Report for idempotent recovery',
)

// Retry the same approved human decision after G5 is already VERIFIED. The
// finalizer must reclaim the failed communication boundary and publish once.
const finalization = await finalizeSharedLearningMachineAfterTeacherAuthority({ validationTaskId: authorityTask.id })
assert.equal(finalization.status, 'completed')
assert.equal(finalization.duplicate, false)
const finalizationReplay = await finalizeSharedLearningMachineAfterTeacherAuthority({ validationTaskId: authorityTask.id })
assert.equal(finalizationReplay.status, 'completed')
assert.equal(finalizationReplay.duplicate, true)

// Backward-compatibility recovery: older code could leave a run finalizing
// without a lease marker. Simulate that durable legacy row after the new
// lease path has completed, then prove the 35-minute stale cutoff reclaims it.
const legacyStaleUpdatedAt = new Date(Date.now() - 36 * 60 * 1000)
await prisma.$executeRaw`
  UPDATE "pipeline_runs"
  SET "status" = 'finalizing',
      "currentStage" = 'communication_projection',
      "resumePoint" = 'communication_projection',
      "finalManifest" = NULL,
      "updatedAt" = ${legacyStaleUpdatedAt}
  WHERE "id" = ${first.pipelineRunId}
`
const legacyStaleFinalization = await finalizeSharedLearningMachineAfterTeacherAuthority({
  validationTaskId: authorityTask.id,
})
assert.equal(legacyStaleFinalization.status, 'completed')
assert.equal(legacyStaleFinalization.duplicate, false)
const legacyStaleFinalizationReplay = await finalizeSharedLearningMachineAfterTeacherAuthority({
  validationTaskId: authorityTask.id,
})
assert.equal(legacyStaleFinalizationReplay.status, 'completed')
assert.equal(legacyStaleFinalizationReplay.duplicate, true)

const run = await prisma.pipelineRun.findUnique({
  where: { id: first.pipelineRunId },
  include: { reviewTasks: true, transcript: true },
})
assert.ok(run)
assert.equal(run.status, 'completed')
assert.equal(run.authorityStatus, 'teacher_authorized')
assert.ok(run.completedAt)
assert.ok(run.finalManifest)
assert.equal(run.reviewTasks.length, 0)

const canonicalRecords = await prisma.canonicalLearningRecord.findMany({
  where: { pipelineRunId: run.id },
  orderBy: { canonicalVersion: 'asc' },
})
assert.equal(canonicalRecords.length, 1)
const canonical = canonicalRecords[0]
assert.equal(canonical.teacherDecisionId, authorityTask.id)

const g3Rows = await prisma.canonicalLearningRecordVerification.findMany({
  where: { expectedCanonicalRecordId: canonical.canonicalRecordId },
})
assert.equal(g3Rows.length, 1)
assert.equal(g3Rows[0].verificationStatus, 'PASS')

const g4Rows = await prisma.canonicalLearningRecordProjection.findMany({
  where: { canonicalRecordId: canonical.canonicalRecordId, targetType: 'portfolio' },
})
assert.equal(g4Rows.length, 1)
assert.equal(g4Rows[0].projectionStatus, 'VERIFIED')

const g5Rows = await prisma.canonicalLearningIntelligenceProjection.findMany({
  where: { canonicalRecordId: canonical.canonicalRecordId, targetType: 'learning_intelligence' },
})
assert.equal(g5Rows.length, 1)
assert.equal(g5Rows[0].projectionStatus, 'VERIFIED')

const classReports = await prisma.classReportProjection.findMany({
  where: { pipelineRunId: run.id },
})
assert.equal(classReports.length, 1)
assert.equal(classReports[0].documentStatus, 'published')
assert.equal(classReports[0].implementationStatus, 'proven')

const publicationEvents = await prisma.pipelineEvent.findMany({
  where: { pipelineRunId: run.id, eventType: 'ClassReportProjectionPublished' },
})
assert.equal(publicationEvents.length, 1, 'Approved Teacher Authority must publish the Class Report exactly once')

// A wholly synthetic read-model baseline. The runtime witness must never
// borrow a real learner profile or repository Firestore export.
const baseStudent = {
  studentId: STUDENT_ID,
  studentEmail: STUDENT_EMAIL,
  currentLevel: 'CEFR A1',
  targetLevel: 'CEFR A2',
  focus: 'Retrieve Past Simple language independently in meaningful contexts.',
  vocabularyBank: [],
  grammarOverview: {
    title: 'Synthetic grammar baseline',
    summary: 'Synthetic fixture only.',
    focusPoints: [],
  },
  teacherFeedback: [],
  canonicalProjection: {
    version: 'synthetic-dashboard-projection-v1',
    currentState: {
      level: {
        value: 'CEFR A1',
        qualifier: 'Synthetic teacher-validated baseline.',
        status: 'teacher-validated',
      },
      targetLevel: {
        value: 'CEFR A2',
        qualifier: 'Synthetic teacher-validated target.',
        status: 'teacher-validated',
      },
    },
    whatChanged: null,
    priorities: [
      {
        id: 'synthetic-baseline-priority-1',
        title: 'Retrieve core language independently.',
        why: 'Synthetic baseline priority.',
        evidence: 'Synthetic fixture.',
        status: 'teacher-validated',
      },
      {
        id: 'synthetic-baseline-priority-2',
        title: 'Preserve first-attempt evidence.',
        why: 'Synthetic baseline priority.',
        evidence: 'Synthetic fixture.',
        status: 'teacher-validated',
      },
      {
        id: 'synthetic-baseline-priority-3',
        title: 'Reuse language in a new context.',
        why: 'Synthetic baseline priority.',
        evidence: 'Synthetic fixture.',
        status: 'teacher-validated',
      },
    ],
    nextAction: null,
    schedule: { status: 'not_scheduled', label: 'Synthetic fixture.' },
  },
}

const [verifiedIntelligenceRows, verifiedPortfolioRows] = await Promise.all([
  prisma.canonicalLearningIntelligenceProjection.findMany({
    where: {
      studentId: STUDENT_ID,
      targetType: 'learning_intelligence',
      projectionStatus: 'VERIFIED',
    },
    orderBy: [{ createdAt: 'asc' }, { projectionId: 'asc' }],
    select: {
      canonicalRecordId: true,
      lessonId: true,
      scopeType: true,
      projection: true,
      createdAt: true,
      verifiedAt: true,
    },
  }),
  prisma.canonicalLearningRecordProjection.findMany({
    where: {
      studentId: STUDENT_ID,
      targetType: 'portfolio',
      projectionStatus: 'VERIFIED',
    },
    select: { canonicalRecordId: true },
  }),
])

const verifiedPortfolioRecordIds = new Set(
  verifiedPortfolioRows.map((row) => row.canonicalRecordId),
)
const fullyVerifiedRows = verifiedIntelligenceRows.filter((row) =>
  verifiedPortfolioRecordIds.has(row.canonicalRecordId)
)
assert.equal(fullyVerifiedRows.length, 1)
assert.equal(fullyVerifiedRows[0].canonicalRecordId, canonical.canonicalRecordId)

const dashboardStudent = mergeCanonicalLearningIntelligenceRows(
  baseStudent,
  fullyVerifiedRows,
)
assert.equal(dashboardStudent.studentId, STUDENT_ID)
assert.equal(dashboardStudent.currentLevel, 'CEFR A1')
assert.ok(dashboardStudent.canonicalProjection.priorities.length > 0)
assert.equal(dashboardStudent.canonicalProjection.nextAction?.title, 'Golden retrieval check')
assert.equal(dashboardStudent.canonicalProjection.nextAction?.authorizationStatus, 'teacher-validated')
assert.equal(
  dashboardStudent.vocabularyBank.some((item) => item.term.toLowerCase() === 'retrieval'),
  true,
)

const countsBeforeReplay = {
  pipelineRuns: await prisma.pipelineRun.count({ where: { lessonId: LESSON_ID, studentEmail: STUDENT_EMAIL } }),
  canonical: await prisma.canonicalLearningRecord.count({ where: { pipelineRunId: run.id } }),
  g3: await prisma.canonicalLearningRecordVerification.count({ where: { expectedCanonicalRecordId: canonical.canonicalRecordId } }),
  g4: await prisma.canonicalLearningRecordProjection.count({ where: { canonicalRecordId: canonical.canonicalRecordId } }),
  g5: await prisma.canonicalLearningIntelligenceProjection.count({ where: { canonicalRecordId: canonical.canonicalRecordId } }),
  classReports: await prisma.classReportProjection.count({ where: { pipelineRunId: run.id } }),
}

const replay = await executeSharedLearningMachine({
  triggerOrigin: 'automatic',
  requestedBy: 'runtime-witness-automatic-trigger',
  transcript,
})
assert.equal(replay.pipelineRunId, run.id)
assert.equal(replay.duplicate, true)

const countsAfterReplay = {
  pipelineRuns: await prisma.pipelineRun.count({ where: { lessonId: LESSON_ID, studentEmail: STUDENT_EMAIL } }),
  canonical: await prisma.canonicalLearningRecord.count({ where: { pipelineRunId: run.id } }),
  g3: await prisma.canonicalLearningRecordVerification.count({ where: { expectedCanonicalRecordId: canonical.canonicalRecordId } }),
  g4: await prisma.canonicalLearningRecordProjection.count({ where: { canonicalRecordId: canonical.canonicalRecordId } }),
  g5: await prisma.canonicalLearningIntelligenceProjection.count({ where: { canonicalRecordId: canonical.canonicalRecordId } }),
  classReports: await prisma.classReportProjection.count({ where: { pipelineRunId: run.id } }),
}
assert.deepEqual(countsAfterReplay, countsBeforeReplay)
assert.equal(countsAfterReplay.pipelineRuns, 1)

const triggerEvents = await prisma.pipelineEvent.findMany({
  where: { pipelineRunId: run.id, eventType: 'LearningMachineTriggerReceived' },
  orderBy: { createdAt: 'asc' },
})
const triggerOrigins = triggerEvents
  .map((event) => event.payload)
  .filter((payload) => payload && typeof payload === 'object' && !Array.isArray(payload))
  .map((payload) => payload.triggerOrigin)
  .filter((origin) => typeof origin === 'string')
assert.deepEqual([...new Set(triggerOrigins)].sort(), ['automatic', 'manual'])

const promptOneArtifact = run.promptOneArtifact
const generationProvenance = promptOneArtifact && typeof promptOneArtifact === 'object'
  ? promptOneArtifact.generationProvenance
  : null
assert.ok(generationProvenance, 'The persisted Prompt 1 artifact must retain provider provenance')
assert.equal(generationProvenance.provider, 'gemini')
assert.equal(generationProvenance.model, 'runtime-witness-deterministic')
assert.equal(generationProvenance.responseStatus, 200)
assert.equal(generationProvenance.validationStatus, 'valid')

const evidence = {
  verdict: 'GOLDEN RUNTIME WITNESS PASS',
  database: 'GitHub Actions disposable PostgreSQL service',
  productionTouched: false,
  fixture: {
    type: 'synthetic_disposable_fixture',
    learnerRef: safeRef(STUDENT_ID),
    lessonRef: safeRef(LESSON_ID),
    transcriptRef: safeRef(TRANSCRIPT_ID),
    sourceRef: safeRef(SOURCE_FILE_ID),
  },
  sourceProvenance: {
    sourceKind: 'synthetic_google_docs_fixture',
    sourceRef: safeRef(SOURCE_FILE_ID),
    transcriptContentHash: safeRef(transcript.transcript),
    rawTranscriptIncluded: false,
  },
  providerProvenance: {
    provider: generationProvenance.provider,
    model: generationProvenance.model,
    promptVersion: generationProvenance.promptVersion,
    responseStatus: generationProvenance.responseStatus,
    validationStatus: generationProvenance.validationStatus,
    requestRef: safeRef(generationProvenance.requestId),
    artifactRef: safeRef(generationProvenance.artifactId),
    transport: 'in_process_mocked_fetch',
    externalProviderContacted: false,
    mockedProviderRequestCount,
  },
  pipelineRun: {
    idRef: safeRef(run.id),
    normalizedRunIdentityRef: safeRef(run.normalizedRunIdentity),
    executionMode: run.executionMode,
    machineVersion: run.machineVersion,
    machineContractVersion: run.machineContractVersion,
    status: run.status,
    resumePoint: run.resumePoint,
    authorityStatus: run.authorityStatus,
    completedAt: run.completedAt,
    finalManifestPresent: Boolean(run.finalManifest),
  },
  teacherAuthority: {
    decisionPath: 'record_teacher_authority_decision_service',
    authenticatedTeacherSession: false,
    reviewerRole: teacher.role,
    authorityScope: 'lesson_canonicalization',
    validationTaskRef: safeRef(authorityTask.id),
    status: authorityTask.status,
    decision: authorityTask.decision,
    reviewerRef: safeRef(authorityTask.reviewerId),
    reviewedAt: authorityTask.reviewedAt?.toISOString(),
    approvalHash: authorityTask.evidence.authorityPayloadHash,
  },
  traceability: {
    sourceRef: safeRef(SOURCE_FILE_ID),
    pipelineRunRef: safeRef(run.id),
    normalizedRunIdentityRef: safeRef(run.normalizedRunIdentity),
    providerRequestRef: safeRef(generationProvenance.requestId),
    promptArtifactRef: safeRef(generationProvenance.artifactId),
    teacherDecisionTaskRef: safeRef(authorityTask.id),
    canonicalRecordRef: safeRef(canonical.canonicalRecordId),
  },
  completion: {
    status: finalization.status,
    duplicateReplay: finalizationReplay.duplicate,
    finalManifestPresent: Boolean(run.finalManifest),
    classReportStatus: classReports[0].documentStatus,
    classReportImplementationStatus: classReports[0].implementationStatus,
  },
  communicationRecovery: {
    staleLeaseReclaimed,
    legacyStaleLeaseReclaimed: legacyStaleFinalization.status === 'completed' && !legacyStaleFinalization.duplicate,
    legacyStaleLeaseReplayDuplicate: legacyStaleFinalizationReplay.duplicate,
    forcedPostPublicationFailure: Boolean(forcedCommunicationFailure),
    concurrentFinalizerReturnedDuplicate: concurrentFinalization.duplicate,
    concurrentFinalizerObservedStatus: concurrentFinalization.status,
    failedRunStatus: failedFinalizationRun.status,
    failedRunResumePoint: failedFinalizationRun.resumePoint,
    publishedClassReportPreservedCount: publishedClassReportCountAfterFailure,
    recoveryStatus: finalization.status,
    idempotentReplay: finalizationReplay.duplicate,
    finalPublicationEventCount: publicationEvents.length,
  },
  canonical: {
    canonicalRecordRef: safeRef(canonical.canonicalRecordId),
    canonicalVersion: canonical.canonicalVersion,
    canonicalHash: canonical.canonicalHash,
    readBackVerification: g3Rows[0].verificationStatus,
    portfolioProjection: g4Rows[0].projectionStatus,
    learningIntelligenceProjection: g5Rows[0].projectionStatus,
  },
  learnerProducts: {
    classReportRef: safeRef(classReports[0].reportId),
    classReportStatus: classReports[0].documentStatus,
    canonicalPortfolioProjectionRef: safeRef(g4Rows[0].projectionId),
    canonicalLearningIntelligenceProjectionRef: safeRef(g5Rows[0].projectionId),
    legacyPublicationCount: publicationEvents.length,
  },
  dashboard: {
    currentLevel: dashboardStudent.currentLevel,
    priorityCount: dashboardStudent.canonicalProjection.priorities.length,
    nextActionTitle: dashboardStudent.canonicalProjection.nextAction?.title,
    nextActionAuthorizationStatus: dashboardStudent.canonicalProjection.nextAction?.authorizationStatus,
    canonicalVocabularyVisible: dashboardStudent.vocabularyBank.some((item) => item.term.toLowerCase() === 'retrieval'),
    note: 'Canonical payload contained no learner-state or priority transition, so existing teacher-validated state/priorities were correctly preserved while canonical Next Action and memory enrichment became visible.',
  },
  idempotency: {
    replayTrigger: 'automatic',
    replayReturnedDuplicate: replay.duplicate,
    samePipelineRunId: replay.pipelineRunId === run.id,
    triggerOrigins: [...new Set(triggerOrigins)].sort(),
    countsBeforeReplay,
    countsAfterReplay,
  },
}

fs.mkdirSync(path.join(process.cwd(), 'artifacts'), { recursive: true })
fs.writeFileSync(
  path.join(process.cwd(), 'artifacts', 'golden-runtime-witness.json'),
  JSON.stringify(evidence, null, 2) + '\n',
)
console.log(JSON.stringify(evidence, null, 2))
await prisma.$disconnect()
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
