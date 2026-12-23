import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import Module, { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

// Exercise the actual document parser and projection without network services.
const root = fileURLToPath(new URL('../', import.meta.url))
const require = createRequire(import.meta.url)
const modules = new Map()
function load(relative) {
  const filename = path.join(root, relative)
  if (modules.has(filename)) return modules.get(filename).exports
  const mod = new Module(filename)
  mod.filename = filename
  mod.require = (name) => {
    if (name === 'react') return { cache: (fn) => fn }
    if (name === '@/lib/firebase-admin') return { isFirebaseConfigured: false }
    if (name === '@/lib/prisma') return { getPrismaClient() { throw new Error('Unexpected database access in pure projection test') } }
    if (name.startsWith('@/')) {
      if (name.endsWith('.json')) return JSON.parse(fs.readFileSync(path.join(root, name.slice(2)), 'utf8'))
      return load(`${name.slice(2)}.ts`)
    }
    return require(name)
  }
  modules.set(filename, mod)
  mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText, filename)
  return mod.exports
}
const { parseStudentDocument } = load('lib/student-data.ts')
const { buildDashboardProjection, reconcileAttendanceForProjection, reconcileClassReportsForProjection } = load('lib/canonical-dashboard.ts')
const { selectActiveVocabulary, selectRecentReports, DASHBOARD_DISPLAY_BUDGET } = load('lib/dashboard-display-budget.ts')
const { mergeCanonicalLearningIntelligenceRows } = load('lib/canonical-dashboard-bridge.ts')

// Italo remains the original canonical truth witness for the projection mechanism.
const source = JSON.parse(fs.readFileSync(path.join(root, 'data/students/italo-pires-gmail-com.firestore.json'), 'utf8'))
const before = JSON.stringify(source)
const student = parseStudentDocument(source, source.studentEmail)
const projection = buildDashboardProjection(student)
assert.equal(projection.currentState.level.value, 'CEFR A2')
assert.equal(projection.currentState.targetLevel.value, 'CEFR B1')
assert.equal(projection.currentState.level.status, 'teacher-validated')
assert.equal(projection.currentState.targetLevel.status, 'teacher-validated')
assert.equal(projection.whatChanged.changeType, 'learner-model')
assert.deepEqual(projection.priorities, source.canonicalProjection.priorities)
assert.equal(projection.nextAction.id, source.canonicalProjection.nextAction.id)
assert.equal(projection.nextAction.authorizationStatus, 'teacher-validated')
assert.equal(projection.nextAction.destination, '/dashboard/action?studentEmail=itallopires17%40gmail.com')
assert.equal(projection.nextAction.outcome, null)
assert.equal(projection.recentLessons.length, 1)
assert.equal(projection.recentLessons[0].lessonId, 'italo-2026-08-18')
assert.equal(projection.recentLessons[0].lessonDate, '2026-08-18')
assert.equal(projection.recentLessons[0].sourceDocumentId, source.lessonRecords[0].sourceDocumentId)
assert.equal(projection.memoryLessons.length, 0)
assert.equal(projection.profileAsset, '/assets/italo-profile.svg')
assert.equal(reconcileAttendanceForProjection(student).length, 1)
assert.equal(reconcileClassReportsForProjection(student.classReports).length, 1)
assert.equal(student.classReports[0].lessonId, 'italo-2026-08-18')
assert.equal(JSON.stringify(source), before, 'Projection must not mutate the source')

// Duplicate derived entries with different UI IDs still represent one lesson.
assert.equal(reconcileAttendanceForProjection({ ...student, attendanceOverview: [...student.attendanceOverview, { ...student.attendanceOverview[0], id: 'duplicate-derived-view' }] }).length, 1)
assert.equal(reconcileClassReportsForProjection([...student.classReports, { ...student.classReports[0], id: 'duplicate-derived-report' }]).length, 1)
const fallback = buildDashboardProjection({ ...student, lessonRecords: [] })
assert.equal(fallback.recentLessons[0].lessonId, 'italo-2026-08-18')
const memory = buildDashboardProjection({ ...student, lessonRecords: [{ ...student.lessonRecords[0], temporalLayer: 'MEMORY' }] })
assert.equal(memory.recentLessons.length, 0)
assert.equal(memory.memoryLessons.length, 1)

