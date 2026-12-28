import { getServerSession } from 'next-auth'
import { NextResponse } from 'next/server'
import { authOptions } from '@/lib/auth'
import { PIPELINE_AUTOMATION_FROZEN, pipelineFreezePayload } from '@/lib/pipeline-freeze'
import { retryFailedPipelineRun } from '@/lib/pipeline/run'
import { isAdminUser } from '@/lib/student-data'
import { rejectCrossOriginMutation } from '@/lib/request-security'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 300

export async function POST(request: Request) {
  const originError = rejectCrossOriginMutation(request)
  if (originError) return originError

  const session = await getServerSession(authOptions)
  if (!session?.user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  }
  if (!isAdminUser(session.user)) {
    return NextResponse.json({ error: 'Administrator access required' }, { status: 403 })
  }

  if (PIPELINE_AUTOMATION_FROZEN) {
    console.warn(JSON.stringify({ event: 'pipeline_retry_blocked', code: 'PIPELINE_AUTOMATION_FROZEN' }))
    return NextResponse.json(pipelineFreezePayload('admin-pipeline-retry'), { status: 503 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 })
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'invalid_request_body' }, { status: 400 })
  }

  const requestBody = body as Record<string, unknown>
  const expectedPipelineRunId = typeof requestBody.pipelineRunId === 'string'
    ? requestBody.pipelineRunId.trim()
    : ''
  const sourceFileId = typeof requestBody.sourceFileId === 'string'
    ? requestBody.sourceFileId.trim()
    : ''
  if (!expectedPipelineRunId) {
    return NextResponse.json({ error: 'pipelineRunId is required' }, { status: 400 })
  }
  if (requestBody.sourceFileId !== undefined && typeof requestBody.sourceFileId !== 'string') {
    return NextResponse.json({ error: 'sourceFileId must be a string' }, { status: 400 })
  }

  try {
    const result = await retryFailedPipelineRun({
      sourceFileId: sourceFileId || undefined,
      expectedPipelineRunId,
      requestedBy: session.user.email || session.user.id || 'admin',
    })
    return NextResponse.json(result)
  } catch (error) {
    const message = error instanceof Error ? error.message : ''
    const notFound = /not found/i.test(message)
    const conflict = /latest pipeline run changed|does not match the preserved pipeline transcript|only the latest failed pipeline run|normalized identity|shared-run identity no longer matches the preserved transcript|teacher authority/i.test(message)
    const providerFailure = /provider|gemini|model generation/i.test(message)
    const status = notFound ? 404 : conflict ? 409 : providerFailure ? 502 : 500
    const code = notFound
      ? 'pipeline_run_not_found'
      : conflict
        ? 'pipeline_retry_conflict'
        : providerFailure
          ? 'pipeline_provider_unavailable'
          : 'pipeline_retry_failed'
    console.error(JSON.stringify({
      event: 'pipeline_retry_failed',
      errorName: error instanceof Error ? error.name : 'UnknownError',
      code,
    }))
    return NextResponse.json({ error: code }, { status })
  }
}
