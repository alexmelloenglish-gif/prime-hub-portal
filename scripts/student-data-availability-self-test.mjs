import assert from 'node:assert/strict'
import { buildLearningDataStatus } from '../lib/student-data-status.ts'

assert.deepEqual(
  buildLearningDataStatus({ repositoryFound: true, databaseAvailable: false, hasCurrentProjection: false }),
  { source: 'historical_snapshot', availability: 'unavailable', asOf: null, reason: 'database_unavailable' }
)
assert.deepEqual(
  buildLearningDataStatus({ repositoryFound: true, databaseAvailable: true, hasCurrentProjection: false }),
  { source: 'historical_snapshot', availability: 'historical', asOf: null, reason: 'no_published_projection' }
)
assert.deepEqual(
  buildLearningDataStatus({ repositoryFound: true, databaseAvailable: true, hasCurrentProjection: true, asOf: '2026-11-10T00:00:00.000Z' }),
  { source: 'neon', availability: 'current', asOf: '2026-11-10T00:00:00.000Z' }
)
assert.deepEqual(
  buildLearningDataStatus({ repositoryFound: false, databaseAvailable: false, hasCurrentProjection: false }),
  { source: 'none', availability: 'unavailable', asOf: null, reason: 'no_authorized_profile' }
)
console.log('student-data-availability-self-test: all assertions passed')
