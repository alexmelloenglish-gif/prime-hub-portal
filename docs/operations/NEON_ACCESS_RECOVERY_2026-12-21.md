# PRIME — Neon access recovery checkpoint

**Recorded:** 2026-12-21  
**Status:** OPEN — access recovery is not complete  
**Repository:** `alexmelloenglish-gif/prime-hub-portal`  
**Purpose:** preserve every currently known, non-secret identifier and access finding so the Neon management path can be recovered without asking the owner to reconstruct known infrastructure details.

## 1. Executive status

The production database has not been shown to be disconnected or lost. The available evidence indicates that the Vercel production project remains bound to a Neon/Postgres database, and the owner has successfully inspected the corresponding project and branch in the Neon Console UI.

However, the separate Neon management integration available to the execution environment has not been able to enumerate the project. Therefore **management/API access recovery remains OPEN**. Visibility in the browser console is not the same as restoring the Neon management connector/API authorization used by automated tools.

Do not close this recovery item until a connected management path can identify this exact project and branch and perform a harmless read-only verification.

## 2. Canonical Neon identifiers

The following values were supplied from the authenticated Neon Console UI by the owner on 2026-12-21:

| Field | Value |
|---|---|
| Neon project name | `neon-sky-forest` |
| Neon project ID | `holy-block-04720208` |
| Branch name | `main` |
| Branch ID | `br-cold-cloud-anwml3lu` |
| Database | `neondb` |
| Branch role | Default / Production |
| Region | AWS US East 1 (N. Virginia) |
| PostgreSQL | 17 |
| Plan | Free |
| Compute | 1 compute; shown inactive at time of inspection |
| Branch count | 1 |
| Database count | 1 |
| Branch created | 2026-04-22 14:18:54 |
| Expiration | Never |
| Console location | `https://console.neon.tech/app/projects/holy-block-04720208/branches/br-cold-cloud-anwml3lu` |

These are operational identifiers, not credentials. Never place connection strings, passwords, API keys, OAuth tokens, cookies, or private keys in this document.

## 3. Vercel binding and production context

The owner-reported Neon UI showed an integration binding to:

- Vercel project: `prime-hub-portal`
- Environment: `Production`
- Deployment domain: `prime-hub-portal-prime-digital-hun-dasboard.vercel.app`
- Linked commit: `8139d241c431257611fc17671fe6282e7fa5272b`
- Commit short SHA: `8139d24`
- Commit subject: `docs: refresh executive status and project return point (#172) Merge the executive status refresh and canonical project return point.`

The repository identity is `alexmelloenglish-gif/prime-hub-portal`.

Previously recorded Vercel project identifiers:

- Vercel project ID: `prj_97TXOV8QcAMgFZUbbZ0MaSNjvSXX`
- Vercel team ID: `team_IzmZVUw0i508RwviU26at2Or`
- Official production domain: `www.primedigitalhub.com.br`

The Vercel project has been observed in prior infrastructure records with the following database-related environment-variable **names** (not values):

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

Presence of variable names in Vercel is evidence of configured bindings, not proof that every value is current or that a database connection succeeds. Do not print or export secret values into logs, chat, GitHub, or this file.

## 4. Access recovery history and current boundary

Prior infrastructure record (2026-10-10) documented:

- Neon management listing returned no PRIME projects.
- Vercel still showed the Postgres/Neon environment bindings.
- Vercel integration-configuration enumeration returned HTTP 403.

A later Neon management lookup for project ID `holy-block-04720208` and organization `org-square-rice-53585324` returned zero projects. A Vercel connector lookup for project integration connections returned 404; integration configuration enumeration returned 403. These are connector/API visibility failures and do not establish that the project or database is absent.

On 2026-12-21, the owner supplied fresh evidence from the Neon Console UI for the exact project and Production branch above. This materially narrows the issue: the project is visible in the owner's browser session, while the separate management connector path remains unresolved.

**Do not conflate these states:**
1. Owner can view project in Neon Console UI — observed and owner-reported on 2026-12-21.
2. Vercel Production contains database-related environment bindings — previously observed; values not disclosed.
3. Neon management connector can enumerate/manage this project — NOT VERIFIED / recovery OPEN.
4. A live SQL connection and read-only query can be executed by this assistant's connected Neon tool — NOT VERIFIED.
5. Production schema has been fully reconciled against migration history — NOT COMPLETE.

## 5. Production migration ledger snapshot — owner-observed

The owner inspected `_prisma_migrations` in the Neon UI on 2026-12-21 and reported 20 rows. Every row had:

- `finished_at` populated;
- `rolled_back_at = NULL`;
- `applied_steps_count = 1`.

No pending or rolled-back row was visible. The latest visible `finished_at` was `2026-09-30 00:43:49.234`. The UI list order was not chronological.

The 20 migration names reported:

1. `20260826090000_adopt_pipeline_schema`
2. `20260918055000_ensure_alexandre_admin_user`
3. `20260828130000_promote_alex_admin`
4. `20260912031500_add_intelligence_authority_firewall`
5. `20260918071500_add_canonical_learning_intelligence_projection`
6. `20260819060000_add_transcript_source_file_id`
7. `20260918051500_add_canonical_learning_record`
8. `20260817153000_add_review_tasks`
9. `20260828111500_add_pipeline_run_attempts`
10. `20260819070000_reconcile_legacy_schema`
11. `20260925013000_add_shared_learning_machine_runner_state`
12. `20260925162500_add_agent_coordination_bus_phase1`
13. `20260925213000_add_agent_coordination_bus_phase2_active`
14. `20260918100000_add_account_learner_relation`
15. `20260817000000_init_schema_baseline`
16. `20260918070000_add_canonical_readback_verification`
17. `20260907111500_add_vocabulary_reuse_sentences`
18. `20260915010000_add_attendance_validation`
19. `20260817160000_complete_pipeline_contract`
20. `20260918090000_add_first_independent_canonical_projection`

