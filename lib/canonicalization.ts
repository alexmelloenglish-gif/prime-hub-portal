import { createHash } from 'node:crypto'
import { Prisma } from '@prisma/client'
import { getPrismaClient } from '@/lib/prisma'
import {
  CANONICAL_LEARNING_RECORD_HASH_ALGORITHM,
  CANONICAL_LEARNING_RECORD_SCHEMA_VERSION,
  type AuthorizedCanonicalizationInput,
  type CanonicalLearningRecordHashEnvelope,
} from '@/lib/canonical-learning-record-contract'

export type CanonicalizationAuthoritySourceType = 'review_task' | 'validation_task'

export type CanonicalizationCommand = AuthorizedCanonicalizationInput & {
  authoritySourceType: CanonicalizationAuthoritySourceType
}

export type CanonicalAuthorityDraft = Omit<
  CanonicalizationCommand,
  'authoritySourceType' | 'teacherDecisionId' | 'reviewerId' | 'reviewerRole' | 'decisionTimestamp'
>

export type CanonicalizationResult = {
  canonicalRecordId: string
  canonicalVersion: number
  canonicalHash: string
  provenanceId: string
  idempotencyKey: string
  idempotentReplay: boolean
}

export class CanonicalizationError extends Error {
  constructor(
    public readonly code:
      | 'INVALID_COMMAND'
      | 'AUTHORITY_NOT_FOUND'
      | 'AUTHORITY_NOT_APPROVED'
      | 'AUTHORITY_MISMATCH'
      | 'IDEMPOTENCY_CONFLICT'
      | 'CONCURRENCY_CONFLICT'
      | 'CEFR_TRANSITION_REQUIRES_FORMAL_ASSESSMENT',
    message: string,
  ) {
    super(message)
    this.name = 'CanonicalizationError'
  }
}

function requireText(value: string | null | undefined, field: string): string {
  const normalized = value?.trim()
  if (!normalized) {
    throw new CanonicalizationError('INVALID_COMMAND', `${field} is required`)
  }
  return normalized
}

function normalizeEmail(value: string) {
  return value.trim().toLowerCase()
}

function parseDecisionTimestamp(value: string) {
  const timestamp = new Date(value)
  if (Number.isNaN(timestamp.getTime())) {
    throw new CanonicalizationError('INVALID_COMMAND', 'decisionTimestamp must be a valid ISO timestamp')
  }
  return timestamp
}

function stableNormalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map((item) => stableNormalize(item))
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([, item]) => item !== undefined)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, item]) => [key, stableNormalize(item)]),
    )
  }
  return value
}

function stableJson(value: unknown) {
  return JSON.stringify(stableNormalize(value))
}

function asJson(value: unknown): Prisma.InputJsonValue {
  return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue
}

export function canonicalAuthorityDraftFromCommand(
  input: CanonicalizationCommand,
): CanonicalAuthorityDraft {
  return {
    studentId: input.studentId,
    studentEmail: input.studentEmail?.trim().toLowerCase() || null,
    scopeType: input.scopeType,
    scopeKey: input.scopeKey,
    lessonId: input.lessonId ?? null,
    sourceReferences: input.sourceReferences,
    transcriptId: input.transcriptId ?? null,
    pipelineRunId: input.pipelineRunId ?? null,
    proposalReferences: input.proposalReferences ?? null,
    decisionType: input.decisionType,
    authorityScope: input.authorityScope,
    pedagogicalPayload: input.pedagogicalPayload,
  }
}

export function canonicalAuthorityDraftHash(
  draft: CanonicalAuthorityDraft,
) {
  return createHash('sha256').update(stableJson(draft)).digest('hex')
}

