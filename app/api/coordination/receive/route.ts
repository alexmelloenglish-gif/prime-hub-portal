import { timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'
import { acknowledgeAgentCoordinationEvent } from '@/lib/agent-coordination/store'
import { getPrismaClient } from '@/lib/prisma'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const IDENTITY_FIELDS = ['workstreamId', 'senderRole', 'targetRole', 'eventType', 'repo', 'sha'] as const

function secretMatches(actual: string | null, expected: string) {
  if (!actual) return false
  const actualBuffer = Buffer.from(actual)
  const expectedBuffer = Buffer.from(expected)
  if (actualBuffer.length !== expectedBuffer.length) return false
  return timingSafeEqual(actualBuffer, expectedBuffer)
}

export async function POST(request: Request) {
  const expectedSecret = process.env.PRIME_AGENT_WAKE_SECRET?.trim()
  if (!expectedSecret) {
    return NextResponse.json(
      { error: 'Coordination receiver is not configured' },
      { status: 503 },
    )
  }

  if (!secretMatches(request.headers.get('x-prime-agent-wake-secret'), expectedSecret)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json() as Record<string, unknown>
    const coordinationEventId =
      typeof body.coordinationEventId === 'string' ? body.coordinationEventId.trim() : ''
    const claimant =
      typeof body.claimedBy === 'string' ? body.claimedBy.trim().toLowerCase() : ''

    if (!coordinationEventId) {
      return NextResponse.json({ error: 'coordinationEventId is required' }, { status: 400 })
    }
    if (!claimant) {
      return NextResponse.json({ error: 'claimedBy is required' }, { status: 400 })
    }

    const prisma = getPrismaClient()
    const event = await prisma.agentCoordinationEvent.findUnique({
      where: { id: coordinationEventId },
    })
    if (!event) {
      return NextResponse.json({ error: 'Coordination event not found' }, { status: 404 })
    }

    if (!event.claimedBy || event.claimedBy.trim().toLowerCase() !== claimant) {
      return NextResponse.json(
        { error: 'Coordination event lease is not held by this worker' },
        { status: 409 },
      )
    }

    const persisted = event as unknown as Record<string, unknown>
    const mismatched = IDENTITY_FIELDS.filter((field) => {
      const expected = persisted[field]
      const supplied = body[field]
      if (expected === null && supplied === undefined) return false
      return expected !== supplied
    })
    if (mismatched.length > 0) {
      return NextResponse.json(
        { error: `Wake payload does not match persisted event: ${mismatched.join(', ')}` },
        { status: 400 },
      )
    }

    const ack = await acknowledgeAgentCoordinationEvent({
      eventId: coordinationEventId,
      acknowledgedBy: claimant,
      ackStatus: body.ackStatus ?? 'ACKNOWLEDGED',
      claimedBy: claimant,
      requireActiveLease: true,
    })

    return NextResponse.json(
      {
        ok: true,
        duplicate: ack.duplicate,
        coordinationEventId: ack.event.id,
        ackStatus: ack.event.ackStatus,
        acknowledgedBy: ack.event.acknowledgedBy,
      },
      { status: 202 },
    )
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Invalid coordination wake'
    const status =
      message.includes('already') || message.includes('raced')
        ? 409
        : message.includes('lease')
          ? 409
          : 400
    return NextResponse.json({ error: message }, { status })
  }
}
