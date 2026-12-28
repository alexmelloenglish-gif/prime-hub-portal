import assert from 'node:assert/strict'
import {
  canAuthorizeCefrTransition,
  validateCefrTransitionAuthority,
} from '../lib/narrative/cefr-authority.ts'

assert.equal(
  canAuthorizeCefrTransition({
    source: 'lesson_accumulation',
    assessmentReference: 'lesson-sequence',
    pedagogicallyAuthorized: true,
    explicitProfileUpdate: true,
  }),
  false,
)
assert.ok(
  validateCefrTransitionAuthority({
    source: 'lesson_replay',
    pedagogicallyAuthorized: false,
    explicitProfileUpdate: false,
  }).some((error) => error.includes('formal assessment')),
)
assert.equal(
  canAuthorizeCefrTransition({
    source: 'formal_assessment',
    assessmentProcess: 'authorized-placement-assessment-v1',
    pedagogicallyAuthorized: true,
    explicitProfileUpdate: true,
  }),
  true,
)

import {
  reconcileObservationDebt,
  reconcileObservationDebtsForLesson,
} from '../lib/narrative/observation-debt.ts'
import { summarizeSelfCorrectionTrajectory } from '../lib/narrative/self-correction.ts'

const debt = {
  debtId: 'OD-PAST-01',
  originLessonId: 'L1',
  claimToCheck: 'Can familiar past language be retrieved in a comparable context?',
  domain: 'past_time',
  requiredOpportunity: 'Comparable open past-time elicitation',
  supportAllowed: 'Record unaided, clue and model separately.',
  evidenceNeeded: 'First attempt and any support path.',
  status: 'OPEN',
}

const notOccurred = reconcileObservationDebt({
  debt,
  currentLessonId: 'L2',
  opportunityAssessment: 'NOT_OCCURRED',
  resolution: 'NOT_TESTED',
  resultBoundary: 'The lesson did not create a comparable Past opportunity.',
})
assert.equal(notOccurred.statusAfterLesson, 'OPEN')
assert.equal(notOccurred.resolution, 'NOT_TESTED')
assert.deepEqual(notOccurred.evidenceRefs, [])

const ambiguous = reconcileObservationDebt({
  debt,
  currentLessonId: 'L3',
  opportunityAssessment: 'AMBIGUOUS',
  resolution: 'TESTED_UNRESOLVED',
  evidenceRefs: ['E-L3-AMBIGUOUS'],
  resultBoundary: 'The source was not clear enough to establish the required opportunity.',
})
assert.equal(ambiguous.statusAfterLesson, 'OPEN')
assert.equal(ambiguous.resolution, 'TESTED_UNRESOLVED')

const successor = {
  debtId: 'OD-PAST-02',
  parentDebtId: debt.debtId,
  originLessonId: 'L4',
  claimToCheck: 'Can Past retrieval transfer to a new context with reduced cues?',
  domain: 'past_time',
  requiredOpportunity: 'New-context reduced-support Past elicitation',
  supportAllowed: 'Record exact cue level.',
  evidenceNeeded: 'First attempt and support path.',
  status: 'OPEN',
}
const partial = reconcileObservationDebt({
  debt,
  currentLessonId: 'L4',
  opportunityAssessment: 'OCCURRED',
  resolution: 'TESTED_PARTIAL',
  evidenceRefs: ['E-L4-01', 'E-L4-02'],
  resultBoundary: 'Some retrieval occurred, but the evidence does not establish independent control.',
  successorDebt: successor,
})
assert.equal(partial.statusAfterLesson, 'CLOSED')
assert.equal(partial.successorDebtId, successor.debtId)
assert.deepEqual(partial.evidenceRefs, ['E-L4-01', 'E-L4-02'])

assert.throws(
  () => reconcileObservationDebt({
    debt,
    currentLessonId: 'L4',
    opportunityAssessment: 'OCCURRED',
    resolution: 'TESTED_PARTIAL',
    resultBoundary: 'No source evidence supplied.',
  }),
  /requires evidenceRefs or an explicit sourceQualityFailure/,
)
assert.throws(
  () => reconcileObservationDebt({
    debt,
    currentLessonId: 'L4',
    opportunityAssessment: 'OCCURRED',
    resolution: 'TESTED_CONFIRMED',
    sourceQualityFailure: 'The only source was corrupted and cannot substantiate the result.',
    resultBoundary: 'No usable source evidence.',
  }),
  /must remain TESTED_UNRESOLVED/,
)
assert.throws(
  () => reconcileObservationDebt({
    debt,
    currentLessonId: 'L3',
    opportunityAssessment: 'AMBIGUOUS',
    resolution: 'TESTED_UNRESOLVED',
    evidenceRefs: ['E-L3-AMBIGUOUS'],
    resultBoundary: 'Opportunity remains ambiguous.',
    successorDebt: { ...debt, debtId: 'OD-PAST-03', parentDebtId: debt.debtId },
  }),
  /AMBIGUOUS opportunity remains open/,
)

assert.throws(
  () => reconcileObservationDebt({
    debt,
    currentLessonId: 'L2',
    opportunityAssessment: 'NOT_OCCURRED',
    resolution: 'TESTED_PARTIAL',
    resultBoundary: 'Invalid promotion without opportunity.',
  }),
  /NOT_OCCURRED opportunity must resolve as NOT_TESTED/,
)

assert.throws(
  () => reconcileObservationDebtsForLesson({
    debtsAtLessonStart: [debt],
    reconciliationInputs: [],
  }),
  /exactly one reconciliation record/,
)
assert.throws(
  () => reconcileObservationDebtsForLesson({
    debtsAtLessonStart: [debt, debt],
    reconciliationInputs: [],
  }),
  /Duplicate debtId at lesson start/,
)

const selfCorrection = summarizeSelfCorrectionTrajectory([
  {
    evidenceId: 'E-L1-RESPONSE',
    lessonId: 'L1',
    type: 'response_correction',
    learnerInitiated: true,
    pedagogicallyRelevant: true,
    condition: 'open communication',
    supportContext: 'no model supplied',
  },
  {
    evidenceId: 'E-L2-LEXICAL',
    lessonId: 'L2',
    type: 'lexical_correction',
    learnerInitiated: true,
    pedagogicallyRelevant: true,
    condition: 'open communication',
    supportContext: 'learner requested a word',
  },
  {
    evidenceId: 'E-L2-TEACHER',
    lessonId: 'L2',
    type: 'tense_form_correction',
    learnerInitiated: false,
    pedagogicallyRelevant: true,
    condition: 'teacher modeled',
    supportContext: 'teacher supplied the model',
  },
])
assert.equal(selfCorrection.credibleManifestations, 2)
assert.equal(selfCorrection.lessonCount, 2)
assert.deepEqual(new Set(selfCorrection.manifestationTypes), new Set(['response_correction', 'lexical_correction']))
assert.deepEqual(new Set(selfCorrection.supportContexts), new Set(['no model supplied', 'learner requested a word']))
assert.deepEqual(selfCorrection.excludedEvidenceIds, ['E-L2-TEACHER'])
assert.deepEqual(selfCorrection.events.map((event) => event.supportContext), ['no model supplied', 'learner requested a word'])
assert.deepEqual(selfCorrection.events.map((event) => event.lessonId), ['L1', 'L2'])
assert.equal('stage' in selfCorrection, false)
assert.equal('authorityStatus' in selfCorrection, false)

console.log('Pedagogical guardrails self-test: PASS (ObservationDebt opportunity integrity + event-only learner self-correction)')
