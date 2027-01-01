import { createHash } from 'node:crypto'
import type { Session } from 'next-auth'
import { getPrismaClient } from '@/lib/prisma'
import {
  accountIdentityFromSession,
  resolveAuthorizedLearnerRelation,
  type LearnerAccountResolution,
} from '@/lib/learner-account-resolution'
import { CANONICAL_LEARNING_INTELLIGENCE_PROJECTION_VERSION } from '@/lib/canonical-learning-intelligence-projection'

export const G6_DASHBOARD_CONSUMER_VERSION = 'g6-dashboard-consumer-v1'

type JsonObject = Record<string, unknown>

type G6PresentationPayload = {
  currentState: {
    level: string | null
    targetLevel: string | null
    learningFocus: string | null
  }
  priorities: string[]
  teacherInsight: string | null
  learningSignals: string[]
  validatedEvidence: string[]
  evidenceBoundaries: string[]
  nextAction: string | null
  nextVerification: string | null
  vocabulary: Array<{ term: string; meaning: string | null }>
  grammarCorrections: Array<{ item: string; correction: string | null }>
}

export type G6DashboardConsumerProjection = {
  version: typeof G6_DASHBOARD_CONSUMER_VERSION
  status: 'VERIFIED'
  learnerId: string
  learnerName: null
  learnerEmail: null
  accountContactEmail: null
  guardianName: null
  guardianEmail: null
  accountLearnerRelation: {
    relationId: string
    relationStatus: 'AUTHORIZED'
    relationType: 'LEARNER_SELF' | 'AUTHORIZED_ACCESS' | 'OTHER_AUTHORIZED'
    sourceType: string
    sourceReference: string
    authorizationHash: string | null
    authorizedBy: string
    authorizedAt: string
  }
  canonical: {
    canonicalRecordId: string
    canonicalVersion: number
    canonicalHash: string
    teacherDecisionId: string
    authorityScope: string
    sourceReferences: unknown
  }
  upstream: {
    projectionId: string
    projectionKey: string
    projectionHash: string
    projectionVersion: string
    projectionStatus: 'VERIFIED'
    g3VerificationId: string
    verifiedAt: string
  }
  payload: G6PresentationPayload
  consumerProjectionHash: string
}

export type G6DashboardConsumerChoice = {
  studentId: string
  relationType: 'LEARNER_SELF' | 'AUTHORIZED_ACCESS' | 'OTHER_AUTHORIZED'
}

export type G6DashboardConsumerResult =
  | {
      status: 'VERIFIED'
      accountLearnerResolution: Extract<LearnerAccountResolution, { status: 'AUTHORIZED' }>
      projection: G6DashboardConsumerProjection
    }
  | {
      status: 'ABSENT' | 'NOT_OBSERVABLE'
      accountLearnerResolution: LearnerAccountResolution
      reason: string
      choices?: G6DashboardConsumerChoice[]
    }

function asObject(value: unknown): JsonObject | null {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as JsonObject
    : null
}

function text(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

function stableNormalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stableNormalize)
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as JsonObject)
        .filter(([, item]) => item !== undefined)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, item]) => [key, stableNormalize(item)]),
    )
  }
  return value
}

function hashEnvelope(value: unknown) {
  return createHash('sha256').update(JSON.stringify(stableNormalize(value))).digest('hex')
}

function textList(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value.map((item) => {
    if (typeof item === 'string') return text(item)
    const entry = asObject(item)
    return text(entry?.statement) ?? text(entry?.text)
  }).filter((item): item is string => Boolean(item))
}

function buildPresentationPayload(value: unknown): G6PresentationPayload {
  const projection = asObject(value) ?? {}
  const state = asObject(projection.currentState) ?? {}
  const priorityChange = asObject(projection.priorities) ?? {}
  const teacherInsight = asObject(projection.teacherInsight)
  const nextAction = asObject(projection.nextAction)
  const vocabulary = Array.isArray(projection.vocabulary) ? projection.vocabulary : []
  const grammarCorrections = Array.isArray(projection.grammarCorrections) ? projection.grammarCorrections : []

  return {
    currentState: {
      level: text(state.level),
      targetLevel: text(state.targetLevel),
      learningFocus: text(state.learningFocus),
    },
    priorities: textList(priorityChange.priorities),
    teacherInsight: text(teacherInsight?.statement),
    learningSignals: textList(projection.learningSignals),
    validatedEvidence: textList(projection.validatedEvidence),
    evidenceBoundaries: textList(projection.evidenceBoundaries),
    nextAction: text(nextAction?.text),
    nextVerification: text(projection.nextVerification),
    vocabulary: vocabulary.map((item) => {
      const entry = asObject(item)
      return { term: text(entry?.term) ?? '', meaning: text(entry?.meaning) }
    }).filter((item) => item.term),
    grammarCorrections: grammarCorrections.map((item) => {
      const entry = asObject(item)
      return { item: text(entry?.item) ?? '', correction: text(entry?.correction) }
    }).filter((item) => item.item),
  }
}

