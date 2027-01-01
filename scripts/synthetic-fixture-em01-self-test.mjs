import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  SYNTHETIC_FIXTURE_MARKER,
  SYNTHETIC_STUDENT_EMAIL,
  SYNTHETIC_STUDENT_ID,
  SYNTHETIC_STUDENT_NAME,
  isSyntheticStudentId,
  resolveSyntheticFixtureIdentity,
  syntheticFixtureProvenance,
  transcriptReferencesRealStudent,
} from '../lib/synthetic-fixture.ts'
import { resolveExistingDriveTranscriptDisposition } from '../lib/pipeline/retry-eligibility.ts'
import {
  buildSharedLearningMachineExecutionOptions,
  createNormalizedRunIdentity,
} from '../lib/learning-machine/shared-run-contract.ts'
import { PIPELINE_AUTOMATION_FROZEN, isManualLearningMachineAllowedInCurrentEnvironment } from '../lib/pipeline-freeze.ts'

const registry = JSON.parse(readFileSync('data/students/student-core-registry.json', 'utf8'))
const fixture = JSON.parse(readFileSync('data/test-fixtures/synthetic-student-fixture.json', 'utf8'))
const syntheticTranscript = readFileSync('fixtures/synthetic/em01-synthetic-transcript.txt', 'utf8')
const driveSource = readFileSync('lib/drive-reconciliation.ts', 'utf8')
const machineAction = readFileSync('app/dashboard/admin/intelligence/machine/actions.ts', 'utf8')
const machinePage = readFileSync('app/dashboard/admin/intelligence/machine/page.tsx', 'utf8')
const manualApi = readFileSync('app/api/admin/learning-machine/run/route.ts', 'utf8')
const ingestRoute = readFileSync('app/api/pipeline/ingest/route.ts', 'utf8')
const cronRoute = readFileSync('app/api/cron/drive-transcripts/route.ts', 'utf8')
const sharedRunner = readFileSync('lib/learning-machine/shared-runner.ts', 'utf8')
const runSource = readFileSync('lib/pipeline/run.ts', 'utf8')
const pipelineFreeze = readFileSync('lib/pipeline-freeze.ts', 'utf8')

const PREVIEW = { VERCEL_ENV: 'preview' }
const PRODUCTION = { VERCEL_ENV: 'production' }
const SYNTHETIC_NAME = 'PRIME EM-01 SYNTHETIC — 2027-01-01'
const REAL_NAME = 'Google Meet transcript — aula regular'

function resolve(overrides = {}) {
  return resolveSyntheticFixtureIdentity({
    fileName: SYNTHETIC_NAME,
    transcript: syntheticTranscript,
    ingestionMode: 'manual-synthetic-fixture-v1',
    env: PREVIEW,
    realStudents: registry.students,
    ...overrides,
  })
}

// 1. Synthetic identity accepted ONLY in Preview.
assert.equal(resolve().studentId, SYNTHETIC_STUDENT_ID, 'fixture must resolve in Preview with a manual mode')
assert.equal(resolve({ ingestionMode: 'manual-drive-source-v1' }).studentId, SYNTHETIC_STUDENT_ID, 'manual-drive-source-v1 must also resolve the fixture in Preview')

// 2. Synthetic identity rejected in Production (and any non-preview env).
for (const env of [PRODUCTION, { VERCEL_ENV: 'development' }, {}]) {
  assert.throws(() => resolve({ env }), /synthetic_fixture_preview_only/, 'fixture must be rejected outside Preview')
}

// 3. Synthetic identity matches NO real student; registry untouched.
assert.equal(registry.students.length, 10, 'canonical registry must keep exactly its 10 real students')
assert.equal(registry.students.some((s) => s.studentId === SYNTHETIC_STUDENT_ID), false, 'synthetic ID must not exist in the real registry')
assert.equal(registry.students.some((s) => s.canonicalEmail === SYNTHETIC_STUDENT_EMAIL), false, 'synthetic email must not exist in the real registry')
assert.equal(registry.students.some((s) => s.studentName === SYNTHETIC_STUDENT_NAME), false, 'synthetic name must not exist in the real registry')
assert.equal(fixture.synthetic, true)
assert.equal(fixture.neverProduction, true)
assert.equal(fixture.studentId, SYNTHETIC_STUDENT_ID)
assert.equal(isSyntheticStudentId(SYNTHETIC_STUDENT_ID), true)
assert.equal(isSyntheticStudentId(registry.students[0].studentId), false)
assert.equal(transcriptReferencesRealStudent(syntheticTranscript, registry.students), false, 'synthetic transcript must not reference any real student')

