import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const EXPECTED_DATABASE = 'prime_runtime_witness'
const EXPECTED_HOST = 'localhost'
const EXPECTED_PORT = '5432'
const EXPECTED_USERNAME = 'prime'
const EXPECTED_PASSWORD = 'prime'

export function assertDisposableRuntimeWitnessDatabaseUrl(value, label = 'DATABASE_URL') {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${label} is missing; runtime witness refused to open a database connection.`)
  }

  let url
  try {
    url = new URL(value)
  } catch {
    throw new Error(`${label} is not a valid PostgreSQL URL; runtime witness refused to continue.`)
  }

  const query = [...url.searchParams.entries()]
  const allowed =
    url.protocol === 'postgresql:' &&
    url.hostname === EXPECTED_HOST &&
    url.port === EXPECTED_PORT &&
    url.username === EXPECTED_USERNAME &&
    url.password === EXPECTED_PASSWORD &&
    url.pathname === `/${EXPECTED_DATABASE}` &&
    url.hash === '' &&
    query.length === 1 &&
    query[0][0] === 'schema' &&
    query[0][1] === 'public'

  if (!allowed) {
    throw new Error(
      `${label} must target only the isolated local database ${EXPECTED_DATABASE} on ${EXPECTED_HOST}:${EXPECTED_PORT} with schema=public; runtime witness refused to continue.`,
    )
  }

  return Object.freeze({
    protocol: 'postgresql:',
    host: EXPECTED_HOST,
    port: EXPECTED_PORT,
    database: EXPECTED_DATABASE,
    schema: 'public',
  })
}

export function assertRuntimeWitnessEnvironment(env = process.env) {
  if (env.NODE_ENV !== 'test') {
    throw new Error('NODE_ENV must equal test; runtime witness refused to open a database connection.')
  }

  const database = assertDisposableRuntimeWitnessDatabaseUrl(env.DATABASE_URL, 'DATABASE_URL')

  if (env.DATABASE_URL_UNPOOLED !== undefined && env.DATABASE_URL_UNPOOLED !== '') {
    assertDisposableRuntimeWitnessDatabaseUrl(env.DATABASE_URL_UNPOOLED, 'DATABASE_URL_UNPOOLED')
    if (env.DATABASE_URL_UNPOOLED !== env.DATABASE_URL) {
      throw new Error('DATABASE_URL and DATABASE_URL_UNPOOLED must resolve to the same disposable witness database.')
    }
  }

  return database
}

function isDirectExecution() {
  return Boolean(
    process.argv[1] &&
    pathToFileURL(resolve(process.argv[1])).href === import.meta.url,
  )
}

if (isDirectExecution()) {
  const database = assertRuntimeWitnessEnvironment(process.env)
  console.log(
    `Runtime witness database guard: PASS (${database.database}@${database.host}:${database.port}, schema=${database.schema}).`,
  )
}
