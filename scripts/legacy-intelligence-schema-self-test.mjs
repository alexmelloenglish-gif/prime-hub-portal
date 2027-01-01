import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const migrationPath = 'prisma/migrations/20260912031500_add_intelligence_authority_firewall/migration.sql'
const migration = readFileSync(migrationPath, 'utf8')
const schema = readFileSync('prisma/schema.prisma', 'utf8')
const expectedChecksum = '3ef0165f49dc48806f5375b731853b8ed4ba2d84bcba06ac637a11526477822e'

assert.equal(
  createHash('sha256').update(migration).digest('hex'),
  expectedChecksum,
  'Restored migration source must match the checksum already recorded in Production.',
)

const legacyModels = [
  ['IntelligenceCandidateRecord', 'intelligence_candidate_records'],
  ['IntelligenceReviewTransition', 'intelligence_review_transitions'],
  ['IntelligenceCanonicalization', 'intelligence_canonicalizations'],
  ['IntelligenceAuthorizedProjection', 'intelligence_authorized_projections'],
]

for (const [model, table] of legacyModels) {
  const start = schema.indexOf(`model ${model} {`)
  assert.notEqual(start, -1, `Missing schema model ${model}`)
  const end = schema.indexOf('\n}', start)
  assert.notEqual(end, -1, `Unclosed schema model ${model}`)
  const block = schema.slice(start, end)
  assert.ok(block.includes('@@ignore'), `${model} must remain unavailable to application code`)
  assert.ok(block.includes(`@@map("${table}")`), `${model} must map to its existing Production table`)
}

for (const required of [
  'intelligence_canonicalization_authority_guard',
  'intelligence_projection_authority_guard',
  'intelligence_candidate_immutable',
  'intelligence_review_transition_immutable',
]) {
  assert.ok(migration.includes(required), `Restored migration lost trigger ${required}`)
}

console.log('Legacy authority schema reconciliation self-test passed: exact Production migration checksum restored; four historical tables represented but excluded from application delegates.')
