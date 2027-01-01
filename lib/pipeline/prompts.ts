import type {
  ClassReportOutput,
  CoachingGuidanceOutput,
  LessonTranscriptInput,
  PortfolioPatchOutput,
  PromptOneOutput,
  PromptTwoInput,
} from './contracts'
import type { LearningNarrativeDraft, NarrativeInput } from '../narrative/contracts.ts'
import { NARRATIVE_SYSTEM_PROMPT, NARRATIVE_OUTPUT_CONTRACT } from '../narrative/prompts.ts'
import { prepareNarrativeInput, validateNarrativeDraft } from '../narrative/engine.ts'
import { generateStructuredJson, ModelGenerationError } from './model-provider'

export { ModelGenerationError } from './model-provider'

const CANONICAL_CONTRACT = `
PROMPT 1 OFFICIAL — AI LESSON EXTRACTION AND PROPOSAL — LOCKED

Você está na etapa de extração e organização de dados da aula.
Observe, extraia, organize, correlacione e proponha. Não autorize, valide, publique,
execute, comitte, preserve nem altere estado canônico.

Você NÃO pode validar Evidence, validar Learning Signals, publicar Teacher Insights,
aprovar decisões, executar ações educacionais, alterar SER, Learning Journey ou
Institutional Memory. Não declare Domain Events como ocorridos.

Cada Evidence Candidate deve possuir student_id, lesson_id, source_transcript_id,
source_span, content e provenance rastreável. Todo Learning Signal Proposal precisa
de pelo menos uma Evidence Reference. Toda Teacher Insight Proposal deve conter
is_official=false, requires_human_review=true e author_type=ai.

Presença somente pode ser utilizada quando vier de attendance_source autorizada;
nunca infira presença pelo transcript. Use null, array vazio ou proposed quando não
houver comprovação. Uma suggested_domain_transition nunca é uma transição realizada.
A saída deve ser exatamente artifact_status=draft, authority_status=non_authoritative,
implementation_status=not_proven, sem mutação canônica.
`

const PROMPT_TWO_CONTRACT = `
PROMPT 2 — CLASS REPORT GENERATION — CANONICAL / LOCKED v2.0

Você está na camada de apresentação student-facing do PRIME.
Transforme somente dados educacionais autorizados em um Class Report claro, fiel,
compreensível e auditável. O Class Report é uma projeção documental, não uma fonte
 de verdade do domínio.

Apresente como fato somente aquilo que estiver explicitamente marcado como autorizado,
validado, persistido, publicado ou fornecido como fato de domínio. Evidence Candidates,
Learning Signals propostos/detectados, Teacher Insights em draft, decisões não validadas,
ações não executadas, SER não autorizado e mudanças de Learning Journey não podem ser
apresentados como fatos oficiais.

Teacher Insight somente pode ser apresentado como oficial quando o input contiver
teacher_insight.state=InsightPublished e a confirmação canônica correspondente.
Action Steps, Homework e Practice Suggestions são recomendações student-facing; nunca
os chame de EducationalAction ou EducationalActionExecuted sem registro autorizado.
Não infira presença, progresso, mudança de nível, MaterialChange, atualização de
portfólio ou qualquer mutação de domínio. Não crie estados ou eventos.

Quando não houver dados validados, você pode apresentar 'non_authoritative_proposals.presentation_candidates'
como um bloco explicitamente marcado 'AI Draft — validation required'. Esses candidatos podem
preencher o rascunho do Class Report, mas nunca podem ser apresentados como fatos oficiais,
Teacher Insight publicado ou atualização do portfólio.

Preserve autoria, sourceReferences, reportId, lessonId, studentId, generatedAt,
promptVersion=prompt-2.v2.0, projectionVersion e authorityStatus=non_authoritative.
A saída é uma projeção idempotente e versionável.
`

function buildRequest(system: string, input: unknown, contract = CANONICAL_CONTRACT): string {
  return `${system}\n\n${contract}\n\nENTRADA JSON:\n${JSON.stringify(input)}`
}

function promptVersionForStage(stage: string): string {
  return ({
    'prompt-1': 'prompt-1.v3',
    'prompt-2': 'prompt-2.v2.0',
    'prompt-3': 'prompt-3.v3',
    'prompt-4': 'prompt-4.v1',
    'prompt-5': 'narrative-1.v1',
  } as Record<string, string>)[stage] || stage
}

