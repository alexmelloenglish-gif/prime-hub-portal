import { NextResponse } from 'next/server'
import { isAgentBusAuthorized } from '@/lib/agent-coordination/auth'
import { listAgentWakeRoles } from '@/lib/agent-coordination/active-contract'
import { dispatchNextAgentCoordinationEvent } from '@/lib/agent-coordination/dispatcher'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

function isCronAuthorized(request: Request) {
  const secret = process.env.CRON_SECRET?.trim()
  if (!secret) return false
  return request.headers.get('authorization') === `Bearer ${secret}`
}

export async function POST(request: Request) {
  if (!isAgentBusAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json() as Record<string, unknown>
    const result = await dispatchNextAgentCoordinationEvent({
      targetRole: typeof body.targetRole === 'string' ? body.targetRole : '',
      dispatcherId: typeof body.dispatcherId === 'string' ? body.dispatcherId : '',
      workstreamId: typeof body.workstreamId === 'string' ? body.workstreamId : null,
      leaseSeconds: typeof body.leaseSeconds === 'number' ? body.leaseSeconds : undefined,
    })

    return NextResponse.json({ ok: true, ...result })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to dispatch coordination work'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}

export async function GET(request: Request) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const roles = listAgentWakeRoles()
  if (roles.length === 0) {
    return NextResponse.json({ ok: true, roles, dispatched: 0, results: [] })
  }

  const results: unknown[] = []
  for (const role of roles) {
    try {
      results.push({
        role,
        ...(await dispatchNextAgentCoordinationEvent({
          targetRole: role,
          dispatcherId: 'vercel-cron',
        })),
      })
    } catch (error) {
      results.push({
        role,
        status: 'failed',
        error: error instanceof Error ? error.message : 'dispatch failed',
      })
    }
  }

  return NextResponse.json({ ok: true, roles, results })
}
