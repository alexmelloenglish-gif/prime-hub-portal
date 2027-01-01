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

// Every directly executable synthetic database witness must guard before Prisma access.
const guardedWitnesses = [
  'scripts/g6-account-learner-authorization-witness.ts',
  'scripts/student-isolation-witness.ts',
  'scripts/g6-dashboard-consumer-witness.ts',
]
for (const path of guardedWitnesses) {
  const source = (await import('node:fs')).readFileSync(path, 'utf8')
  const guard = source.indexOf('assertRuntimeWitnessEnvironment(process.env)')
  const prisma = source.indexOf('getPrismaClient()')
  assert.ok(guard >= 0 && prisma > guard, path + ' must guard before creating a Prisma client')
  assert.ok(source.includes("from './runtime-witness-database-guard.mjs'"), path + ' must import the shared database guard')
}

const authIsolationSpec = (await import('node:fs')).readFileSync('tests/auth/student-isolation.spec.ts', 'utf8')
const authGuard = authIsolationSpec.indexOf('assertRuntimeWitnessEnvironment(process.env)')
const authPrisma = authIsolationSpec.indexOf('const prisma = getPrismaClient()')
assert.ok(authGuard >= 0 && authPrisma > authGuard, 'Auth isolation DB fixture must guard before module-scoped Prisma access')
assert.ok(authIsolationSpec.includes("from '../../scripts/runtime-witness-database-guard.mjs'"), 'Auth isolation DB fixture must import the shared guard')

const packageJson = JSON.parse((await import('node:fs')).readFileSync('package.json', 'utf8'))
for (const scriptName of [
  'test:prime-engine',
  'student-isolation:witness',
  'g6:account-learner:witness',
  'g6:dashboard-consumer:witness',
]) {
  assert.ok(
    packageJson.scripts[scriptName]?.startsWith('node scripts/runtime-witness-database-guard.mjs && '),
    scriptName + ' must preflight the exact disposable DATABASE_URL before launching',
  )
}