function assertValidationTaskAuthorizesExactPayload(
  suggestedValue: Prisma.JsonValue | null,
  input: CanonicalizationCommand,
) {
  if (!suggestedValue || typeof suggestedValue !== 'object' || Array.isArray(suggestedValue)) {
    throw new CanonicalizationError(
      'AUTHORITY_MISMATCH',
      'ValidationTask does not preserve the canonical authority payload that was reviewed',
    )
  }

  const expectedDraft = canonicalAuthorityDraftFromCommand(input)
  const actualHash = createHash('sha256').update(stableJson(suggestedValue)).digest('hex')
  const expectedHash = canonicalAuthorityDraftHash(expectedDraft)

  if (actualHash !== expectedHash) {
    throw new CanonicalizationError(
      'AUTHORITY_MISMATCH',
      'Canonicalization payload differs from the payload approved by the ValidationTask',
    )
  }
}

export function createCanonicalizationIdempotencyKey(
  input: Pick<CanonicalizationCommand, 'studentId' | 'teacherDecisionId' | 'scopeType' | 'scopeKey'>,
) {
  const identity = [
    'canonicalize',
    CANONICAL_LEARNING_RECORD_SCHEMA_VERSION,
    requireText(input.studentId, 'studentId'),
    requireText(input.teacherDecisionId, 'teacherDecisionId'),
    input.scopeType,
    requireText(input.scopeKey, 'scopeKey'),
  ].join('|')

  return `clr:${createHash('sha256').update(identity).digest('hex')}`
}

function buildHashEnvelope(
  input: CanonicalizationCommand,
  canonicalVersion: number,
): CanonicalLearningRecordHashEnvelope {
  return {
    schemaVersion: CANONICAL_LEARNING_RECORD_SCHEMA_VERSION,
    studentId: input.studentId,
    scopeType: input.scopeType,
    scopeKey: input.scopeKey,
    lessonId: input.lessonId ?? null,
    canonicalVersion,
    sourceReferences: input.sourceReferences,
    transcriptId: input.transcriptId ?? null,
    pipelineRunId: input.pipelineRunId ?? null,
    proposalReferences: input.proposalReferences ?? null,
    teacherDecisionId: input.teacherDecisionId,
    reviewerId: input.reviewerId,
    reviewerRole: input.reviewerRole,
    decisionType: input.decisionType,
    authorityScope: input.authorityScope,
    decisionTimestamp: input.decisionTimestamp,
    pedagogicalPayload: input.pedagogicalPayload,
  }
}

export function computeCanonicalRecordHash(
  input: CanonicalizationCommand,
  canonicalVersion: number,
) {
  const envelope = buildHashEnvelope(input, canonicalVersion)
  return createHash(CANONICAL_LEARNING_RECORD_HASH_ALGORITHM)
    .update(stableJson(envelope))
    .digest('hex')
}

function validateCommand(input: CanonicalizationCommand) {
  requireText(input.studentId, 'studentId')
  requireText(input.teacherDecisionId, 'teacherDecisionId')
  requireText(input.reviewerId, 'reviewerId')
  requireText(input.reviewerRole, 'reviewerRole')
  requireText(input.authorityScope, 'authorityScope')
  requireText(input.scopeKey, 'scopeKey')
  parseDecisionTimestamp(input.decisionTimestamp)

  if (!input.sourceReferences.length) {
    throw new CanonicalizationError('INVALID_COMMAND', 'At least one source reference is required')
  }

  for (const source of input.sourceReferences) {
    requireText(source.sourceType, 'sourceReferences.sourceType')
    requireText(source.sourceRef, 'sourceReferences.sourceRef')
  }

  if (input.scopeType === 'lesson' && !input.lessonId?.trim()) {
    throw new CanonicalizationError('INVALID_COMMAND', 'lessonId is required for lesson-scoped canonicalization')
  }
}

type ResolvedReviewerIdentity = {
  id: string
  email: string | null
  role: string
}

async function resolveReviewerIdentity(
  tx: Prisma.TransactionClient,
  reviewerRef: string,
): Promise<ResolvedReviewerIdentity | null> {
  const normalized = requireText(reviewerRef, 'reviewerId')
  const byId = await tx.user.findUnique({
    where: { id: normalized },
    select: { id: true, email: true, role: true },
  })
  if (byId) return byId

  if (normalized.includes('@')) {
    return tx.user.findUnique({
      where: { email: normalizeEmail(normalized) },
      select: { id: true, email: true, role: true },
    })
  }

  return null
}

