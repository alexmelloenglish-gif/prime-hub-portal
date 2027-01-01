import assert from 'node:assert/strict'
import { checkProviderHealth } from '../lib/pipeline/provider-health.ts'

const keys = [
  'PRIME_MODEL_PROVIDER_ORDER',
  'GOOGLE_AI_STUDIO_API_KEY',
  'PRIME_GEMINI_MODEL',
  'PRIME_PIPELINE_MODEL',
  'OPENAI_API_KEY',
  'PRIME_OPENAI_MODEL',
  'PRIME_OPENAI_BASE_URL',
  'PERPLEXITY_API_KEY',
  'PRIME_PERPLEXITY_MODEL',
  'PRIME_PERPLEXITY_BASE_URL',
  'PRIME_META_API_KEY',
  'PRIME_META_MODEL',
  'PRIME_META_BASE_URL',
]
const original = Object.fromEntries(keys.map((key) => [key, process.env[key]]))

function restoreEnvironment() {
  for (const key of keys) {
    const value = original[key]
    if (value === undefined) delete process.env[key]
    else process.env[key] = value
  }
}

async function main() {
  try {
    process.env.PRIME_MODEL_PROVIDER_ORDER = 'gemini,openai,perplexity,meta'
    process.env.GOOGLE_AI_STUDIO_API_KEY = 'synthetic-gemini-key'
    delete process.env.PRIME_GEMINI_MODEL
    delete process.env.PRIME_PIPELINE_MODEL
    process.env.OPENAI_API_KEY = 'synthetic-openai-key'
    process.env.PRIME_OPENAI_BASE_URL = 'https://openai.invalid.test/v1'
    delete process.env.PERPLEXITY_API_KEY
    delete process.env.PRIME_META_API_KEY

    const requests: Array<{ url: string; init?: RequestInit }> = []
    const healthy = await checkProviderHealth({
      fetchImpl: async (input, init) => {
        const url = String(input)
        requests.push({ url, init })
        return new Response('{}', { status: 200 })
      },
    })
    assert.equal(healthy.overallStatus, 'healthy', 'Unconfigured provider slots must not degrade the configured healthy pool')
    assert.deepEqual(
      healthy.providers.map((provider) => [provider.provider, provider.status]),
      [['gemini', 'healthy'], ['openai', 'healthy'], ['perplexity', 'not_configured'], ['meta', 'not_configured']],
    )
    assert.ok(requests[0].url.endsWith('/models/gemini-3.7-flash'), 'Health probe must use the same default Gemini model as generation')
    assert.ok(requests.every((request) => request.init?.signal instanceof AbortSignal), 'Every network probe must carry an abort timeout signal')
    assert.equal(requests[0].init?.method, 'GET')
    assert.equal((requests[0].init?.headers as Record<string, string>)['x-goog-api-key'], 'synthetic-gemini-key')
    assert.equal((requests[1].init?.headers as Record<string, string>).Authorization, 'Bearer synthetic-openai-key')
    assert.equal(JSON.stringify(healthy).includes('synthetic-gemini-key'), false, 'Health reports must never expose provider credentials')

    process.env.PERPLEXITY_API_KEY = 'synthetic-perplexity-key'
    process.env.PRIME_PERPLEXITY_BASE_URL = 'https://perplexity.invalid.test/router/v1'
    const degraded = await checkProviderHealth({
      fetchImpl: async (input) => new Response('{}', { status: String(input).includes('perplexity') ? 503 : 200 }),
    })
    assert.equal(degraded.overallStatus, 'degraded')
    assert.equal(degraded.providers.find((provider) => provider.provider === 'perplexity')?.errorCode, 'http_503')

    process.env.PRIME_MODEL_PROVIDER_ORDER = 'gemini,openai'
    const unhealthy = await checkProviderHealth({
      fetchImpl: async () => new Response('{}', { status: 503 }),
    })
    assert.equal(unhealthy.overallStatus, 'unhealthy', 'All configured providers failing must be unhealthy')

    process.env.PRIME_MODEL_PROVIDER_ORDER = 'gemini'
    const timeout = await checkProviderHealth({
      fetchImpl: async (_input, init) => {
        assert.ok(init?.signal instanceof AbortSignal)
        const error = new Error('synthetic timeout')
        error.name = 'TimeoutError'
        throw error
      },
    })
    assert.equal(timeout.overallStatus, 'unhealthy')
    assert.equal(timeout.providers[0].errorCode, 'timeout')

    process.env.GOOGLE_AI_STUDIO_API_KEY = 'synthetic-gemini-key'
    process.env.PRIME_MODEL_PROVIDER_ORDER = 'gemini'
    const networkError = await checkProviderHealth({
      fetchImpl: async () => {
        throw new Error('https://internal.invalid.test/private-path')
      },
    })
    assert.equal(networkError.providers[0].errorCode, 'network_error')
    assert.equal(JSON.stringify(networkError).includes('internal.invalid.test'), false, 'Network error details must not leak internal endpoints')

    delete process.env.GOOGLE_AI_STUDIO_API_KEY
    const notConfigured = await checkProviderHealth({ fetchImpl: async () => { throw new Error('must not be called') } })
    assert.equal(notConfigured.overallStatus, 'not_configured')
    assert.equal(notConfigured.providers[0].status, 'not_configured')

    console.log('Provider health runtime self-test: PASS')
  } finally {
    restoreEnvironment()
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
