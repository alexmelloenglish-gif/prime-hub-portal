import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const route = await readFile(new URL('app/api/coordination/dispatch/route.ts', root), 'utf8')
const logStart = route.indexOf('function logCycle')
const cronStart = route.indexOf('function isCronAuthorized')

assert.ok(logStart >= 0 && cronStart > logStart, 'Dispatch route must define a bounded structured logging helper')
const logger = route.slice(logStart, cronStart)
assert.ok(logger.includes("event: 'coordination_dispatch_cycle'"), 'Telemetry must use a stable event name')
assert.ok(logger.includes('DispatchCycleLog'), 'Telemetry fields must be typed and allowlisted')
assert.ok(!logger.includes('error.message'), 'The logging helper must not serialize raw exception messages')
assert.ok(!logger.includes('request.body'), 'The logging helper must not serialize request payloads')
assert.ok(route.includes("errorCode: 'DISPATCH_FAILED'"), 'Manual dispatch failures must use a stable error code')
assert.ok(route.includes("errorCode: 'WAKE_ROLE_CONFIG_INVALID'"), 'Invalid wake configuration must use a stable error code')
assert.ok(route.includes('rolesConfigured: roles.length'), 'Cron summary must record only the configured-role count')
assert.ok(route.includes('dispatched,\n    idle,\n    failed,'), 'Cron telemetry must preserve aggregate dispatch outcomes')
assert.ok(route.includes('durationMs: Date.now() - startedAt'), 'Telemetry must include total execution duration')
assert.ok(!route.includes("error: message,\n      durationMs: Date.now() - startedAt"), 'Raw exception text must not be copied into telemetry')

console.log('Coordination dispatch observability contract self-test: PASS — allowlisted metrics only; no raw exception text in telemetry.')
