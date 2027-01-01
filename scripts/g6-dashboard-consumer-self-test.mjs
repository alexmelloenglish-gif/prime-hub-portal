import fs from 'node:fs'

const consumer = fs.readFileSync('lib/g6-dashboard-consumer.ts', 'utf8')
const layout = fs.readFileSync('app/dashboard/layout.tsx', 'utf8')
const page = fs.readFileSync('app/dashboard/page.tsx', 'utf8')
const view = fs.readFileSync('components/dashboard/g6-learning-intelligence-view.tsx', 'utf8')

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

assert(consumer.includes('resolveAuthorizedLearnerRelation'), 'G6 consumer must resolve an explicit account-to-learner relation')
assert(consumer.includes("projectionStatus: 'VERIFIED'"), 'G6 consumer must read VERIFIED G5 only')
assert(consumer.includes('canonicalLearningRecord.findUnique'), 'G6 consumer must read canonical lineage')
assert(consumer.includes('canonicalLearningRecordVerification.findUnique'), 'G6 consumer must re-check G3 lineage')
assert(consumer.includes('g3.expectedCanonicalVersion !== canonical.canonicalVersion'), 'G6 consumer must bind G3 expected version to the exact canonical version')
assert(consumer.includes('g3.expectedCanonicalHash !== canonical.canonicalHash'), 'G6 consumer must bind G3 expected hash to the exact canonical hash')
assert(consumer.includes('expectedG5Hash !== upstream.projectionHash'), 'G6 consumer must verify the upstream G5 hash')
assert(consumer.includes('consumerProjectionHash'), 'G6 consumer must hash the consumer envelope')
assert(consumer.includes('learnerEmail: null'), 'G6 must not infer learner email')
assert(consumer.includes('accountContactEmail: null'), 'G6 must not promote account email to contact email')
assert(consumer.includes('guardianEmail: null'), 'G6 must not infer guardian email')
assert(!/studentEmail|guardianEmail\s*[:=]\s*[^n]/.test(consumer), 'G6 consumer must not use legacy studentEmail or infer guardian email')
assert(!/prisma\.[A-Za-z0-9_]+\.(create|update|upsert|delete)(Many)?\(/.test(consumer), 'G6 consumer must remain read-only')
assert(layout.includes('resolveG6DashboardConsumer(activeUser)'), 'Dashboard layout must authorize G6 accounts before legacy lookup')
assert(layout.includes('g6OwnsDashboard ? null : await getStudentDashboardState(activeUser)'), 'Authorized G6 accounts must not be resolved through email-first dashboard lookup')
assert(page.includes('resolveG6DashboardConsumer(session.user, resolvedSearchParams?.studentId)'), 'Dashboard page must accept explicit studentId selection for G6')
assert(page.includes('|| resolvedSearchParams?.studentId'), 'Dashboard page must fail closed for explicitly requested unauthorized learner ids')
assert(page.includes('<G6LearningIntelligenceView result={g6} />'), 'Dashboard page must render the verified G6 consumer')
assert(view.includes('data-g6-consumer-hash={projection.consumerProjectionHash}'), 'Rendered G6 view must retain consumer hash lineage')
assert(view.includes('data-g6-upstream-projection-id={projection.upstream.projectionId}'), 'Rendered G6 view must retain upstream projection lineage')
assert(view.includes('data-g6-canonical-record-id={projection.canonical.canonicalRecordId}'), 'Rendered G6 view must retain canonical record lineage')
assert(view.includes('data-g6-teacher-decision-id={projection.canonical.teacherDecisionId}'), 'Rendered G6 view must retain teacher decision lineage')
assert(view.includes('data-g6-g3-verification-id={projection.upstream.g3VerificationId}'), 'Rendered G6 view must retain G3 verification lineage')
assert(view.includes('result.choices.map'), 'Ambiguous accounts must be able to select an explicitly authorized learner')
assert(!/pipeline|canonicalRecordId|projectionHash|guardianEmail/i.test(view.replace(/data-g6-[^\n]+/g, '')), 'Learner-facing G6 copy must not expose internal audit language')

console.log('G6 Dashboard Consumer structural self-test: PASS')