function unresolved(
  accountLearnerResolution: LearnerAccountResolution,
  reason: string,
  choices?: G6DashboardConsumerChoice[],
): G6DashboardConsumerResult {
  return {
    status: accountLearnerResolution.status === 'ABSENT' ? 'ABSENT' : 'NOT_OBSERVABLE',
    accountLearnerResolution,
    reason,
    ...(choices?.length ? { choices } : {}),
  }
}

/**
 * Read-only G6 consumer projection.
 *
 * The authenticated account is resolved through AccountLearnerRelation. The
 * pedagogical source is the latest VERIFIED G5 projection for that studentId.
 * This function does not write a consumer row, create a relation, or fall back
 * to email, snapshots, Class Reports, Portfolio, or legacy Learning Intelligence.
 */
export async function resolveG6DashboardConsumer(
  user: Session['user'] | null | undefined,
  requestedStudentId?: string | null,
): Promise<G6DashboardConsumerResult> {
  const account = accountIdentityFromSession(user)
  if (!account) {
    const missing: LearnerAccountResolution = {
      status: 'NOT_OBSERVABLE',
      account: {
        accountId: '',
        accountEmail: null,
        role: typeof user?.role === 'string' ? user.role : 'student',
      },
      studentId: null,
      relation: null,
      reason: 'ACCOUNT_ID_MISSING',
    }
    return unresolved(missing, 'AUTHENTICATED_ACCOUNT_ID_NOT_AVAILABLE')
  }

  const accountLearnerResolution = await resolveAuthorizedLearnerRelation({
    account,
    requestedStudentId,
  })
  if (accountLearnerResolution.status !== 'AUTHORIZED') {
    if (
      accountLearnerResolution.status === 'NOT_OBSERVABLE' &&
      accountLearnerResolution.reason === 'AMBIGUOUS_RELATION'
    ) {
      try {
        const prisma = getPrismaClient()
        const now = new Date()
        const choices = await prisma.accountLearnerRelation.findMany({
          where: {
            userId: account.accountId,
            status: 'ACTIVE',
            AND: [
              { OR: [{ validFrom: null }, { validFrom: { lte: now } }] },
              { OR: [{ validUntil: null }, { validUntil: { gte: now } }] },
            ],
          },
          orderBy: [{ authorizedAt: 'desc' }, { studentId: 'asc' }],
          select: { studentId: true, relationType: true },
        })
        return unresolved(
          accountLearnerResolution,
          accountLearnerResolution.reason,
          choices.map((choice) => ({
            studentId: choice.studentId,
            relationType: choice.relationType as G6DashboardConsumerChoice['relationType'],
          })),
        )
      } catch {
        return unresolved(accountLearnerResolution, accountLearnerResolution.reason)
      }
    }
    return unresolved(accountLearnerResolution, accountLearnerResolution.reason)
  }

  try {
    const prisma = getPrismaClient()
    const upstream = await prisma.canonicalLearningIntelligenceProjection.findFirst({
      where: {
        studentId: accountLearnerResolution.studentId,
        targetType: 'learning_intelligence',
        projectionVersion: CANONICAL_LEARNING_INTELLIGENCE_PROJECTION_VERSION,
        projectionStatus: 'VERIFIED',
        verifiedAt: { not: null },
      },
      orderBy: [{ verifiedAt: 'desc' }, { createdAt: 'desc' }, { projectionId: 'desc' }],
    })
    if (!upstream) {
      return unresolved(accountLearnerResolution, 'VERIFIED_G5_PROJECTION_NOT_FOUND')
    }

    const [canonical, g3] = await Promise.all([
      prisma.canonicalLearningRecord.findUnique({
        where: { canonicalRecordId: upstream.canonicalRecordId },
        select: {
          canonicalRecordId: true,
          studentId: true,
          canonicalVersion: true,
          canonicalHash: true,
          teacherDecisionId: true,
          authorityScope: true,
        },
      }),
      prisma.canonicalLearningRecordVerification.findUnique({
        where: { id: upstream.g3VerificationId },
        select: {
          id: true,
          expectedCanonicalRecordId: true,
          expectedCanonicalVersion: true,
          expectedCanonicalHash: true,
          verificationStatus: true,
        },
      }),
    ])

    if (
      !canonical ||
      canonical.studentId !== accountLearnerResolution.studentId ||
      canonical.canonicalRecordId !== upstream.canonicalRecordId ||
      canonical.canonicalVersion !== upstream.canonicalVersion ||
      canonical.canonicalHash !== upstream.canonicalHash ||
      canonical.teacherDecisionId !== upstream.teacherDecisionId ||
      canonical.authorityScope !== upstream.authorityScope ||
      !g3 ||
      g3.verificationStatus !== 'PASS' ||
      g3.expectedCanonicalRecordId !== canonical.canonicalRecordId ||
      g3.expectedCanonicalVersion !== canonical.canonicalVersion ||
      g3.expectedCanonicalHash !== canonical.canonicalHash
    ) {
      return unresolved(accountLearnerResolution, 'G5_CANONICAL_OR_G3_LINEAGE_MISMATCH')
    }

    const expectedG5Hash = hashEnvelope({
      canonicalRecordId: upstream.canonicalRecordId,
      canonicalVersion: upstream.canonicalVersion,
      canonicalHash: upstream.canonicalHash,
      targetType: upstream.targetType,
      projectionVersion: upstream.projectionVersion,
      teacherDecisionId: upstream.teacherDecisionId,
      validationTaskId: upstream.validationTaskId,
      teacherDecisionPackageId: upstream.teacherDecisionPackageId,
      authorityScope: upstream.authorityScope,
      sourceReferences: upstream.sourceReferences,
      g3VerificationId: upstream.g3VerificationId,
      projection: upstream.projection,
    })
    if (expectedG5Hash !== upstream.projectionHash) {
      return unresolved(accountLearnerResolution, 'G5_PROJECTION_HASH_MISMATCH')
    }

    const payload = buildPresentationPayload(upstream.projection)
    const relation = accountLearnerResolution.relation
    const relationLineage = {
      relationId: relation.relationId,
      relationStatus: 'AUTHORIZED' as const,
      relationType: relation.relationType,
      sourceType: relation.sourceType,
      sourceReference: relation.sourceReference,
      authorizationHash: relation.authorizationHash,
      authorizedBy: relation.authorizedBy,
      authorizedAt: relation.authorizedAt,
    }
    const canonicalLineage = {
      canonicalRecordId: canonical.canonicalRecordId,
      canonicalVersion: canonical.canonicalVersion,
      canonicalHash: canonical.canonicalHash,
      teacherDecisionId: canonical.teacherDecisionId,
      authorityScope: canonical.authorityScope,
      sourceReferences: upstream.sourceReferences,
    }
    const upstreamLineage = {
      projectionId: upstream.projectionId,
      projectionKey: upstream.projectionKey,
      projectionHash: upstream.projectionHash,
      projectionVersion: upstream.projectionVersion,
      projectionStatus: 'VERIFIED' as const,
      g3VerificationId: upstream.g3VerificationId,
      verifiedAt: upstream.verifiedAt!.toISOString(),
    }
    const consumerProjectionHash = hashEnvelope({
      version: G6_DASHBOARD_CONSUMER_VERSION,
      accountId: account.accountId,
      accountLearnerRelation: relationLineage,
      learnerId: accountLearnerResolution.studentId,
      canonical: canonicalLineage,
      upstream: upstreamLineage,
      payload,
      learnerEmail: null,
      accountContactEmail: null,
      guardianName: null,
      guardianEmail: null,
    })

    return {
      status: 'VERIFIED',
      accountLearnerResolution,
      projection: {
        version: G6_DASHBOARD_CONSUMER_VERSION,
        status: 'VERIFIED',
        learnerId: accountLearnerResolution.studentId,
        learnerName: null,
        learnerEmail: null,
        accountContactEmail: null,
        guardianName: null,
        guardianEmail: null,
        accountLearnerRelation: relationLineage,
        canonical: canonicalLineage,
        upstream: upstreamLineage,
        payload,
        consumerProjectionHash,
      },
    }
  } catch (error) {
    console.warn('[g6-dashboard-consumer] Read-only G6 resolution unavailable', {
      errorName: error instanceof Error ? error.name : 'UnknownError',
    })
    return unresolved(accountLearnerResolution, 'G6_CONSUMER_SOURCE_UNAVAILABLE')
  }
}