async function invokeJson<T>(
  stage: string,
  system: string,
  input: unknown,
  contract = CANONICAL_CONTRACT,
  draftFallback?: T,
): Promise<T> {
  // Draft fallbacks remain available for explicit offline/test callers only.
  // Production generation always uses the configured provider pool.
  void draftFallback
  return generateStructuredJson<T>({
    stage,
    promptVersion: promptVersionForStage(stage),
    system,
    userContent: buildRequest('', input, contract),
  })
}

function fallbackPromptOne(input: LessonTranscriptInput, transcriptId: string): PromptOneOutput {
  const studentId = input.studentId || input.studentEmail
  const attendanceSource = input.attendanceSource || 'unknown'
  return {
    schema_version: 'phase-b-prompt-1.v3',
    artifact_status: 'draft',
    authority_status: 'non_authoritative',
    implementation_status: 'not_proven',
    lesson_input: {
      lesson_id: input.lessonId,
      student_id: studentId,
      student_name: input.studentName,
      teacher_id: input.teacherId,
      teacher_name: input.teacherName,
      transcript_id: transcriptId,
      program: input.program,
      class_date: input.classDate,
      effective_at: input.effectiveAt,
      recorded_at: input.recordedAt,
      attendance_status: input.attendanceStatus || 'unknown',
      attendance_source: attendanceSource,
    },
    lesson_observations: [],
    evidence_candidates: [],
    evidence_references: [],
    learning_signal_proposals: [],
    teacher_insight_proposals: [],
    presentation_candidates: {
      class_report_facts: [],
      vocabulary_candidates: [],
      grammar_focus_candidates: [],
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
      invariants_checked: [
        'INV-001: interpretations require traceable Evidence.',
        'INV-002: every Learning Signal Proposal requires an Evidence Reference.',
        'INV-012: AI recommendation does not replace human authority.',
        'INV-013: presentation is not domain truth.',
      ],
    },
  }
}

export async function runPromptOne(input: LessonTranscriptInput, transcriptId: string): Promise<PromptOneOutput> {
  return invokeJson<PromptOneOutput>(
    'prompt-1',
    'PROMPT 1 — Generate only the official Phase B B1.1 v3 non-authoritative extraction artifact. Include observations, Evidence Candidates, Evidence References, Learning Signal Proposals, Teacher Insight Proposals and presentation candidates. Never emit a canonical mutation.',
    input,
    CANONICAL_CONTRACT,
    fallbackPromptOne(input, transcriptId),
  )
}


export async function runNarrativeSynthesis(input: NarrativeInput): Promise<LearningNarrativeDraft> {
  const preparedInput = prepareNarrativeInput(input)
  const generated = await invokeJson<LearningNarrativeDraft>(
    'prompt-5',
    NARRATIVE_SYSTEM_PROMPT,
    preparedInput,
    NARRATIVE_OUTPUT_CONTRACT,
  )
  const draft: LearningNarrativeDraft = {
    ...generated,
    schemaVersion: 'learning-narrative.v1',
    studentId: preparedInput.studentId,
    currentLessonId: preparedInput.currentLesson.lessonId,
    narrativeStatus: 'draft',
    authorityStatus: 'non_authoritative',
    requiresTeacherReview: true,
  }
  const validation = validateNarrativeDraft(draft, preparedInput)
  if (!validation.passed) {
    throw new ModelGenerationError({
      stage: 'prompt-5',
      code: 'all_providers_failed',
      message: `Narrative grounding validation failed: ${validation.errors.join(' ')}`,
      promptVersion: promptVersionForStage('prompt-5'),
      startedAt: draft.generationProvenance?.startedAt || new Date().toISOString(),
      artifactId: draft.generationProvenance?.artifactId || `artifact-prompt-5-validation`,
      attempts: draft.generationProvenance?.attempts || [],
      provider: draft.generationProvenance?.provider,
      model: draft.generationProvenance?.model,
      requestId: draft.generationProvenance?.requestId,
      httpStatus: draft.generationProvenance?.responseStatus,
    })
  }
  return {
    ...draft,
    validation,
  }
}