async function assertAuthorizedReviewer(
  tx: Prisma.TransactionClient,
  input: CanonicalizationCommand,
): Promise<ResolvedReviewerIdentity> {
  const reviewer = await resolveReviewerIdentity(tx, input.reviewerId)

  if (!reviewer || !['admin', 'teacher'].includes(reviewer.role)) {
    throw new CanonicalizationError(
      'AUTHORITY_MISMATCH',
      'Canonicalization reviewer must resolve by persisted user id or email to a teacher or administrator',
    )
  }

  if (reviewer.role !== input.reviewerRole) {
    throw new CanonicalizationError(
      'AUTHORITY_MISMATCH',
      'reviewerRole does not match the persisted reviewer role',
    )
  }

  return reviewer
}

async function assertSameReviewerIdentity(
  tx: Prisma.TransactionClient,
  persistedReviewerRef: string,
  expectedReviewer: ResolvedReviewerIdentity,
) {
  const persistedReviewer = await resolveReviewerIdentity(tx, persistedReviewerRef)
  if (!persistedReviewer || persistedReviewer.id !== expectedReviewer.id) {
    throw new CanonicalizationError(
      'AUTHORITY_MISMATCH',
      'Persisted teacher decision reviewer does not match canonicalization reviewer identity',
    )
  }
}

async function assertTeacherDecision(
  tx: Prisma.TransactionClient,
  input: CanonicalizationCommand,
) {
  const reviewer = await assertAuthorizedReviewer(tx, input)
  const expectedDecisionTime = parseDecisionTimestamp(input.decisionTimestamp)

  if (input.authoritySourceType === 'review_task') {
    const task = await tx.reviewTask.findUnique({
      where: { id: input.teacherDecisionId },
    })

    if (!task) {
      throw new CanonicalizationError('AUTHORITY_NOT_FOUND', 'ReviewTask teacher decision was not found')
    }
    if (task.decision !== 'approved' || !task.reviewerId || !task.reviewedAt) {
      throw new CanonicalizationError('AUTHORITY_NOT_APPROVED', 'ReviewTask is not an approved human decision')
    }
    await assertSameReviewerIdentity(tx, task.reviewerId, reviewer)
    if (task.reviewedAt.getTime() !== expectedDecisionTime.getTime()) {
      throw new CanonicalizationError('AUTHORITY_MISMATCH', 'ReviewTask decision timestamp does not match canonicalization input')
    }
    if (input.studentEmail && normalizeEmail(task.studentEmail) !== normalizeEmail(input.studentEmail)) {
      throw new CanonicalizationError('AUTHORITY_MISMATCH', 'ReviewTask student does not match canonicalization input')
    }
    if (input.lessonId && task.lessonId !== input.lessonId) {
      throw new CanonicalizationError('AUTHORITY_MISMATCH', 'ReviewTask lesson does not match canonicalization input')
    }
    if (input.pipelineRunId && task.pipelineRunId !== input.pipelineRunId) {
      throw new CanonicalizationError('AUTHORITY_MISMATCH', 'ReviewTask pipeline run does not match canonicalization input')
    }

    // Identity review alone is insufficient pedagogical authority. The existing
    // pipeline persists this event only for the human publication decision.
    const publicationApproval = await tx.pipelineEvent.findFirst({
      where: {
        pipelineRunId: task.pipelineRunId,
        eventType: 'PublicationReviewApproved',
        aggregateId: task.id,
      },
      select: { id: true, payload: true },
    })

    if (!publicationApproval) {
      throw new CanonicalizationError(
        'AUTHORITY_NOT_APPROVED',
        'ReviewTask does not have a persisted PublicationReviewApproved authority event',
      )
    }

    const approvalPayload =
      publicationApproval.payload &&
      typeof publicationApproval.payload === 'object' &&
      !Array.isArray(publicationApproval.payload)
        ? publicationApproval.payload as Record<string, Prisma.JsonValue>
        : {}

    const approvedPayloadHash =
      typeof approvalPayload.canonicalAuthorityPayloadHash === 'string'
        ? approvalPayload.canonicalAuthorityPayloadHash
        : null

    const expectedPayloadHash = canonicalAuthorityDraftHash(
      canonicalAuthorityDraftFromCommand(input),
    )

    if (!approvedPayloadHash || approvedPayloadHash !== expectedPayloadHash) {
      throw new CanonicalizationError(
        'AUTHORITY_NOT_APPROVED',
        'PublicationReviewApproved does not bind this exact canonical authority payload',
      )
    }

    return
  }

  const task = await tx.validationTask.findUnique({
    where: { id: input.teacherDecisionId },
  })

  if (!task) {
    throw new CanonicalizationError('AUTHORITY_NOT_FOUND', 'ValidationTask teacher decision was not found')
  }
  if (
    task.type !== 'canonical_learning_record_authority' ||
    task.decision !== 'approved' ||
    task.status !== 'approved' ||
    !task.reviewerId ||
    !task.reviewedAt
  ) {
    throw new CanonicalizationError(
      'AUTHORITY_NOT_APPROVED',
      'ValidationTask is not an approved canonical-learning authority decision',
    )
  }
  await assertSameReviewerIdentity(tx, task.reviewerId, reviewer)
  assertValidationTaskAuthorizesExactPayload(task.suggestedValue, input)
  if (task.reviewedAt.getTime() !== expectedDecisionTime.getTime()) {
    throw new CanonicalizationError('AUTHORITY_MISMATCH', 'ValidationTask decision timestamp does not match canonicalization input')
  }
  if (input.studentEmail && task.studentEmail && normalizeEmail(task.studentEmail) !== normalizeEmail(input.studentEmail)) {
    throw new CanonicalizationError('AUTHORITY_MISMATCH', 'ValidationTask student does not match canonicalization input')
  }
  if (input.lessonId && task.lessonId && task.lessonId !== input.lessonId) {
    throw new CanonicalizationError('AUTHORITY_MISMATCH', 'ValidationTask lesson does not match canonicalization input')
  }
}

