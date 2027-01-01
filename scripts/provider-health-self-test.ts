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
    delete process.env.PRIME_PERPLEXITY_MODEL
    delete process.env.PRIME_META_API_KEY
    delete process.env.PRIME_META_MODEL

    const requests: Array<{ url: string; init?: RequestInit }> = []
    const healthy = await checkProviderHealth({
      fetchImpl: async (input, init) => {
        const url = String(input)
        requests.push({ url, init })
        return url.includes('openai.invalid.test')
          ? new Response(JSON.stringify({ data: [{ id: 'gpt-5.6' }] }), { status: 200 })
          : new Response('{}', { status: 200 })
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


    process.env.PRIME_OPENAI_MODEL = 'model-not-in-catalog'
    const unavailableOpenAiModel = await checkProviderHealth({
      fetchImpl: async (input) => String(input).includes('openai.invalid.test')
        ? new Response(JSON.stringify({ data: [{ id: 'gpt-5.6' }] }), { status: 200 })
        : new Response('{}', { status: 200 }),
    })
    assert.equal(unavailableOpenAiModel.providers.find((provider) => provider.provider === 'openai')?.status, 'unhealthy')
    assert.equal(unavailableOpenAiModel.providers.find((provider) => provider.provider === 'openai')?.errorCode, 'model_not_available')
    assert.equal(unavailableOpenAiModel.overallStatus, 'degraded', 'A model absent from the provider catalog must not report a healthy pool')

    process.env.PRIME_OPENAI_MODEL = 'gpt-5.6'

    process.env.PERPLEXITY_API_KEY = 'synthetic-perplexity-key'
    process.env.PRIME_PERPLEXITY_BASE_URL = 'https://perplexity.invalid.test/router/v1'
    const missingPerplexityModelRequests: string[] = []
    const missingPerplexityModel = await checkProviderHealth({
      fetchImpl: async (input) => {
        missingPerplexityModelRequests.push(String(input))
        return new Response('{}', { status: 200 })
      },
    })
    assert.equal(missingPerplexityModel.providers.find((provider) => provider.provider === 'perplexity')?.status, 'not_configured')
    assert.equal(missingPerplexityModelRequests.some((url) => url.includes('perplexity.invalid.test')), false, 'Do not health-probe a provider without its required generation model')

    process.env.PRIME_PERPLEXITY_MODEL = 'sonar-pro'
    const degraded = await checkProviderHealth({
      fetchImpl: async (input) => new Response('{}', { status: String(input).includes('perplexity') ? 503 : 200 }),
    })
    assert.equal(degraded.overallStatus, 'degraded')
    assert.equal(degraded.providers.find((provider) => provider.provider === 'perplexity')?.errorCode, 'http_503')

    process.env.PRIME_MODEL_PROVIDER_ORDER = 'meta'
    process.env.PRIME_META_API_KEY = 'synthetic-meta-key'
    process.env.PRIME_META_BASE_URL = 'https://meta.invalid.test/v1'
    const missingMetaModelRequests: string[] = []
    const missingMetaModel = await checkProviderHealth({
      fetchImpl: async (input) => {
        missingMetaModelRequests.push(String(input))
        return new Response('{}', { status: 200 })
      },
    })
    assert.equal(missingMetaModel.overallStatus, 'not_configured')
    assert.equal(missingMetaModel.providers[0].status, 'not_configured')
    assert.equal(missingMetaModelRequests.length, 0, 'Do not probe Meta until a generation model is configured')

    process.env.PRIME_META_MODEL = 'llama-test'
    const configuredMeta = await checkProviderHealth({ fetchImpl: async () => new Response('{}', { status: 200 }) })
    assert.equal(configuredMeta.overallStatus, 'healthy')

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
