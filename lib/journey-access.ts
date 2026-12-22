import type { Session } from 'next-auth'
import {
  accountIdentityFromSession,
  resolveAuthorizedLearnerRelation,
  type AuthorizedAccountLearnerRelation,
} from '@/lib/learner-account-resolution'

export type AllowedLearnerRelationType = AuthorizedAccountLearnerRelation['relationType']

export type JourneyAccessResult =
  | {
      authorized: true
      relation: AuthorizedAccountLearnerRelation
    }
  | {
      authorized: false
      status: 401 | 403 | 503
      reason: string
    }

/**
 * Resolve access from the persisted account-to-learner relation only.
 * Email equality, route slugs and legacy profile fields are never authority.
 */
export async function resolveJourneyAccess(
  user: Session['user'] | null | undefined,
  studentId: string,
  allowedRelationTypes: readonly AllowedLearnerRelationType[]
): Promise<JourneyAccessResult> {
  const account = accountIdentityFromSession(user)
  if (!account) {
    return { authorized: false, status: 401, reason: 'account_identity_unavailable' }
  }

  const resolution = await resolveAuthorizedLearnerRelation({
    account,
    requestedStudentId: studentId,
  })

  if (resolution.status === 'NOT_OBSERVABLE') {
    return { authorized: false, status: 503, reason: 'learner_authority_source_unavailable' }
  }

  if (resolution.status !== 'AUTHORIZED') {
    return { authorized: false, status: 403, reason: 'learner_access_not_authorized' }
  }

  if (!allowedRelationTypes.includes(resolution.relation.relationType)) {
    return { authorized: false, status: 403, reason: 'learner_relation_type_not_allowed' }
  }

  return { authorized: true, relation: resolution.relation }
}
