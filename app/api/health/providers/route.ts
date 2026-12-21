import { NextResponse } from 'next/server'
import { checkProviderHealth } from '@/lib/pipeline/provider-health'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const requiredToken = process.env.PRIME_HEALTH_TOKEN

  if (!requiredToken) {
    return NextResponse.json(
      {
        error: 'PROVIDER_HEALTH_MISCONFIGURED',
        message: 'Provider health endpoint is unavailable until PRIME_HEALTH_TOKEN is configured.',
      },
      { status: 503 },
    )
  }

  if (request.headers.get('x-prime-health-token') !== requiredToken) {
    return NextResponse.json(
      {
        error: 'PROVIDER_HEALTH_UNAUTHORIZED',
        message: 'Provider health endpoint requires a valid health token.',
      },
      { status: 401 },
    )
  }

  const report = await checkProviderHealth()
  const statusCode = report.overallStatus === 'healthy' ? 200 : 503

  return NextResponse.json(report, {
    status: statusCode,
    headers: { 'cache-control': 'no-store' },
  })
}