The owner did not provide migration checksums in this snapshot. No SQL write, DDL, INSERT, UPDATE, DELETE, migration apply, `migrate deploy`, or `migrate resolve` was performed.

## 6. Repository-to-ledger discrepancy requiring follow-up

At repository commit `8139d241c431257611fc17671fe6282e7fa5272b`, the current `prisma/migrations` directory contained 15 migration folders. The following five names were present in the owner-reported Production ledger but did not have matching folders in that checked repository tree:

- `20260817000000_init_schema_baseline`
- `20260817160000_complete_pipeline_contract`
- `20260819070000_reconcile_legacy_schema`
- `20260826090000_adopt_pipeline_schema`
- `20260912031500_add_intelligence_authority_firewall`

The other 15 ledger names matched the 15 folders found in the repository tree. No repository-only migration folder was identified in that comparison.

A preliminary exact-name GitHub commit search did not find commits for the five missing names. This is not conclusive evidence that the files never existed: historical branches, PR refs, renamed paths, or incomplete search indexing may still contain them. Do not recreate SQL from migration names or infer checksums.

Physical table/column/index state has not yet been independently read from Production by the connected Neon tool. The migration ledger is not a substitute for physical schema inspection.

## 7. Non-secret recovery locations

Inspect these sources before asking the owner for anything:

1. Neon Console project: exact project and branch IDs in section 2.
2. Vercel project: `prime-hub-portal`, project ID above, Production environment.
3. Repository canonical infrastructure record: `docs/operations/INFRA_ACCESS_RECOVERY.md`.
4. Repository operational handoff: `docs/operations/PRIME_AGENT_HANDOFF_2026-11-05.md`.
5. Current return point: `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`.
6. Vercel integration and environment metadata, using the already-recorded project/team IDs.
7. Historical Git refs, pull requests, commit trees and file history for the five unmatched migration folders.

Never ask the owner to repeat project ID, branch ID, database name, Vercel project ID, team ID, or variable names already recorded here.

## 8. Ordered next actions — read-only first

1. **Recover management visibility:** inspect the Neon connector's current account/organization scope and authorization state. Determine whether the tool is connected to the same Neon account/organization that can see project `holy-block-04720208`. Do not create a new Neon project or replace the integration.
2. **Re-enumerate by exact ID:** query project `holy-block-04720208`, then branch `br-cold-cloud-anwml3lu`; do not rely only on fuzzy project-name search.
3. **Reconcile Vercel integration metadata:** inspect the existing `prime-hub-portal` Production binding and integration association using the known IDs. Do not reveal secret values.
4. **Establish a read-only DB witness:** only after management access is restored and compute availability is understood, perform a bounded read-only connectivity check and inspect schema metadata. No data mutation.
5. **Recover migration provenance:** search all accessible branches, PRs, historical trees and commit paths for the five missing migration SQL files. If found, preserve exact contents and checksums; do not edit or apply them.
6. **Reconcile checksums:** obtain the ledger checksums through a safe read-only path and compare against recovered repository files. Report missing/mismatched checksums explicitly.
7. **Update the canonical handoff and return point** with evidence, timestamps, exact tool result, and any remaining blocker.

## 9. Safety invariants

- Production database remains read-only during access recovery.
- No new Neon project, branch, database, role, user, or replacement integration.
- No credential rotation unless a specific invalid/missing credential is proven and the owner explicitly approves the rotation plan.
- Never expose secret values, connection strings, tokens, cookies, or private keys.
- No SQL writes, DDL, migrations, `migrate deploy`, or `migrate resolve`.
- `PIPELINE_AUTOMATION_FROZEN = true` remains preserved.
- No learner ingestion, retry, Teacher Authority action, attendance mutation, deletion, or anonymization.
- Do not declare Neon access recovered merely because the owner can see the console or because Vercel contains environment-variable names.

## 10. Closure criteria

This item can be marked **RECOVERED** only when all of the following are evidenced:

- The connected Neon management tool can identify project `holy-block-04720208`.
- It can identify Production branch `br-cold-cloud-anwml3lu` and database `neondb`.
- A read-only connection/read-back succeeds without exposing credentials.
- The physical schema and migration ledger are captured sufficiently to reconcile the five unmatched migration records.
- The result is recorded in this repository's canonical operations docs.

**Current disposition: OPEN — Neon Console UI visibility confirmed by owner; automated management access and direct read-only database verification remain unresolved.**


---

## 2026-12-21 — CONNECTED READ-ONLY SESSION UPDATE

The sections above describe owner-observed Console UI and the separate management connector limitation. A subsequent connected Neon read-only session on 2026-12-21 successfully identified and inspected Production project `holy-block-04720208`, branch `br-cold-cloud-anwml3lu`, database `neondb`, including physical schema/migration metadata. Therefore statements that direct read-only DB verification is NOT VERIFIED are superseded for that connected session. This does NOT prove Neon management API/CLI recovery, does NOT authorize writes, and does NOT close schema/migration reconciliation. See the current return point and `NEON_PRODUCTION_RECONCILIATION_2026-12-21.md` on PR #194 (still unmerged) for exact findings.
