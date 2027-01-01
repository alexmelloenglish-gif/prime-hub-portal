import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const route = await readFile(new URL('app/journey/gustavo-5-lessons-7q4m9/page.tsx', root), 'utf8')
const component = await readFile(new URL('components/dashboard/young-learner-journey-dashboard.tsx', root), 'utf8')
const checkInPage = await readFile(new URL('app/journey/gustavo-5-lessons-7q4m9/check-in/page.tsx', root), 'utf8')
const checkInApi = await readFile(new URL('app/api/journey/gustavo/check-in/route.ts', root), 'utf8')

assert.ok(route.includes('getStudentDashboardState(session.user)'), 'Family Journey must resolve the authenticated account through the canonical learner-access resolver')
assert.ok(route.includes('studentState.hasAccess'), 'Family Journey must fail closed when the account has no authorized learner relation')
assert.ok(route.includes("studentState.student.studentId !== GUSTAVO_STUDENT_ID"), 'Family Journey must bind access to the intended canonical learner')
assert.ok(route.includes('presentation={gustavoJourneyPresentation}'), 'Family Journey must preserve the approved PR231 presentation configuration')
assert.ok(!route.includes('parseStudentDocument'), 'Family Journey must not bypass canonical access resolution')
assert.ok(!route.includes('gustavoProfile'), 'Family Journey must not load a learner profile directly from the route')
assert.ok(checkInApi.includes('accountIdentityFromSession(session.user)'), 'Check-In API must resolve the authenticated account id')
assert.ok(checkInApi.includes("requestedStudentId: 'stu_4c4da6c04ac4'"), 'Check-In API must bind to the canonical learner id')
assert.ok(checkInApi.includes("learnerAccess.status !== 'AUTHORIZED'"), 'Check-In API must fail closed without an active authorized relation')
assert.ok(checkInApi.includes("learnerAccess.relation.relationType !== 'LEARNER_SELF'"), 'Only the learner-self relation may submit learner self-perception')
assert.ok(checkInApi.indexOf('resolveAuthorizedLearnerRelation') < checkInApi.indexOf('prisma.pipelineEvent.create'), 'Authorization must precede the self-perception persistence')
assert.ok(checkInPage.includes('accountIdentityFromSession(session.user)'), 'Check-In page must resolve the authenticated account')
assert.ok(checkInPage.includes("learnerAccess.relation.relationType !== 'LEARNER_SELF'"), 'Check-In form must not render for responsible-adult access')
assert.ok(checkInPage.includes('Uma conta de responsável pode acompanhar a jornada, mas não pode responder em nome dele.'), 'The non-self account boundary must be explained clearly')
assert.ok(component.includes('JourneyPresentationConfig'), 'Reusable journey component must retain the neutral presentation contract')
for (const forbidden of ['Gustavo', 'Carol', 'Guilherme', 'w-[58%]']) {
  assert.equal(component.includes(forbidden), false, `Shared journey component must not hardcode learner-specific content: ${forbidden}`)
}
console.log('Young Learner Journey access self-test: PASS — authenticated account, canonical studentId and PR231 neutral presentation are preserved.')