// Rafael is the scale/curation witness: rich memory, bounded NOW/RECENT projection.
const rafaelSource = JSON.parse(fs.readFileSync(path.join(root, 'data/students/rafael-copolillo.firestore.json'), 'utf8'))
const rafaelBefore = JSON.stringify(rafaelSource)
const rafael = parseStudentDocument(rafaelSource, rafaelSource.studentEmail)
const rafaelProjection = buildDashboardProjection(rafael)
assert.equal(rafael.currentLevel, 'CEFR B2')
assert.equal(rafael.targetLevel, 'CEFR C1')
assert.equal(rafael.attendanceRate, '11/15 confirmed')
assert.equal(rafael.attendanceOverview.length, 15)
assert.equal(rafael.attendanceOverview.filter((entry) => entry.status === 'present').length, 11)
assert.equal(rafael.attendanceOverview.filter((entry) => entry.status === 'absent').length, 4)
assert.equal(rafaelProjection.currentState.level.value, 'CEFR B2')
assert.equal(rafaelProjection.currentState.targetLevel.value, 'CEFR C1')
assert.equal(rafaelProjection.whatChanged.changeType, 'learner-model')
assert.equal(rafaelProjection.priorities.length, DASHBOARD_DISPLAY_BUDGET.priorities)
assert.equal(rafaelProjection.nextAction.destination, '/dashboard/metas?studentEmail=rafael.copolillo%40gmail.com')
assert.equal(rafaelProjection.recentLessons.length, 1)
assert.equal(rafaelProjection.recentLessons[0].lessonId, 'rafael-2026-08-27')
assert.equal(rafaelProjection.memoryLessons.length, 14)
assert.equal(rafael.classReports.length, 10)
assert.equal(rafael.classReports.some((report) => report.lessonId === 'rafael-2026-08-27'), false)
assert.equal(selectRecentReports(rafael.classReports).length, DASHBOARD_DISPLAY_BUDGET.recentReports)
assert.deepEqual(
  selectActiveVocabulary(rafael.vocabularyBank, rafael.classReports).map((item) => item.term),
  ['lifelong learning', 'on my own', 'grateful', 'building manager', 'interpersonal skills']
)
assert.deepEqual(
  rafael.grammarOverview.focusPoints.slice(0, DASHBOARD_DISPLAY_BUDGET.grammarItems),
  rafaelSource.grammarOverview.focusPoints.slice(0, 3)
)
assert.equal(JSON.stringify(rafaelSource), rafaelBefore, 'Rafael projection must not mutate the source')


// Gustavo is the read-bridge witness: only fully verified canonical rows may
// override current state / priorities / next action or enrich learner memory.
const gustavoSource = JSON.parse(fs.readFileSync(path.join(root, 'data/students/carolvdrummond-gmail-com.firestore.json'), 'utf8'))
const gustavoBefore = JSON.stringify(gustavoSource)
const gustavo = parseStudentDocument(gustavoSource, gustavoSource.studentEmail)
const bridgedGustavo = mergeCanonicalLearningIntelligenceRows(gustavo, [{
  canonicalRecordId: 'golden-gustavo-canonical-record',
  lessonId: 'gustavo-golden-lesson',
  scopeType: 'longitudinal',
  projection: {
    currentState: {
      level: 'CEFR A1 — progressing toward A2',
      targetLevel: 'CEFR A2',
      learningFocus: 'Retrieve Past Simple language with less support and preserve first-attempt evidence.',
    },
    priorities: {
      priorities: [
        'Use did + base form consistently in meaningful questions.',
        'Retrieve irregular past forms before receiving a model.',
      ],
    },
    nextAction: {
      text: 'Golden retrieval check — Tell one real past story, ask two did-questions and retry one answer independently.',
    },
    teacherInsight: {
      statement: 'First-attempt evidence should remain separate from corrected final output.',
    },
    validatedEvidence: [
      { statement: 'Gustavo repaired a past short answer and reused past forms in personal sentences.' },
    ],
    vocabulary: [
      { term: 'retrieval', meaning: 'remembering and producing language again' },
    ],
    grammarCorrections: [
      { item: 'Did you rode?', correction: 'Did you ride?' },
    ],
  },
}])
assert.equal(bridgedGustavo.currentLevel, 'CEFR A1 — progressing toward A2')
assert.equal(bridgedGustavo.targetLevel, 'CEFR A2')
assert.equal(bridgedGustavo.focus, 'Retrieve Past Simple language with less support and preserve first-attempt evidence.')
assert.equal(bridgedGustavo.canonicalProjection.priorities.length, 2)
assert.equal(bridgedGustavo.canonicalProjection.priorities[0].status, 'teacher-validated')
assert.equal(bridgedGustavo.canonicalProjection.nextAction.title, 'Golden retrieval check')
assert.equal(bridgedGustavo.canonicalProjection.nextAction.authorizationStatus, 'teacher-validated')
assert.equal(bridgedGustavo.vocabularyBank.some((item) => item.term === 'retrieval'), true)
assert.equal(bridgedGustavo.grammarOverview.focusPoints.includes('Did you rode? → Did you ride?'), true)
assert.equal(bridgedGustavo.teacherFeedback.some((item) => item.id === 'canonical-feedback-golden-gustavo-canonical-record'), true)
assert.equal(JSON.stringify(gustavoSource), gustavoBefore, 'Canonical read bridge must not mutate the repository source')

