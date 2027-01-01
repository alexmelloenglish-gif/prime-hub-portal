// @ts-nocheck
// Read-only G6 consumer proof over synthetic rows in GitHub Actions disposable PostgreSQL.
// Fixture writes are confined to the disposable CI database and are removed in finally.
import assert from 'node:assert/strict'
import { createHash, randomUUID } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
import { getPrismaClient } from '../lib/prisma.ts'
import { resolveG6DashboardConsumer } from '../lib/g6-dashboard-consumer.ts'

function stableNormalize(value) {
  if (Array.isArray(value)) return value.map(stableNormalize)
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, item]) => item !== undefined)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, item]) => [key, stableNormalize(item)]),
    )
  }
  return value
}

function hashEnvelope(value) {
  return createHash('sha256').update(JSON.stringify(stableNormalize(value))).digest('hex')
}

async function main() {
  const prisma = getPrismaClient()
  const nonce = randomUUID().replace(/-/g, '')
  const learnerId = 'stu_g6_consumer_' + nonce
  const secondLearnerId = 'stu_g6_consumer_second_' + nonce
  const canonicalRecordId = 'clr_g6_consumer_' + nonce
  const teacherDecisionId = 'synthetic-g6-teacher-decision-' + nonce
  const sourceReferences = [{ sourceType: 'synthetic_witness', sourceRef: 'g6-consumer:' + nonce }]
  const pedagogicalPayload = {
    learnerStateChange: {
      level: 'CEFR A1',
      targetLevel: 'CEFR A2',
      learningFocus: 'Use past-tense forms in short personal narratives.',
    },
    priorityChange: { priorities: ['Retrieve irregular past forms', 'Extend answers with one supporting detail'] },
    teacherInsight: { statement: 'The learner is beginning to retrieve familiar forms with less prompting.' },
    learningSignals: [{ statement: 'Self-correction appeared in a familiar context.' }],
    validatedEvidence: [{ statement: 'The learner corrected a past-tense form independently.' }],
    evidenceBoundaries: ['One synthetic lesson only; no broader proficiency claim.'],
    nextAction: { text: 'Tell a short story — use three past-tense verbs in sequence.' },
    nextVerification: 'Check whether the learner can repeat the pattern in a new context.',
    vocabulary: [{ term: 'yesterday', meaning: 'On the day before today.' }],
    grammarCorrections: [{ item: 'I go yesterday', correction: 'I went yesterday' }],
  }
  const canonicalHash = hashEnvelope(pedagogicalPayload)
  const g3VerificationId = 'g3_g6_consumer_' + nonce
  const projectionVersion = 'canonical-learning-intelligence-v1'
  const targetType = 'learning_intelligence'
  const projection = {
    projectionType: 'canonical-learning-intelligence',
    projectionVersion,
    scope: { scopeType: 'lesson', scopeKey: 'g6-consumer:' + nonce, lessonId: 'lesson-g6-' + nonce },
    currentState: pedagogicalPayload.learnerStateChange,
    priorities: pedagogicalPayload.priorityChange,
    teacherInsight: pedagogicalPayload.teacherInsight,
    learningSignals: pedagogicalPayload.learningSignals,
    validatedEvidence: pedagogicalPayload.validatedEvidence,
    evidenceBoundaries: pedagogicalPayload.evidenceBoundaries,
    nextAction: pedagogicalPayload.nextAction,
    nextVerification: pedagogicalPayload.nextVerification,
    vocabulary: pedagogicalPayload.vocabulary,
    grammarCorrections: pedagogicalPayload.grammarCorrections,
  }
  const projectionKey = hashEnvelope({
    canonicalRecordId,
    targetType,
    projectionVersion,
  })
  const g5SourceReferences = {
    canonicalSource: {
      sourceType: 'CanonicalLearningRecord',
      sourceRef: canonicalRecordId,
      canonicalVersion: 1,
      canonicalHash,
    },
    originalSourceReferences: sourceReferences,
    unresolvedBoundary: ['legacy_learning_intelligence_not_used_as_canonical_source'],
  }
  const projectionHash = hashEnvelope({
    canonicalRecordId,
    canonicalVersion: 1,
    canonicalHash,
    targetType,
    projectionVersion,
    teacherDecisionId,
    validationTaskId: null,
    teacherDecisionPackageId: null,
    authorityScope: 'learning_intelligence',
    sourceReferences: g5SourceReferences,
    g3VerificationId,
    projection,
  })

  let userId = null
  try {
    const account = await prisma.user.create({
      data: {
        email: 'g6.consumer.' + nonce + '@invalid.test',
        name: 'Synthetic G6 Consumer Account',
        role: 'student',
      },
    })
    userId = account.id

    await prisma.accountLearnerRelation.create({
      data: {
        userId: account.id,
        studentId: learnerId,
        status: 'ACTIVE',
        relationType: 'LEARNER_SELF',
        sourceType: 'synthetic_g6_consumer_witness',
        sourceReference: 'g6-consumer:' + nonce,
        authorizationHash: hashEnvelope({ userId: account.id, learnerId }),
        authorizedBy: 'synthetic-authority',
        authorizedAt: new Date('2026-11-06T04:00:00.000Z'),
      },
    })

    await prisma.canonicalLearningRecord.create({
      data: {
        canonicalRecordId,
        schemaVersion: 'canonical-learning-record-v1',
        studentId: learnerId,
        studentEmail: null,
        lessonId: 'lesson-g6-' + nonce,
        scopeType: 'lesson',
        scopeKey: 'g6-consumer:' + nonce,
        canonicalVersion: 1,
        canonicalHash,
        hashAlgorithm: 'sha256',
        sourceReferences,
        sourceHash: null,
        transcriptId: null,
        pipelineRunId: null,
        proposalReferences: null,
        teacherDecisionId,
        reviewerId: account.id,
        reviewerRole: 'teacher',
        decisionType: 'approved',
        authorityScope: 'learning_intelligence',
        decisionTimestamp: new Date('2026-11-06T04:00:00.000Z'),
        canonicalizedAt: new Date('2026-11-06T04:00:00.000Z'),
        pedagogicalPayload,
        supersedesRecordId: null,
      },
    })

    await prisma.canonicalLearningRecordVerification.create({
      data: {
        id: g3VerificationId,
        verificationKey: 'g3-g6-consumer:' + nonce,
        expectedCanonicalRecordId: canonicalRecordId,
        observedCanonicalRecordId: canonicalRecordId,
        expectedCanonicalVersion: 1,
        observedCanonicalVersion: 1,
        expectedCanonicalHash: canonicalHash,
        observedCanonicalHash: canonicalHash,
        expectedTeacherDecisionId: teacherDecisionId,
        observedTeacherDecisionId: teacherDecisionId,
        expectedSourceReferences: sourceReferences,
        observedSourceReferences: sourceReferences,
        expectedPedagogicalPayload: pedagogicalPayload,
        observedPedagogicalPayload: pedagogicalPayload,
        fieldResults: { canonicalRecordId: true, canonicalVersion: true, canonicalHash: true },
        mismatchFields: [],
        verificationStatus: 'PASS',
      },
    })

    await prisma.canonicalLearningIntelligenceProjection.create({
      data: {
        projectionKey,
        targetType,
        projectionVersion,
        projectionHash,
        canonicalRecordId,
        canonicalVersion: 1,
        canonicalHash,
        studentId: learnerId,
        studentEmail: null,
        scopeType: 'lesson',
        scopeKey: 'g6-consumer:' + nonce,
        lessonId: 'lesson-g6-' + nonce,
        teacherDecisionId,
        validationTaskId: null,
        teacherDecisionPackageId: null,
        authorityScope: 'learning_intelligence',
        sourceReferences: g5SourceReferences,
        g3VerificationId,
        projection,
        projectionStatus: 'VERIFIED',
        mismatchFields: [],
        verifiedAt: new Date('2026-11-06T04:01:00.000Z'),
      },
    })

    const sessionUser = { id: account.id, email: account.email, role: account.role }
    const first = await resolveG6DashboardConsumer(sessionUser)
    assert.equal(first.status, 'VERIFIED')
    if (first.status !== 'VERIFIED') throw new Error('G6 consumer projection did not verify')
    assert.equal(first.projection.learnerId, learnerId)
    assert.equal(first.projection.canonical.canonicalRecordId, canonicalRecordId)
    assert.equal(first.projection.upstream.projectionId.length > 0, true)
    assert.equal(first.projection.upstream.projectionHash, projectionHash)
    assert.equal(first.projection.payload.currentState.level, 'CEFR A1')
    assert.equal(first.projection.payload.priorities.length, 2)
    assert.equal(first.projection.payload.nextAction, pedagogicalPayload.nextAction.text)
    assert.equal(first.projection.learnerEmail, null)
    assert.equal(first.projection.accountContactEmail, null)
    assert.equal(first.projection.guardianEmail, null)

    await prisma.canonicalLearningRecordVerification.update({
      where: { id: g3VerificationId },
      data: { expectedCanonicalVersion: 2 },
    })
    const mismatchedG3Version = await resolveG6DashboardConsumer(sessionUser)
    assert.equal(mismatchedG3Version.status, 'NOT_OBSERVABLE')
    assert.equal(mismatchedG3Version.reason, 'G5_CANONICAL_OR_G3_LINEAGE_MISMATCH')

    await prisma.canonicalLearningRecordVerification.update({
      where: { id: g3VerificationId },
      data: { expectedCanonicalVersion: 1, expectedCanonicalHash: 'mismatched-canonical-hash' },
    })
    const mismatchedG3Hash = await resolveG6DashboardConsumer(sessionUser)
    assert.equal(mismatchedG3Hash.status, 'NOT_OBSERVABLE')
    assert.equal(mismatchedG3Hash.reason, 'G5_CANONICAL_OR_G3_LINEAGE_MISMATCH')

    await prisma.canonicalLearningRecordVerification.update({
      where: { id: g3VerificationId },
      data: { expectedCanonicalVersion: 1, expectedCanonicalHash: canonicalHash },
    })

    const replay = await resolveG6DashboardConsumer(sessionUser)
    assert.equal(replay.status, 'VERIFIED')
    if (replay.status !== 'VERIFIED') throw new Error('G6 consumer deterministic replay did not verify')
    assert.equal(replay.projection.consumerProjectionHash, first.projection.consumerProjectionHash)

    const crossLearner = await resolveG6DashboardConsumer(sessionUser, secondLearnerId)
    assert.equal(crossLearner.status, 'ABSENT')
    assert.equal(crossLearner.reason, 'REQUESTED_LEARNER_NOT_AUTHORIZED')

    await prisma.accountLearnerRelation.create({
      data: {
        userId: account.id,
        studentId: secondLearnerId,
        status: 'ACTIVE',
        relationType: 'AUTHORIZED_ACCESS',
        sourceType: 'synthetic_g6_consumer_witness',
        sourceReference: 'g6-consumer:' + nonce + ':second',
        authorizedBy: 'synthetic-authority',
        authorizedAt: new Date('2026-11-06T04:00:00.000Z'),
      },
    })
    const ambiguous = await resolveG6DashboardConsumer(sessionUser)
    assert.equal(ambiguous.status, 'NOT_OBSERVABLE')
    assert.equal(ambiguous.reason, 'AMBIGUOUS_RELATION')
    assert.equal(ambiguous.choices?.length, 2)

    const evidence = {
      verdict: 'G6 DASHBOARD CONSUMER WITNESS PASS',
      database: 'GitHub Actions disposable PostgreSQL service',
      productionTouched: false,
      externalProviderContacted: false,
      writes: 'synthetic fixture rows only; all rows removed in finally',
      accountToLearner: 'AUTHORIZED',
      verifiedG5Read: 'PASS',
      canonicalAndG3Lineage: 'PASS',
      g3ExpectedVersionBinding: 'PASS',
      g3ExpectedHashBinding: 'PASS',
      g5ProjectionHash: 'PASS',
      consumerProjectionHash: 'PASS',
      deterministicReplay: 'PASS',
      learnerEmail: 'NOT_OBSERVABLE',
      accountContactEmail: 'NOT_OBSERVABLE',
      guardianEmail: 'NOT_OBSERVABLE',
      crossLearner: 'ABSENT',
      ambiguousSelection: 'NOT_OBSERVABLE',
      learnerRef: hashEnvelope(learnerId).slice(0, 16),
      canonicalRecordRef: hashEnvelope(canonicalRecordId).slice(0, 16),
      upstreamProjectionRef: hashEnvelope(projectionKey).slice(0, 16),
      consumerProjectionHash: first.projection.consumerProjectionHash,
    }
    mkdirSync('artifacts', { recursive: true })
    writeFileSync('artifacts/g6-dashboard-consumer-witness.json', JSON.stringify(evidence, null, 2) + String.fromCharCode(10))
    console.log(JSON.stringify(evidence, null, 2))
  } finally {
    if (userId) {
      await prisma.accountLearnerRelation.deleteMany({ where: { userId } })
    }
    await prisma.canonicalLearningIntelligenceProjection.deleteMany({ where: { projectionKey } })
    await prisma.canonicalLearningRecordVerification.deleteMany({ where: { id: g3VerificationId } })
    await prisma.canonicalLearningRecord.deleteMany({ where: { canonicalRecordId } })
    if (userId) await prisma.user.delete({ where: { id: userId } })
    await prisma.$disconnect()
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
