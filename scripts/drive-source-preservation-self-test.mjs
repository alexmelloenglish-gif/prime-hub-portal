import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const source = await readFile(new URL('../lib/drive-reconciliation.ts', import.meta.url), 'utf8')

assert.doesNotMatch(source, /\\bPROCESSED_FOLDER_ID\\b/)
assert.doesNotMatch(source, /\\bmoveToProcessed\\b/)
assert.doesNotMatch(source, /drive_source_archived|drive_archive_failed|drive_ingest_accepted/)
assert.doesNotMatch(source, /method\\s*:\\s*['"]PATCH['"]/i)
assert.match(source, /drive_ingest_response_received/)
assert.match(source, /HTTP 2xx is only an ingest response, not durable Machine proof/)

const responseLogIndex = source.indexOf('drive_ingest_response_received')
assert.notEqual(responseLogIndex, -1)
const responseContext = source.slice(responseLogIndex - 900, responseLogIndex + 300)
assert.match(responseContext, /result\\.submitted\\s*\\+=\\s*1/)
assert.doesNotMatch(responseContext, /moveToProcessed|PROCESSED_FOLDER_ID|drive_source_archived/)

console.log('Drive source preservation self-test: PASS')
