import { NextResponse } from 'next/server'
import { isAgentBusAuthorized } from '@/lib/agent-coordination/auth'
import { listAgentWakeRoles } from '@/lib/agent-coordination/active-contract'
import { dispatchNextAgentCoordinationEvent } from '@/lib/agent-coordination/dispatcher'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

type DispatchCycleLog = {
  trigger: 'manual' | 'cron'
  outcome: string
  durationMs: number
  reason?: 'bus_secret_rejected' | 'cron_secret_rejected'
  errorCode?: 'DISPATCH_FAILED' | 'WAKE_ROLE_CONFIG_INVALID'
  rolesConfigured?: number
  dispatched?: number
  idle?: number
  failed?: number
}

function logCycle(payload: DispatchCycleLog) {
  // Deliberately allowlisted: no Error.message, request body, learner data, secrets or payloads.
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

    const outcome = result.status === 'dispatched'
      ? 'dispatched'
      : result.status === 'idle'
        ? 'idle'
        : 'other'

    logCycle({
      trigger: 'manual',
      outcome,
      durationMs: Date.now() - startedAt,
    })

    return NextResponse.json({ ok: true, ...result })
  } catch (error) {
    // Keep the existing response contract; never copy the exception text into telemetry.
    const message = error instanceof Error ? error.message : 'Unable to dispatch coordination work'
    logCycle({
      trigger: 'manual',
      outcome: 'error',
      errorCode: 'DISPATCH_FAILED',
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
  } catch {
    logCycle({
      trigger: 'cron',
      outcome: 'config_error',
      errorCode: 'WAKE_ROLE_CONFIG_INVALID',
      durationMs: Date.now() - startedAt,
    })
    return NextResponse.json({ error: 'Invalid wake configuration' }, { status: 500 })
  }

  if (roles.length === 0) {
    logCycle({
      trigger: 'cron',
      outcome: 'no_roles_configured',
      rolesConfigured: 0,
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
    rolesConfigured: roles.length,
    dispatched,
    idle,
    failed,
    durationMs: Date.now() - startedAt,
  })

  return NextResponse.json({ ok: true, roles, dispatched, results })
}