function canonicalLevelFromPayload(payload: unknown): string | null {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null
  const learnerStateChange = (payload as Record<string, unknown>).learnerStateChange
  if (!learnerStateChange || typeof learnerStateChange !== 'object' || Array.isArray(learnerStateChange)) return null
  const level = (learnerStateChange as Record<string, unknown>).level
  return typeof level === 'string' && level.trim() ? level.trim() : null
}

function assertFormalAssessmentCefrTransition(
  input: CanonicalizationCommand,
  previousPayload: Prisma.JsonValue | null,
) {
  const previousLevel = canonicalLevelFromPayload(previousPayload)
  const nextLevel = canonicalLevelFromPayload(input.pedagogicalPayload)
  // A first canonical CEFR assignment also needs an authorized formal assessment;
  // missing prior state is not permission to choose a level from lesson evidence.
  if (!nextLevel || (previousLevel && previousLevel.toLowerCase() === nextLevel.toLowerCase())) return

  const learnerStateChange = input.pedagogicalPayload.learnerStateChange
  const authority = learnerStateChange?.cefrTransitionAuthority
  const assessmentReference = authority?.assessmentReference?.trim()
  const hasFormalAssessmentSource = Boolean(
    assessmentReference &&
    authority?.source === 'formal_assessment' &&
    input.sourceReferences.some((source) =>
      source.sourceType.trim().toLowerCase() === 'formal_assessment' &&
      source.sourceRef.trim() === assessmentReference,
    ),
  )

  if (
    !hasFormalAssessmentSource ||
    authority?.pedagogicallyAuthorized !== true ||
    authority?.explicitProfileUpdate !== true ||
    input.decisionType === 'bounded'
  ) {
    throw new CanonicalizationError(
      'CEFR_TRANSITION_REQUIRES_FORMAL_ASSESSMENT',
      'A canonical CEFR level assignment or transition requires a source-bound formal assessment, explicit profile update, and an approved teacher decision.',
    )
  }
}