// 4. A non-synthetic source cannot use the fixture path (null -> real classification).
assert.equal(resolve({ transcript: 'Teacher: hello. Student: hi there, this is a regular lesson transcript.' }), null, 'unmarked source must return null and follow real classification')
assert.equal(resolve({ fileName: REAL_NAME, transcript: 'Teacher: hello. Student: hi there, this is a regular lesson transcript.' }), null, 'unmarked real source must not resolve to the synthetic identity')

// 5. The fixture cannot be processed by automatic ingestion.
for (const mode of ['drive-reconciliation-cron-v2', 'automatic', 'retry', 'resume', '']) {
  assert.throws(() => resolve({ ingestionMode: mode }), /synthetic_fixture_manual_only/, `automatic/retry mode "${mode}" must reject the fixture`)
}
assert.match(driveSource, /reconcileDriveTranscripts[\s\S]*?classifyTranscript\(file, transcript\)/, 'cron reconciliation must keep using real classification only')
assert.doesNotMatch(driveSource.split('export async function reconcileDriveTranscripts')[1] || '', /resolveSyntheticFixtureIdentity/, 'automatic reconciliation must never resolve the synthetic fixture')
assert.match(cronRoute, /PIPELINE_AUTOMATION_FROZEN|pipelineFreezePayload/, 'cron route must remain behind the global freeze')
assert.match(ingestRoute, /PIPELINE_AUTOMATION_FROZEN|pipelineFreezePayload/, 'ingest route must remain behind the global freeze')

// 5b. Marker present but wrong source name -> fail closed, never real classification.
assert.throws(() => resolve({ fileName: REAL_NAME }), /synthetic_fixture_source_name_mismatch/, 'marked transcript under a real-looking name must fail closed')

// 5c. Marker present but referencing a real student -> fail closed.
const contaminated = `${syntheticTranscript}\nStudent: ${registry.students[0].studentName}`
assert.throws(() => resolve({ transcript: contaminated }), /synthetic_fixture_real_student_reference/, 'fixture referencing a real student must fail closed')

// 6. Non-admin cannot execute Process (structural: both manual doors require admin).
assert.match(machineAction, /isAdminUser\(session\.user\)/, 'server action must require administrator authority')
assert.match(manualApi, /isAdminUser\(session\.user\)/, 'manual API must require administrator authority')
assert.match(machineAction, /redirect\('\/dashboard\/admin\/intelligence\/machine\?error=Administrator%20access%20required'\)/, 'non-admin must be redirected away before any processing')

// 7 + 8. The manual button calls the SHARED runner with triggerOrigin 'manual'.
assert.match(machineAction, /executeSharedLearningMachine/, 'server action must call the shared runner')
assert.match(machineAction, /triggerOrigin: 'manual'/, 'server action must use triggerOrigin manual')
assert.match(manualApi, /executeSharedLearningMachine/, 'manual API must call the shared runner')
assert.match(manualApi, /triggerOrigin: 'manual'/, 'manual API must use triggerOrigin manual')
assert.match(sharedRunner, /processLessonTranscript\(transcript, options\)/, 'shared runner must delegate to processLessonTranscript')