export async function runPromptTwo(input: PromptTwoInput): Promise<ClassReportOutput> {
  const context = input.report_context
  const publishedInsight = input.published_teacher_insight
  const evidence = input.validated_evidence
  const vocabulary = input.validated_learning_content.vocabulary
  const corrections = input.validated_learning_content.corrections
  const draftCandidates = input.non_authoritative_proposals.presentation_candidates
  const draftFacts = draftCandidates?.class_report_facts || []
  const draftVocabulary = draftCandidates?.vocabulary_candidates || []
  const draftGrammar = draftCandidates?.grammar_focus_candidates || []
  const draftSummary = draftCandidates?.student_facing_summary || draftFacts.join(' ')
  const draftTeacherInsight = input.non_authoritative_proposals.teacher_insight_proposals[0]?.insight || ''
  const hasValidatedContent = Boolean(
    input.authorized_facts.length ||
    evidence.length ||
    vocabulary.length ||
    corrections.length ||
    input.validated_learning_content.grammar_focus.length
  )
  const hasDraftContent = Boolean(draftSummary || draftFacts.length || draftVocabulary.length || draftGrammar.length || draftTeacherInsight)
  const teacherInsightStatus = publishedInsight ? 'published' : draftTeacherInsight ? 'non_official_observation' : 'omitted'
  const summary = input.authorized_facts.join(' ') || (evidence.length ? 'The lesson included validated learning content.' : draftSummary || 'Class report pending authorized source records.')
  const markdown = [
    `# Class Report — ${context.class_date || 'Lesson'}`,
    '',
    '## Lesson Summary',
    `- ${summary}`,
    evidence.length ? `- ${evidence.map((item) => item.content).join(' ')}` : '- No validated Evidence was supplied for this projection.',
    hasDraftContent && !hasValidatedContent ? '## AI Draft — validation required\n\nThis draft is derived from transcript observations and is not an official teacher-validated record.' : '',
    hasDraftContent && !hasValidatedContent && draftFacts.length ? `- ${draftFacts.join(' ')}` : '',
    hasDraftContent && !hasValidatedContent && draftVocabulary.length ? `- Vocabulary candidates: ${draftVocabulary.join(', ')}` : '',
    hasDraftContent && !hasValidatedContent && draftGrammar.length ? `- Grammar candidates: ${draftGrammar.join(', ')}` : '',
    '',
    '## Action Steps',
    '- Review the authorized lesson content and practice the supplied examples.',
    publishedInsight ? '' : '## Lesson Observation\n\nThis section is based only on authorized lesson content; no published Teacher Insight was supplied.',
  ].filter(Boolean).join('\n')
  const fallback: ClassReportOutput = {
    reportId: context.report_id,
    lessonId: context.lesson_id,
    studentId: context.student_id,
    generatedAt: context.generated_at,
    promptVersion: 'prompt-2.v2.0',
    projectionVersion: 'projection-1',
    authorityStatus: 'non_authoritative',
    sourceReferences: [...evidence.map((item) => item.source_reference), ...corrections.flatMap((item) => item.evidence_ids)],
    title: 'Class Report',
    markdown,
    summary,
    evidenceHighlights: evidence.length ? evidence.map((item) => item.content) : draftFacts,
    grammarFocus: input.validated_learning_content.grammar_focus.length ? input.validated_learning_content.grammar_focus : draftGrammar,
    vocabulary: vocabulary.length ? vocabulary.map((item) => item.item) : draftVocabulary,
    corrections: corrections.map((item) => ({ original: item.original, improved: item.improved, explanation: item.explanation, evidenceIds: item.evidence_ids })),
    homeworkRecommendation: 'Review the authorized lesson content and practice the supplied examples.',
    teacherInsight: publishedInsight?.text || (draftTeacherInsight || null),
    teacherInsightStatus,
    sourceEvidenceIds: evidence.map((item) => item.evidence_id),
    documentStatus: 'draft',
    contentStatus: hasValidatedContent ? 'validated' : 'draft',
    implementationStatus: 'not_proven',
  }
  const generated = await invokeJson<ClassReportOutput>(
    'prompt-2',
    'PROMPT 2 — Produce only the student-facing Class Report projection. Respect source_status and never elevate proposal authority.',
    input,
    PROMPT_TWO_CONTRACT,
    fallback,
  )
  // Defensive normalization: the model sometimes returns a nested
  // report_metadata / ai_draft_validation_required shape instead of the
  // flat camelCase ClassReportOutput contract. Map aliases back onto the
  // contract (without weakening the quality gate downstream) so required
  // persistence fields (generatedAt, promptVersion, ...) are present.
  const raw = generated as unknown as Record<string, unknown>
  const meta = (raw.report_metadata && typeof raw.report_metadata === 'object' && !Array.isArray(raw.report_metadata)
    ? raw.report_metadata
    : {}) as Record<string, unknown>
  const draft = (raw.ai_draft_validation_required && typeof raw.ai_draft_validation_required === 'object' && !Array.isArray(raw.ai_draft_validation_required)
    ? raw.ai_draft_validation_required
    : {}) as Record<string, unknown>
  const studentDraft = (draft.student_presentation_draft && typeof draft.student_presentation_draft === 'object' && !Array.isArray(draft.student_presentation_draft)
    ? draft.student_presentation_draft
    : {}) as Record<string, unknown>
  const asString = (value: unknown): string | undefined => (typeof value === 'string' && value.length ? value : undefined)
  const asStringArray = (value: unknown): string[] | undefined =>
    Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : undefined
  const referencedCandidates = Array.isArray(draft.evidence_candidates_referenced) ? draft.evidence_candidates_referenced : []
  const referencedIds = referencedCandidates
    .map((item) => (item && typeof item === 'object' ? asString((item as Record<string, unknown>).candidate_id) : undefined))
    .filter((item): item is string => Boolean(item))
  const referencedExcerpts = referencedCandidates
    .map((item) => (item && typeof item === 'object' ? asString((item as Record<string, unknown>).excerpt) : undefined))
    .filter((item): item is string => Boolean(item))
  // The model also nests substantive draft content under
  // ai_draft_validation_required.presentation_proposals[].content_draft and
  // ai_draft_validation_required.presentation_candidates[].content_draft (alias drift
  // observed in the 06:37Z cycle) and
  // unverified_evidence_snippets[] ({candidate_id, quote, source_reference}).
  // Map those onto summary/evidenceHighlights/sourceEvidenceIds so the
  // (unchanged) quality gate can verify real, traceable content instead of
  // the placeholder fallback.
  const presentationProposals = [
    ...(Array.isArray(draft.presentation_proposals) ? draft.presentation_proposals : []),
    ...(Array.isArray(draft.presentation_candidates) ? draft.presentation_candidates : []),
  ]
  const proposalDraftText = presentationProposals
    .map((item) => (item && typeof item === 'object' ? asString((item as Record<string, unknown>).content_draft) : undefined))
    .filter((item): item is string => Boolean(item))
    .join(' ')
  const evidenceSnippets = Array.isArray(draft.unverified_evidence_snippets) ? draft.unverified_evidence_snippets : []
  const snippetIds = evidenceSnippets
    .map((item) => (item && typeof item === 'object' ? asString((item as Record<string, unknown>).candidate_id) : undefined))
    .filter((item): item is string => Boolean(item))
  const snippetQuotes = evidenceSnippets
    .map((item) => (item && typeof item === 'object' ? asString((item as Record<string, unknown>).quote) : undefined))
    .filter((item): item is string => Boolean(item))
  const snippetRefs = evidenceSnippets
    .map((item) => (item && typeof item === 'object' ? asString((item as Record<string, unknown>).source_reference) : undefined))
    .filter((item): item is string => Boolean(item))
  const metaRefs = Array.isArray(meta.source_references)
    ? meta.source_references
      .map((item) => (item && typeof item === 'object' ? asString((item as Record<string, unknown>).reference_id) : undefined))
      .filter((item): item is string => Boolean(item))
    : []
  const isPlaceholderText = (value: string | undefined): boolean =>
    !value || /class report pending authorized source records/i.test(value)
  const modelSummary = asString(raw.summary)
  const summaryText = !isPlaceholderText(modelSummary)
    ? (modelSummary as string)
    : proposalDraftText || asString(studentDraft.content) || (modelSummary as string) || fallback.summary
  const modelMarkdown = asString(raw.markdown)
  const markdownText = !isPlaceholderText(modelMarkdown)
    ? (modelMarkdown as string)
    : proposalDraftText
      ? [`# Class Report — ${context.class_date || 'Lesson'}`, '', '## Lesson Summary', `- ${proposalDraftText}`, ...(snippetQuotes.length ? ['', '## Evidence Highlights', ...snippetQuotes.map((quote) => `- ${quote}`)] : []), '', '## Action Steps', '- Review the authorized lesson content and practice the supplied examples.'].join('\n')
      : (modelMarkdown as string) || fallback.markdown
  const metaGeneratedAt = asString(meta.generated_at)
  const parsedGeneratedAt = metaGeneratedAt && !Number.isNaN(Date.parse(metaGeneratedAt)) ? metaGeneratedAt : undefined
  const normalized: ClassReportOutput = {
    ...fallback,
    ...generated,
    reportId: asString(raw.reportId) || asString(meta.report_id) || fallback.reportId,
    lessonId: asString(raw.lessonId) || asString(meta.lesson_id) || fallback.lessonId,
    studentId: asString(raw.studentId) || asString(meta.student_id) || fallback.studentId,
    generatedAt: asString(raw.generatedAt) && !Number.isNaN(Date.parse(asString(raw.generatedAt) as string))
      ? (asString(raw.generatedAt) as string)
      : parsedGeneratedAt || fallback.generatedAt,
    promptVersion: 'prompt-2.v2.0',
    projectionVersion: asString(raw.projectionVersion) || asString(meta.projection_version) || fallback.projectionVersion,
    sourceReferences: asStringArray(raw.sourceReferences)?.length
      ? (asStringArray(raw.sourceReferences) as string[])
      : snippetRefs.length
        ? snippetRefs
        : metaRefs.length
          ? metaRefs
          : fallback.sourceReferences,
    title: asString(raw.title) || fallback.title,
    markdown: markdownText,
    summary: summaryText,
    evidenceHighlights:
      asStringArray(raw.evidenceHighlights)?.length
        ? (asStringArray(raw.evidenceHighlights) as string[])
        : referencedExcerpts.length
          ? referencedExcerpts
          : snippetQuotes.length
            ? snippetQuotes
            : fallback.evidenceHighlights,
    grammarFocus: asStringArray(raw.grammarFocus) || fallback.grammarFocus,
    vocabulary: asStringArray(raw.vocabulary) || fallback.vocabulary,
    corrections: Array.isArray(raw.corrections) ? (raw.corrections as ClassReportOutput['corrections']) : fallback.corrections,
    teacherInsight: typeof raw.teacherInsight === 'string' || raw.teacherInsight === null ? (raw.teacherInsight as string | null) : fallback.teacherInsight,
    teacherInsightStatus: (raw.teacherInsightStatus as ClassReportOutput['teacherInsightStatus']) || fallback.teacherInsightStatus,
    sourceEvidenceIds:
      asStringArray(raw.sourceEvidenceIds)?.length
        ? (asStringArray(raw.sourceEvidenceIds) as string[])
        : referencedIds.length
          ? referencedIds
          : snippetIds.length
            ? snippetIds
            : fallback.sourceEvidenceIds,
    generationStatus: generated.generationStatus,
    generationProvenance: generated.generationProvenance,
  }
  return {
    ...normalized,
    authorityStatus: 'non_authoritative',
    documentStatus: 'draft',
    contentStatus: hasValidatedContent ? 'validated' : 'draft',
    implementationStatus: 'not_proven',
  }
}