function assertIdempotentPayloadMatches(
  input: CanonicalizationCommand,
  existing: {
    canonicalVersion: number
    canonicalHash: string
    studentId: string
    scopeType: string
    scopeKey: string
    teacherDecisionId: string
  },
) {
  if (
    existing.studentId !== input.studentId ||
    existing.scopeType !== input.scopeType ||
    existing.scopeKey !== input.scopeKey ||
    existing.teacherDecisionId !== input.teacherDecisionId
  ) {
    throw new CanonicalizationError(
      'IDEMPOTENCY_CONFLICT',
      'Existing idempotency record is bound to a different authority transition',
    )
  }

  const expectedHash = computeCanonicalRecordHash(input, existing.canonicalVersion)
  if (expectedHash !== existing.canonicalHash) {
    throw new CanonicalizationError(
      'IDEMPOTENCY_CONFLICT',
      'Same teacher decision and scope were replayed with different canonical content',
    )
  }
}

async function findExistingByIdempotencyKey(
  idempotencyKey: string,
  input: CanonicalizationCommand,
): Promise<CanonicalizationResult | null> {
  const prisma = getPrismaClient()
  const existing = await prisma.canonicalizationProvenance.findUnique({
    where: { idempotencyKey },
    include: { canonicalRecord: true },
  })
  if (!existing) return null

  assertIdempotentPayloadMatches(input, {
    canonicalVersion: existing.canonicalRecord.canonicalVersion,
    canonicalHash: existing.canonicalRecord.canonicalHash,
    studentId: existing.studentId,
    scopeType: existing.scopeType,
    scopeKey: existing.scopeKey,
    teacherDecisionId: existing.teacherDecisionId,
  })

  return {
    canonicalRecordId: existing.canonicalRecordId,
    canonicalVersion: existing.canonicalRecord.canonicalVersion,
    canonicalHash: existing.canonicalRecord.canonicalHash,
    provenanceId: existing.id,
    idempotencyKey,
    idempotentReplay: true,
  }
}

function isPrismaError(error: unknown, code: string) {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === code
}

