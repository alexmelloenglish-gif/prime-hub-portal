import { createHash } from 'node:crypto'
import { getPrismaClient } from '@/lib/prisma'

/**
 * Consumes one durable, source-bound manual witness authorization.
 * The conditional UPDATE is atomic: concurrent/replayed requests cannot both win.
 * Tokens are never stored in plaintext.
 */
export async function consumeManualWitnessAuthorization(input: {
  token: string
  sourceFileId: string
  requestedBy: string
}): Promise<boolean> {
  const tokenHash = createHash('sha256').update(input.token).digest('hex')
  const prisma = getPrismaClient()
  const consumed = await prisma.$queryRaw<Array<{ id: string }>>`
    UPDATE manual_witness_authorizations
       SET consumed_at = NOW(),
           consumed_by = ${input.requestedBy}
     WHERE token_hash = ${tokenHash}
       AND source_file_id = ${input.sourceFileId}
       AND consumed_at IS NULL
       AND authorized_by <> ''
       AND authorized_at <= NOW()
       AND expires_at > NOW()
       AND expires_at <= authorized_at + INTERVAL '15 minutes'
    RETURNING id
  `
  return consumed.length === 1
}
