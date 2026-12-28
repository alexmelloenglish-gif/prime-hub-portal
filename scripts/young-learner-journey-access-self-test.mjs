import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const route = await readFile(new URL('app/journey/gustavo-5-lessons-7q4m9/page.tsx', root), 'utf8')
const component = await readFile(new URL('components/dashboard/young-learner-journey-dashboard.tsx', root), 'utf8')

assert.ok(route.includes('getStudentDashboardState(session.user)'), 'Family Journey must resolve the authenticated account through the canonical learner-access resolver')
assert.ok(route.includes('studentState.hasAccess'), 'Family Journey must fail closed when the account has no authorized learner relation')
assert.ok(route.includes("studentState.student.studentId !== GUSTAVO_STUDENT_ID"), 'Family Journey must bind access to the intended canonical learner')
assert.ok(route.includes('presentation={gustavoJourneyPresentation}'), 'Family Journey must preserve the approved PR231 presentation configuration')
assert.ok(!route.includes('parseStudentDocument'), 'Family Journey must not bypass canonical access resolution')
assert.ok(!route.includes('gustavoProfile'), 'Family Journey must not load a learner profile directly from the route')
assert.ok(component.includes('JourneyPresentationConfig'), 'Reusable journey component must retain the neutral presentation contract')
for (const forbidden of ['Gustavo', 'Carol', 'Guilherme', 'w-[58%]']) {
  assert.equal(component.includes(forbidden), false, `Shared journey component must not hardcode learner-specific content: ${forbidden}`)
}
console.log('Young Learner Journey access self-test: PASS — authenticated account, canonical studentId and PR231 neutral presentation are preserved.')
