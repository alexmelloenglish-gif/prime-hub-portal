import assert from 'node:assert/strict'
import {
  assertDisposableRuntimeWitnessDatabaseUrl,
  assertRuntimeWitnessEnvironment,
} from './runtime-witness-database-guard.mjs'

const allowedUrl = 'postgresql://prime:prime@localhost:5432/prime_runtime_witness?schema=public'

assert.deepEqual(assertDisposableRuntimeWitnessDatabaseUrl(allowedUrl), {
  protocol: 'postgresql:',
  host: 'localhost',
  port: '5432',
  database: 'prime_runtime_witness',
  schema: 'public',
})

const rejectedUrls = [
  undefined,
  '',
  'not-a-url',
  'postgresql://prime:prime@db.example.com:5432/prime_runtime_witness?schema=public',
  'postgresql://prime:prime@localhost:5432/production?schema=public',
  'postgresql://prime:wrong@localhost:5432/prime_runtime_witness?schema=public',
  'postgresql://wrong:prime@localhost:5432/prime_runtime_witness?schema=public',
  'postgresql://prime:prime@localhost:5433/prime_runtime_witness?schema=public',
  'postgresql://prime:prime@127.0.0.1:5432/prime_runtime_witness?schema=public',
  'postgresql://prime:prime@localhost:5432/prime_runtime_witness',
  'postgresql://prime:prime@localhost:5432/prime_runtime_witness?schema=public&sslmode=require',
]

for (const value of rejectedUrls) {
  assert.throws(
    () => assertDisposableRuntimeWitnessDatabaseUrl(value),
    undefined,
    'Unsafe or malformed database URLs must fail closed.',
  )
}

const validEnvironment = {
  NODE_ENV: 'test',
  DATABASE_URL: allowedUrl,
  DATABASE_URL_UNPOOLED: allowedUrl,
}
assert.deepEqual(assertRuntimeWitnessEnvironment(validEnvironment), {
  protocol: 'postgresql:',
  host: 'localhost',
  port: '5432',
  database: 'prime_runtime_witness',
  schema: 'public',
})

assert.throws(
  () => assertRuntimeWitnessEnvironment({ ...validEnvironment, NODE_ENV: 'production' }),
  /NODE_ENV must equal test/,
)
assert.throws(
  () => assertRuntimeWitnessEnvironment({ ...validEnvironment, DATABASE_URL_UNPOOLED: 'postgresql://prime:prime@db.example.com:5432/prime_runtime_witness?schema=public' }),
  /DATABASE_URL_UNPOOLED/,
)
assert.throws(
  () => assertRuntimeWitnessEnvironment({ ...validEnvironment, DATABASE_URL_UNPOOLED: allowedUrl.replace('prime_runtime_witness', 'production') }),
  /DATABASE_URL_UNPOOLED/,
)
assert.throws(
  () => assertRuntimeWitnessEnvironment({ NODE_ENV: 'test' }),
  /DATABASE_URL is missing/,
)

console.log('Runtime witness database guard self-test: PASS — only the exact disposable local PostgreSQL target is accepted.')
