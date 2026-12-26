import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  return NextResponse.json(
    {
      ok: false,
      errorCode: 'FIRESTORE_RUNTIME_FROZEN',
      message: 'Firestore access is intentionally disabled. The dashboard uses repository snapshots and Neon/PostgreSQL projections.',
      source: 'repository',
    },
    { status: 410 }
  )
}