// 9 + 10. Shared mode stops at awaiting_teacher_authority and never publishes canonically.
assert.match(runSource, /if \(executionOptions\) \{\s*const validationTask = await preparePipelineCanonicalAuthorityValidationTask/, 'shared mode must create the Teacher Authority ValidationTask')
assert.match(runSource, /stage: 'awaiting_teacher_authority'/, 'shared mode must stop at awaiting_teacher_authority')
assert.match(runSource, /applyStatus: 'pending_teacher_authority'/, 'shared mode must leave the portfolio patch pending teacher authority')
assert.doesNotMatch(runSource.split('if (executionOptions) {')[1]?.split('if (shouldRequirePublicationReview')[0] || '', /publishAfterReview\(/, 'shared mode must never reach publishAfterReview')

// 11. Synthetic identity preserved in provenance across the whole chain.
const provenance = syntheticFixtureProvenance()
assert.equal(provenance.syntheticFixture, true)
assert.equal(provenance.syntheticStudentId, SYNTHETIC_STUDENT_ID)
assert.match(driveSource, /syntheticFixtureProvenance\(\)/, 'payload builder must stamp synthetic provenance into metadata')
const syntheticFixtureSource = readFileSync('lib/synthetic-fixture.ts', 'utf8')
assert.match(syntheticFixtureSource, /identityKind: 'synthetic_fixture'/, 'provenance must carry the synthetic identity kind')
assert.match(syntheticFixtureSource, /syntheticStudentId: SYNTHETIC_STUDENT_ID/, 'provenance must carry the synthetic student ID')
const syntheticPayloadIdentity = {
  studentId: SYNTHETIC_STUDENT_ID,
  studentEmail: SYNTHETIC_STUDENT_EMAIL,
  lessonId: 'lesson_synthetic_em01',
  transcriptId: 'synthetic-drive-file-id',
  transcript: syntheticTranscript,
  source: 'google_meet',
  metadata: { sourceFileId: 'synthetic-drive-file-id', ...provenance },
}
const identityManual = createNormalizedRunIdentity(syntheticPayloadIdentity)
const identityAutomatic = createNormalizedRunIdentity({ ...syntheticPayloadIdentity })
assert.equal(identityManual, identityAutomatic, 'synthetic identity must normalize deterministically')
assert.match(identityManual, /^lm:[0-9a-f]{64}$/, 'synthetic run identity must use the canonical lm: envelope')
const execOptions = buildSharedLearningMachineExecutionOptions({ transcript: syntheticPayloadIdentity, triggerOrigin: 'manual', requestedBy: 'admin' })
assert.equal(execOptions.triggerOrigin, 'manual')
assert.equal(execOptions.normalizedRunIdentity, identityManual)
assert.equal(resolveExistingDriveTranscriptDisposition({ transcriptExists: false }), 'process_new_source', 'synthetic source must enter as a new manual source')

// 12. No Production write is possible through the test path.
assert.equal(PIPELINE_AUTOMATION_FROZEN, true, 'global automation freeze must remain enabled')
assert.match(pipelineFreeze, /PIPELINE_AUTOMATION_FROZEN = true/, 'freeze constant must remain hardcoded true')
const previousVercelEnv = process.env.VERCEL_ENV
try {
  delete process.env.VERCEL_ENV
  assert.equal(isManualLearningMachineAllowedInCurrentEnvironment(), false, 'undefined env must block manual execution')
  process.env.VERCEL_ENV = 'production'
  assert.equal(isManualLearningMachineAllowedInCurrentEnvironment(), false, 'production must block manual execution')
  process.env.VERCEL_ENV = 'preview'
  assert.equal(isManualLearningMachineAllowedInCurrentEnvironment(), true, 'preview must allow manual execution')
} finally {
  if (previousVercelEnv === undefined) delete process.env.VERCEL_ENV
  else process.env.VERCEL_ENV = previousVercelEnv
}
assert.match(machineAction, /isManualLearningMachineAllowedInCurrentEnvironment\(\)/, 'server action must enforce the Preview guard')
assert.match(manualApi, /isManualLearningMachineAllowedInCurrentEnvironment\(\)/, 'manual API must enforce the Preview guard')
assert.match(machinePage, /isManualLearningMachineAllowedInCurrentEnvironment/, 'inbox must hide Process outside Preview')
assert.equal(syntheticTranscript.includes(SYNTHETIC_FIXTURE_MARKER), true, 'canonical synthetic transcript must carry the fixture marker')
assert.equal(syntheticTranscript.trim().length >= 800, true, 'synthetic transcript must exceed the minimum usable length')

console.log('synthetic-fixture-em01-self-test: PASS (12 requirement groups)')