const PROMPT_THREE_CONTRACT = `
PROMPT 3 — LEARNING PORTFOLIO PROJECTION — CANONICAL / LOCKED v3

Você está operando exclusivamente na camada de projeção do Learning Portfolio.
Transforme registros autorizados em operações idempotentes de atualização de uma
read model/projection. O Learning Portfolio não é fonte de verdade do domínio.

Não crie, valide, publique, execute ou altere Evidence, Learning Signals, Teacher
Insights, Pedagogical Decisions, Educational Actions, SER, Learning Journey,
Institutional Memory, Domain Events ou estados oficiais. Não trate o texto do
Class Report como fonte de verdade.

Uma LessonCompleted não prova presença. Só projete presença quando houver registro
de attendance explicitamente autorizado. Teacher Insight só pode alimentar uma
síntese oficial quando state=InsightPublished. Não modifique versões anteriores,
não sobrescreva histórico e não assuma que o patch foi aplicado.

Cada operação deve ter operation_id, target, source autorizada, justificativa/precondition
e idempotent=true. Use patch_schema_version=portfolio-projection-patch.v3,
operation_key, base_projection_version e expected_projection_version. Se uma operação
não tiver autoridade suficiente, inclua-a em excluded_operations com status=rejected.
A aplicação efetiva será realizada por serviço determinístico com controle de versão,
idempotência, deduplicação, ordenação, preservação histórica e integridade referencial.
`

