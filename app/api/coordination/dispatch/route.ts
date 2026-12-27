import { NextResponse } from 'next/server'
import { isAgentBusAuthorized } from '@/lib/agent-coordination/auth'
import { listAgentWakeRoles } from '@/lib/agent-coordination/active-contract'
import { dispatchNextAgentCoordinationEvent } from '@/lib/agent-coordination/dispatcher'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

function logCycle(payload: Record<string, unknown>) {
  console.log(JSON.stringify({ event: 'coordination_dispatch_cycle', ...payload }))
}

function isCronAuthorized(request: Request) {
  const secret = process.env.CRON_SECRET?.trim()
  if (!secret) return false
  return request.headers.get('authorization') === `Bearer ${secret}`
}

export async function POST(request: Request) {
  const startedAt = Date.now()

  if (!isAgentBusAuthorized(request)) {
    logCycle({
      trigger: 'manual',
      outcome: 'unauthorized',
      reason: 'bus_secret_rejected',
      durationMs: Date.now() - startedAt,
    })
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

    logCycle({
      trigger: 'manual',
      outcome: result.status,
      eventId: result.event?.id ?? null,
      durationMs: Date.now() - startedAt,
    })

    return NextResponse.json({ ok: true, ...result })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to dispatch coordination work'
    logCycle({
      trigger: 'manual',
      outcome: 'error',
      error: message,
      durationMs: Date.now() - startedAt,
    })
    return NextResponse.json({ error: message }, { status: 400 })
  }
}

export async function GET(request: Request) {
  const startedAt = Date.now()

  if (!isCronAuthorized(request)) {
    logCycle({
      trigger: 'cron',
      outcome: 'unauthorized',
      reason: 'cron_secret_rejected',
      durationMs: Date.now() - startedAt,
    })
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let roles: string[]
  try {
    roles = listAgentWakeRoles()
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Invalid wake configuration'
    logCycle({
      trigger: 'cron',
      outcome: 'config_error',
      error: message,
      durationMs: Date.now() - startedAt,
    })
    return NextResponse.json({ error: message }, { status: 500 })
  }

  if (roles.length === 0) {
    logCycle({
      trigger: 'cron',
      outcome: 'no_roles_configured',
      roles: [],
      durationMs: Date.now() - startedAt,
    })
    return NextResponse.json({ ok: true, roles, dispatched: 0, results: [] })
  }

  const results: unknown[] = []
  let dispatched = 0
  let idle = 0
  let failed = 0

  for (const role of roles) {
    const roleStartedAt = Date.now()
    try {
      const result = await dispatchNextAgentCoordinationEvent({
        targetRole: role,
        dispatcherId: 'vercel-cron',
      })

      if (result.status === 'dispatched') dispatched += 1
      else if (result.status === 'idle') idle += 1
      else failed += 1

      results.push({
        role,
        ...result,
        durationMs: Date.now() - roleStartedAt,
      })
    } catch (error) {
      failed += 1
      const message = error instanceof Error ? error.message : 'dispatch failed'
      results.push({
        role,
        status: 'failed',
        error: message,
        durationMs: Date.now() - roleStartedAt,
      })
    }
  }

  logCycle({
    trigger: 'cron',
    outcome: failed > 0 ? 'partial_failure' : dispatched > 0 ? 'dispatched' : 'idle',
    roles,
    dispatched,
    idle,
    failed,
    durationMs: Date.now() - startedAt,
  })

  return NextResponse.json({ ok: true, roles, dispatched, results })
}