async function executeCanonicalizationTransaction(
  input: CanonicalizationCommand,
  idempotencyKey: string,
): Promise<CanonicalizationResult> {
  const prisma = getPrismaClient()

  return prisma.$transaction(
    async (tx) => {
      const existing = await tx.canonicalizationProvenance.findUnique({
        where: { idempotencyKey },
        include: { canonicalRecord: true },
      })

      if (existing) {
        assertIdempotentPayloadMatches(input, {
          canonicalVersion: existing.canonicalRecord.canonicalVersion,
          canonicalHash: existing.canonicalRecord.canonicalHash,
          studentId: existing.studentId,
          scopeType: existing.scopeType,
          scopeKey: existing.scopeKey,
          teacherDecisionId: existing.teacherDecisionId,
        })

        return {
          canonicalRecordId: existing.canonicalRecordId,
          canonicalVersion: existing.canonicalRecord.canonicalVersion,
          canonicalHash: existing.canonicalRecord.canonicalHash,
          provenanceId: existing.id,
          idempotencyKey,
          idempotentReplay: true,
        }
      }

      await assertTeacherDecision(tx, input)

      if (canonicalLevelFromPayload(input.pedagogicalPayload)) {
        const previousLongitudinal = await tx.canonicalLearningRecord.findFirst({
          where: { studentId: input.studentId, scopeType: 'longitudinal' },
          orderBy: { canonicalizedAt: 'desc' },
          select: { pedagogicalPayload: true },
        })
        assertFormalAssessmentCefrTransition(input, previousLongitudinal?.pedagogicalPayload ?? null)
      }

      const latest = await tx.canonicalLearningRecord.findFirst({
        where: {
          studentId: input.studentId,
          scopeKey: input.scopeKey,
        },
        orderBy: { canonicalVersion: 'desc' },
        select: { canonicalRecordId: true, canonicalVersion: true },
      })

      const canonicalVersion = (latest?.canonicalVersion ?? 0) + 1
      const canonicalHash = computeCanonicalRecordHash(input, canonicalVersion)
      const canonicalizedAt = new Date()

      const record = await tx.canonicalLearningRecord.create({
        data: {
          schemaVersion: CANONICAL_LEARNING_RECORD_SCHEMA_VERSION,
          studentId: input.studentId,
          studentEmail: input.studentEmail?.trim().toLowerCase() || null,
          lessonId: input.lessonId ?? null,
          scopeType: input.scopeType,
          scopeKey: input.scopeKey,
          canonicalVersion,
          canonicalHash,
          hashAlgorithm: CANONICAL_LEARNING_RECORD_HASH_ALGORITHM,
          sourceReferences: asJson(input.sourceReferences),
          sourceHash: input.sourceReferences.find((source) => source.sourceHash)?.sourceHash ?? null,
          transcriptId: input.transcriptId ?? null,
          pipelineRunId: input.pipelineRunId ?? null,
          proposalReferences: input.proposalReferences
            ? asJson(input.proposalReferences)
            : Prisma.DbNull,
          teacherDecisionId: input.teacherDecisionId,
          reviewerId: input.reviewerId,
          reviewerRole: input.reviewerRole,
          decisionType: input.decisionType,
          authorityScope: input.authorityScope,
          decisionTimestamp: parseDecisionTimestamp(input.decisionTimestamp),
          canonicalizedAt,
          pedagogicalPayload: asJson(input.pedagogicalPayload),
          supersedesRecordId: latest?.canonicalRecordId ?? null,
        },
      })

      // This create is deliberately inside the same database transaction as the
      // canonical record. Failure here rolls the record creation back.
      const provenance = await tx.canonicalizationProvenance.create({
        data: {
          idempotencyKey,
          canonicalRecordId: record.canonicalRecordId,
          studentId: input.studentId,
          scopeType: input.scopeType,
          scopeKey: input.scopeKey,
          teacherDecisionId: input.teacherDecisionId,
          authoritySourceType: input.authoritySourceType,
          reviewerId: input.reviewerId,
          decisionTimestamp: parseDecisionTimestamp(input.decisionTimestamp),
          canonicalVersion,
          canonicalHash,
          transactionStatus: 'committed',
        },
      })

      return {
        canonicalRecordId: record.canonicalRecordId,
        canonicalVersion,
        canonicalHash,
        provenanceId: provenance.id,
        idempotencyKey,
        idempotentReplay: false,
      }
    },
    {
      isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
    },
  )
}

/**
 * G2 canonicalization command.
 *
 * This function stops at committed canonical state. It deliberately does not
 * perform G3 read-back verification and does not trigger any downstream
 * projection.
 */
export async function canonicalizeLearningRecord(
  input: CanonicalizationCommand,
): Promise<CanonicalizationResult> {
  validateCommand(input)
  const idempotencyKey = createCanonicalizationIdempotencyKey(input)

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      return await executeCanonicalizationTransaction(input, idempotencyKey)
    } catch (error) {
      if (error instanceof CanonicalizationError) throw error

      if (isPrismaError(error, 'P2002')) {
        const existing = await findExistingByIdempotencyKey(idempotencyKey, input)
        if (existing) return existing
      }

      const retryable =
        isPrismaError(error, 'P2034') ||
        isPrismaError(error, 'P2002')

      if (retryable && attempt < 3) continue

      if (retryable) {
        throw new CanonicalizationError(
          'CONCURRENCY_CONFLICT',
          'Canonicalization could not acquire a conflict-free canonical version after retries',
        )
      }

      throw error
    }
  }

  throw new CanonicalizationError(
    'CONCURRENCY_CONFLICT',
    'Canonicalization retry budget exhausted',
  )
}