export async function runPromptThree(input: {
  lesson: LessonTranscriptInput
  report: ClassReportOutput
  promptOne: PromptOneOutput
  portfolio_projection_context: { portfolio_id: string; student_id: string; projection_version: number; last_applied_source_event_id?: string; requested_by: string }
  authorized_source_records: Record<string, unknown>
}): Promise<PortfolioPatchOutput> {
  const context = input.portfolio_projection_context
  const operationKey = `${context.student_id}|${input.lesson.lessonId}|${input.report.reportId}`
  const sourceReferences = [
    { source_type: 'class_report_projection', source_id: input.report.reportId },
    ...(input.authorized_source_records.attendance ? [{ source_type: 'attendance_record', source_id: String((input.authorized_source_records.attendance as { source?: string }).source || '') }] : []),
  ].filter((item) => item.source_id)
  const fallback: PortfolioPatchOutput = {
    patch_schema_version: 'portfolio-projection-patch.v3',
    patch_id: `patch-${operationKey.split('|').join('-')}-v1`,
    operation_key: operationKey,
    portfolio_id: context.portfolio_id,
    student_id: context.student_id,
    base_projection_version: context.projection_version,
    expected_projection_version: context.projection_version + 1,
    idempotency: { strategy: 'operation_key', duplicate_behavior: 'return_noop_without_reapplying_operations' },
    source_references: sourceReferences,
    operations: [{
      operation_id: 'op-class-report',
      type: 'append_class_report_reference',
      target: 'class_reports',
      precondition: 'class_report.state == projection_published',
      parameters: { report_id: input.report.reportId, lesson_id: input.lesson.lessonId, class_report_state: input.report.documentStatus === 'published' ? 'projection_published' : 'projection_draft', content_reference: `${input.report.reportId}#content-v1`, ordering_key: input.lesson.effectiveAt || input.lesson.classDate || new Date().toISOString() },
      idempotent: true,
    }],
    excluded_operations: [
      { type: 'create_ser_version', status: 'rejected', reason: 'Prompt 3 não possui autoridade para criar ou publicar SER.' },
      { type: 'update_learning_journey', status: 'rejected', reason: 'Learning Journey pertence ao domínio e não pode ser alterada pela projeção.' },
      { type: 'create_pedagogical_decision', status: 'rejected', reason: 'Nenhuma decisão pedagógica pode ser criada pela projeção.' },
      { type: 'execute_educational_action', status: 'rejected', reason: 'Prompt 3 não executa Educational Actions.' },
    ],
    validation: { authorization: 'passed', projection_version: 'checked', idempotency_key: 'checked', deduplication: 'checked', ordering: 'checked', history_preserved: 'checked', referential_integrity: 'checked' },
    documentStatus: 'draft',
    implementationStatus: 'not_proven',
  }
  return invokeJson<PortfolioPatchOutput>(
    'prompt-3',
    'PROMPT 3 — Produce only an idempotent PortfolioProjectionPatch v3 from authorized projection inputs.',
    input,
    PROMPT_THREE_CONTRACT,
    fallback,
  )
}

