# Manual witness authorization — operator procedure

This mechanism is deliberately default-off. The manual Learning Machine endpoint rejects requests unless a matching, unexpired, unused authorization row exists.

## Preconditions

Do not provision a row until all of the following are separately evidenced and explicitly approved:
- Gate A and Gate B are satisfied.
- The account owner explicitly authorizes this exact manual witness.
- The exact canonical Google Drive `sourceFileId` has been independently verified.
- The Production migration has been reviewed and explicitly authorized.
- The global automatic-ingestion freeze remains enabled.

A successful CI run, a draft PR, or a general approval to implement this code is not authorization to provision or execute a witness.

## Provisioning

Generate a high-entropy one-time token in a trusted operator environment:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

Keep the plaintext token only in the operator's secure ephemeral secret store. Compute its SHA-256 hex digest (never store plaintext in Postgres):

```bash
node -e "const c=require('crypto'); console.log(c.createHash('sha256').update(process.argv[1]).digest('hex'))" "$TOKEN"
```

After the migration has been explicitly authorized and applied, insert exactly one row using a parameterized SQL client. Set `authorized_by` to the approving account-owner identity, `source_file_id` to the exact approved Drive file ID, and `expires_at` no later than 15 minutes after `authorized_at`. The database rejects blank/future authorization metadata and any expiry window longer than 15 minutes. Store only the SHA-256 digest in `token_hash`.

Do not paste tokens into GitHub issues, PR comments, source files, logs, or chat.

Example parameterized Postgres insert (pass only the digest, never the plaintext token):

```sql
INSERT INTO manual_witness_authorizations
  (id, token_hash, source_file_id, authorized_by, expires_at)
VALUES
  (gen_random_uuid()::text, $1, $2, $3, $4)
RETURNING id, source_file_id, authorized_at, expires_at;
```

Bind `$1` = SHA-256 hex digest, `$2` = exact approved Drive file ID, `$3` = approving account-owner identity, and `$4` = expiry no later than 15 minutes after the returned `authorized_at`. Confirm the returned row before the approved execution window. Do not insert multiple authorizations for the same witness.

## Execution behavior

Send the plaintext token only in the `x-prime-manual-witness-token` request header, with the exact `sourceFileId` in the JSON body. The endpoint requires an authenticated administrator session and rejects cross-origin mutation. The database performs one atomic conditional UPDATE matching the token digest, exact source ID, unused state, and unexpired state. The authorization is consumed before Drive acquisition; a failed attempt cannot replay it. Replays, wrong-source requests, expired tokens, and already-consumed tokens fail closed.

The endpoint then acquires the canonical Drive transcript and invokes the shared Learning Machine runner. It never accepts caller-assembled transcript content.

## Stop conditions

Do not disable the automatic-ingestion freeze, apply this migration to Production, provision an authorization, trigger the Gustavo witness, merge, or deploy without their separate approvals. Stop at the candidate-specific Teacher Authority checkpoint; only the human teacher may make that decision.
