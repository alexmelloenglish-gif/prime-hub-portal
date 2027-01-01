# PRIME infrastructure access recovery

> **HISTORICAL / SUPERSEDED FOR FIREBASE (2027-01-01).** This note contains former Firebase environment bindings and recovery assumptions. The current dashboard runtime no longer uses Firebase Admin/Firestore. Do not treat the `FIREBASE_*` keys below as current required Vercel configuration, and do not execute Firestore read/write or credential procedures based on this document. The separate Google Drive/Docs WIF path remains; do not delete shared WIF resources. Use the latest PRIME_CURRENT_RETURN_POINT and Issue #112 for current operational state and authorization.

Status: canonical operational recovery note  
Date: 2026-10-10  
Latest Neon checkpoint: [NEON_ACCESS_RECOVERY_2026-12-21.md](./NEON_ACCESS_RECOVERY_2026-12-21.md) — OPEN; Console UI visibility was reported by the owner, but automated Neon management access is not yet restored.

## Current status — 2026-12-21

The exact Production Neon project and branch are now documented in the dated checkpoint linked above:
- Project: `holy-block-04720208` (`neon-sky-forest`)
- Branch: `br-cold-cloud-anwml3lu` (`main`)
- Database: `neondb`
- Region: AWS US East 1 (N. Virginia)
- PostgreSQL 17; compute was shown inactive in the owner's Console UI inspection.

The owner can see this project in the Neon Console UI. The separate Neon management connector still has not demonstrated project enumeration or direct read-only DB access. **Do not mark access recovery complete.** Read the dated checkpoint for the 20-row migration ledger snapshot, the five unmatched migration names, recovery sequence, and safety invariants.

## Principle

Alexandre is not the credential registry.

Before asking Alexandre for any infrastructure credential, an executor must inspect the connected systems and the canonical locations below. Do not ask the user to reconstruct credentials, project IDs, database names, or integration history that already exists in the infrastructure.

Never commit plaintext secrets to Git.

## Canonical infrastructure locations

### GitHub
- Repository: `alexmelloenglish-gif/prime-hub-portal`

### Vercel
- Project ID: `prj_97TXOV8QcAMgFZUbbZ0MaSNjvSXX`
- Team ID: `team_IzmZVUw0i508RwviU26at2Or`
- Production domain: `https://www.primedigitalhub.com.br`

The Vercel project currently contains production database bindings under these environment keys:
- `DATABASE_URL`
- `DATABASE_URL_UNPOOLED`
- `POSTGRES_URL`
- `POSTGRES_PRISMA_URL`
- `POSTGRES_URL_NON_POOLING`
- `POSTGRES_HOST`
- `POSTGRES_DATABASE`
- `PGDATABASE`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `NEON_PROJECT_ID`

These values are environment-managed secrets/configuration. Their presence proves the production application still has database configuration even if a separate management connector cannot enumerate the Neon project.

### Firebase
Production student access also depends on Vercel-managed Firebase bindings:
- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`
- `FIREBASE_STUDENT_COLLECTION`
- `PRIME_FIREBASE_MODE`

## Current Neon management boundary

On 2026-10-10:
- the connected Neon management tool returned no PRIME projects;
- the Vercel project still contained all Postgres/Neon environment bindings;
- Vercel integration-configuration enumeration returned HTTP 403.

On 2026-12-21, the owner supplied fresh Console UI evidence for the exact project, Production branch, database, region, Postgres version, and compute status. This confirms owner-side Console visibility, but does not restore the separate management connector/API path. The dated checkpoint records exact identifiers and the migration ledger snapshot.

Therefore the correct diagnosis is:

**Production database binding present; owner-side Neon Console visibility reported; automated Neon management visibility and direct read-only DB access remain unresolved.**

Do not call this a database disconnect without runtime evidence.

## Recovery order

When database access is needed:

1. Read `NEON_ACCESS_RECOVERY_2026-12-21.md` first and reuse its exact project/branch/database identifiers.
2. Verify the production deployment is READY.
3. Verify Vercel still contains the expected database environment key names; do not print secret values.
4. Use the application's existing runtime path only when a safe read can answer the question.
5. Check the Neon management connection for exact project visibility and account/organization scope.
6. Check Vercel integration metadata if authorized.
7. If management visibility is unavailable but runtime binding remains healthy, record an access-layer blocker; do not ask Alexandre to remember credentials.
8. Never copy secret values into GitHub issues, PR comments, chat, docs, or source files.

## User-burden rule

A request to Alexandre is allowed only when:
- the required information is not present in GitHub, Vercel, connected Drive, connected mail, connected calendar, connected database tools, or canonical operations records; and
- the missing information cannot be safely inferred or recovered from those systems.

The executor must state which sources were checked before escalating to Alexandre.

## Secret rotation / replacement

If a credential is truly missing or invalid, create or rotate it in the owning platform and update Vercel through the platform's secret/environment mechanism. Never treat the user as long-term secret storage.

## Closure evidence

This document stores recovery locations and identifiers only. It intentionally stores no secret material. Access recovery is not complete until the dated Neon checkpoint's closure criteria are met.


## 2026-12-21 — CORREÇÃO DE ESTADO DO ACESSO NEON

Correção append-only do diagnóstico histórico acima: nesta data, a sessão Neon conectada ao ChatGPT conseguiu enumerar/inspecionar o projeto Production `holy-block-04720208`, branch `br-cold-cloud-anwml3lu` (`main`), database `neondb`, por operações read-only. Portanto, a frase anterior de que acesso direto read-only ainda não foi demonstrado está supersedida para essa sessão e para essa verificação.

Escopo que NÃO foi comprovado por isso: Neon CLI local, Neon management API/MCP em outras sessões, escrita, DDL, migrations, alteração de dados ou execução de pipeline. Nenhuma escrita foi executada. A reconciliação de schema/migrations permanece OPEN; consultar o ponto único de retomada.