const PROMPT_FOUR_CONTRACT = `
PROMPT 4 — PEDAGOGICAL COACHING & RECOMMENDATION — CANONICAL / LOCKED

Produza somente orientação interna para consideração de um professor autorizado.
A saída é uma AI Coaching Recommendation, não uma Pedagogical Decision, Educational
Action, SER, Learning Journey ou Institutional Memory update.

Use exclusivamente Evidence com estado EvidencePersisted, Learning Signals com
estado LearningSignalValidated e validação autorizada, Teacher Insight com estado
InsightPublished e validation_event_id correspondente, além de projeções e Class
Reports fornecidos como contexto. Não infira presença, progresso oficial, mudança de
nível, MaterialChange, diagnóstico definitivo ou aceitação humana.

Não crie, aprove, execute ou declare decisões, ações, eventos de domínio ou mudanças
de domínio. Não trate o portfólio ou o texto narrativo do Class Report como fonte de
verdade. Toda prioridade deve possuir basis rastreável e authority=recommendation_only.
Toda ação deve permanecer proposal_only, educational_action_created=false e
requires_teacher_decision=true. Mantenha recommendation_status=ai_proposed,
is_pedagogical_decision=false, requires_human_review=true, domain_events_emitted=[]
e documentStatus/implementationStatus independentes. Se os dados forem insuficientes,
reduza a força da recomendação ou omita-a.
`