// Exact replay is stable and read-only for the projection reconciliation boundary.
const attendanceInput = structuredClone(student)
const attendanceBeforeReplay = JSON.stringify(attendanceInput)
const attendanceFirstPass = reconcileAttendanceForProjection(attendanceInput)
const attendanceSecondPass = reconcileAttendanceForProjection(structuredClone(attendanceInput))
assert.deepEqual(attendanceSecondPass, attendanceFirstPass, 'Repeated attendance reconciliation must be deterministic and idempotent')
assert.equal(JSON.stringify(attendanceInput), attendanceBeforeReplay, 'Attendance reconciliation must not mutate its source')

const reportInput = structuredClone(student.classReports)
const reportsBeforeReplay = JSON.stringify(reportInput)
const reportsFirstPass = reconcileClassReportsForProjection(reportInput)
const reportsSecondPass = reconcileClassReportsForProjection(structuredClone(reportInput))
assert.deepEqual(reportsSecondPass, reportsFirstPass, 'Repeated Class Report reconciliation must be deterministic and idempotent')
assert.equal(JSON.stringify(reportInput), reportsBeforeReplay, 'Class Report reconciliation must not mutate its source')

// Stable lesson identity wins over differing presentation/report identifiers.
const sameLessonAttendance = [
  { id: 'attendance-view-a', lessonId: 'stable-lesson-42', date: '2026-09-15', status: 'present', title: 'Lesson A', summary: 'Source A' },
  { id: 'pipeline-attempt-view-b', lessonId: 'stable-lesson-42', date: '2026-09-15', status: 'present', title: 'Lesson A', summary: 'Source B' },
]
assert.equal(reconcileAttendanceForProjection({ ...student, attendanceOverview: sameLessonAttendance }).length, 1)

const sameLessonReports = [
  { ...student.classReports[0], id: 'report-version-a', lessonId: 'stable-lesson-42' },
  { ...student.classReports[0], id: 'report-version-b', lessonId: 'stable-lesson-42' },
]
assert.equal(reconcileClassReportsForProjection(sameLessonReports).length, 1)

// Run the same mechanism for every authorized repository profile.
let profiles = 0
for (const filename of fs.readdirSync(path.join(root, 'data/students')).filter(name => name.endsWith('.firestore.json'))) {
  const raw = JSON.parse(fs.readFileSync(path.join(root, 'data/students', filename), 'utf8'))
  const parsed = parseStudentDocument(raw, raw.studentEmail)
  const result = buildDashboardProjection(parsed)
  assert.equal(result.studentEmail, raw.studentEmail)
  assert.equal(new Set(result.lessonIds).size, result.lessonIds.length)
  profiles++
}
console.log(`Canonical document -> dashboard projection: PASS (${profiles} student profiles; identity, action metadata, deduplication, temporal boundaries and Rafael display curation)`)


// PR42: reconciliation replay idempotency and source immutability.
const pr42AttendanceSnapshot = JSON.stringify(student.attendanceOverview)
const pr42AttendanceFirst = reconcileAttendanceForProjection(student)
const pr42AttendanceSecond = reconcileAttendanceForProjection({ ...student, attendanceOverview: structuredClone(student.attendanceOverview) })
assert.deepEqual(pr42AttendanceSecond, pr42AttendanceFirst, 'Attendance reconciliation must be deterministic across repeated runs')
assert.equal(JSON.stringify(student.attendanceOverview), pr42AttendanceSnapshot, 'Attendance reconciliation must not mutate source data')

const pr42ReportsSnapshot = JSON.stringify(student.classReports)
const pr42ReportsFirst = reconcileClassReportsForProjection(student.classReports)
const pr42ReportsSecond = reconcileClassReportsForProjection(structuredClone(student.classReports))
assert.deepEqual(pr42ReportsSecond, pr42ReportsFirst, 'Class Report reconciliation must be deterministic across repeated runs')
assert.equal(JSON.stringify(student.classReports), pr42ReportsSnapshot, 'Class Report reconciliation must not mutate source data')

const pr42AttendanceDuplicates = [
  { ...student.attendanceOverview[0], id: 'attendance-view-a', lessonId: 'pr42-stable-lesson' },
  { ...student.attendanceOverview[0], id: 'pipeline-view-b', lessonId: 'pr42-stable-lesson' },
]
assert.equal(reconcileAttendanceForProjection({ ...student, attendanceOverview: pr42AttendanceDuplicates }).length, 1, 'Stable canonical lesson identity must deduplicate distinct view IDs')

const pr42ReportDuplicates = [
  { ...student.classReports[0], id: 'report-view-a', lessonId: 'pr42-stable-lesson' },
  { ...student.classReports[0], id: 'report-view-b', lessonId: 'pr42-stable-lesson' },
]
assert.equal(reconcileClassReportsForProjection(pr42ReportDuplicates).length, 1, 'Stable canonical lesson identity must deduplicate distinct report IDs')
