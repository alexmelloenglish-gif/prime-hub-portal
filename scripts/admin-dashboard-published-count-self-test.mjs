import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = fs.readFileSync(path.join(root, 'lib/admin-dashboard.ts'), 'utf8')

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

assert(
  source.includes("documentStatus: 'published'"),
  'published count must query only published ClassReportProjection rows',
)
assert(
  source.includes('publishedReportCount,') && !source.includes('Math.max(student.canonicalReportCount'),
  'published count must not be inflated by canonical snapshot count',
)
assert(
  source.includes('publishedReportCount: undefined'),
  'database failure must make published count unavailable instead of using a snapshot fallback',
)

console.log('admin dashboard published-count contract: PASS')