export async function runPromptFour(input: {
  lesson: LessonTranscriptInput
  report: ClassReportOutput
  promptOne: PromptOneOutput
  portfolio_projection?: Record<string, unknown>
  validated_evidence?: Array<Record<string, unknown>>
  validated_learning_signals?: Array<Record<string, unknown>>
  published_teacher_insight?: Record<string, unknown> | null
  class_report_reference?: Record<string, unknown>
}): Promise<CoachingGuidanceOutput> {
  const evidence = input.validated_evidence || []
  const signals = input.validated_learning_signals || []
  const insight = input.published_teacher_insight
  const sourceReferences = [
    { source_type: 'ClassReportProjection' as const, source_id: input.report.reportId },
    ...evidence.flatMap((item) => typeof item.evidence_id === 'string' ? [{ source_type: 'Evidence' as const, source_id: item.evidence_id }] : []),
    ...signals.flatMap((item) => typeof item.signal_id === 'string' ? [{ source_type: 'LearningSignal' as const, source_id: item.signal_id }] : []),
    ...(insight && typeof insight.insight_id === 'string' ? [{ source_type: 'TeacherInsight' as const, source_id: insight.insight_id }] : []),
  ]
  const priorities = signals.filter((item) => item.state === 'LearningSignalValidated').slice(0, 4).map((item, index) => ({
    priority_id: `priority-${String(index + 1).padStart(3, '0')}`,
    text: String(item.text || item.signal || 'Verify this pattern across subsequent lessons.'),
    basis: Array.isArray(item.evidence_reference_ids) ? item.evidence_reference_ids.filter((id): id is string => typeof id === 'string') : [],
    authority: 'recommendation_only' as const,
  }))
  const fallback: CoachingGuidanceOutput = {
    coaching_guidance_id: `coaching-${input.lesson.lessonId}-v1`,
    student_id: input.lesson.studentId || input.lesson.studentEmail,
    teacher_id: input.lesson.teacherId,
    studentSnapshot: [input.report.summary, 'Continue observing whether the identified patterns recur across subsequent lessons.'],
    topTeachingPriorities: priorities,
    recurringErrorsToRecycle: [],
    vocabularyToRecycle: input.report.vocabulary,
    recommendedNextClassStrategy: priorities.length ? 'Consider a short contextual retrieval activity based on the validated learning signals.' : 'Consider reviewing the available evidence with the teacher before selecting a next-class strategy.',
    suggestedHomeworkStrategy: priorities.length ? 'Consider a short practice task that reuses the validated target in a new context.' : undefined,
    teacherAlert: 'This is an AI recommendation only. Verify the pattern with the teacher; no decision or action has been created.',
    recommendationStatus: 'ai_proposed',
    is_pedagogical_decision: false,
    requiresHumanReview: true,
    source_references: sourceReferences,
    proposed_actions: [{ action_proposal_id: `action-proposal-${input.lesson.lessonId}`, text: 'Consider a contextual learning activity in a future lesson.', state: 'proposal_only', educational_action_created: false, requires_teacher_decision: true }],
    domain_events_emitted: [],
    pedagogical_decision_created: false,
    educational_action_created: false,
    ser_changed: false,
    learning_journey_changed: false,
    institutional_memory_changed: false,
    documentStatus: 'draft',
    implementationStatus: 'not_proven',
  }
  return invokeJson<CoachingGuidanceOutput>(
    'prompt-4',
    'PROMPT 4 — Produce only an internal, non-binding AI coaching recommendation.',
    input,
    PROMPT_FOUR_CONTRACT,
    fallback,
  )
}
