export type SelfCorrectionManifestationType =
  | 'noticing'
  | 'self_repair'
  | 'reformulation'
  | 'response_correction'
  | 'tense_form_correction'
  | 'lexical_correction'
  | 'syntax_correction'
  | 'other_learner_initiated_repair'

export type SelfCorrectionManifestation = {
  evidenceId: string
  lessonId: string
  type: SelfCorrectionManifestationType
  learnerInitiated: boolean
  pedagogicallyRelevant: boolean
  condition: string
  supportContext?: string | null
}

export type SelfCorrectionTrajectorySummary = {
  construct: 'learner_self_correction'
  credibleManifestations: number
  lessonCount: number
  manifestationTypes: SelfCorrectionManifestationType[]
  conditions: string[]
  supportContexts: string[]
  evidenceIds: string[]
  events: Array<{
    evidenceId: string
    lessonId: string
    type: SelfCorrectionManifestationType
    condition: string
    supportContext: string | null
  }>
  excludedEvidenceIds: string[]
}

/**
 * Summarizes source-linked learner-initiated repair events.
 *
 * This is an evidence summary only. It intentionally does not derive a
 * proficiency stage, mastery level, canonical state or longitudinal claim.
 */
export function summarizeSelfCorrectionTrajectory(
  manifestations: SelfCorrectionManifestation[],
): SelfCorrectionTrajectorySummary {
  const seenIds = new Set<string>()
  for (const item of manifestations) {
    if (!item.evidenceId.trim()) throw new Error('evidenceId is required.')
    if (!item.lessonId.trim()) throw new Error('lessonId is required.')
    if (!item.condition.trim()) throw new Error('condition is required.')
    if (seenIds.has(item.evidenceId)) throw new Error(`Duplicate self-correction evidenceId: ${item.evidenceId}`)
    seenIds.add(item.evidenceId)
  }

  const included = manifestations.filter(
    (item) => item.learnerInitiated && item.pedagogicallyRelevant,
  )
  const excluded = manifestations
    .filter((item) => !item.learnerInitiated || !item.pedagogicallyRelevant)
    .map((item) => item.evidenceId)

  return {
    construct: 'learner_self_correction',
    credibleManifestations: included.length,
    lessonCount: new Set(included.map((item) => item.lessonId)).size,
    manifestationTypes: [...new Set(included.map((item) => item.type))],
    conditions: [...new Set(included.map((item) => item.condition))],
    supportContexts: [...new Set(included.map((item) => item.supportContext?.trim()).filter((item): item is string => Boolean(item)))],
    evidenceIds: included.map((item) => item.evidenceId),
    events: included.map((item) => ({
      evidenceId: item.evidenceId,
      lessonId: item.lessonId,
      type: item.type,
      condition: item.condition,
      supportContext: item.supportContext?.trim() || null,
    })),
    excludedEvidenceIds: excluded,
  }
}
