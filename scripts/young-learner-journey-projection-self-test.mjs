import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const component = await readFile(new URL('components/dashboard/young-learner-journey-dashboard.tsx', root), 'utf8')
const familyRoute = await readFile(new URL('app/journey/gustavo-5-lessons-7q4m9/page.tsx', root), 'utf8')
const profile = JSON.parse(await readFile(new URL('data/students/carolvdrummond-gmail-com.firestore.json', root), 'utf8'))

// The component is a reusable learner projection, not Gustavo's personal data store.
for (const forbidden of [
  'Gustavo',
  'Carol & Guilherme',
  'gugasalgado7@gmail.com',
  '/journey/gustavo-5-lessons-7q4m9/check-in',
  'I don’t...',
  'The large intestine absorbs water.',
  'w-[58%]',
]) {
  assert.equal(component.includes(forbidden), false, `Journey layout must not hardcode learner-specific content: ${forbidden}`)
}

// The layout reads learner-facing content from the supplied learner projection.
for (const required of [
  'familyMode',
  'student.studentName',
  'student.currentLevel',
  'student.targetLevel',
  'student.attendanceOverview',
  'student.progressTracker',
  'student.classReports',
  'student.grammarOverview',
  'projection.whatChanged',
  'projection.priorities',
  'projection.nextAction',
]) {
  assert.ok(component.includes(required), `Journey layout must consume data-driven field: ${required}`)
}

assert.ok(familyRoute.includes('getStudentDashboardState(session.user)'), 'Family Journey route must resolve the authenticated account through the learner access resolver')
assert.ok(familyRoute.includes('studentState.hasAccess'), 'Family Journey route must fail closed when learner access is absent')
assert.ok(familyRoute.includes('studentState.student.studentId !== GUSTAVO_STUDENT_ID'), 'Family Journey route must bind access to the intended canonical learner')
assert.ok(!familyRoute.includes('parseStudentDocument'), 'Family Journey route must not bypass the canonical access resolver')
assert.ok(!familyRoute.includes('gustavoProfile'), 'Family Journey route must not load a hardcoded learner profile directly')

assert.equal(profile.studentId, 'stu_4c4da6c04ac4')
assert.equal(profile.canonicalProjection.currentState.level.value, 'CEFR A1')
assert.equal(profile.canonicalProjection.currentState.targetLevel.value, 'CEFR A2')
assert.equal(profile.classReports.filter((report) => report.status === 'published' && report.contentStatus === 'published').length, 6)
assert.ok(profile.progressTracker.length > 0)
assert.ok(profile.attendanceOverview.some((lesson) => lesson.status === 'present'))

console.log('Young Learner Journey projection self-test: PASS — layout consumes learner data and contains no Gustavo-specific identity, route, evidence examples or progress percentage; the family route is authorization-gated.')
