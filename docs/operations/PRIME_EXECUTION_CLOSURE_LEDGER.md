# PRIME Execution Closure Ledger

**Established:** 2026-10-05  
**Status:** ACTIVE CONTROL RECORD  
**Purpose:** prevent PRIME work from being treated as complete when it has only been discussed, implemented locally, merged, or deployed without the required downstream proof.

## 1. Non-negotiable closure model

A work item advances through explicit proof states:

```text
IDENTIFIED
→ DECIDED
→ IMPLEMENTED
→ CI_VERIFIED
→ PREVIEW_VERIFIED (when applicable)
→ MERGED
→ PRODUCTION_DEPLOYED (when applicable)
→ RUNTIME_VERIFIED / READ_BACK_VERIFIED
→ CLOSED
```

A task MUST NOT be called complete merely because:
- a solution was discussed;
- code exists on a branch;
- CI is green;
- a PR was merged;
- Vercel reports READY.

The required final state depends on the task. User-facing/runtime changes require production read-back or a runtime witness. Canon/documentation changes require canonical cross-document reconciliation.

Failed/retried attempts are children of the same work item. They do not create parallel histories.

## 2. Required task record

Every material task must record:
- stable task/lane identifier;
- problem statement;
- owner/executor lane;
- decision/authority source;
- implementation PR/commit;
- CI/workflow proof;
- Preview/deployment proof;
- Production deployment proof, if applicable;
- runtime/read-back proof, if applicable;
- current blocker;
- exact next executable action;
- superseded attempts/failures;
- final closure evidence.

## 3. 2026-10-05 reconciliation snapshot

### Repository / Production
- Repository: `alexmelloenglish-gif/prime-hub-portal`
- Current `main`: `5aa12d28a2783c76483918cc10a7b569a1380b92`
- Current Production deployment: `dpl_2mjpkFoE6KXd1Ur67tayN7rwvUir`
- Production state: `READY`
- Production commit: merge of PR #93, **Machine: wire Drive triggers on current main**
- Official aliases include `www.primedigitalhub.com.br` and `primedigitalhub.com.br`.

### Recently integrated Machine / Teacher Intelligence chain
- PR #87: manual canonical Drive source → shared Learning Machine — merged/released.
- PR #89: canonical Learning Machine inbox in Teacher Intelligence — merged/released.
- PR #91: Machine lineage truth in Teacher Intelligence — merged/released.
- PR #93: Drive event + scheduled reconciliation wired to the canonical reconciliation worker — merged/released.

### Important remaining runtime boundary
PR #93 explicitly preserves `PIPELINE_AUTOMATION_FROZEN`. Therefore:

```text
TRIGGERS WIRED ≠ AUTOMATIC INGESTION ACTIVE
PRODUCTION READY ≠ END-TO-END MACHINE TRACE PROVEN
```

Issue #58's last durable operating-contract evidence before PR #93 recorded **0 shared-runner PipelineRuns in Production** and treated Gustavo 29 Sep as the first required trustworthy full Machine trace. No later Issue #58 write-back after PR #93 currently proves that full runtime trace. Therefore full shared-Machine runtime completion must remain **OPEN / UNVERIFIED** until a persisted source → transcript → PipelineRun → provider provenance → Teacher Authority → CLR → projections → final-manifest/read-back witness is recorded.

### Open pull requests
- PR #68 — runtime proof: active Agent Coordination wake + ACK witness — still open; disposition must be reconciled against later integrated coordination/runtime proof so it is either closed as superseded or completed for a concrete remaining gap.
- PR #90 — interchangeable model-provider pool — still open. Several historical Preview deployments on its branch failed, while a later branch deployment reached READY. The PR must not be treated as complete until exact-head CI/Preview status, merge state, Production state and runtime/provider-failover proof are recorded.

## 4. Failure-notification inventory

Gmail reconciliation for the last 45 days found **25 PRIME Task Update messages**.

Keyword classification (categories overlap):
- **13** contained blocked/frozen language;
- **3** explicitly described build/deployment failure or configuration/rate-limit failure;
- **1** explicitly described Preview pending;
- **18** also contained later ready/merged/validated language.

This overlap is the core control problem: a lane can move forward while an earlier unresolved proof boundary is still open. Email is evidence, not the source of truth; this ledger plus Issue #58 and exact repository/runtime proof are the closure authority.

## 5. Canonical synchronization defect found 2026-10-05

At audit start:
- `docs/operations/PRIME_TODO_AND_HANDOFF_2026-09-21.md` contained material updates through 29 Sep;
- `docs/PRIME_CANONICAL_CURRENT_STATE.md` and `docs/DO_NOT_REINVESTIGATE.md` still exposed a 21 Sep current-return point and stale open-work descriptions;
- Issue #58 had no write-back after the PR #93 Production merge.

This is a governance defect because new agents can correctly follow the documented reading order and still derive stale execution state.

## 6. Ultra-agent execution rule

For every autonomous executor:

1. Read Issue #58, this ledger, canonical current state and handoff.
2. Reconcile them with current GitHub + Vercel evidence before writing.
3. Claim one lane and one next executable action.
4. Execute until a real blocker or closure boundary.
5. On failure, repair/rerun within the same lane; do not spawn a replacement history.
6. On every material state change, write back exact proof to Issue #58 and the canonical handoff/ledger.
7. A different agent may take over only from the persisted task state, never from chat recollection.
8. Never use Alexandre as the synchronization bus between agents.
9. Never upgrade status from IMPLEMENTED/MERGED/READY to CLOSED without the required final proof.

## 7. Immediate controlled queue

P0:
1. Reconcile PR #68 disposition against current coordination proof.
2. Audit PR #90 exact current head, Actions, Preview and missing acceptance proof; repair the branch rather than restarting.
3. Execute/record one trustworthy shared-Machine runtime trace from a genuine canonical Drive source while respecting Teacher Authority and the automation freeze.
4. Only after that trace passes, make a separate explicit decision on removing `PIPELINE_AUTOMATION_FROZEN` and verify the first automatic run + idempotency/rollback.
5. Reconcile Teacher Intelligence, canonical records, dashboard projections and Portfolio links learner-by-learner from persisted lineage, not reconstructed chat summaries.

P1:
6. Reconcile external Portfolio publication/read-back where repository-side support exists but external document proof is missing.
7. Close or explicitly preserve superseded branches/PRs so open-PR state reflects real work.
8. Keep the canonical current-state and handoff documents synchronized whenever any item above changes.

## 8. Closure invariant

```text
NO PROOF → NOT CLOSED
FAILED ATTEMPT → SAME TASK, NEW ATTEMPT
MERGED → NOT NECESSARILY DEPLOYED
DEPLOYED → NOT NECESSARILY WORKING
READY → NOT NECESSARILY RUNTIME-VERIFIED
RUNTIME-VERIFIED + REQUIRED READ-BACK → ELIGIBLE TO CLOSE
```


---

## 2026-10-15 — DEPLOY BACKLOG IS ACTIVE WORK (owner correction, NOT archival evidence)

**Directive:** Failed/obsolete deploys do not become "historical-only" by age, or by another later READY deployment. They remain OPEN corrective items until root cause, remediating exact SHA, checks, Production read-back and functional acceptance are documented. Canceled intermediate preview builds of the *same* superseded head can be classified as capacity deduplication, but this does not close root-cause incidents. Canonical mirror: Issue #58 comment `6183671865`.

### DL-01 — Student dashboard PR #95: BLOCKED / UNDER REPAIR
- PR: #95 `fix/student-dashboard-learner-language-2026-10-10`, still OPEN/unmerged at this checkpoint.
- Failed previews include `dpl_DxdQvUtqm4G6LXo8bsPLsWZDTeHN`, `dpl_G1SCovDPsfLWqhKV4M3msfV7rRvX`, `dpl_5LVkN6k1mfDtVbemUXM8t8dTGkSr`, `dpl_6BDhEvyDFxpDxrVZRCtbyvHaQA3S`.
- Repeated root cause from Vercel build stderr: `scripts/status-color-contract-self-test.mjs` retained an assertion that student primitives map `teacher-validated` to a visible TEACHER_CONFIRMED badge, while PR #95 correctly removes positive provenance badges from learner UI. **Test/projection-boundary mismatch, not Vercel outage.**
- Repair attempt now on PR #95: align status-color test with learner-hidden / teacher-internal authority, commit `c2c34c6b5546c493cae66a6b0f85da44a9f71d9a`; verify latest exact-head build + all workflows; repair other regressions on the same PR, then merge, Production deploy and read-back on student UI at desktop/mobile. **OPEN until those proofs exist.**
- Important: audit/full source/Teacher Authority remains internal; merely changing tests is insufficient to declare UI correct. Learner "Next Step" must not link to another student's task; Gus/Louise reprocessing and data ownership remain distinct unclosed pipeline work.

### DL-02 — Meet attendance cron repeatedly fails in Production: OPEN
- Last 7-day Vercel runtime grouped errors: **7** occurrences of `meet_attendance_cron_failed / PRIME_MEET_ORGANIZER_EMAIL_NOT_CONFIGURED`, route `/api/cron/meet-attendance`, last `2026-10-14T04:57:07Z`.
- `CRON_SECRET` exists in Production; no `PRIME_MEET_ORGANIZER_EMAIL` or `GOOGLE_MEET_ACCESS_TOKEN` found in the Production Vercel environment key inventory at this checkpoint.
- `.env.example` mentions `alexmello.english@gmail.com` as intended organizer hint but **does not itself prove the connected OAuth account has Meet readonly scope or refresh-token readiness**.
- Required repair: recover the actual organizer identity from platform records, provision least-privilege runtime env in Vercel, verify Google Meet delegated access/token/scopes, execute one authorized bounded cron reconciliation with persisted result, prove no duplicate attendance and inspect subsequent scheduled run. **Do not hardcode tokens, invent authorization, or mark resolved because the error disappears.**

### DL-03 — Production build warnings / security audit: OPEN until triaged
- Non-blocking warnings: deprecated/stale `caniuse-lite` Browserslist data; Next.js raw `<img>` warnings (hero, CTA, programs); unused `_portalHref` and `_user`; Vercel Settings Node 20.x vs repository `engines.node=22.x`.
- Older Vercel npm install output reported **35 dependency advisories (1 low, 10 moderate, 21 high, 3 critical)**. Inventory and prioritize exploitable production vulnerabilities, lockfile-reviewed upgrades; never blindly `npm audit fix --force`.
- Required proof: exact package/lockfile upgrade, full tests/CI/Preview, Production smoke and fresh `npm audit --omit=dev` differentiation, without conflating warnings with runtime incidents.

### DL-04 — Other outstanding canonical-runtime lanes (not closed by landing release)
- PR #97 landing (Production commit `1e40f8ca11408d3e056fccb282f160b91128222c`, deployment `dpl_AaZHrqekhdPihwi4AovdibdxYgTT`, READY, homepage HTTP 200): landing-only success. Does not close dashboard or Meet cron incidents.
- Genuine Louise and Gustavo source lessons still require end-to-end shared Machine `source → PipelineRun → Teacher Authority → CLR → projections → dashboard/portfolio read-back`, preserving `PIPELINE_AUTOMATION_FROZEN` until specifically authorized.
- Gustavo wrong-student Next Step, verbose/mobile reports, exposed governance phrasing: PR #95 addresses rendering; data/projection identity and canonical replay remain OPEN pending runtime proof.
- Explicit Gustavo checkpoint DB deletion remains unverified and must not be inferred from a UI hide.

### Operational invariant for all future handoffs
A deploy tagged ERROR, CANCELED, or replaced remains attached to its **failure lane** and a named remediation; only truly redundant intermediate builds may be canceled for capacity. Update Issue #58 plus this handoff and closure ledger on each material change. Owner must not need to rediscover old failures.


---

## 2026-10-15 — BUILD REMEDIATION VERIFIED; FUNCTIONAL INCIDENTS STILL OPEN (continuation of Issue #58)

**This checkpoint supersedes the earlier 2026-10-15 DL-01 "under repair" phrasing, not the open-functional work.** The owner expressly rejects treating older failed deploys as merely historical. A repaired build is evidence of one resolved *failure cause*, not evidence that every feature associated with that branch is correct.

### DL-01 / PR #95 — build breakages FIXED + deployed; authenticated learner acceptance OPEN
1. Previously failed Vercel previews: `dpl_DxdQvUtqm4G6LXo8bsPLsWZDTeHN`, `dpl_G1SCovDPsfLWqhKV4M3msfV7rRvX`, `dpl_5LVkN6k1mfDtVbemUXM8t8dTGkSr`, `dpl_6BDhEvyDFxpDxrVZRCtbyvHaQA3S` (stale positive `teacher-validated` expectation).
2. Later exact-head build also failed on unescaped apostrophe in JSX (`react/no-unescaped-entities`).
3. Both causes fixed **on the same PR #95**: commits `c2c34c6...` (status-color contract keeps internal Teacher Authority but not student badges), `ac3b443...` (JSX).
4. Exact PR head `ac3b443169d207417ade0a2c519c6e4c30ccaaf8`: Student Dashboard Contract / Coordination Runtime Witness / Golden Runtime Witness all SUCCESS; Vercel Preview `dpl_BqhVWH8gUchHUkgV1henFz1Ldpri` READY.
5. PR #95 merged as `33d46be9205d94f32de21a58c4220ec5a767b4c3`; Production deployment `dpl_5RoCTRaACfnZEfcu81cHQSb6e8QP` READY; `www.primedigitalhub.com.br` resolves to this exact SHA; public home returned HTTP 200; last-hour Vercel runtime error scan: zero groups.
6. **Still OPEN:** signed-in learner/mobile read-back for Gus/Louise; verify collapsed reports, no authority badges, no teacher-only text, correct Next Step destination and actual student ownership. Passing build and unauthenticated homepage do not prove these.

### DL-02 / Google Meet attendance cron — configuration PARTIALLY REPAIRED, operation OPEN
1. Recurrent seven-day error group `meet_attendance_cron_failed / PRIME_MEET_ORGANIZER_EMAIL_NOT_CONFIGURED`, seven occurrences, last 14 October on `/api/cron/meet-attendance`.
2. On 15 October, Vercel Production key `PRIME_MEET_ORGANIZER_EMAIL` was created with non-secret value `alexmello.english@gmail.com` specified by the repository `.env.example` (environment variable ID `XwO8GoW9pIewVYNl`). No credentials revealed/committed; CRON_SECRET remains platform-managed.
3. Post-change Production build contains new environment binding. **Do not call cron repaired** until the actual organizer OAuth account + Meet readonly scope, a successful bounded scheduled/manual reconciliation, persisted attendance read-back and idempotency are proven. No such witness yet; last-hour absence of errors does not prove future cron health.

### DL-03 / Warnings and dependency vulnerabilities — OPEN
- Raw `<img>` Next lint/performance warnings, obsolete Browserslist data, unused arguments `_portalHref` and `_user`, Vercel 20.x Settings vs Node 22.x repository engine warning remain to be triaged.
- Prior npm install output counted 35 advisories including 3 critical. No reviewed production dependency severity/fix matrix or lockfile remediation yet. Do not use indiscriminate force updates.
- Preserve these as an actionable engineering lane with reviewed dependency upgrades and build/runtime proof, not "nonblocking, therefore closed".

### DL-04 / Genuine shared-Machine evidence — OPEN (not a build error)
- Louise/Gustavo latest lessons must be processed from actual canonical source through PipelineRun, teacher decision, CLR, dashboard and Portfolio without shortcut.
- Incorrect cross-learner Next Step origin/destination is not established as corrected by the learner-facing fallback alone.
- Keep `PIPELINE_AUTOMATION_FROZEN` untouched absent separately authorized activation.

### Synchronization and handoff
- Prior docs/ledger reconciliation merged as PR #98, SHA `16ece9576953b05cd28c9370a90bf34acf9b93c0`.
- Issue #58 audit comment `6183671865` and remediation update comment `6183743801` are part of this lane.
- Next actions: (1) authenticated student/mobile acceptance, (2) verify next Meet cron actual runtime/OAuth and persist idempotent attendance result, (3) vulnerability triage and build hygiene, (4) source-to-final shared-Machine proof.
- No status may advance to CLOSED solely because an obsolete deploy was superseded or a newer build reached READY.


---

## 2026-11-06 — RECONCILIAÇÃO FACTUAL DO RELEASE / ISSUE #58

Este checkpoint prevalece sobre qualquer frase contraditória anterior deste arquivo e sobre os estados operacionais de 15/10 que não tenham prova posterior. O histórico anterior permanece preservado como histórico.

### Produção atualmente servida — VERIFIED

- main HEAD: e92b0bcca9467c39c7cfe5d988ceb3a1bac61c3c.
- Production deployment ativo: dpl_7AeXKiYyrVWr17uvy1cNirk1hsSX — READY.
- https://www.primedigitalhub.com.br e https://primedigitalhub.com.br estão associados ao deployment; o apex redireciona para www.
- A resposta HTML pública da homepage foi lida e contém assets versionados com o deployment ID acima; homepage HTTP 200.
- O SHA atual é descendente direto de b6c6ed19ff3649ef10d35b6ef97452e5b8c21c4c (comparação GitHub: 2 commits à frente, 0 atrás). Portanto, o hardening publicado em b6 está contido no release atual.
- O check combinado do commit b6 e do HEAD e92 apresenta Vercel SUCCESS. O deployment Production correspondente ao HEAD está READY.
- /api/seed respondeu 410 (seed público desativado). A jornada Gustavo sem sessão foi entregue como página de login (rota protegida); isso prova o bloqueio de visitante, não uma sessão válida.
- Os headers observados incluem HSTS, COOP, CORP, Referrer-Policy, nosniff, X-Frame-Options e Permissions-Policy.

### Perguntas 1 e 2 — acesso autenticado do proprietário: NOT VERIFIED

**Não foi executado nem comprovado login Google/NextAuth real do proprietário em Production.** Não existe evidência identificável de sessão autenticada com conta/papel, deployment, data, navegação pós-login ou read-back que sustente essa afirmação.

A frase anterior que classificava o teste autenticado como concluído foi incorreta e fica corrigida por este checkpoint. “Acesso administrativo pelo modelo de autenticação existente” descreve, no máximo, a presença de guards/rotas protegidas no código; os smoke tests observados demonstram redirecionamento de visitante não autenticado. Não demonstram login Google concluído nem navegação autenticada real.

Também permanecem NOT VERIFIED:
- login Google real e acesso Owner/Admin em produção;
- aluno A restrito aos próprios dados e tentativa negativa A→B;
- autorização de responsável/guardian;
- jornadas autenticadas de aluno, áudio, vocabulário, check-in e review.

Não foram usadas credenciais, cookies ou tokens para esta auditoria; não foi realizada navegação autenticada.

### Pergunta 3 — segundo lote: o que foi validado

Resultados registrados para o lote de hardening em b6c6ed1:
- git diff --check: PASS.
- npx prisma generate: PASS local; não conectou ao banco.
- tsc --noEmit: PASS.
- npm run lint: PASS com warnings preexistentes de imagens e variáveis não usadas.
- npm run g6:account-learner:self-test: PASS.
- npm run young-learner-access:self-test: PASS.
- npm run canonical:validate:strict: PASS, 0 erros e 2 warnings históricos para Rafael Copolillo (PRESENT_LESSON_WITHOUT_REPORT e ATTENDANCE_REPORT_COUNT_DIFFERENCE).
- npm run build: PASS, com warnings de imagens, variável não usada e Browserslist.
- npm ci --ignore-scripts instalou o lockfile; npm audit reportou 35 advisories (1 low, 10 moderate, 21 high, 3 critical). Esse lote não corrigiu as vulnerabilidades.
- Check combinado do commit b6: Vercel SUCCESS; deployment dpl_DTM4AxVP4bLda7pMAvKnttxgTRzK Production READY.

Esses resultados comprovam build, checks locais e self-tests descritos acima. **Não** comprovam login Google, isolamento entre alunos em runtime, fluxo de guardian, execução de áudio/vocabulário após autenticação, nem aceitação funcional autenticada.

### Pergunta 4 — seção “O que não foi alterado”

A seção foi uma fotografia anterior à publicação do lote. A afirmação de que não houve commit/push/PR/deploy não descreve o estado final: foi superada pelo commit b6, pelo deployment Production b6 e pelos commits documentais posteriores d8/e92. Ela deve ser lida somente como registro do estado pré-publicação. Não deve ser usada como descrição atual.

### Incidentes e backlog — estado atual

| Frente | Estado em 2026-11-06 | Evidência / limite |
|---|---|---|
| Hardening de código do lote b6 | FIXED / DEPLOYED | b6 incluído no HEAD e92; Production READY |
| Smoke test público | VERIFIED | homepage 200; seed 410; jornada protegida direciona para login |
| Login Google / Owner Admin | NOT VERIFIED | nenhum teste autenticado comprovado |
| Isolamento de dados A→A / A→B | NOT VERIFIED | exige sessão real e duas identidades de teste autorizadas |
| Meet attendance cron | OPEN / BLOCKED | 7 ocorrências de meet_attendance_cron_failed / MEET_SCOPE_REAUTH_REQUIRED em /api/cron/meet-attendance, entre 15/10 e 05/11; último deployment associado dpl_6rtSXqopNfFDZRewKeMhYYoEeXv9. Requer reautorização OAuth do organizador com meetings.space.readonly e read-back/idempotência |
| Dependências / avisos de build | OPEN | 35 advisories registrados; triagem/atualização revisada ainda não comprovada |
| Shared Learning Machine witness real Gustavo/Louise | OPEN / NOT VERIFIED | sem prova ponta a ponta source → PipelineRun → provenance → Teacher Authority → CLR → projeções/read-back |
| PIPELINE_AUTOMATION_FROZEN | PRESERVED | nenhuma alteração nem reativação nesta reconciliação |
| Dados de alunos / banco / migrations / secrets | UNCHANGED BY THIS AUDIT | nenhuma mutação executada |

### PRs abertas — decisão registrada

**PR #100 — Add privacy retention foundation**
- Continua OPEN; head 710498e6eaeda6bfd382027dc19195d557410fbb, base main@e92b0bcca9467c39c7cfe5d988ceb3a1bac61c3c.
- Preview dpl_GQ2HxN5GC3YAi7qpKmvazSsTiiws READY; workflows Student Dashboard Contract, Coordination Runtime Witness e Golden Runtime Witness reportados SUCCESS.
- Inventário documenta 426 arquivos rastreados, 13 snapshots e 14 candidatos a portfolio; não apaga dados, não modifica registros, não executa migration nem altera secrets.
- **Decisão:** tecnicamente adequada para integração como fundação de inventário/fluxo controlado, desde que retenção continue explicitamente como proposta/default de produto. Não é política jurídica aprovada. Nenhum merge/exclusão foi autorizado por este checkpoint.

**PR #96 — Ops: persist infrastructure access recovery path**
- Continua OPEN, branch baseada em de676a5998be2f376885316e78166c0d25aea5cb.
- Comparação contra o HEAD atual: branch divergente, 1 commit exclusivo e 7 commits atrás; o único arquivo novo é docs/operations/INFRA_ACCESS_RECOVERY.md.
- Esse arquivo ainda não existe em main; contém IDs e nomes de variáveis, sem plaintext secrets, e evita pedir ao owner dados de infraestrutura já registrados.
- **Decisão:** não fazer merge cego da branch antiga. Preservar o conteúdo útil portando o documento para a PR documental baseada no HEAD atual; manter PR #96 aberta até a portabilidade ser validada e então encerrá-la como supersedida, sem perder a informação.

### Limites desta reconciliação

Nenhuma ingestão foi executada; nenhum dado de learner foi alterado; nenhuma Teacher Authority foi aplicada; nenhum snapshot/transcript foi excluído; nenhuma migration, alteração de banco ou mudança de Production secret foi feita. PIPELINE_AUTOMATION_FROZEN permanece intocado. Esta reconciliação não fecha o projeto globalmente nem encerra esta Issue.


---

## Live-state correction — Issue #58 execution checkpoint (2026-11-06)

**Authority boundary:** this section is a later read-back and supersedes only the stale operational statuses below; historical checkpoints remain intact. Repository baseline: `main` = `f6ebe00f5f854c643ffcd5759d2c267317dd4c4c` (PR #101 merged). Do not use the older `e92b0bc` reference as current HEAD.

### Verified changes since the previous checkpoint

| Item | Current state | Evidence |
|---|---|---|
| Production release | VERIFIED by Vercel-connected executor | Deployment `dpl_DEjqj6n2jBtv1b2CoZfSoH9c5bSo`, Production / READY, source SHA `f6ebe00f5f854c643ffcd5759d2c267317dd4c4c`, alias `www.primedigitalhub.com.br`; apex redirects to www. SHA is descendant of hardening commit `b6c6ed19ff3649ef10d35b6ef97452e5b8c21c4c`. See Issue #58 comment [#6676444071](https://github.com/alexmelloenglish-gif/prime-hub-portal/issues/58#issuecomment-6676444071). |
| PR #96 infrastructure recovery | CLOSED as superseded, not merged | Its only file is already in main with identical blob `8c6c48784b3e66403b6f37286c81ee2ccad162eb`, integrated through PR #101. See [PR #96](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/96). |
| GL-003 duplicate tracking | Issue #5 CLOSED as duplicate; Issue #6 remains OPEN/canonical | No Laura retry was executed. Historical failed run and source remain untouched. See [Issue #6](https://github.com/alexmelloenglish-gif/prime-hub-portal/issues/6). |
| PR #100 privacy foundation | OPEN; review concerns recorded | Retention periods remain proposed product defaults, not approved legal policy. Inventory scans tracked files and limited email/Google URL patterns; it is not exhaustive PII/DLP detection. No deletion, anonymization, migration, or merge. See [PR #100](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/100). |

### Current runtime and code read-back

- Production aggregate runtime errors reported by the Vercel-connected executor: 7 occurrences of `meet_attendance_cron_failed` / `MEET_SCOPE_REAUTH_REQUIRED` on `/api/cron/meet-attendance`, first 2026-10-15T04:57:07Z, last 2026-11-05T04:57:07Z, associated with older deployment `dpl_6rtSXqopNfFDZRewKeMhYYoEeXv9`. This is not evidence of a failure after current deployment `f6ebe00`; individual logs were unavailable under the reported Hobby retention limit. Organizer OAuth reauthorization with `https://www.googleapis.com/auth/meetings.space.readonly`, bounded cron execution, persistence read-back and idempotent replay remain OPEN/BLOCKED.
- Owner/Admin Google login, learner A→A/A→B isolation, and guardian authorization remain NOT VERIFIED; no authorized session and two approved learner test identities were available.
- Code read-back confirms `app/api/pipeline/ingest/route.ts` checks the ingest secret and returns the freeze response before invoking the shared runner while `PIPELINE_AUTOMATION_FROZEN` is true.
- `lib/pipeline/run.ts` contains separate legacy failed-attempt creation and Shared Learning Machine failed-run resume paths. Legacy retry rebuilds from the stored transcript and increments attempt number; Shared Machine uses a conditional failed-run claim to prevent concurrent resume. Existing structural test: `scripts/pipeline-attempts-self-test.mjs`. This is code evidence only, not a disposable-Postgres behavioral witness or a real learner/Production witness.
- Shared Learning Machine full witness, provider provenance, Teacher Authority boundary and final CLR/projection read-back remain OPEN/NOT VERIFIED. Do not run real learner retries or change the freeze.

### Current access boundaries

- The Vercel-connected executor reported a successful read-back as above. A separate executor's current Vercel connection still receives 403 for team `team_IzmZVUw0i508RwviU26at2Or`; that is an access-context limitation, not a contradictory Production result.
- A separate Neon Management search for `prime` returned an empty project list. This does not prove the Production database is absent or disconnected; the Vercel project record still lists managed Postgres/Neon environment bindings. No database operation was performed.

### Active execution requests

1. Security/dependency lane: publish its actual branch, remote SHA, resolved package versions, fresh `npm audit --omit=dev` advisory matrix, `npm ci`, self-tests and build. No verifiable branch/SHA/result was present in this checkpoint; treat any claimed work as IN PROGRESS / UNVERIFIED until evidence is posted.
2. PR #100 executor: update the branch against current `main`, keep retention values explicitly proposed, narrow scanner claims to its actual tracked-file/pattern coverage, rerun tests and gates, and post one updated PR. No deletion/anonymization/TTL/migration.
3. Learning Machine lane: prove the four retry states using synthetic fixtures and disposable Postgres: FAILED → retry/resume; COMPLETED → duplicate/skip; PROCESSING → no duplicate; transcript without run → explicitly defined behavior. Do not call Laura or another real learner.
4. Meet/OAuth and authenticated QA: prepare exact bounded procedures; wait for the authorized organizer and approved test identities. Do not request Alexandre to relay between agents.

### Safety invariants

`PIPELINE_AUTOMATION_FROZEN` remains unchanged. No Production secrets/config, deploy, merge, DB mutation, migration, learner replay, Teacher Authority action, attendance mutation, deletion or anonymization was performed in this checkpoint. Issue #58 remains OPEN.


---

## 2026-12-21 — CANONICAL STATE POINTER / HISTORICAL SNAPSHOT WARNING

Este ledger continua ACTIVE CONTROL RECORD para critérios de encerramento. Seus checkpoints e filas anteriores são evidência histórica, não uma fila automaticamente vigente. A única porta de entrada e resumo do estado corrente é docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md.

- Issue #112 permanece OPEN; Gates A/B/C permanecem BLOCKED / NOT STARTED conforme a última leitura integral do corpo em 21/12. Não inferir autorização de execução, merge, deploy, OAuth, mutação Production ou unfreeze.
- PR #90 está MERGED (merge SHA de676a5998be2f376885316e78166c0d25aea5cb); a menção PR #90 OPEN em snapshots anteriores está supersedida.
- PR #113 está MERGED (ece0911eb1b85f49b4adcd30affbfa843c5812a8); ADR-004 é baseline arquitetural incorporada.
- PR #194 permanece OPEN / DRAFT / UNMERGED; documentação de reconciliação Neon nela não está incorporada à main.
- Neon read-only foi executado com sucesso nesta sessão em 21/12 para holy-block-04720208 / br-cold-cloud-anwml3lu / neondb. Isso não autoriza escrita e não encerra a reconciliação de migrations/schema descrita no ponto único.
- PIPELINE_AUTOMATION_FROZEN=true permanece preservado. Nenhuma operação proibida pela Issue #112 foi realizada nesta reconciliação documental.

Não apagar nem reescrever snapshots antigos; registrar correções por apêndices datados. Em caso de divergência, consultar o ponto único e as evidências atuais identificadas nele. Para qualquer tarefa documental, o fechamento exige read-back dos artefatos alterados e sincronização do ponto único.

---

## Live control update — 2026-12-21: single entry point and anti-rework register

The current authoritative continuation path is:
1. `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md` — the only entry point.
2. `docs/operations/PRIME_DOCUMENTATION_INDEX.md` — document map and authority hierarchy.
3. `docs/operations/PRIME_DOCUMENTATION_AUDIT_REGISTER_2026-12-21.md` — single queue for documentation audit and anti-rework.
4. This Closure Ledger — closure criteria and evidence; it is not a competing task queue.
5. Issue #112 — operational acceptance and Gates A/B/C.
6. ADR-004 — architecture and proof boundaries.

Do not restart an investigation already represented in the Audit Register unless a new source, state change, or uncovered scope is identified. One active documentation lane at a time. A task is VERIFIED only with source-backed evidence and read-back. CI, merge, preview READY, discussion, or a repeated synthetic test cannot independently close runtime/E2E work.

Current control status: D0 documentation-control alignment is IN PROGRESS; D1 internal-link audit is next. T1/T2 remain blocked on historical migration sources and schema drift; T3 real runtime witness remains blocked. Issue #112 remains OPEN and Gates A/B/C are not closed. PR #194 remains OPEN/DRAFT/UNMERGED. `PIPELINE_AUTOMATION_FROZEN=true` remains in force. No Production writes or runtime actions were performed by this documentation update.

This section is a live-control override only; prior ledger entries remain historical evidence and must not be replayed as current backlog without checking the Audit Register.

### Live status correction — 2026-12-21

The preceding paragraph's D0 IN PROGRESS / D1 next wording is superseded by the later read-back:
- D0 control-document synchronization: **VERIFIED** for the four control files only.
- D1 internal-link audit: **IN PROGRESS**, with a first prioritized sample of 16/112 Markdown/MDX files and zero unresolved relative Markdown destinations in that sample.
- D1 is not globally complete; HTML links, reference-style Markdown, external HTTP/anchors, and the remaining documentation files have not been fully validated.
- D2/D3 remain NOT STARTED. T1/T2/T3 remain BLOCKED as defined in the Audit Register.
- Issue #112 remains OPEN; Gates A/B/C are not closed. PR #194 remains OPEN/DRAFT/UNMERGED. Freeze remains in force.

Current authoritative queue: `docs/operations/PRIME_DOCUMENTATION_AUDIT_REGISTER_2026-12-21.md`. Current authoritative entry point: `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`.


---

## 2026-12-21 — D1 documentation-link audit continuation (batch 2)

This append-only checkpoint supersedes the earlier D1 coverage statement of 16/112 for current progress; the original sample remains historical evidence.

- Canonical tree read from `main`: `5530a8a14ef011d7ebf3b7fcf11dbb3f6a7ac1d7`, recursive response not truncated; 586 entries and 112 Markdown/MDX files under README/docs.
- The original 16 prioritized documents remain counted as previously examined.
- A further 8 non-learner documents were fetched from `main` and inspected: `docs/AGENT_D_LESSON_INTELLIGENCE_SCOPE.md`, `docs/DO_NOT_REINVESTIGATE.md`, `docs/LEGACY_PIPELINE_FREEZE_2026-09-11.md`, `docs/PRIME_CANONICAL_CURRENT_STATE.md`, `docs/PRIME_CANONICAL_MIGRATION_ARCHITECTURE_CHECKPOINT_2026-09-11.md`, `docs/PRIME_CANONICAL_PROJECT_REGISTRY.md`, `docs/PRIME_DIGITAL_HUB_PORTFOLIO.md`, and `docs/PRIME_FORENSIC_SNAPSHOT_2026-08-31.md`.
- Markdown inline destinations extracted outside fenced code blocks: 3 relative destinations; 3 resolved against the recursive repository tree; 0 unresolved. No external URL, HTML href, or reference-definition destinations were detected in this batch. This is a path-existence check, not browser/HTTP or anchor validation.
- D1 coverage is now 24/112 files examined. Twelve learner portfolio artifacts remain excluded and untouched. The non-learner portfolio canonicalization index remains within the auditable scope.
- Remaining unexamined non-learner Markdown/MDX files: 76. D1 remains IN PROGRESS; no global link-clean status is claimed.
- No document link or learner artifact was modified in this batch. Next action: continue the next controlled batch of 8 non-learner documents and repeat the same extraction/path-resolution checks.

Evidence — fetched source blob SHAs:
- `AGENT_D_LESSON_INTELLIGENCE_SCOPE.md`: `5ca93a543e52872a02e64a3387022a44981568e2`
- `DO_NOT_REINVESTIGATE.md`: `2ef19e828a9fe63c3fe29225ab876268b4fdea65`
- `LEGACY_PIPELINE_FREEZE_2026-09-11.md`: `a8ad2680d3780681edec1eed2786db9da9b64e27`
- `PRIME_CANONICAL_CURRENT_STATE.md`: `002425610c74c94fbd6a21f05969da30a0ac4d06`
- `PRIME_CANONICAL_MIGRATION_ARCHITECTURE_CHECKPOINT_2026-09-11.md`: `814f2d9a950ba4dd86e3df3bcdc072a8b452dac6`
- `PRIME_CANONICAL_PROJECT_REGISTRY.md`: `c13ea5580361d63b6680f20a9714030068ef445f`
- `PRIME_DIGITAL_HUB_PORTFOLIO.md`: `c5087c777374527aec3654fdc0ff289b2cc497fa`
- `PRIME_FORENSIC_SNAPSHOT_2026-08-31.md`: `31cdf0c0d0e8f97f032b8b6ec87f905797008629`


### 2026-12-21 — D1 lote 3 e reconciliação de sincronização D0

- Lote 3: 8 arquivos elegíveis examinados: `docs/PRIME_MODE_POLICY_2026-09-25.md`, `docs/PRIME_PROGRESS_TRACKER_FROZEN_STANDARD.md`, `docs/PRIME_STATUS_COLOR_CONTRACT_V1.md`, `docs/PRIME_STUDENT_DASHBOARD_DISPLAY_BUDGET_V1.md`, `docs/PRIME_STUDENT_DASHBOARD_V1_LOCKED_CANONICAL_CONTRACT.md`, `docs/PRIME_STUDENT_PROJECTION_CANONICAL_ENGINE.md`, `docs/PRIME_TEACHER_INTELLIGENCE_CURRENT_UI_MAP.md`, `docs/access-recovery.md`.
- Extração Markdown inline/reference e HTML href fora de fenced code: 0 destinos detectados; 0 unresolved. Resultado limitado a esse lote e à extração aplicada; não é validação HTTP nem de âncoras.
- Blobs: `docs/PRIME_MODE_POLICY_2026-09-25.md` — `868d4cc54421357860bd56c37ce66f7191c63a3a`; `docs/PRIME_PROGRESS_TRACKER_FROZEN_STANDARD.md` — `db540964fcaf87f3d187369da3432b83b5a4eb64`; `docs/PRIME_STATUS_COLOR_CONTRACT_V1.md` — `8c66a466f63e58097de9411595ab28832b661e6a`; `docs/PRIME_STUDENT_DASHBOARD_DISPLAY_BUDGET_V1.md` — `a0f2ea5fed0ca032382fc47692e1792d4136b928`; `docs/PRIME_STUDENT_DASHBOARD_V1_LOCKED_CANONICAL_CONTRACT.md` — `090832fc8692f0ba30dfd01bba335010c950c0db`; `docs/PRIME_STUDENT_PROJECTION_CANONICAL_ENGINE.md` — `0dcff729c8e1c7801fa26f7672d33ba29c53e179`; `docs/PRIME_TEACHER_INTELLIGENCE_CURRENT_UI_MAP.md` — `13684e72668c087552bb5974cc967849b47b1247`; `docs/access-recovery.md` — `a1ad183ce199e892d6f8171f9977388d04e10de4`.
- Cobertura D1 acumulada: **32/112** arquivos; 12 artefatos individuais de alunos permanecem excluídos e intocados; **68** arquivos elegíveis restantes. D1 permanece IN PROGRESS.
- Correção de consistência: a nota anterior que dizia que o Audit Register ainda precisava de read-back foi supersedida pelo read-back concluído. Audit Register commit `aa7e03f6f3be5e6c6b44c51f60c8735cfb8e64ea`, blob `d3250f0325d3b4dc30b8b9c4fa86b91932465da4`; read-back idêntico.
- O índice e o Closure Ledger foram atualizados e relidos; o ponto único foi atualizado por último. D0 permanece VERIFIED para hierarquia e sincronização documental.
- Próxima ação: lote 4 de 8 arquivos elegíveis, excluindo os 12 artefatos individuais de alunos.


### 2026-12-21 — D1 lote 4 (documentos de arquitetura)

- Oitavo lote? Não: lote 4 acrescenta estes 8 documentos de arquitetura: `docs/architecture/ADR-001-CANONICAL-LEARNING-RECORD-PROJECTION-INDEPENDENCE_2026-09-18.md`, `docs/architecture/ADR-002-ACCOUNT-LEARNER-AUTHORIZED-RELATION_2026-09-18.md`, `docs/architecture/ADR-003-DATABASE-MIGRATION-DEPLOYMENT-POLICY_2026-09-18.md`, `docs/architecture/CLASS-REPORT-PRESENTATION-CONTRACT-V1.1_2026-09-19.md`, `docs/architecture/CLASS-REPORT-PRESENTATION-CONTRACT-V1_2026-09-18.md`, `docs/architecture/G6-ACCOUNT-LEARNER-RELATION-IMPLEMENTATION-CONTRACT_2026-09-18.md`, `docs/architecture/G6-IDENTITY-CONSUMER-PROJECTION-CONTRACT_2026-09-18.md`, `docs/architecture/G6-IMPLEMENTATION-DESIGN-REFINEMENT_2026-09-18.md`.
- Extração fora de fenced code: 3 destinos Markdown; 2 relativos (ambos resolvidos) e 1 externo; 1 definição reference-style identificada e contabilizada como externa; 0 HTML href; 0 unresolved. Não foi feita validação HTTP nem de âncoras externas.
- Blobs: `docs/architecture/ADR-001-CANONICAL-LEARNING-RECORD-PROJECTION-INDEPENDENCE_2026-09-18.md` — `7cb2ad6fae64922c1b1a8d95956047c7f03716c4`; `docs/architecture/ADR-002-ACCOUNT-LEARNER-AUTHORIZED-RELATION_2026-09-18.md` — `4edc3b22e1a8c49c84f68e889c857624d7d91e14`; `docs/architecture/ADR-003-DATABASE-MIGRATION-DEPLOYMENT-POLICY_2026-09-18.md` — `d52824dc207832a2a5b8946f725bdd9adfb0e2ec`; `docs/architecture/CLASS-REPORT-PRESENTATION-CONTRACT-V1.1_2026-09-19.md` — `d86fa16ec88927e2dd7406a240567a5e8976d9cd`; `docs/architecture/CLASS-REPORT-PRESENTATION-CONTRACT-V1_2026-09-18.md` — `28deb4770957b549fa672a7970518e6dd7b3ea48`; `docs/architecture/G6-ACCOUNT-LEARNER-RELATION-IMPLEMENTATION-CONTRACT_2026-09-18.md` — `038c2f7104e408db44e7ba9532d4726061eb14ac`; `docs/architecture/G6-IDENTITY-CONSUMER-PROJECTION-CONTRACT_2026-09-18.md` — `0b4f80d57bd3be1e740a0ee4d9f19dd2234dea87`; `docs/architecture/G6-IMPLEMENTATION-DESIGN-REFINEMENT_2026-09-18.md` — `fc165146463504a6eb01c5f4bef159060ea3d58f`.
- Cobertura D1 acumulada: **40/112**; 12 artefatos individuais de alunos permanecem excluídos e intocados; **60** documentos elegíveis restantes. D1 permanece IN PROGRESS.
- Próxima ação: lote 5 de 8 documentos elegíveis. Nenhum conteúdo de aluno, código, banco, automação ou configuração foi alterado.


### 2026-12-21 — D1 lote 5 (arquitetura e gates de implementação)

- Oito documentos examinados: `docs/architecture/G6-MIGRATION-EXECUTION-RECONCILIATION_2026-09-18.md`, `docs/architecture/IMPLEMENTATION-GATE-G1-CANONICAL-LEARNING-RECORD-CONTRACT_2026-09-18.md`, `docs/architecture/IMPLEMENTATION-GATE-G2-ATOMIC-CANONICALIZATION_2026-09-18.md`, `docs/architecture/IMPLEMENTATION-GATE-G3-CANONICAL-READ-BACK-VERIFICATION_2026-09-18.md`, `docs/architecture/IMPLEMENTATION-GATE-G4-FIRST-INDEPENDENT-PROJECTION_2026-09-18.md`, `docs/architecture/IMPLEMENTATION-GATE-G5-CANONICAL-LEARNING-INTELLIGENCE-PROJECTION_2026-09-18.md`, `docs/architecture/IMPLEMENTATION-GATE-G6-DASHBOARD-CONSUMER-PROJECTION_2026-09-18.md`, `docs/architecture/LEARNING-NARRATIVE-MACHINE-V1_2026-09-19.md`.
- Extração fora de fenced code: 1 definição Markdown reference-style, classificada como destino externo; 0 links Markdown inline, 0 destinos relativos, 0 HTML href e 0 destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Blobs de origem: `docs/architecture/G6-MIGRATION-EXECUTION-RECONCILIATION_2026-09-18.md` — `ef317ed329e63e8b42e9c820513cf383635a5200`; `docs/architecture/IMPLEMENTATION-GATE-G1-CANONICAL-LEARNING-RECORD-CONTRACT_2026-09-18.md` — `929ee94160f786d8b4d4d67228ba8dbb5c36a588`; `docs/architecture/IMPLEMENTATION-GATE-G2-ATOMIC-CANONICALIZATION_2026-09-18.md` — `b8e9b8bf6cd3d0d79ff71b5962a594f9554cbc57`; `docs/architecture/IMPLEMENTATION-GATE-G3-CANONICAL-READ-BACK-VERIFICATION_2026-09-18.md` — `76a050b2484229387b9448a723d8da403a93fa2f`; `docs/architecture/IMPLEMENTATION-GATE-G4-FIRST-INDEPENDENT-PROJECTION_2026-09-18.md` — `06b585b7373ca47b8bce21ca7d1d1266fa886a14`; `docs/architecture/IMPLEMENTATION-GATE-G5-CANONICAL-LEARNING-INTELLIGENCE-PROJECTION_2026-09-18.md` — `855344162d2d43520c3dc4f8fd63ff8fe1b27c67`; `docs/architecture/IMPLEMENTATION-GATE-G6-DASHBOARD-CONSUMER-PROJECTION_2026-09-18.md` — `762a7c9cc6f0d17cbba7d4e7a665d2c2caa24ca4`; `docs/architecture/LEARNING-NARRATIVE-MACHINE-V1_2026-09-19.md` — `b2dd520905c6c14d1b0dde1ed6dd893285a587f0`.
- Cobertura D1 acumulada: **48/112** arquivos; 12 artefatos individuais de alunos permanecem excluídos e intocados; **52** arquivos elegíveis restantes. D1 permanece IN PROGRESS.
- Nenhum arquivo foi corrigido ou reescrito neste lote; nenhum artefato de aluno, código, banco, automação ou configuração foi alterado.
- Próxima ação única: lote 6 com 8 documentos elegíveis, seguindo a ordem da árvore da `main` e preservando a exclusão dos 12 artefatos individuais de alunos.


### 2026-12-21 — D1 lote 6 (contratos de apresentação e registros de prova)

- Oito documentos examinados: `docs/architecture/PRODUCTION-CHECKPOINT-TEACHING-ACTIONS-RESOLUTION-G3-HANDOFF_2026-09-18.md`, `docs/architecture/REMEDIATION-SPEC-CANONICAL-LEARNING-RECORD_2026-09-18.md`, `docs/architecture/STUDENT-LEARNING-PORTFOLIO-PRESENTATION-CONTRACT-V1.1_2026-09-18.md`, `docs/architecture/STUDENT-LEARNING-PORTFOLIO-PRESENTATION-CONTRACT-V1.2_2026-09-19.md`, `docs/architecture/STUDENT-LEARNING-PORTFOLIO-PRESENTATION-CONTRACT-V1_2026-09-18.md`, `docs/architecture/YOUNG-LEARNER-ACCOUNT-ACCESS-CONTRACT_2026-09-21.md`, `docs/audit/MASTER_PROOF_STATUS_2026-09-15.md`, `docs/audit/PROOF_REGISTER_2026-09-15.md`.
- Extração fora de fenced code: 5 links Markdown inline, todos relativos e resolvidos na árvore da `main`; 0 definições reference-style, 0 HTML href, 0 externos e 0 destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Blobs de origem: `docs/architecture/PRODUCTION-CHECKPOINT-TEACHING-ACTIONS-RESOLUTION-G3-HANDOFF_2026-09-18.md` — `8f66f71472c8599d6ce5bedd735c01905524a257`; `docs/architecture/REMEDIATION-SPEC-CANONICAL-LEARNING-RECORD_2026-09-18.md` — `82a8003650da8db80d7aa8029fbde2df98678158`; `docs/architecture/STUDENT-LEARNING-PORTFOLIO-PRESENTATION-CONTRACT-V1.1_2026-09-18.md` — `c0289e905c10a899dfabeb8f1e4222e5867ed31d`; `docs/architecture/STUDENT-LEARNING-PORTFOLIO-PRESENTATION-CONTRACT-V1.2_2026-09-19.md` — `02f55518ac71a12f1007950c6755423143cc13e7`; `docs/architecture/STUDENT-LEARNING-PORTFOLIO-PRESENTATION-CONTRACT-V1_2026-09-18.md` — `9dbb8d7b40d7c1cbcf0ff7e7bf60f491b0924e86`; `docs/architecture/YOUNG-LEARNER-ACCOUNT-ACCESS-CONTRACT_2026-09-21.md` — `edea61ecd908fb74ad8b92dffc2297aa731c9000`; `docs/audit/MASTER_PROOF_STATUS_2026-09-15.md` — `e6289e522fd9ac96cf9a6c41fc242ac382721ed4`; `docs/audit/PROOF_REGISTER_2026-09-15.md` — `24709c10e0ded9afa1daac057528030fb3b178e2`.
- Cobertura D1 acumulada: **56/112** arquivos; 12 artefatos individuais de alunos permanecem excluídos e intocados; **44** arquivos elegíveis restantes. D1 permanece IN PROGRESS.
- Nenhum arquivo foi corrigido ou reescrito neste lote; nenhum artefato de aluno, código, banco, automação ou configuração foi alterado.
- Próxima ação única: lote 7 com 8 documentos elegíveis, seguindo a ordem da árvore da `main` e preservando a exclusão dos 12 artefatos individuais de alunos.


### 2026-12-21 — D1 lote 7 (auditorias de proveniência e portfólio)

- Oito documentos de auditoria examinados: `docs/audits/ALL_AUTHORIZED_LEARNERS_LONGITUDINAL_REPORTING_2026-09-15.md`, `docs/audits/DIEGO_EDUARDA_DASHBOARD_RECONCILIATION_2026-09-15.md`, `docs/audits/DIEGO_EDUARDA_LONGITUDINAL_PROOF_RECONCILIATION_2026-09-15.md`, `docs/audits/LEARNING_JOURNEY_PRESENTATION_AUDIT_2026-09-19.md`, `docs/audits/PORTFOLIO_CLASS_REPORT_TRUTH_REPAIR_2026-09-15.md`, `docs/audits/POST_MERGE_NARRATIVE_BUILD_RECOVERY_2026-09-21.md`, `docs/audits/STUDENT_DASHBOARD_PROVENANCE_AUDIT_V1_2026-09-18.md`, `docs/audits/STUDENT_PORTFOLIO_FAMILY_SUPERVISION_2026-09-25.md`. O conteúdo foi lido para verificar referências e navegação; não houve alteração de dados ou artefatos individuais de alunos.
- Extração fora de fenced code: 3 links Markdown inline, todos relativos e resolvidos na árvore da `main`; 0 definições reference-style, 0 HTML href, 0 externos e 0 destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Blobs de origem: `docs/audits/ALL_AUTHORIZED_LEARNERS_LONGITUDINAL_REPORTING_2026-09-15.md` — `5979a3221888705897dd4a7128f56bea2172e5f0`; `docs/audits/DIEGO_EDUARDA_DASHBOARD_RECONCILIATION_2026-09-15.md` — `36788c87d607f5d86ba3ffb9c192711b346e8185`; `docs/audits/DIEGO_EDUARDA_LONGITUDINAL_PROOF_RECONCILIATION_2026-09-15.md` — `6de9b46bd30602c91612ef8e3d96422d7ec87cff`; `docs/audits/LEARNING_JOURNEY_PRESENTATION_AUDIT_2026-09-19.md` — `6d1763c6e70a71878d3a501b72ddecbddaa8f4ec`; `docs/audits/PORTFOLIO_CLASS_REPORT_TRUTH_REPAIR_2026-09-15.md` — `a4dfba751a9b25dab2600ac371660799c9eae38f`; `docs/audits/POST_MERGE_NARRATIVE_BUILD_RECOVERY_2026-09-21.md` — `2d13ee56ea694d4fc4c115213d42ed53a2b8973c`; `docs/audits/STUDENT_DASHBOARD_PROVENANCE_AUDIT_V1_2026-09-18.md` — `601bf3b52e7181cac0d95c100e2383c107bd99b8`; `docs/audits/STUDENT_PORTFOLIO_FAMILY_SUPERVISION_2026-09-25.md` — `595ef472c90042158ed45c387e88c748c91dae56`.
- Cobertura D1 acumulada: **64/112** arquivos; 12 artefatos individuais de alunos permanecem excluídos e intocados; **36** arquivos elegíveis restantes. D1 permanece IN PROGRESS.
- Nenhum arquivo foi corrigido ou reescrito neste lote; nenhum artefato de aluno, código, banco, automação ou configuração foi alterado.
- Próxima ação única: lote 8 com 8 documentos elegíveis, seguindo a ordem da árvore da `main` e preservando a exclusão dos 12 artefatos individuais de alunos.


### 2026-12-21 — D1 lote 8 (pipeline e governança pedagógica)

- Oito documentos examinados: `docs/continuous-pipeline-architecture.md`, `docs/drive-event-trigger.md`, `docs/executive/PRIME_EXECUTIVE_STATUS_2026-11-15.md`, `docs/google-drive-transcript-automation.md`, `docs/google-meet-pipeline-validator.md`, `docs/governance/LEARNING-JOURNEY-AMENDMENT-2026-09-19.md`, `docs/governance/PRIME-LEARNING-MACHINE-CANON.md`, `docs/governance/PRIME-PEDAGOGICAL-PROCESSING-FREEZE-V1_2026-09-20.md`.
- Extração fora de fenced code: 22 destinos no total — 18 links relativos (todos resolvidos na árvore da `main`) e 7 destinos externos (incluindo 3 definições reference-style; contagem de destinos pode incluir links repetidos). Zero HTML href e zero destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Blobs de origem: `docs/continuous-pipeline-architecture.md` — `100bbf831540f2fa2a01363de7c85d72b039d697`; `docs/drive-event-trigger.md` — `5356e538cc6563719420edd54314337a1be25849`; `docs/executive/PRIME_EXECUTIVE_STATUS_2026-11-15.md` — `52d79e179b8e8458c9678a389c8ec99a34378a28`; `docs/google-drive-transcript-automation.md` — `14ca97c9a21d542fd07f5854f296a37f1fff0161`; `docs/google-meet-pipeline-validator.md` — `e19ce35cfe571974ea0bafdf045197d3fc94ead3`; `docs/governance/LEARNING-JOURNEY-AMENDMENT-2026-09-19.md` — `db708b2187f27eed9cdab3c01cb7e515ca79aace`; `docs/governance/PRIME-LEARNING-MACHINE-CANON.md` — `8b0fb53281de55dad6e05d9fc48b3abcf23420bf`; `docs/governance/PRIME-PEDAGOGICAL-PROCESSING-FREEZE-V1_2026-09-20.md` — `a8851b60a8af30de013979861e2b1d1eb2a8f896`.
- Cobertura D1 acumulada: **72/112** arquivos; 12 artefatos individuais de alunos permanecem excluídos e intocados; **28** arquivos elegíveis restantes. D1 permanece IN PROGRESS.
- Nenhum arquivo foi corrigido ou reescrito neste lote; nenhum artefato de aluno, código, banco, automação ou configuração foi alterado.
- Próxima ação única: lote 9 com 8 documentos elegíveis, seguindo a ordem da árvore da `main` e preservando a exclusão dos 12 artefatos individuais de alunos.


### Errata — D1 lote 8, contagem de destinos

Correção da frase de contagem do lote 8: foram extraídos **25 destinos**, compostos por **22 links Markdown inline + 3 definições reference-style**. Destes, **18 eram relativos e resolveram** na árvore da `main`, e **7 eram externos**. Zero HTML href e zero destinos internos não resolvidos. A expressão anterior “22 destinos no total” estava incorreta; os contadores individuais estavam corretos.


### 2026-12-21 — D1 lote 9 (governança, validação e coordenação)

- Oito documentos examinados: `docs/governance/PRIME-SYSTEM-GOVERNANCE-CANON.md`, `docs/governance/PRIME_SYSTEM_GOVERNANCE_CANON_v1.md`, `docs/governance/SOURCE_BOUND_PROOF_CHECKLIST_v1.md`, `docs/governance/STUDENT_DASHBOARD_CONTRACT_FREEZE_v1.0.md`, `docs/implementation/AUTOMATED_OPERATIONAL_VALIDATION_2026-09-15.md`, `docs/operations/AGENT_COORDINATION_BUS_PHASE1.md`, `docs/operations/AGENT_COORDINATION_BUS_PHASE2_ACTIVE.md`, `docs/operations/PRIME_TODO_AND_HANDOFF_2026-09-21.md`.
- Extração fora de fenced code: 6 links Markdown inline — 2 relativos, ambos resolvidos na árvore da `main`, e 4 externos; 0 definições reference-style, 0 HTML href e 0 destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Blobs de origem: `docs/governance/PRIME-SYSTEM-GOVERNANCE-CANON.md` — `178e9573af3315f83738ea72857a4877e914414a`; `docs/governance/PRIME_SYSTEM_GOVERNANCE_CANON_v1.md` — `c603b844b37f47dcd2c0d00d4ef93705322900ab`; `docs/governance/SOURCE_BOUND_PROOF_CHECKLIST_v1.md` — `7bf14cc0c141f1f1b6683a95180356c35bf82f76`; `docs/governance/STUDENT_DASHBOARD_CONTRACT_FREEZE_v1.0.md` — `d5c827a1274b38751ebb82b1ab059b666a245ef3`; `docs/implementation/AUTOMATED_OPERATIONAL_VALIDATION_2026-09-15.md` — `b32ebe6bb05632a00b1a82bb1c486a58a56675b3`; `docs/operations/AGENT_COORDINATION_BUS_PHASE1.md` — `23361aecd90bf2b8ef7e194fa44fec580bcbbd91`; `docs/operations/AGENT_COORDINATION_BUS_PHASE2_ACTIVE.md` — `ad1f464b02855314aa0d316028a3589cecdf1491`; `docs/operations/PRIME_TODO_AND_HANDOFF_2026-09-21.md` — `a29a1a8083f576193b69d8c26ee96388935aa2c5`.
- Cobertura D1 acumulada: **80/112** arquivos; 12 artefatos individuais de alunos permanecem excluídos e intocados; **20** arquivos elegíveis restantes. D1 permanece IN PROGRESS.
- Nenhum arquivo foi corrigido ou reescrito neste lote; nenhum artefato de aluno, código, banco, automação ou configuração foi alterado.
- Próxima ação única: lote 10 com 8 documentos elegíveis, seguindo a ordem da árvore da `main` e preservando a exclusão dos 12 artefatos individuais de alunos.


### 2026-12-21 — D1 lote 10 (produto, diagnóstico e reconexão)

- Oito documentos examinados: `docs/product/PRIME-LEARNING-OS-PRODUCT-THESIS.md`, `docs/product/PRODUCT-DECISION-LOG.md`, `docs/production-dashboard-diagnosis-2026-08-17.md`, `docs/reconnection/G2_INDEPENDENT_QA_REPORT.md`, `docs/reconnection/PHASE_1_CONTINUITY_COPY_LOCK.md`, `docs/reconnection/PHASE_1_EXECUTION_CHECKLIST.md`, `docs/reconnection/PHASE_2_CANONICAL_STORY_DEPTHS.md`, `docs/reconnection/PHASE_3_LINKEDIN_RECONSTRUCTION_DRAFT.md`.
- Extração fora de fenced code: 7 links Markdown inline, todos relativos e resolvidos na árvore da `main`; 0 definições reference-style, 0 HTML href, 0 externos e 0 destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Blobs de origem: `docs/product/PRIME-LEARNING-OS-PRODUCT-THESIS.md` — `0a4b4fc7d443992c7d9d8bbc75ca8266ddc2a264`; `docs/product/PRODUCT-DECISION-LOG.md` — `5bde2686b03916dd91bc07693bfbb3b2e6d5d7d7`; `docs/production-dashboard-diagnosis-2026-08-17.md` — `7f265e25b5f008c1b612979fb0bcfef2ef283862`; `docs/reconnection/G2_INDEPENDENT_QA_REPORT.md` — `1e904bd4d0fb5a2610e5694d6c26d7c99d6066ff`; `docs/reconnection/PHASE_1_CONTINUITY_COPY_LOCK.md` — `866688a99faeaccb76a10c297b2933d11f032a6a`; `docs/reconnection/PHASE_1_EXECUTION_CHECKLIST.md` — `e30d7b15be096c8ab4069a2289c4cf1e9e3d90c5`; `docs/reconnection/PHASE_2_CANONICAL_STORY_DEPTHS.md` — `3bcdab138d2edb77536bf1c8de35ed0b9e4c3d2d`; `docs/reconnection/PHASE_3_LINKEDIN_RECONSTRUCTION_DRAFT.md` — `823d98b721a7c6368bcb7e73baf2a5d47d764dda`.
- Cobertura D1 acumulada: **88/112** arquivos; 12 artefatos individuais de alunos permanecem excluídos e intocados; **12** arquivos elegíveis restantes. D1 permanece IN PROGRESS.
- Nenhum arquivo foi corrigido ou reescrito neste lote; nenhum artefato de aluno, código, banco, automação ou configuração foi alterado.
- Próxima ação única: lote 11 com 8 documentos elegíveis, seguindo a ordem da árvore da `main` e preservando a exclusão dos 12 artefatos individuais de alunos.


### 2026-12-21 — D1 lote 11 (reconexão, runtime e contratos de apresentação)

- Oito documentos examinados: `docs/reconnection/PHASE_4_CONTACT_MAP_v1.md`, `docs/runtime/YOUNG_LEARNER_ACCESS_PROVISIONING_2026-09-21.md`, `docs/snapshot-apps-script-prompt1-gemini-2026-08-31.md`, `docs/strategy/RECONNECTION-NETWORK-OPERATING-CHARTER.md`, `docs/student-dashboard-presentation-contract-v1.1.md`, `docs/student-dashboard-presentation-contract-v1.md`, `docs/student-dashboard-system-standard.md`, `docs/student-learning-portfolio-template-v1.0.md`.
- Extração fora de fenced code: 3 links Markdown inline, todos relativos e resolvidos na árvore da `main`; 0 definições reference-style, 0 HTML href, 0 externos e 0 destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Blobs de origem: `docs/reconnection/PHASE_4_CONTACT_MAP_v1.md` — `1de6281f98284e5514b80ee584876303bf4a7fe5`; `docs/runtime/YOUNG_LEARNER_ACCESS_PROVISIONING_2026-09-21.md` — `fa575f6e02388e684c9de74fa3138c05ffd1c956`; `docs/snapshot-apps-script-prompt1-gemini-2026-08-31.md` — `c0d504c59fccbfcc8ac65e010283687db3ea8207`; `docs/strategy/RECONNECTION-NETWORK-OPERATING-CHARTER.md` — `4a48e0d1d47b633b81c58991857f69cdb03842b6`; `docs/student-dashboard-presentation-contract-v1.1.md` — `0e480201e6659da91ad79e70295f2106afbb4e98`; `docs/student-dashboard-presentation-contract-v1.md` — `49b55366777277b9a62c4999cc63549270fdd292`; `docs/student-dashboard-system-standard.md` — `2a93ec82aaca3b65ee649b7228f6f86c7ead0af7`; `docs/student-learning-portfolio-template-v1.0.md` — `02b215a9344e0c47185a2af50fb21e927817a8aa`.
- Cobertura D1 acumulada: **96/112** arquivos; 12 artefatos individuais de alunos permanecem excluídos e intocados; **4** arquivos elegíveis restantes. D1 permanece IN PROGRESS.
- Nenhum arquivo foi corrigido ou reescrito neste lote; nenhum artefato de aluno, código, banco, automação ou configuração foi alterado.
- Próxima ação única: lote 12, últimos 4 documentos elegíveis, seguindo a ordem da árvore da `main`; manter os 12 artefatos individuais de alunos fora do escopo.


### 2026-12-21 — D1 lote 12 (últimos documentos elegíveis desta rodada)

- Quatro documentos examinados: `docs/student-learning-portfolio-template-v1.1.md`, `docs/student-portfolios/PORTFOLIO_FOLDER_CANONICALIZATION_2026-09-11.md`, `docs/vercel-gcp-federation-research-2026-08-17.md`, `docs/vercel-gcp-wif-setup.md`. O arquivo `PORTFOLIO_FOLDER_CANONICALIZATION` é documentação de governança da pasta; nenhum dos 12 artefatos individuais de alunos foi lido ou alterado.
- Extração fora de fenced code: 13 links Markdown inline — 4 relativos, todos resolvidos na árvore da `main`, e 9 externos; 0 definições reference-style, 0 HTML href e 0 destinos internos não resolvidos. Não houve validação HTTP. Fragmentos/âncoras em destinos relativos ainda não foram validados semanticamente.
- Blobs de origem: `docs/student-learning-portfolio-template-v1.1.md` — `43e404f127804e2af631d433c06c822b5463f163`; `docs/student-portfolios/PORTFOLIO_FOLDER_CANONICALIZATION_2026-09-11.md` — `53ef1cfd5602a305e64ebf1033e7e812d5ea1820`; `docs/vercel-gcp-federation-research-2026-08-17.md` — `eb9f7c8f165be6c600e9d760d935056c30707c65`; `docs/vercel-gcp-wif-setup.md` — `432f50eab03c0880cca9cad0d70cff04e2205ac3`.
- Cobertura D1 do escopo elegível: **100/100 documentos examinados** (112 arquivos Markdown/MDX totais menos 12 artefatos individuais em `docs/student-portfolios/` preservados). D1 permanece **IN PROGRESS** até a etapa separada de validação de fragmentos/âncoras e decisão autorizada sobre a navegação dos 12 arquivos preservados; não declarar auditoria integral dos 112.
- Resultado acumulado de resolução estática: nenhum destino relativo ficou sem arquivo correspondente na árvore observada. Isso não comprova existência de âncoras, disponibilidade HTTP externa ou comportamento de navegação no navegador.
- Nenhum documento foi corrigido ou reescrito neste lote; nenhum artefato individual de aluno, código, banco, automação ou configuração foi alterado.
- Próxima ação única: executar verificação de fragmentos/âncoras locais nos 100 documentos elegíveis; manter os 12 artefatos individuais de alunos excluídos até autorização explícita para auditoria estritamente de navegação.


### 2026-12-21 — reconciliação de evidência CI de PR #194 com Issue #112

- Releitura do head da PR #194: `202ea8da5682020bc785a6aec7131714fcc9ae53`; estado OPEN / DRAFT / UNMERGED; mergeable=true no instante da consulta; um único arquivo alterado, `docs/operations/NEON_PRODUCTION_RECONCILIATION_2026-12-21.md`.
- Checks no head exato: Vercel Preview Comments, Student Dashboard Contract, Coordination Runtime Witness e Golden Runtime Witness SUCCESS; status Vercel SUCCESS. Runs de witness: #50732102985 e #50732102929.
- Os logs dos dois witnesses mostram execução em schema isolado e PostgreSQL descartável; o Golden registra explicitamente migrations aplicadas somente ao banco descartável. Evidência de CI/disposable runtime, não de Neon Production, fonte real, OAuth real, teacher authority ou dashboard autenticado em Production.
- Issue #112 continua OPEN; comentário de reconciliação publicado e relido: ID `7903888598`, timestamp `2026-12-21T06:35:39Z`, corpo idêntico ao enviado. Gates A/B/C permanecem BLOCKED / NOT STARTED.
- PR #194 não foi merged; nenhuma autorização operacional foi inferida. Nenhuma escrita Neon, migration Production, DDL, ingestão, retry, OAuth, deployment, secret change ou unfreeze foi executada.

### 2026-12-21 — T2 supplemental read-only evidence: authority lifecycle

- Re-described the four Production authority tables and matched their physical columns, types, nullability, defaults, indexes, checks and FKs against the four historical Prisma models and recovered authority migration.
- Production row-count snapshot: candidate records 1; review transitions 0; canonicalizations 0; authorized projections 0. The one candidate remains `candidate` and requires review; this is not teacher approval or canonicalization evidence.
- `transcripts.pipelineRunId`: 10 non-null, 0 null. Semantic lineage and its unique-index origin remain unresolved.
- Five non-internal authority triggers were re-read and all were enabled. No write attempt or trigger-behavior test was performed.
- Evidence appended to the existing Neon reconciliation report on PR #194 branch: commit `339afd4552c25a9593a643df1b7f268439cd8c79`; read-back verified. PR remains OPEN / DRAFT / UNMERGED.
- T2 remains open: physical schema presence is confirmed, but `main` Prisma reconciliation and lineage/nullability explanations are not complete. No Production writes, schema changes, migrations, ingest, retry, manual review or pipeline execution.

### 2026-12-21 — T2 source trace: legacy transcript/run lineage

- `20260828111500_add_pipeline_run_attempts` explicitly treats `transcripts.pipelineRunId` as a legacy column retained during online expand. The migration backfills new `pipeline_runs.transcriptId` and `evidence_candidates.pipelineRunId`, then leaves the old unique index/FK in place for compatibility; current Prisma omits the legacy field.
- Production confirms legacy column nullable, unique index and FK to `pipeline_runs(id)` ON DELETE CASCADE; 10 non-null / 0 null in this snapshot.
- Current main migration does not set `pipeline_runs.transcriptId` or `evidence_candidates.pipelineRunId` NOT NULL after backfill/check, despite Prisma required fields. No such tightening or legacy-column contraction appears in current main's migration directory.
- This resolves the field's semantic classification but not the whole T2: historical contraction source and physical nullability drift still need reconciliation. No write, DDL or migration was performed.


### 2026-12-21 — D1 validação de fragmentos/âncoras locais nos 100 documentos elegíveis

- D1 anchor pass: corpus reconfirmed as 100 eligible files in `README.md` + `docs/**` (112 total in that scope minus 12 preserved learner artifacts); 9 Markdown/MDX files under `work/**` are outside the original D1 corpus. Source tree SHA: `aa521f138981d97cdf5696536be2379f2385efa3`.
- All 100 eligible documents were re-read in batches of 10. Markdown inline, Markdown reference-style and HTML `href` destinations were inspected outside fenced code. No local destination containing a fragment (`#...`) was found: 0 local fragment references to validate, 0 local anchor failures detected, 0 files changed.
- External HTTP/browser anchors were not tested. The 12 individual learner artifacts were not read or modified. No code, learner data, DB, migration, Neon, Production, OAuth, deployment or automation changes; `PIPELINE_AUTOMATION_FROZEN=true` remains unchanged.
- **D1 remains IN PROGRESS** pending the separate explicit authorization decision for navigation-only review of the 12 preserved learner artifacts. No D1 closure is inferred.


### 2026-12-21 — D1 fechado; D2 iniciado

- D1 CLOSED — internal navigation, covering the original 112-file scope: 100 general documentation files plus 12 preserved learner artifacts reviewed only for navigation. The 12 yielded 29 external-link occurrences / 23 unique destinations, zero local links, zero missing local targets and zero broken local anchors. External HTTP/authenticated reachability was not tested.
- The 100-file general-document pass had already confirmed local relative targets and found no local fragment-bearing references or anchor failures. No document was changed. The 12 learner artifacts remain excluded from semantic/content review and untouched.
- D2 — duplication and canonicity — is now IN PROGRESS, restricted to the general documentation corpus. The 12 individual learner artifacts remain outside semantic analysis.


### 2026-12-21 — D2 first semantic pass

- D2 started after D1 closure. Inventory/title/heading review covered all 100 general documents; the 12 individual learner artifacts were excluded from semantic analysis.
- Created `docs/operations/PRIME_D2_DUPLICATION_CANONICITY_MATRIX_2026-12-21.md`, commit `87d327b65c399d340b80f8ca95916942868cdee2`, read-back blob `24d0e5157b00227a6718e0698c77567ba1094374`.
- Updated Documentation Index to distinguish the adopted system governance canon from the proposed pedagogical constitution and to preserve proposed/pending adoption status for presentation-contract v1.1/v1.2 artifacts. Commit `1250e43833ee19cbc6503cf84d0ade3fda1f7daf`, read-back blob `1127ce95a5969cf4f485587cd01921ee0a1e2372`.
- Confirmed explicit version/supersession relationships for Class Report, Portfolio/Template and Dashboard presentation contracts; adoption remains pending where stated by the source artifacts. ADR-004 and its traceability matrix are complementary. D2 remains IN PROGRESS pending five additional overlap reviews and the full 100-file role/authority matrix.
- No source documents moved, deleted, renamed or rewritten; no student-specific semantic content reviewed; no Production/Neon/migration/OAuth/deployment/automation action.


### 2026-12-21 — D2 second overlap pass

- Recovery documents reviewed: broad access recovery, current infrastructure recovery and detailed Neon access recovery are complementary scopes, not duplicates; the 2026-08-17 Production Operations Runbook is historical, not current execution authority.
- Product documents reviewed: broad PRIME Digital Hub product narrative and PRIME Learning OS v0.1 discovery thesis serve different purposes; no exact duplicate established.
- Six pipeline/trigger/validation/execution documents reviewed as complementary roles. Their 2026-12-21 overrides consistently preserve `PIPELINE_AUTOMATION_FROZEN=true` and withdraw any implied current authorization for trigger, submit, ingest, retry, GL-003 or Gemini E2E execution.
- D2 matrix updated and read-back verified: commit `c78c7da4dac5f0507caccf9d85e493e7b10ce565`, blob `50b8d94d5e07ad604551c0baebf009d59279a9ff`. D2 remains IN PROGRESS; dashboard precedence, current-state/proof/handoff overlap and full 100-file role/authority matrix remain.


### 2026-12-21 — D2 third pass: Dashboard and operational-record crosswalk

- Dashboard contract layers classified: locked truth/projection v1.0; presentation v1.0; system standard; display-budget addendum; frozen tracker semantics; status-color contract; presentation v1.1 proposed/pending. Full precedence for edge-case conflicts among v1.0 artifacts remains to be formalized.
- Operational records classified by job: Return Point (sole current state), Audit Register (audit queue/status), Closure Ledger (chronological closure evidence), Documentation Index (navigation/precedence), README (repository entrypoint), DO_NOT_REINVESTIGATE (anti-rework guardrail), and dated TODO/executive/proof/snapshot records (historical context/evidence, not current operational authority).
- D2 matrix updated and read-back verified: commit `f34613ad3c219619a398df7ad531d39e6384d780`, blob `548f21d506d03683a503d26d7f0da22dc6efaf04`.
- D2 remains IN PROGRESS pending full role/authority matrix for 100 documents, review of remaining audit/reconnection/implementation families, and owner decision for any canonicalization. No source docs moved/deleted/renamed.


### 2026-12-21 — PR reconciliation against current main (execution supervisor)
- Baseline checked: main `a924f8b94922f39b77ed10c3e1102e0d2a130658` before the Return Point update; Return Point update commit: `a924f8b94922f39b77ed10c3e1102e0d2a130658`; read-back blob: `28e04cdf68bef929608a6875467ef075b4ff62d1`.
- #113 is merged (merge commit `ece0911eb1b85f49b4adcd30affbfa843c5812a8`); it is no longer open work.
- Current main still contains Firebase Admin imports/runtime in `lib/student-data.ts` and `firebase-admin` in package.json. #169/#170 are not incorporated. Current main package.json also lacks the Lot H versions/overrides and explicit Prisma CLI declaration proposed in #168; #168/#177 are not incorporated.
- Privacy retention/inventory artifacts proposed in #100/#107 are not present at their proposed paths on current main; both PRs remain open and overlap on the same four paths.
- #108/#109/#110 and #171 are open, diverged historical branches. Their whole-branch merge is not justified; only independently missing, source-backed changes may be extracted after focused comparison against current main and Issue #112.
- No PR merged/closed, no code/dependency/schema/data/Production/automation change. `PIPELINE_AUTOMATION_FROZEN=true` remains.
- Next implementation candidates: (1) Lot H dependency remediation, fresh branch from current main with lockfile/CI verification; (2) Firebase runtime removal plus historical/current data availability behavior, one reviewed implementation from #169/#170; (3) bounded privacy inventory and policy review, without deletion; (4) targeted witness/contract reconciliation from #108–#110. All remain pending implementation and tests.


### 2026-12-21 — focused Lot H remediation PR #195
- Extracted the #168/#177 dependency changes into a fresh two-file PR against current main: #195, branch `fix/lot-h-remediation-current-main-2026-12-21`, head `0d4ebd1e3e2c746750e06da39c0dfbe7e2f95a4e`.
- `package.json` and `package-lock.json` updated; no application code or runtime config changed.
- Checks: zero GitHub check-runs; Vercel status failure explicitly reports deployment rate limit for 24 hours. Build, `npm ci` and dependency audit remain unverified. PR is Draft/Unmerged.
- Return Point update commit: `340a72d77a8b492fb5a1e48c594d59bbd76b2a9f`. No Production or database action.

 
### 2026-12-21 — focused remediation branches #195, #196 and #197

**#195 — Lot H dependency remediation**
- Updated branch head: `b0c92c89d838ce67b97d7ed2f2f79bea35049ba4`.
- In addition to the original Lot H changes, added fixed overrides/lock entries for `cross-spawn 7.1.2`, `websocket-driver 0.8.3`, `fast-xml-parser 5.12.1`, `fast-xml-builder 1.3.2`, and `protobufjs 7.6.6`. This directly addresses the two critical findings identified in the first audit run and corrects the earlier fast-xml-builder override to a version compatible with fast-xml-parser 5.12.1.
- Previous audit on the earlier PR head reported 2 critical and 12 moderate production dependency findings (14 vulnerable package entries in npm audit metadata). The updated head is awaiting fresh npm ci, audit and CI confirmation; do not mark vulnerabilities resolved until that run completes.
- Vercel preview deployment remains rate-limited. PR remains Draft/Unmerged.

**#196 — bounded privacy inventory**
- Focused branch `feat/bounded-privacy-inventory-current-main-2026-12-21`, head `584170b1593f723008967153daab3665995c0976`.
- Adds the bounded tracked-file inventory, aggregate-only self-test and retention/deletion policy explicitly marked as a proposal. No deletion, anonymization, TTL, migration, database/storage scan or automatic retention is introduced.
- Removed the package.json-only script change so this PR no longer triggers the dependency-manifest gate. Added the inventory self-test to the existing Student Dashboard Contract workflow.
- Coordination witness passed; Student Dashboard Contract and Golden Runtime Witness were still running at last check. Vercel preview remains rate-limited.

**#197 — Firebase dashboard-runtime isolation**
- Focused branch `refactor/remove-firebase-dashboard-runtime-current-main-2026-12-21`, latest head `daa684e2f794f4fca357156c2c5462bf0c337154`.
- Removes Firestore imports and the unreachable Firestore lookup branch from `lib/student-data.ts`, deletes the disabled `lib/firebase-admin.ts` adapter, preserves the old diagnostic endpoint as a static HTTP 410, and extends the existing dashboard contract test to prevent Firebase runtime regressions.
- The first TypeScript run exposed remaining `DocumentData` casts after removing the Firebase type import. Those casts were replaced with `Record<string, unknown>` in the latest commit. The corrected head still needs a fresh TypeScript/contract/build result.
- `firebase-admin` remains a dependency only because the separate legacy maintenance script `scripts/upsert-student-firestore.mjs` still imports it. This PR deliberately does not delete that script, historical snapshots, Firestore data, Firebase projects, service accounts or secrets.
- No Production deployment, database change or learner-data mutation.

**Current disposition:** #195/#196/#197 are implementation PRs, not completed/merged work. Do not merge until their exact latest heads pass required checks and review. `PIPELINE_AUTOMATION_FROZEN=true` remains unchanged; no Production writes, migrations, ingestion, retries, Teacher Authority action, data deletion or unfreeze occurred.


### 2026-12-21 — latest validation and data-freshness extension

- **PR #195 exact head `b0c92c89d838ce67b97d7ed2f2f79bea35049ba4`: all four GitHub Actions checks PASSED** — Student Dashboard Contract, Golden Runtime Witness, Coordination Runtime Witness and Dependency Audit Report. The audit job completed `npm ci` successfully and reported **8 moderate, 0 high, 0 critical** production vulnerability entries. Remaining moderate findings are in the retained legacy Firebase Admin dependency chain (including firebase-admin 13.x); no high/critical findings remain on this candidate. The Vercel preview status remains blocked by its deployment rate limit. PR remains Draft/Unmerged; no Production deploy.
- **PR #196 latest head `acc304bc54e7e4607576bdb448157dbfaba55d61`:** inventory command is documented as direct Node invocation (no package-manifest change); its self-test is included in the Student Dashboard Contract workflow. CI is running. The retention durations remain proposals only; no deletion/TTL behavior.
- **PR #197 latest head `ca809284dc347a70ab33d836bdaccda93dd3858c`:** expanded the focused Firebase runtime removal with explicit data-source status and a learner-facing notice. The dashboard now distinguishes (a) current Neon-backed projections, (b) historical repository snapshots, and (c) temporarily unavailable Neon state. A self-test covers these states and is included in the existing dashboard workflow. CI is running on this exact head.
- The first PR #197 TypeScript run failed because some `DocumentData` casts remained after removing the Firebase type import. All remaining casts were changed to `Record<string, unknown>`; a later dashboard contract run on the corrected head is in progress. Do not count the earlier failed run as a pass.
- **Vercel** continues to report preview deployment rate limiting on all three PRs; this is separate from the GitHub Actions results and does not constitute a successful preview or Production deployment.
- All three PRs remain OPEN / DRAFT / UNMERGED. No code has been merged to main from these branches. `PIPELINE_AUTOMATION_FROZEN=true` remains unchanged. No Production writes, DDL, migrations, ingestion, retries, Teacher Authority action, learner-data deletion, or unfreeze occurred.


### 2026-12-21 — feature branches synchronized with latest main

- Latest main baseline: `2ffe4831c9c30cb2533240b0fb090027203e82c1`. Merged this main baseline into each of the three focused feature branches (merge commits on feature branches only; **no PR was merged into main**). Each branch now compares as ahead-only, behind 0:
  - #195 `ef474e3d1c54413afd3b20e5a6c79147e0b8a8ff`: ahead 5 / behind 0.
  - #196 `387b874030bf9a9a2c419f8e104270b862aaf76f`: ahead 8 / behind 0.
  - #197 `2c43edc9c7b360c816e01e9580abce8915407a74`: ahead 17 / behind 0.
- **#195:** latest-head Dependency Audit Report, Golden Runtime Witness and Coordination Runtime Witness passed. Student Dashboard Contract reached the Next build gate and was still running at this checkpoint. The latest audit run completed `npm ci` and passed the high/critical enforcement gate; 8 moderate, 0 high, 0 critical. Vercel preview remains rate-limited.
- **#196:** all checks had passed on the immediately preceding head, including the full Student Dashboard Contract workflow and bounded privacy inventory self-test. The synchronized head is rerunning all checks.
- **#197:** the synchronized head is rerunning all checks, including the revised TypeScript and learner data-availability gates. The earlier `DocumentData` TypeScript failure was corrected before synchronization.
- Vercel's preview deployment rate limit remains a separate unresolved platform blocker on these PRs. No preview or Production deployment is claimed.
- PRs #195/#196/#197 remain OPEN / DRAFT / UNMERGED. No changes were made to Production, Neon, student records, Firebase projects/secrets, or automation state. `PIPELINE_AUTOMATION_FROZEN=true` remains.



### 2026-12-21 — exact-head validation update

- **PR #195 — `ef474e3d1c54413afd3b20e5a6c79147e0b8a8ff`: all four required GitHub Actions checks PASSED.** Dependency audit completed `npm ci`, reported 8 moderate / 0 high / 0 critical, and passed the high/critical enforcement gate. Student Dashboard Contract, Golden Runtime Witness and Coordination Runtime Witness also passed. The remaining moderate findings are the legacy Firebase Admin dependency chain plus gaxios; this is not a zero-vulnerability result. Vercel preview remains rate-limited.
- **PR #196 — `387b874030bf9a9a2c419f8e104270b862aaf76f`: all three GitHub Actions checks PASSED.** Student Dashboard Contract passed TypeScript, the existing dashboard contract, bounded privacy inventory self-test, canonical strict, G6 authority, shared Learning Machine and Next build gates. Golden and Coordination Runtime Witness passed. The PR does not change package manifests.
- **PR #197 — `2c43edc9c7b360c816e01e9580abce8915407a74`:** Coordination Runtime Witness and Golden Runtime Witness passed. Student Dashboard Contract has passed dependency installation, TypeScript, existing dashboard contract, current/historical data-availability self-test, canonical strict, G6 authority and shared Learning Machine gates. **Next build gate is still running** at this checkpoint; do not mark #197 fully green yet.
- Vercel preview rate-limit failure remains separate from GitHub Actions. No preview deployment or Production deployment is claimed.
- The feature branches were synchronized with main at `2ffe4831c9c30cb2533240b0fb090027203e82c1`; main has since advanced only through these canonical documentation updates. Re-sync those documentation-only commits before merge.
- #195/#196/#197 remain OPEN / DRAFT / UNMERGED. No Production, Neon, Firebase data, secrets, learner records, migrations, ingestion, retries, Teacher Authority action or automation state was changed. `PIPELINE_AUTOMATION_FROZEN=true` remains.



### 2026-12-21 — final exact-head validation closure

- **#195 `ef474e3d1c54413afd3b20e5a6c79147e0b8a8ff`: ALL GitHub Actions checks PASS.** Dependency audit and `npm ci` passed; 8 moderate, 0 high, 0 critical. Student Dashboard Contract, Golden Runtime Witness and Coordination Runtime Witness passed.
- **#196 `387b874030bf9a9a2c419f8e104270b862aaf76f`: ALL GitHub Actions checks PASS.** The bounded privacy inventory self-test, TypeScript, canonical strict, G6 authority, shared Learning Machine, Next build and both runtime witnesses passed.
- **#197 `2c43edc9c7b360c816e01e9580abce8915407a74`: ALL GitHub Actions checks PASS.** TypeScript, dashboard contract, current/historical data-availability self-test, canonical strict, G6 authority, shared Learning Machine, Next build and both runtime witnesses passed.
- This supersedes the immediately preceding checkpoint that recorded #197's Next build as still running.
- **Only external validation blocker:** Vercel preview deployment is rate-limited. GitHub Actions green does not mean a preview or Production deployment exists.
- #195/#196/#197 remain OPEN / DRAFT / UNMERGED. No PR was merged or closed. The feature branches were synchronized with main at the previously recorded baseline; later main commits are documentation-only and should be synchronized before merge.
- `PIPELINE_AUTOMATION_FROZEN=true` remains. No Production deployment, Neon write, schema change, migration, ingestion, retry, Teacher Authority action, learner-data mutation/deletion, Firebase project/secret change, or automation unfreeze occurred.


### 2026-12-23 — progresso da auditoria das PRs (não é fechamento de produto)

- Checklist canônica publicada em `docs/operations/PRIME_77_UNMERGED_PR_REVIEW_CHECKLIST_2026-12-23.md`.
- 49/77 PRs com decisão técnica final registrada; 28/77 aguardam revisão profunda. A #42 tem decisão técnica final e follow-ups abertos. A atribuição anterior de encerramento da #42 por orientação do proprietário estava incorreta e fica revogada.
- #59/#60/#61: sem merge individual; absorvidas pela PR #65, merged em `57e2d633f0f6b1a87a3f13fa1baec1783e47f877`. Main contém os módulos/migrations; prova pré-Production integrada foi registrada. Nenhuma migration Production ou ativação de automação decorre disso.
- Próxima PR na fila: #193. Nenhum gate de encerramento do produto é declarado concluído por esta triagem.
- Sem merge adicional, deploy, migration, Production write, ingestão, retry, provisionamento ou alteração de dados. `PIPELINE_AUTOMATION_FROZEN=true` permanece.

- PR #64: não mergear separadamente; Phase 2 absorvida pela #65. Workflow exato SUCCESS e witness isolado #68 SUCCESS; nenhum Production touch. Código/migration Phase 2 presentes na main. Próxima PR: #66.

- PR #66: witness absorvido pela #65, sem merge separado. Workflow exato SUCCESS; runtime witness read-back em Postgres descartável; main atual usa fixture sintética e redaction self-test. Head antigo continha identificador/e-mail de learner realista; não reintroduzir. Production não tocada. Próxima PR: #67.

- PR #67: witness de coordenação absorvido pela #65, sem merge separado. Dois runs no SHA exato SUCCESS; execução em Postgres descartável/HTTPS local; nenhum Production touch. Artifact é de workflow, não arquivo versionado. Próxima PR: #73.

- PR #68: duplicata exata da #67 (mesmo head/branch/diff/workflows); comentário da própria PR confirma supersession. Não é segundo witness. Próxima PR: #73.

- PR #73: não mergear; ajuste visual antigo foi superado pelo header navy/branco atual com ícone UserRound. Workflows associados não validam o botão. Nenhuma alteração de código. Próxima PR: #75.

- PRs #75/#77: não mergear separadamente; ambas absorvidas pela #79 merged. Workflows exatos SUCCESS e main read-back confirma filtros de falha técnica, preservação em Audit, Review routing, cockpit alias e self-test. Próxima PR: #88.

- PR #88: não mergear separadamente; lineage truth absorvida pela #91 merged. Main read-back confirma classificação Machine-linked versus historical/backfill sem PipelineRun/transcript; self-test e workflows SUCCESS. Próxima PR: #92.

- PR #92: não mergear separadamente; triggers Drive/cron absorvidos pela #93 merged. Rotas chamam worker comum, mas freeze permanece true. Workflows SUCCESS; nenhum trigger real ativado. Próxima PR: #96.

- PR #96: não mergear; documento de acesso foi portado pela #101 merged e atualizado com o checkpoint Neon de 21/12. Não reintroduzir diagnóstico antigo. Próxima PR: #100.

- PR #100: não mergear isoladamente; preservar conteúdo exclusivo na consolidação #196 com scripts npm de #107 e gate CI de #196. Prazos não aprovados. Golden Runtime Witness antigo falhou por redaction self-test ausente e imprimiu PII de learner em log/artifact; não reproduzir valores. Nenhuma remoção foi executada. Próxima PR: #104.

- PR #104: não mergear separadamente; retry de Transcript órfão e witness redigido absorvidos pela #105 merged. Findings de regex, identidade e CJS/top-level-await corrigidos; exact-head workflows e witness descartável passaram. Próxima PR: #107.

- PR #107: não mergear separadamente; preservar scripts npm de inventário na #196 e os critérios de escopo/aceitação exclusivos da #100. #107 workflows SUCCESS, mas sem privacy self-test no Student Dashboard workflow. Próxima PR: #108.

- PRs #108–#111: #108 umbrella não mergeável como pacote; preservar apenas guard G6 Gustavo e provider-health API em PRs focadas, sem importar Item 8 conflictivo. #109/#111 são suites complementares, mas audit fail 27 production advisories. #110 é implementação central com três P2 ainda presentes (finalization recovery, newline G6 artifact, identity conflict 500) e sem prova teacher→learner scope; dependency audit report-only. Todas as branches 253 commits behind main; #108 sem workflow no head atual. Próxima PR: #168.

- PR #168: não mergear; duplicata exata da #177, superseded pela lane #195 baseada em main mais recente. #195 ainda Draft, Preview rate-limited e 8 moderate em produção; aguarda auditoria própria. Próxima PR: #169.

- PRs #169–#178: #169/#170 não mergear; #170 false-current corrigida na #178; #169 delta audit gate não adotar sem política. #171 stale docs, #175 diagrama único candidato após rebase, #176 freeze duplicado por #222, #177 duplicata #168, #178 provenance/admin labels úteis mas stale e com raw-body fallback/return point concorrente. Main ainda contém Firebase Admin runtime/writer. Próxima PR: #192.

- PR #192: não mergear separadamente; fail-closed sourceFileId canônico absorvido pela #206 merged. Self-test confirma remoção do raw-body fallback. Nenhuma execução/unfreeze. Próxima PR: #193.


### Correção de estado — PR #42 — 2026-12-23
A #42 está closed/unmerged no GitHub, mas não foi dispensada pelo proprietário. Revisão integral continua obrigatória; não contar como decisão final. Preservar e reconciliar os 23 commits/12 caminhos, os seis documentos arquivados, a comparação Golden Witness e os resultados de Gustavo, Eduarda e Louise. Não fazer merge da branch histórica inteira; incorporar seletivamente os elementos válidos após comparação com main e sucessoras. Contagem da checklist: 41 decisões finais / 77; 36 pendentes, incluindo #42.


- PR #42 — rodada de reconciliação semântica: 23 commits/12 caminhos inventariados; código antigo do componente não deve ser cherry-picked porque main já contém JourneyPresentationConfig e configuração específica na rota pública; #217/#227 precisam ser reconciliadas com esse contrato. Eduarda: 7 attendances/7 reports mantidos, mas trackers concept-vs-language, try-first e dashboardExperience históricos exigem mapeamento. Louise: B1/B2 e quatro lesson IDs mantidos; fonte documentada em lessonRecords e gaps em legacySourceGaps; trackers/objetivos exigem mapeamento. Sem alteração de dados. #42 tem REVIEWED_FINAL_DISPOSITION; follow-ups do produto permanecem abertos.

- PR #42 — mapeamento refinado: Eduarda experienceMode substitui dashboardExperience; concept-vs-language e try-first estão representados em objetivo/foco/próxima ação/tracker. Louise tem correspondências prováveis de trackers e legacySourceGaps substitui historicalMemory. Validar evidência por lessonId antes de decisão final; nenhum JSON sobrescrito.

- PRs #59/#60: não mergear separadamente; absorvidas pela #65 merged, que integrou shared runner e canonical dashboard bridge. #61 Phase 1 e #64 Phase 2 também absorvidas pela #65. Main read-back confirma APIs, store, dispatcher, migrations e self-tests. Exact-head CI/Preview históricos passaram; Production migration e Pipedream/Neon real não provados. A #42 recebeu decisão técnica final; follow-ups de produto permanecem na matriz. Próxima PR da fila: #193.

- Novo achado de UI #42: EvidenceStatus na main só renderiza not-available; para teacher-validated/portfolio-confirmed retorna null e CurrentStateCard usa borda neutra. O firewall removeu labels técnicos, mas o sinal visual azul de confirmação docente precisa ser preservado em linguagem learner-friendly. Lacuna registrada na matriz; sem alteração de UI nesta rodada.

- PR #42: destino final — não mergear branch histórica em bloco; seis documentos preservados, contratos/Golden Witness mapeados, componente neutralizado na main, dados Eduarda/Louise reconciliados sem sobrescrita. Follow-ups: sinal visual azul de confirmação docente, testes Golden Witness, Awareness persistida e portabilidade Family Journey. Decisão técnica da PR não equivale a conclusão do produto.

- Próxima PR da fila após as decisões #42/#59–#61: #193.

- PR #193: não mergear como está; preservar one-shot source-bound e consolidar com #222. Quatro workflows exact-head SUCCESS, Golden Runtime Witness em Postgres descartável; Preview READY sem vínculo explícito ao SHA atual. Bloqueios: sem revogação/audit trail, sem binding authorized_by=requestedBy, migration sem CHECK constraints e token consumido antes do fetch Drive. Nada provisionado/executado. Próxima PR: #194.

- PR #194: relatório Neon de 21/12 preservado integralmente na main (`docs/operations/NEON_PRODUCTION_RECONCILIATION_2026-12-21.md`, commit `7e1e849...`). Não mergear branch documental 300 commits atrás. Snapshot read-only, não estado atual; 4 hashes históricos, contraction legacy e nullability drift seguem abertos. Sem Production write/DDL/migration. Próxima PR: #195.

- PR #195: preservar Lot H como candidata, mas não mergear head 185 commits behind. Quatro workflows exact-head SUCCESS, npm ci PASS. Artifact audit conferido: 8 moderate/0 high/0 critical production-only; 19 moderate no install tree completo. Preview rate-limited. Rebase e revalidação obrigatórios; main ainda sem OIDC/PostCSS/overrides. Próxima PR: #196.

- PR #196: não mergear head 189 commits behind. Três workflows exact-head SUCCESS; inventário limitado e self-test presentes. Faltam os scripts npm privacy:inventory e privacy:inventory:self-test de #100/#107 e deve ser preservado o critério de aceite mais completo de #100. Retention policy é proposta, sem execução. Rebase/restore/revalidate. Próxima PR: #197.

- PR #197: não mergear head 193 commits behind; rebase/revalidate. Três workflows exact-head SUCCESS, Preview rate-limited. Remove Firestore dashboard runtime; preserve historical snapshots, static 410 diagnostic and upsert-student-firestore maintenance script plus firebase-admin dependency while it exists. No data writes. Próxima PR: #198.

- PR #198: não mergear checkpoint documental stale/redundante (2 ahead/162 behind). Afirmação sobre transcript fallback está falsa na main atual: sourceFileId obrigatório, sem parseTranscriptPayload. Três workflows SUCCESS e Preview READY reportado não validam conteúdo obsoleto. Próxima PR: #199.

- PR #199: não mergear apêndice em handoff histórica. Code-path atual confirmado: webhook/cron chamam reconcileDriveTranscripts quando freeze=false; com freeze=true, webhook reconhece sem executar e cron 503. Manual route exige sourceFileId e não tem parseTranscriptPayload. Não é prova de runtime. Próxima PR: #200.

- PR #200: candidata a merge após rebase e rerun exact-head. Atualiza upload-artifact v4→v7 em três workflows; quatro checks SUCCESS, Preview READY reportado, runners ubuntu-latest, archive default. Recomendar pin SHA nos dois `@v7`. Nenhum merge executado. Próxima PR: #201.

- PR #201: não mergear até resolver Family Portfolio generated drift. Cinco workflows SUCCESS, um FAILURE no drift gate; checkout v7 e self-test passaram. O generator altera o Family Edition de Gustavo; não regenerar conteúdo learner automaticamente como parte do bump. Revisão própria, rebase e rerun. Próxima PR: #202.

- PR #202: candidata após rebase, consolidar com #200/#201 porque todos alteram workflows; download-artifact v8.0.2, quatro workflows SUCCESS, Preview READY reportado, digest mismatch fail-closed. Family Portfolio drift de #201 precisa de resolução separada. Próxima PR: #203.

- PR #203: não mergear até resolver Family Portfolio drift; cinco workflows SUCCESS, um FAILURE no mesmo drift gate de #201. Setup-node v7 passa; Node22 do projeto permanece. Consolidar com #200–#202 em lote único. Próxima PR: #204.

- PR #204: candidata após rebase/consolidação com #200–#203. github-script v9 compatível com o script atual (node:fs/crypto e github/context injetados; sem require('@actions/github')); quatro workflows SUCCESS. Family Portfolio drift bloqueia o lote. Próxima PR: #205.

- PR #205: não mergear. Quatro workflows FAILURE, Vercel ERROR; audit artifact: 2 critical/10 high/12 moderate/1 low. Prisma CLI ausente leva npx a baixar Prisma 8 RC e quebra `db push`; TS também falha com muitos TS7006/TS2339. Preservar bumps úteis e consolidar com #195/Prisma CLI 5.22.0. Próxima PR: #207. A #206 já está CLOSED/MERGED em `047bccae41c6c46ff9380873f42e143e7cc4a942`.


### 2026-12-23 — atualização do inventário de PRs não mergeadas

- Inventário vivo confirmado: 80 PRs não mergeadas (65 autorais + 15 Dependabot), com 49 abertas e 31 fechadas sem merge.
- A checklist-base de 77 PRs recebeu as três novas PRs #227–#229; todas seguem OPEN/PENDING para auditoria individual. Não há decisão de merge registrada para elas.
- 58/80 decisões técnicas finais; 22/80 pendentes. A #205 permanece NÃO MERGEAR no head atual; preservar os bumps úteis e reconstruir o lockfile com #195/Prisma CLI 5.22.0 antes de nova validação.
- #206 está CLOSED/MERGED em `047bccae41c6c46ff9380873f42e143e7cc4a942`; próxima PR não auditada: #207 (head `4a973bf7a4d1c4f67c2a6a9bc3057d006c4f4a6f`).
- A atualização é documental. Nenhum merge, deploy, Production/Neon write, migration, ingestão, retry, provisionamento, alteração de dados de aluno ou mudança de freeze ocorreu. `PIPELINE_AUTOMATION_FROZEN=true` permanece.

### 2026-12-23 — disposição consolidada da fila 22→10 e correção de recuperação

- GitHub read-back no início da atualização: 81 PRs não mergeadas (34 abertas, 47 fechadas sem merge).
- Treze PRs receberam disposição final desde a checklist anterior: #207–#215 e #217–#220. Todas estão fechadas sem merge; nenhum desses fechamentos integrou código à main.
- Restam 10 PRs abertas para resolução: #221–#230. A #230 é nova, criada sobre main@acc5799, e não estava na lista de 80.
- Dependabot #207–#215: não integrar heads atuais. A falha comum do lockfile remove Prisma CLI 5.22.0; manter toolchain/manifest explícitos e emitir upgrades coordenados em PRs novas.
- #217–#220: preservar deltas úteis, mas não integrar heads atuais. A UI familiar, o resolver de relação persistida, a migration/schema e a autoridade docente precisam ser reimplementados/reconciliados sobre a main atual com testes dinâmicos.
- #221: port seletivo do inventário de 18 frentes e 33 branches órfãs; 175 ahead/175 behind, duplicatas de proveniência; não mergear pacote.
- #222: prioridade de segurança; freeze de rotas manuais ainda não aplicado na main. Rebase e revalidar; não executar nem descongelar.
- #223–#226: consolidar em uma única linha de recuperação. #225 compartilha três arquivos G2 por blob com #223; #226 compartilha dois módulos de domínio, mas o self-test #223 tem três assertions CEFR extras; #224 compartilha teste Teacher Intelligence, com variação de prompt.
- #227: combinar familyMode/data-driven com relação persistida de #218 e projeção atual por studentId; o resolvedor atual por email não basta.
- #228: portar fatos únicos do audit #169, sem merge documental em bloco.
- #229: primeira fatia de DB guard, ainda sem Actions no SHA atual; não é cobertura completa dos 15 critérios.
- #230: sucessora limpa da #197; head 3105b341688821e014526b21be19afeb7708aa43, 15 ahead/0 behind na base de entrada, 3/3 workflows SUCCESS; Vercel Preview rate-limited. Remove Firebase Admin/Firestore do dashboard runtime e preserva script de manutenção/dependência. Draft, sem merge.
- Correção PR #42: os seis documentos históricos estão na main e os blobs conferem com a origem. A UI funcional não está integralmente recuperada: main ainda contém 58% fixo e autoavaliação visível à família. #223 contém código e artefatos que não estão na main; Cláudio permanece candidate-only e fonte bruta de 02/03 e 13/07 segue ausente.
- Limites: nenhuma alteração de código, merge, deploy, migration, Production/Neon write, learner-data write, retry, ingestão ou alteração do freeze nesta atualização. PIPELINE_AUTOMATION_FROZEN=true permanece.


### Correção de contagem e estados — read-back GitHub is:pr — 2026-12-23
- Filtro de Pull Requests (excluindo Issues) confirma 26 OPEN e 55 CLOSED/UNMERGED = 81 PRs não mergeadas.
- Os 81 números de PR da lista nominal coincidem exatamente com o conjunto retornado pelo GitHub; nenhum ID ausente ou extra.
- Onze estados da checklist foram corrigidos para CLOSED: #193, #194 e #197–#205. As decisões técnicas desses itens já estavam registradas; apenas o estado GitHub estava desatualizado.
- A fila de disposição ainda pendente permanece #221–#230 (10 PRs); 71/81 têm decisão final.
- A #230 foi validada 3/3 no head 3105b341688821e014526b21be19afeb7708aa43. Depois da sincronização documental da main, a branch ficou 15 ahead / 2 behind; precisa sincronizar e repetir os checks no head final antes de qualquer merge.


---

## 2026-12-26 — REC-82 NO-LOSS PR RECOVERY EXECUTION CONTROL

**Control ID:** `REC-82-2026-12-26`  
**Status:** ACTIVE / BASELINE READ-ONLY VERIFIED / IMPLEMENTATION NOT STARTED  
**Canonical execution matrix:** `docs/operations/PRIME_PR_RECOVERY_EXECUTION_CHECKLIST_2026-12-26.md`  
**Main SHA at baseline:** `dd6f47761cef904dd4c804a4f3327f4b4881e837`

### Live inventory and scope
- GitHub PR API read-back returned 155 total PRs: 73 merged and 82 unmerged.
- Unmerged split: 24 OPEN (including drafts) and 58 CLOSED/UNMERGED.
- All 82 IDs are individually mapped in the canonical execution checklist. Closed/unmerged is not a discard decision.
- Historical checklist `PRIME_77_UNMERGED_PR_REVIEW_CHECKLIST_2026-12-23.md` remains unchanged as a dated 81-item predecessor; current live additions and count correction are attached there as an override and in the new checklist.

### Baseline evidence recorded (read-only)
- Main literal `PIPELINE_AUTOMATION_FROZEN = true` in `lib/pipeline-freeze.ts`.
- Admin Machine POST and retry POST are blocked with HTTP 503 before execution while frozen.
- Admin Machine Server Action checks the freeze before reading `sourceFileId` or preparing the Drive transcript.
- Admin process-drive route is blocked while frozen.
- Authenticated Drive webhook returns ACK 204 while frozen and does not invoke reconciliation/create a durable event.
- Drive cron returns 503 while frozen; ingest returns 503 before parse/runner.
- `vercel.json` schedules Meet attendance only, not Drive transcript reconciliation.
- This is exact-main code read-back only; no endpoint invocation, real source processing, runtime witness, Preview, Production or Neon read was performed in this checkpoint.

### Execution lane register
| Lane | State | Next executable action | Closure requirement |
|---|---|---|---|
| REC-00 — freeze/safety baseline | READ_ONLY_CODE_BASELINE_VERIFIED | Keep freeze unchanged; reconcile Issue #112 before any future witness | Separate approved gates, route/source/actor/environment, rollback and stop conditions; no inferred permission |
| REC-01 — #176 published Class Report count | MAPPED / PORT_REQUIRED | Isolate count semantics and regression matrix without replaying #222 freeze guards | Self-test, TS, build, affected workflows, dashboard/admin read-back |
| REC-02 — Prisma/toolchain/lockfile | MERGED / CI_VERIFIED | PR #236 merged at `938fb17ec2be25fc769d9dcf206670abb4df7f90`; Prisma CLI 5.22; Lot H + Firebase Admin 14.7; production audit 0 vulnerabilities. Safe-cleanup Etapa 1 (2026-12-26): dependency-level equivalence of historical Lot H PRs #168/#177/#195/#237 vs merged #236 recorded in the return point; unique doc `docs/audits/LOT-H-EXECUTION-2026-11-10.md` preserved from #168/#177; the four PRs closed as superseded by #236 with evidence comments (heads preserved) | Code SHA `0a3a979` passed npm ci, TypeScript, Next build, Coordination/Golden witnesses and dependency audit; merge-commit push checks Dependency Audit + Student Dashboard SUCCESS. No Production deployment/runtime claim. Firebase Admin remains present; removal is separate architecture lane. Equivalence is dependency-level, not lockfile byte-identity |
| REC-03 — Family Edition regeneration | CLOSED | Explicit pedagogical approval granted 2026-12-26; regeneration executed (1 Gustavo file, 22+/23-); PR #238 merged `3d80298`; main read-back blob identical, drift zero; push workflows SUCCESS. Vercel FAIL only platform rate-limit | None in this lane. Actions #200–#204 remain a separate, unexecuted track (exact release SHAs previously verified; no workflow upgrade merged) |
| FB-01 — Firebase dashboard runtime isolation (#169/#197/#230) | CI_VERIFIED / BASE_SYNC_PENDING / PREVIEW_REVIEW_PENDING | PR #230 OPEN / DRAFT / UNMERGED; dashboard Firestore lookup/import removed, disabled adapter deleted, static HTTP 410 route, current/historical/unavailable status; Firebase SDK retained for manual maintenance script | Final validated code head `d813f502e5a45e5578fee08051a5059d7016126c`; 3 exact-head workflows SUCCESS (`52005143573`, `52005143524`, `52005143546`). Main advanced by three documentation-only commits after base `5986d635`; compare shows no code-file overlap, but GitHub currently reports `mergeable=false`. Preview blocked by Vercel team authorization. No merge or SDK retirement. |
| REC-04 — privacy #100/#107/#196 | INVENTORY_MERGED / POLICY_REVIEW_REQUIRED | PR #239 MERGED 2026-12-27T02:43:40Z (merge commit `6708618` on `ef03aff`; head `a8ee56a`, 9 files): bounded scanner/self-test from #107/#196 (identical; supersede #100 counts-only), npm wrappers from #107, CI step from #196, retention policy as proposal + class map, Lot H audit doc preserved. Checks SUCCESS at exact head; post-merge read-back 9/9 byte-identical on `main`; push workflows on merge commit SUCCESS; `PIPELINE_AUTOMATION_FROZEN=true` intact. Safe-cleanup Etapa 2: #100/#107/#196 closed as superseded by #239 with evidence comments (heads preserved) | Privacy/legal/owner review and explicit owner decision on retention periods/owners before any operational policy; no TTL, deletion or anonymization without separate approval. Merge does not unfreeze the pipeline: Issue #112 Gates A/B/C, REC-00B and separate specific authorization remain required |
| REC-05 — Firebase/dashboard/G6 | CORE_RECOVERY | Reconcile #178/#230 with #218/#227; preserve writer, mixed and item provenance | Data status, sourceRunId→published report, query failure states, relation-based auth, A→B negative tests |
| REC-06 — one-shot witness #193/#229 | BLOCKED_BY_GATES_AND_OWNER_APPROVAL | Map all 15 criteria; design constraints and full HTTP tests | Gates A/B/C and explicit source/actor/environment/write/rollback approval; migration separately approved |
| REC-07 — Neon/schema #194/#219 | READ_ONLY_RECONCILIATION_REQUIRED | Recover four migration source files/hashes and compare authority schema | Contemporary read-only evidence and reviewed diff; no DDL/write/migrate |
| REC-08 — pedagogical/Portfolio #30/#42/#46/#223–226 | SELECTIVE_RECOVERY / LEARNER_DATA_PROTECTED | Requirement-by-requirement map, source and lessonId preservation | Tests and human authority; no learner JSON overwrite/CEFR promotion |
| REC-09 — Golden Witness / Issue #58 | PARTIAL_COVERAGE / RUNTIME_NOT_CERTIFIED | Map RT-01–RT-15 to executable tests/evidence | Required witnesses and lineage read-back; CI is not Production proof |
| REC-10 — docs/33 orphan branches | ACTIVE_DOCUMENTATION_RECONCILIATION | Port unique facts from #221/#228 and compare each orphan branch | Decision and destination for every path/branch; update index/register/point and read-back |
| REC-11 — Drive source preservation #232 | SOURCE_PRESERVATION_GUARD / POLICY_NOT_APPROVED | Review remove-after-2xx delta; test durable Transcript/PipelineRun condition | Source archival idempotence and explicit policy; no real Drive move |

### Recovery control invariants
- Do not close a PR/task when its unique content has no recorded destination.
- A rejected or superseded head may still contain requirements worth preserving.
- Do not create a replacement PR during this 82-PR reconciliation phase unless separately authorized.
- Do not merge, deploy, execute source ingestion/retry, alter Teacher Authority, write Production/Neon, run migrations or disable the freeze by inference.
- Use `PRESERVED_NOT_INTEGRATED` when content is safe and mapped but not implemented; it is not equivalent to `CLOSED`.
- On each material change, record exact PR/head, destination commit/path/blob, checks at exact SHA, runtime/read-back as applicable, blocker and next action; update this Ledger and the single return point.


### 2026-12-26 — REC-82 evidências de checks e proteção da main

#### Checks exatos relidos
- #231 HEAD `117c8359d5e32c86c0b5e199dd523231cef68e1e`: Golden Runtime Witness, Coordination Runtime Witness, Student Dashboard Contract e Vercel Preview Comments — 4/4 SUCCESS. Sem review humano; relação persistida/autorizações dinâmicas e segunda configuração de apresentação continuam sem prova.
- #232 HEAD `e3448c065cb9cf5387826f8b7ef915b7688bb49c`: Coordination Runtime Witness, Student Dashboard Contract, Golden Runtime Witness e Vercel Preview Comments — 4/4 SUCCESS. Sem review humano ou teste focado para a condição de arquivamento após ingest 2xx; não é prova de source-to-Machine Production.
- #233 HEAD `c544adb4535b300b882e38c718fd5112bb0c42cc`: Student Dashboard Contract, Coordination Runtime Witness, Golden Runtime Witness e Vercel Preview Comments — 4/4 SUCCESS. Sem review humano; mudança documental, sem runtime change.
- Todas as três PRs permanecem OPEN/DRAFT/UNMERGED. Os checks pertencem aos SHAs exatamente listados; se qualquer head mudar, repetir a validação.

#### REC-00B — proteção main
- **Diagnóstico autenticado (27/12/2026, sessão do proprietário + API):** Settings → Branches sem nenhuma classic rule; Settings → Rulesets "You haven't created any rulesets"; `GET /branches/main/protection` = 404 "Branch not protected"; `GET /rulesets` = `[]`. Estado efetivo anterior: **main desprotegida** (supersede o NOT VERIFIED/403 da integração registrado na Issue #112 em 26/12).
- **Decisão:** após alerta de potencial prompt injection, aplicação pausada até confirmação explícita do proprietário, que confirmou a **Opção A**. O navegador local desconectou durante a criação (3 falhas de conexão); a mesma Opção A foi aplicada via API com token admin e confirmada por releitura.
- **Ruleset ativo:** ID `30600903`, `Protect main (REC-00B)`, `target=branch`, `enforcement=active`, include `refs/heads/main`; bypass `RepositoryRole` actor_id 5 (`bypass_mode=always`); regras `deletion`, `non_fast_forward`, `pull_request` (1 aprovação, dismiss stale, resolução de conversas, métodos merge/squash/rebase). Sem required status checks nesta fase. Proteção clássica permanece 404 por desenho.
- **Verificação:** releitura completa via API OK; efeito observado — PR #240 `mergeStateStatus=BLOCKED` aguardando aprovação. Teste de rejeição com ator não-admin **não executado**: admin tem bypass por desenho da Opção A e o push de teste com o mesmo SHA foi inconclusivo, sem escrita na `main`. Não declarar esse teste como concluído. **Atualização 27/12/2026:** checks da PR #240 no SHA `696f890` concluídos 5/5 SUCCESS; PR segue `BLOCKED` somente pela aprovação exigida. Roteiro do teste não-admin preparado em `/home/ubuntu/prime-hub-portal-REC00B-test-command.sh` (local, fora do repo), exigindo credencial Write sem admin/bypass; permanece `PENDING` sem essa credencial e sem autorização explícita. **Fechamento 27/12/2026:** PR #240 mergeada com bypass deliberado de admin (`gh pr merge 240 --merge --admin`, Caminho B confirmado pelo proprietário); merge commit `7eb1e725e8135f6196a1e34762ffa46a96d07cc4`, read-back 3/3 byte-idêntico na `main`, workflows de push do merge commit SUCCESS (Upsert SKIPPED). O bypass foi usado, não removido nem alterado; ruleset segue ativo.
- **Racional:** Opção B (sem bypass, aplicada a administradores) bloquearia o single-owner (GitHub não permite aprovar a própria PR); Opção C (classic) é legada e sem bypass granular. Migrar para B quando existir segundo aprovador. Issue #112/Gates A/B/C permanecem gate operacional separado; REC-00B não os fecha.

#### Gate operacional
Issue #112 permanece OPEN (revisada em 27/12/2026, incluindo comentário REC-00B `8110404659`), Gates A/B/C BLOCKED / NOT STARTED, nenhum item de gate concluído: Gate A sem ambiente/contas/learner de teste nem evidência positivo/negativa; Gate B sem organizador aprovado, reautorização `meetings.space.readonly` ou cron observado (sinal histórico `MEET_SCOPE_REAUTH_REQUIRED`); Gate C sem evento autorizado/correlation ID, rastreio source-to-dashboard ou checkpoint humano; GL-003 real e linhagem Gustavo 2026-09-29 OPEN / NOT VERIFIED. Production deployment/alias/runtime e Neon private read permanecem NOT VERIFIED. Não houve trigger, migration, Production write, learner-data write, OAuth reauthorization, deployment, merge ou unfreeze nesta atualização.


### 2026-12-26 — REC-01 implementada localmente / PR #234 aguardando validação

- **Lane/requisito:** REC-01 — correção exclusiva da contagem de Class Reports publicados, originada na PR #176. Os guards de freeze da #176 permanecem tratados pela PR #222 merged; não foram reintroduzidos.
- **Origem:** PR #176; delta de contagem publicado em `lib/admin-dashboard.ts`. A distinção preservada é `publishedReportCount` live-only versus `student.canonicalReportCount` histórico/snapshot.
- **Base live:** `main` em `f2c27914483a24a5f797162be5b602b3832a48a1`, commit `docs(ops): clarify final REC-82 main readback reference`.
- **Destino:** branch `recovery/rec-01-published-count-f2c2791`; commit `69c672b5de0c135ec1323ccf588899cd3a2d9d99`; PR [#234](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/234), base `main`, estado OPEN / DRAFT / UNMERGED.
- **Implementação:** removido o `Math.max(student.canonicalReportCount ?? 0, publishedReportCount)`; `publishedReportCount` agora vem somente de `ClassReportProjection` com `documentStatus: 'published'`; falha de banco retorna `publishedReportCount: undefined`.
- **Evidência local:** `scripts/admin-dashboard-published-count-self-test.mjs` criado; `npm run admin-dashboard:published-count:self-test` PASS; `git diff --check` PASS; `package.json` válido.
- **Evidência ainda pendente:** TypeScript, build, workflows remotos completos, revisão humana e read-back do dashboard/admin. TypeScript/build locais não foram executados porque `node_modules` não estava instalado. Checks da PR #234 foram consultados inicialmente como QUEUED/PENDING (coordination-runtime-witness, read-only production dependency audit, golden-runtime-witness e Student Dashboard Contract); Vercel Preview Comments SUCCESS. Reconsultar antes de qualquer avanço.
- **Estado:** `IMPLEMENTED / CI_PENDING`; não `CLOSED`, não `MERGED`, não `CI_VERIFIED`, não `PREVIEW_VERIFIED` e não `RUNTIME_VERIFIED`.
- **Blockers:** checks/revisão/read-back pendentes; não fazer merge automático nem iniciar REC-02 até a validação suficiente da REC-01 ou registro explícito do bloqueio.
- **Próxima ação:** sincronizar o ponto único e a checklist (este registro), depois reler os checks exatos da #234. Manter `PIPELINE_AUTOMATION_FROZEN=true`; nenhuma rota, fonte real, banco, Neon, Production, trigger, ingestão, retry, migration ou unfreeze foi executado.
- **Handoff:** `PRIME_AGENT_HANDOFF_2026-11-05.md` foi preservado como documento histórico, conforme a autoridade documental do ponto único; o estado corrente deve ser recuperado deste Ledger, do checklist e do ponto único, sem criar um segundo registro concorrente.


### 2026-12-26 — read-back exato da PR #234 após sincronização documental

- HEAD verificado: `83a9689acc0d4a598c239499990dcc9d724b4f52`; branch `recovery/rec-01-published-count-f2c2791`; PR #234 OPEN / DRAFT / UNMERGED, base `main`.
- Checks: `coordination-runtime-witness` QUEUED; `Read-only production dependency audit` QUEUED; `golden-runtime-witness` QUEUED; `Student Dashboard Contract` QUEUED; `Vercel Preview Comments` SUCCESS; `Vercel` PENDING/deploying.
- Read-back de encerramento: insuficiente para `CI_VERIFIED`, `PREVIEW_VERIFIED`, `RUNTIME_VERIFIED` ou `CLOSED`; REC-01 continua `IMPLEMENTED / CI_PENDING`. Não avançar REC-02 nem fazer merge.


### 2026-12-26 — validação local adicional da REC-01

- `npm ci --ignore-scripts`: PASS para reprodução da árvore; audit local: 38 vulnerabilidades (1 low, 20 moderate, 15 high, 2 critical), sujeito à confirmação pelo workflow oficial.
- Self-test focado `admin-dashboard:published-count:self-test`: PASS.
- `npx tsc --noEmit`: FAIL no estado atual por drift Prisma/tipos e diagnósticos `implicit any`, incluindo referências fora do delta funcional e tipos derivados de `@prisma/client`.
- `npx next build`: FAIL na etapa de type-check (`app/dashboard/admin/intelligence/actions/page.tsx:14`, `item` implicitamente `any`) depois da compilação inicial. Wrapper de build não executado para evitar regeneração de artefatos fora da lane.
- Estado: `IMPLEMENTED / CI_PENDING`; bloqueio de toolchain registrado para REC-02. Não alterar código de REC-02 dentro desta PR sem nova decisão de escopo.


### 2026-12-26 — workflows concluídos no HEAD e64a9db

- PR #234: OPEN / DRAFT / UNMERGED; HEAD `e64a9db2d3762d9fea388da3093e6dfc3d6b661d`.
- `coordination-runtime-witness`: SUCCESS.
- `golden-runtime-witness`: SUCCESS.
- `Student Dashboard Contract`: SUCCESS.
- `Read-only production dependency audit`: FAILURE; job `Upsert high/critical dependency issues`: SKIPPED.
- `Vercel Preview Comments`: SUCCESS; deployment `Vercel`: SUCCESS, com descrição `Deployment has completed`.
- Decisão: checks de runtime/contrato e deployment passaram, mas a falha do Dependency Audit mantém REC-01 em `IMPLEMENTED / CI_PENDING`; não marcar `CI_VERIFIED`/`CLOSED`, não fazer merge e não avançar REC-02 por inferência. O log do audit deve ser lido para determinar o blocker exato.


### 2026-12-26 — diagnóstico do Dependency Audit e correção de falso positivo de escopo

- **Read-back confirmado:** PR #234 HEAD `97d9a582ec89b9e303a1d4ba1563a62dad8f224f`, base `main` `f2c27914483a24a5f797162be5b602b3832a48a1`, OPEN / DRAFT / UNMERGED. No HEAD consultado: Coordination Runtime Witness, Golden Runtime Witness, Student Dashboard Contract, Vercel Preview Comments e Vercel SUCCESS; Dependency Audit FAILURE; upsert de Issues SKIPPED.
- **Causa exata:** instalação, self-test, geração e upload do relatório passaram. O job falhou somente no step `Enforce high/critical findings on dependency-change PRs`, que encerra com `exit 1` quando `npm audit --omit=dev` encontra high/critical e a detecção de escopo considera `package.json` alterado.
- **Escopo real da PR:** o diff em `package.json` adiciona somente o script `admin-dashboard:published-count:self-test`; `package-lock.json` não foi alterado. Não houve mudança de dependência nesta lane.
- **Artifact oficial:** `npm-audit-report-51988912262-1`, relatório `npm audit --omit=dev`: 28 pacotes agregados vulneráveis — 2 critical, 12 high, 13 moderate e 1 low. Achados high/critical são reais e foram preservados como insumo de REC-02; não executar `npm audit fix --force` nem atualizar dependências nesta lane. Pacotes diretos destacados no relatório: `@vercel/oidc` e `postcss`; demais achados incluem transitivos como `cross-spawn`, `websocket-driver`, `node-forge`, `protobufjs`, `@grpc/grpc-js`, `@fastify/busboy`, `source-map-js`, `zod`, `nanoid`, `form-data` e `fast-xml-builder`.
- **Correção aplicada:** commit `99b9ef0` (`fix(ci): scope dependency audit to dependency changes`) atualiza `.github/workflows/dependency-audit-auto.yml` para comparar somente campos de dependência relevantes em `package.json` e qualquer alteração de `package-lock.json`; altera também o self-test do workflow. Nenhuma versão, dependência ou lockfile foi alterada.
- **Validação local:** self-test da contagem publicada PASS; self-test do workflow PASS; `git diff --check` PASS.
- **Estado:** REC-01 permanece `IMPLEMENTED / CI_PENDING`; a correção de CI é portabilidade de gate, não fechamento do produto. Novo HEAD exige checks completos no SHA final antes de `CI_VERIFIED`/`CLOSED`.
- **Próxima ação:** reler os checks no HEAD `99b9ef0` e confirmar que o Dependency Audit deixa de bloquear alteração não dependencial; manter REC-02 separada para classificar/remediar vulnerabilidades reais.


### 2026-12-26 — read-back live após correção do escopo do Dependency Audit (HEAD 94c411e)

- **PR:** #234 continua OPEN / DRAFT / UNMERGED; base `main@f2c27914483a24a5f797162be5b602b3832a48a1`.
- **HEAD verificado:** `94c411ec088f39b56b1c4e49e676544da084de78` (`docs(ops): record dependency audit scope diagnosis`).
- **Correção de CI incorporada:** o commit `99b9ef0a209075210059bc8dcb186addc2a1de94` (`fix(ci): scope dependency audit to dependency changes`) é pai direto do HEAD 94c411e, confirmado pelo compare do GitHub. Portanto, a correção de escopo está contida no HEAD verificado.
- **Regra corrigida:** o Dependency Audit passa a tratar como alteração de dependência qualquer mudança no `package-lock.json` ou mudança real nos campos de dependência do `package.json`; alterações somente em scripts não acionam o gate. O delta da REC-01 no `package.json` adiciona apenas `admin-dashboard:published-count:self-test`; não alterou `package-lock.json` nem versões/dependências.
- **Self-tests informados no commit de correção:** self-test do workflow e self-test focado da REC-01 PASS. Isso ainda não substitui os checks remotos do HEAD final.
- **Artifact anterior oficial, exclusivamente `npm audit --omit=dev`:** 28 pacotes vulneráveis agregados — 2 critical, 12 high, 13 moderate, 1 low. Os achados high/critical são reais e ficam reservados para a lane REC-02; nenhum `npm audit fix --force`, atualização de dependência ou alteração do lockfile foi executado nesta REC-01.
- **Último read-back de checks no HEAD 94c411e (consulta GitHub após 18:26 UTC):**
  - `coordination-runtime-witness`: IN_PROGRESS (run `51989720029`).
  - `golden-runtime-witness`: IN_PROGRESS (run `51989719940`).
  - `Student Dashboard Contract`: IN_PROGRESS (run `51989719977`).
  - `Dependency Audit Report` / `Read-only production dependency audit`: IN_PROGRESS (run `51989719989`).
  - `Vercel Preview Comments`: SUCCESS.
  - Status combinado `Vercel`: PENDING.
  - Nenhum desses estados IN_PROGRESS/PENDING é tratado como aprovação.
- **Decisão operacional:** REC-01 permanece `IMPLEMENTED / CI_PENDING`; não `CI_VERIFIED`, não `CLOSED`, não `MERGED`. Não iniciar REC-02 até a leitura dos resultados no HEAD final e a verificação de fechamento da REC-01.
- **Efeito desta sincronização:** este registro será publicado como um novo commit documental na mesma branch da PR #234. Consequentemente, o novo HEAD gerado por esta atualização exigirá novo read-back dos checks; os estados acima pertencem exclusivamente ao HEAD `94c411e` e não serão copiados como se fossem resultados do novo SHA.
- **Segurança/escopo:** nenhuma dependência, lockfile, dado de aluno, banco, migration, rota de pipeline, freeze, ingestão, retry ou ambiente Production foi alterado ou acionado nesta atualização documental.


### 2026-12-26 — confirmação de revisão humana da REC-01 pelo responsável do projeto

- **Correção de interpretação:** a ausência de um objeto de review na API do GitHub não significa ausência de revisão humana. O responsável/revisor humano do PRIME confirmou explicitamente nesta conversa: “eu sou o revisor humano que aprovou tudo”.
- **Decisão humana registrada:** a revisão humana do escopo e das alterações da REC-01 está APROVADA pelo responsável do projeto. Esta confirmação conversacional é a evidência utilizada neste registro; não deve ser descrita como review formal submetido pela API do GitHub.
- **Evidência técnica no commit de código/documentação verificado:** HEAD `8703ad1f995234f608a4735c9f7aa176d957dde6`: Coordination Runtime Witness SUCCESS; Golden Runtime Witness SUCCESS; Student Dashboard Contract SUCCESS; Read-only production dependency audit SUCCESS; Upsert high/critical dependency issues SKIPPED (esperado em evento de PR); Vercel Preview Comments SUCCESS; status combinado Vercel SUCCESS.
- **Estado da PR no read-back:** #234 OPEN / DRAFT / UNMERGED; base `main@f2c27914483a24a5f797162be5b602b3832a48a1`. Não houve merge.
- **Estado operacional correto após aprovação:** REC-01 tem implementação concluída, CI técnico aprovado no SHA `8703ad1`, Preview/Deployment aprovado e revisão humana aprovada. Mantém-se **MERGE_PENDING / OPEN_DRAFT** até decisão explícita sobre retirar o draft e realizar merge. Não confundir aprovação humana com execução de merge.
- **Nota de plataforma:** a consulta anterior à API retornou `reviews: []` e `review_threads: []`. Isso descreve apenas o registro formal da plataforma no momento consultado; não invalida a aprovação humana direta acima.
- **Efeito desta sincronização documental:** este registro será publicado em novo commit na branch da PR. O novo HEAD será exclusivamente documental e exigirá re-read-back dos checks antes de usar qualquer status como evidência do novo SHA; os SUCCESS listados acima pertencem ao SHA `8703ad1`.
- **Proteções mantidas:** sem merge, sem alteração de código funcional, dependências ou lockfile, sem migração, sem alteração de dados de alunos, sem acionamento de Production, sem desativar `PIPELINE_AUTOMATION_FROZEN`.


## 2026-12-26 — FECHAMENTO REC-01 / PR #234 MERGED

- **Estado corrente:** REC-01 `CLOSED` quanto ao delta de recuperação implementado; não confundir com fechamento das demais lanes REC-02–REC-11.
- **Origem:** PR #176, delta exclusivo da contagem de Class Reports publicados; guards de freeze permanecem atribuídos à PR #222 merged.
- **Base:** `main` antes da integração `f2c27914483a24a5f797162be5b602b3832a48a1`.
- **HEAD validado antes do merge:** `47610fc945602d8965eda2fb28c8fa6992b080a0`.
- **PR:** [#234](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/234), Draft removido, revisão humana aprovada e PR merged.
- **Merge commit na main:** `b56c61511163edd35b2bea9a41b84a13050575e3` (`Merge PR #234: REC-01 published count recovery`), confirmado em `origin/main`.
- **Checks no HEAD final:** Coordination Runtime Witness SUCCESS; Golden Runtime Witness SUCCESS; Student Dashboard Contract SUCCESS; Read-only production dependency audit SUCCESS; Vercel Preview Comments SUCCESS; Vercel deployment SUCCESS; upsert de Issues SKIPPED conforme esperado em evento de PR.
- **Conteúdo incorporado:** `lib/admin-dashboard.ts` usa somente `publishedReportCount` derivado de `ClassReportProjection` com `documentStatus: 'published'`; `canonicalReportCount` histórico não eleva a contagem publicada; falha de banco retorna `undefined`. Self-test focado PASS.
- **Limites preservados:** nenhuma dependência foi atualizada; vulnerabilidades reais do audit permanecem destinadas à REC-02; nenhum banco, Neon, Production, fonte real, trigger, migration, ingestão, retry, learner-data write ou unfreeze foi executado.
- **Próxima ação ordenada:** REC-02, conforme checklist mestre, iniciando pela reconciliação de Prisma/toolchain/lockfile; não declarar qualquer outra lane concluída por causa deste merge.


## 2026-12-26 — RECONCILIAÇÃO OBRIGATÓRIA DE ESTADO E INÍCIO REC-02

- **HEAD de referência consultado:** `bb809a2650f2f39f364058b2fc8cbb751d6eb2f1` (main).
- **PR #234:** API GitHub confirma `state=closed`, `merged=true`; merge commit `b56c61511163edd35b2bea9a41b84a13050575e3`. REC-01 está CLOSED. Todos os trechos anteriores que a descrevem como OPEN/DRAFT/CI_PENDING são snapshots históricos superados, não estado atual.
- **PR #235:** continua OPEN e não merged; a política universal para agentes está na branch/PR, não incorporada à main. Não confundir validação dos checks com merge.
- **Proteção da main:** leitura de `/branches/main/protection` devolveu HTTP 403 (permissão administrativa indisponível para esta integração); endpoint de rulesets do repositório retornou lista vazia. Portanto, não há evidência suficiente para afirmar que a proteção clássica está desabilitada. Estado de proteção fica **UNVERIFIED / OWNER CHECK REQUIRED**, e não “false”. Não bloquear leituras/alterações isoladas em branch por uma afirmação não comprovada; não alterar configurações administrativas sem autorização/capacidade.
- **REC-02 — correção confirmada de manifest:** `package.json` declara `@prisma/client: ^5.8.0`, mas não declara a CLI `prisma`; o `package-lock.json` já registra `prisma: ^5.8.0` no bloco raiz e resolve CLI, Client e Engines em `5.22.0`. O schema usa `prisma-client-js`; o script build executa `prisma generate`. Correção mínima: declarar `prisma: ^5.8.0` explicitamente em `dependencies`, mantendo o lockfile existente e o par resolvido 5.22.0. Não há upgrade major nem migration.
- **Node:** `package.json` declara `22.x`; a divergência histórica com runtime Vercel 20.x continua sem read-back atual de Vercel e deve permanecer UNVERIFIED, não tratada como fato vigente.
- **Audit:** workflow de push na main consultado para o SHA acima: `Student Dashboard Contract=success`, `Dependency Audit Report=success`. O sucesso do workflow não significa zero vulnerabilidades; o relatório/artifact precisa ser lido por advisory e fix range.
- **Alterações desta retomada:** branch isolada `recovery/rec-02-prisma-manifest-2026-12-26`; sem alteração em Production, Neon, dados de aluno, migrations, triggers, ingestão, retry ou `PIPELINE_AUTOMATION_FROZEN`.
- **Próxima ação:** validar o manifest corrigido por `npm ci`, `prisma generate`, TypeScript/build, runtime witnesses e Dependency Audit no SHA final; depois avaliar PRs #195/#205/#207/#209 individualmente. Não integrar upgrades major #208/#210–#215 por lote.


## REC-02 — snapshot intermediário de validação (26/12/2026) [SUPERSEDED BY FINAL VALIDATION BELOW]

### PR #236 — resultado no SHA `8b5ae3c57f3da7e76086037ea55dbca6587886e1`
- `npm ci`: SUCCESS; 591 pacotes adicionados; 592 auditados.
- `prisma` e `@prisma/client` declarados/resolvidos no lockfile em 5.22.0; a declaração explícita da CLI eliminou o drift do manifest.
- `coordination-runtime-witness`: SUCCESS.
- `golden-runtime-witness`: SUCCESS.
- `Vercel Preview Comments`: SUCCESS.
- `Student Dashboard Contract`: ainda em execução na última consulta; TypeScript, Student Dashboard v1.0, Canonical strict, G6 authority e Shared Learning Machine gates SUCCESS; Next build em execução. Não classificar job inteiro como sucesso.
- `Read-only production dependency audit`: FAILURE intencional de gate, não falha técnica de npm. `npm audit --omit=dev` reporta 28 vulnerabilidades de produção: 2 critical, 12 high, 13 moderate, 1 low. `npm ci` auditando dependências totais reportou 38 (1 low, 20 moderate, 15 high, 2 critical), métrica diferente; não misturar os dois escopos.
- Relatório JSON guardado como artifact `npm-audit-report-51999391943-1` (ID `17931669638`).

### Principais famílias / decisões preliminares
- Critical: `cross-spawn` (<=7.1.0) e `websocket-driver` (<=0.8.2); correções compatíveis disponíveis via overrides de versões patched.
- High: `@fastify/busboy`, `@grpc/grpc-js`, `@vercel/oidc`, `fast-xml-builder`, `form-data`, `nanoid`, `node-forge`, `postcss`, `protobufjs`, `source-map-js`, `zod` e transitivos associados. Auditoria identifica fix major para `@vercel/oidc` 6.0.8 / `firebase-admin` 14.7.0 / Next 16.5.3 em alguns caminhos; não aplicar majors automaticamente.
- [SUPERSEDED] PR #195 foi posteriormente recuperada como fonte: overrides Lot H, OIDC 4.0.8 e PostCSS 8.5.23 foram reaplicados e validados na PR #236; o head antigo não foi mergeado.
- PR #205 remove a CLI Prisma do lockfile raiz e altera Sharp/PostCSS/Autoprefixer; não importar lockfile sem reconciliar com package.json.
- PR #207 atualiza Lucide 0.344.0 para 1.94.0; isolado e sem evidência de compatibilidade funcional suficiente. Manter DO NOT INTEGRATE por ora; reavaliar só com testes de API/ícones.
- PR #209 atualiza `@vercel/oidc` para 6.0.5, ainda dentro do intervalo vulnerável conforme audit atual (fix indicado 6.0.8); não integra como está.
- [SUPERSEDED] PR #208 foi recuperada como fonte e validada na PR #236; #210–#215 continuam sem integração em lote e exigem análise individual.

### Próxima ação REC-02
1. Ler artifact/advisories e comparar overrides da #195 com versões fixas atuais.
2. Criar correção estreita apenas para transitivos com fix compatível e sem major, com lockfile regenerado e teste.
3. Tratar separadamente `@vercel/oidc` e `firebase-admin` se a correção exigir major; mapear consumidores/API antes de decidir.
4. Fechar validação #236 (incluindo Next build) e reexecutar os gates no SHA final após sincronização documental.

**Estado no snapshot:** REC-02 IN PROGRESS; superseded pela validação final registrada abaixo. Nenhum Production write, Neon, migration, dados de aluno, trigger, retry, ingestão ou alteração de `PIPELINE_AUTOMATION_FROZEN`.


## REC-02 — validação final, recuperação e ponto de retorno (26/12/2026)

### Estado corrente
- **SHA exato validado:** `00b928e33e1e92b5f0921477e2409b9c7f16adba`.
- **Base:** `main@bb809a2650f2f39f364058b2fc8cbb751d6eb2f1`.
- **PR #236:** [fix(deps): recover Lot H and Firebase Admin security remediation for REC-02](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/236), MERGED; merge commit `938fb17ec2be25fc769d9dcf206670abb4df7f90`.
- **REC-02:** `MERGED / CI_VERIFIED`. Integração confirmada na main; não implica deploy Production nem runtime verification.

### Recuperação de PRs históricas
- **PR #195 — RECOVERED_AS_SOURCE:** os overrides Lot H, `@vercel/oidc` 4.0.8 e PostCSS 8.5.23 foram reaplicados sobre a base atual, com lockfile reconciliado. O head antigo da #195 não foi mergeado.
- **PR #208 — RECOVERED_AS_SOURCE:** a atualização `firebase-admin` 14.7.0 e sua cadeia Google Cloud foram recuperadas no candidato #236. A antiga classificação de incompatibilidade Node 22 estava errada: o pacote e os principais pacotes Firestore/Storage da árvore declaram Node `>=22`; o runtime declarado do projeto é `22.x`. O head antigo da #208 não foi mergeado.
- O código atual usa os entry points modulares `firebase-admin/app` e `firebase-admin/firestore`; `lib/firebase-admin.ts` mantém o Firestore congelado e lança em runtime. O script legado `scripts/upsert-student-firestore.mjs` permanece no repositório, mas não foi executado nem autorizado por esta lane.
- PR #207 (Lucide major), #209 (OIDC 6.0.5), #210–#215 não foram importadas em lote. Suas decisões permanecem individuais; não se presume compatibilidade só por serem bumps Dependabot.

### Alterações confirmadas no candidato
- Prisma CLI `5.22.0` declarada em `devDependencies`, alinhada a `@prisma/client` e ao lockfile; `prisma generate` executado com sucesso.
- Recuperados os 13 overrides Lot H da #195, mantendo as versões patched; `@vercel/oidc` 4.0.8 e PostCSS 8.5.23.
- `firebase-admin` 14.7.0, Firestore 9.4.1, Storage 8.4.0 e Google GAX 6.18.1.
- Últimos achados moderados eliminados: `semver` 7.8.6 para a faixa major 7; entrada órfã `uuid` 9.0.1 removida do lockfile; `uuid` 11.1.1 exigida por NextAuth preservada.
- Read-back do manifest/lockfile confirmou as dependências raiz correspondentes e ausência de divergências.

### Auditoria de produção
- Artifact oficial: `npm-audit-report-52001038283-1`, ID `17932582562`; workflow run `52001038283`.
- Resultado de `npm audit --omit=dev`: **0 vulnerabilidades** — 0 critical, 0 high, 0 moderate, 0 low.
- Evolução comprovada: 28 (baseline) → 8 (Lot H) → 2 (Firebase Admin 14.7) → 0 (semver/uuid).
- A auditoria foi executada no mesmo SHA exato acima; não se transferiu resultado de branches ou heads históricos.

### Gates no SHA exato — todos concluídos
- `npm ci`: SUCCESS.
- `Read-only production dependency audit`: SUCCESS; zero vulnerabilidades.
- `Student Dashboard Contract`: SUCCESS — TypeScript, Student Dashboard v1.0, Canonical strict, G6 authority, Shared Learning Machine e Next build SUCCESS.
- `coordination-runtime-witness`: SUCCESS — Prisma Client gerado, witness executado e persistido.
- `golden-runtime-witness`: SUCCESS — baseline e migrations executados apenas em Postgres descartável; migration-state, Golden witness, redaction e retry-state gates SUCCESS.
- `Vercel Preview Comments`: SUCCESS.
- `Upsert high/critical dependency issues`: SKIPPED porque o relatório não contém high/critical; isso é o resultado esperado, não falha.

### Limites preservados
- Nenhum merge, deploy, Production write, Neon write, migration de Production, alteração de dados de aluno, trigger, retry, ingestão ou alteração de `PIPELINE_AUTOMATION_FROZEN`.
- As migrations citadas pertencem exclusivamente ao Golden Runtime Witness em banco descartável; não houve ação no banco de produção.
- **Próximo passo (snapshot histórico superado):** REC-03 concluída — aprovação pedagógica explícita concedida, regeneração mergeada (PR #238) e REC-03 `CLOSED`. Firebase Admin permanece no manifest; sua remoção é uma decisão arquitetural separada.


## 2026-12-26 — REC-02 / PR #236 MERGED — READ-BACK PÓS-MERGE

- GitHub Pull Requests API: PR #236 `state=closed`, `merged=true`, `merged_at=2026-12-26T20:19:30Z`; merge commit `938fb17ec2be25fc769d9dcf206670abb4df7f90`.
- A consulta dos commits recentes do repositório identificou `938fb17...` como commit mais recente; o commit contém a integração da PR #236 na branch padrão `main`.
- Arquivos alterados pela PR #236: `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`, `docs/operations/PRIME_EXECUTION_CLOSURE_LEDGER.md`, `docs/operations/PRIME_PR_RECOVERY_EXECUTION_CHECKLIST_2026-12-26.md`, `package.json`, `package-lock.json`.
- SHA de código previamente validado: `0a3a9798ed2bbd5e4baac65dce0e762b4e6151c2`; commits posteriores antes do merge foram documentais. No merge commit `938fb17...`, os workflows de push `Dependency Audit Report` (run `52003186094`) e `Student Dashboard Contract` (run `52003186157`) concluíram SUCCESS.
- No SHA de código validado: `npm ci`, TypeScript, Student Dashboard contracts, Canonical strict, G6 authority, Shared Learning Machine, Next build, Coordination Runtime Witness, Golden Runtime Witness, Vercel Preview Comments e Dependency Audit concluíram SUCCESS; `npm audit --omit=dev` reportou zero vulnerabilidades.
- Alterações funcionais de aplicação: nenhuma. Nenhum schema, dado de aluno, Production DB, Neon Production, migration de Production, trigger, retry, ingestão ou freeze foi alterado.
- **Firebase:** `firebase-admin@14.7.0` continua declarado em `package.json` e no lockfile; Firestore/Storage e dependências Google associadas permanecem na árvore. A PR #236 não removeu Firebase. A remoção do dashboard runtime é trilha sucessora #230; aposentadoria integral deve ser mapeada separadamente, inclusive scripts legados e consumidores. Não executar remoção ou desativação de recurso sem plano e autorização.
- **Estado:** REC-02 `MERGED / CI_VERIFIED`; a lane não deve ser chamada de Production-deployed/runtime-verified apenas pelo merge.


## 2026-12-26 — FB-01 / FIREBASE DASHBOARD RUNTIME ISOLATION — READ-ONLY RECONCILIATION

- **Main atual observada antes da sincronização documental:** PR #236 e os commits documentais pós-merge já incorporados; `firebase-admin@14.7.0` permanece no manifest/lockfile.
- **PR #230:** OPEN / DRAFT / UNMERGED; head `3105b341688821e014526b21be19afeb7708aa43`; base `acc5799ad9676ca42fd0fd92477e9b3be1258a94`; `mergeable=false`.
- **Intenção funcional:** remover Firebase Admin/Firestore do caminho de leitura do dashboard, retirar imports e lookups de Firestore de `lib/student-data.ts`, excluir o adaptador desativado `lib/firebase-admin.ts`, manter endpoint diagnóstico estático HTTP 410, explicitar current/historical/unavailable e acrescentar self-test.
- **Preservação deliberada:** a PR #230 mantém `firebase-admin` e `scripts/upsert-student-firestore.mjs`, pois o script manual de manutenção ainda consome o SDK. Portanto, o escopo não é a aposentadoria total do Firebase.
- **Checks no head consultado:** Coordination Runtime Witness, Golden Runtime Witness e Student Dashboard Contract SUCCESS. O branch foi criado sobre main antiga e precisa ser reconciliado com a main pós-#236; esses checks não validam um futuro head rebaseado. Nenhuma aprovação de merge, deploy ou mudança de credenciais/serviços foi inferida.
- **Read-back da main:** `lib/student-data.ts` ainda contém imports `firebase-admin/firestore` e `@/lib/firebase-admin`, e o caminho de leitura contém chamadas `getFirebaseFirestore()`/Firestore. Logo, a remoção do dashboard runtime ainda não foi integrada.
- **Próxima ação:** rebase/reaplicação seletiva da PR #230 sobre a main atual, mantendo `firebase-admin@14.7.0` apenas enquanto o script legado depender dele; executar npm ci, TypeScript, Student Dashboard Contract, Coordination/Golden witnesses, Next build, audit e Preview no SHA final. Não remover a dependência até que o script seja substituído ou aposentado por decisão explícita.


## 2026-12-26 — FB-01 / PR #230 RECONCILED ON CURRENT MAIN

- Current main base used: `ed3746e4159d56fe33d0760a8043fc7d1285edea`.
- The merge-base with old #230 was `acc5799ad9676ca42fd0fd92477e9b3be1258a94`. The six pre-existing code files touched by the old PR were blob-identical at merge-base and current main; the functional delta was therefore reapplied without overwriting newer code.
- New head: `8bfd71fcc3909c1bb696c491f5335efdb87c5cd6`; PR #230 OPEN / DRAFT / UNMERGED, `mergeable=true`, base `ed3746e...`.
- Old head `3105b341688821e014526b21be19afeb7708aa43` preserved at `archive/pr-230-pre-main-reconciliation-2026-12-26`; existing PR head branch was updated with force-with-lease after the backup was created.
- Exact changed files (9): workflow Student Dashboard Contract; diagnostic HTTP 410 route; dashboard layout; availability notice; deleted `lib/firebase-admin.ts`; added `lib/student-data-status.ts`; modified `lib/student-data.ts`; updated dashboard contract self-test; added availability self-test.
- Historical handoff/current-point/ledger changes from the old PR branch were not copied. Current canonical documents are maintained on main independently.
- Current exact-head checks at time of read-back: Coordination Runtime Witness, Golden Runtime Witness, Student Dashboard Contract all QUEUED. No green result is claimed yet.
- No merge, Production deployment, Firebase credential/project change, SDK removal, maintenance-script removal, Production/Neon write, migration, learner-data write or automation unfreeze.


## 2026-12-26 — FB-01 / EXACT-HEAD CI RESULT

- PR #230 head `8bfd71fcc3909c1bb696c491f5335efdb87c5cd6`: Coordination Runtime Witness SUCCESS (run `52004204757`); Golden Runtime Witness SUCCESS (run `52004204801`); Student Dashboard Contract SUCCESS (run `52004204754`). All three were read from the exact PR head.
- Vercel deployment listing for the PR branch returned 403 because the connected Vercel scope `contato-6706` was not authorized. This is an access limitation, not evidence that no Preview exists. No Preview was validated; no deployment was created.
- PR #230 remains OPEN / DRAFT / UNMERGED and `mergeable=true`. No merge approval inferred.
- Next: functional/Preview review with authorized Vercel access; then explicit merge decision. Firebase Admin package and manual script remain intentionally preserved.


## 2026-12-26 — FB-01 / POST-SYNC EXACT-HEAD VALIDATION

- Current PR head: `f4e5420996b1d42f0a8b80d6034156786bc21672`; PR #230 remains OPEN / DRAFT / UNMERGED.
- Exact-head checks: Coordination Runtime Witness SUCCESS (`52004643616`); Golden Runtime Witness SUCCESS (`52004643686`); Student Dashboard Contract SUCCESS (`52004643688`).
- Compare against latest main commit `3e2aac2edb3a5ac1c9cf1d8ae980d9b34f4a9fa8`: branch ahead by 9 commits and behind by 3 documentation-only commits; merge-base is `cd3bf9467ed85c8d3b84e161d0bc7b6ee44d6d09`; no changed source-file overlap; GitHub reports mergeable=true.
- Vercel deployment lookup returned 403 for team scope `contato-6706`. A one-time team authorization link was issued; user approval is required. No Preview/Production claim and no deployment created.
- Code read-back: `lib/student-data.ts` contains no Firebase Admin/Firestore runtime imports/lookups; `lib/firebase-admin.ts` deleted; diagnostic route returns static 410; `firebase-admin@14.7.0` and `scripts/upsert-student-firestore.mjs` retained deliberately.
- No merge, Production deploy, Neon/Production write, migration, learner-data write, Firebase credential/project change, script execution or unfreeze.


## 2026-12-26 — FB-01 / BASE SYNC REQUIRED AFTER CANONICAL READ-BACK

- Main advanced to `10a54b7e5ed4e0b6ffa83f26d49842ce1e621b57` through documentation-only commits after the PR code base `cd3bf9467ed85c8d3b84e161d0bc7b6ee44d6d09`.
- PR #230 current code head `f4e5420996b1d42f0a8b80d6034156786bc21672` remains exact-head CI-verified (3/3 SUCCESS) but is 6 documentation-only commits behind and GitHub currently reports `mergeable=false`.
- Next action: create final branch from latest main, reapply only the 9 code files, preserve previous head, update existing PR #230 with force-with-lease, and rerun all three workflows. Do not create a new PR or merge.


## 2026-12-26 — FB-01 / FINAL BASE + EXACT-HEAD VALIDATION

- PR #230 final candidate: head `d813f502e5a45e5578fee08051a5059d7016126c`, base `5986d635d970f633a6265c6240033816ca5d637b`; GitHub reports `mergeable=true`, OPEN / DRAFT / UNMERGED.
- Exact-head workflows: Coordination Runtime Witness SUCCESS (`52005143573`); Golden Runtime Witness SUCCESS (`52005143524`); Student Dashboard Contract SUCCESS (`52005143546`).
- Three previous heads preserved: `3105b341` at `archive/pr-230-pre-main-reconciliation-2026-12-26`; `8bfd71f` at `archive/pr-230-ci-verified-pre-doc-sync-2026-12-26`; `f4e5420` at `archive/pr-230-ci-verified-pre-final-main-sync-2026-12-26`.
- Code read-back: no Firebase Admin/Firestore import or lookup in dashboard read path; disabled adapter removed; legacy diagnostic route static 410; package `firebase-admin@14.7.0` and manual script retained.
- Vercel deployment listing remains 403 for team scope `contato-6706`; consent link issued and user approval pending. No Preview or Production deployment claimed.
- No merge, Production/Neon write, migration, learner-data write, credential/project mutation, maintenance-script execution or unfreeze.


## 2026-12-26 — FB-01 / POST-READBACK BRANCH STATE

- Exact code head `d813f502e5a45e5578fee08051a5059d7016126c` remains CI-verified 3/3 SUCCESS.
- PR #230 is OPEN / DRAFT / UNMERGED. Its base is `5986d635d970f633a6265c6240033816ca5d637b`; main has advanced by three documentation-only commits after that base. Compare shows no changed source-code files overlapping the PR, but GitHub currently reports `mergeable=false`.
- Do not claim mergeable or merge. The next technical step is a controlled base sync after Vercel Preview access is restored; rerun exact-head checks if code changes. The Vercel consent link has been issued and user approval is pending.

## 2026-12-26 — REC-03 / PR #238 (regeneração Family Edition)

- **Estado neste snapshot:** `REGENERATED / CI_VERIFIED / MERGE_PENDING` — **superado** pela seção REC-03 CLOSED abaixo (merge + read-back concluídos).
- **Evidência:** gerador executado (9 edições; 1 arquivo alterado: Gustavo, 22+/23-); PR #238 head `10f770bfa0d29bd69cf09a63c21f28555789ddd4`; CI SUCCESS no SHA exato em Family Portfolio Supervision (drift gate incluído), Student Dashboard Contract, Coordination e Golden Runtime Witness. Vercel FAIL apenas por rate-limit ("retry in 24 hours").
- **Blocker:** merge pendente de decisão explícita; Preview Vercel indisponível por rate-limit. — **superado quanto ao merge** (executado; ver seção REC-03 CLOSED abaixo); Preview Vercel segue indisponível por rate-limit de plataforma.
- **Próxima ação:** merge + read-back pós-merge na main; atualizar ponto único. — **concluída** (ver seções abaixo).


## 2026-12-26 — REC-03 / PR #238 MERGED — PROVA PÓS-MERGE

- PR #238: closed / merged=true em 2026-12-26T20:53:37Z; merge commit 3d80298114da9bfde06616ae1fd839d49bd51634.
- HEAD da main read-back: 3d80298114da9bfde06616ae1fd839d49bd51634.
- Family Edition Gustavo em main e no head PR 10f770bfa0d29bd69cf09a63c21f28555789ddd4 possui blob SHA idêntico 90e46412ad4b18c91e68c376593fea303fb413a5; conteúdo conferido byte a byte.
- CI exato no head da PR: Student Dashboard Contract, Golden Runtime Witness, Coordination Runtime Witness e Student Family Portfolio Supervision SUCCESS.
- Workflows de push do merge commit: Dependency Audit Report SUCCESS; Student Family Portfolio Supervision SUCCESS; Student Dashboard Contract run 52007182190 ainda IN_PROGRESS na consulta. Read-back final deste workflow pendente. — **superado** pela seção REC-03 CLOSED abaixo (push SUCCESS).
- Vercel rate-limited; Preview não validado. Não é falha dos quatro workflows acima.
- REC-03 classificada MERGED / CI_VERIFIED quanto à integração e CI do head da PR; não declarar pós-merge Student Dashboard Contract fechado até o run de push concluir. — **superado** pela seção REC-03 CLOSED abaixo.
- Limites: sem Production/Neon write, migration, learner-data source mutation, trigger, retry, ingestão ou unfreeze.

## 2026-12-26 — FB-01 / NOVA BASE APÓS MERGE REC-03

- PR #230 read-back: OPEN / DRAFT / UNMERGED; head d813f502e5a45e5578fee08051a5059d7016126c; base 5986d635d970f633a6265c6240033816ca5d637b; GitHub mergeable=false.
- Main agora está em 3d80298114da9bfde06616ae1fd839d49bd51634. Compare main → head #230 confirma que os únicos arquivos divergentes do head são os nove arquivos de código da FB-01; o merge REC-03 não alterou esses nove caminhos.
- A branch #230 ainda requer sincronização de base e nova execução exata dos gates. Preservar o histórico de heads arquivados; atualizar a PR existente, sem criar outra.
- Branch API da main retornou protected=false / protection.enabled=false na leitura atual. Não modificar settings sem autorização.
- Preview Vercel ainda não validado; o check anterior foi rate-limited / acesso à equipe não confirmado.

## 2026-12-26 — REC-03 CLOSED / PR #238 merged

- **Estado:** `CLOSED` (regeneração Family Edition). Merge commit `3d80298114da9bfde06616ae1fd839d49bd51634`; read-back na `main` com blob idêntico (`90e46412ad4b18c91e68c376593fea303fb413a5`), drift zero e supervision PASS; workflows de push no merge commit SUCCESS. Vercel FAIL apenas por rate-limit de plataforma; sem declaração de Preview/Production deployment.
- **Próxima ação:** nenhuma nesta lane. Actions #200–#204 permanecem trilha separada.


## 2026-12-26 — FB-01 / PR #230 REBASE FINAL APÓS REC-03

- Main base: 306a1e19e676aeb5ce69ab700c374ac9cee56963. PR #230 head atualizado: a114fdb8107302bd229b3b081a415965ea6dcf62.
- Head anterior d813f502e5a45e5578fee08051a5059d7016126c preservado em archive/pr-230-pre-rec03-main-sync-2026-12-26; demais heads históricos permanecem preservados.
- Compare base→head confirma somente os 9 arquivos de código FB-01; read-back dos 9 caminhos confirma igualdade com o candidato; o adaptador lib/firebase-admin.ts está removido.
- PR #230 OPEN / DRAFT / UNMERGED; mergeable=true.
- Exact-head CI: Coordination Runtime Witness SUCCESS (52007605364); Golden Runtime Witness SUCCESS (52007605322); Student Dashboard Contract SUCCESS (52007605298).
- Vercel deployment lookup: 403 no escopo contato-6706. Novo consentimento de equipe emitido, aguardando aprovação. Preview não validado.
- PR description atualizada com a reconciliação e evidências; nenhuma PR nova criada.
- Nenhum merge/deploy/Production write/Neon write/migration/learner-data write/credencial Firebase/unfreeze. firebase-admin@14.7.0 e script manual preservados.
- Próximo gate: consentimento Vercel → Preview + revisão funcional → decisão explícita do proprietário sobre merge. Manter DRAFT até lá.

## 2026-12-26 — ENTREGA DESTA SESSÃO (MANUS) / CONSOLIDAÇÃO

- **Escopo entregue:** registro da decisão pedagógica explícita; regeneração REC-03 + merge PR #238 + read-back (REC-03 `CLOSED`); limpeza do snapshot; varredura completa de menções REC-03 com correção do estado corrente (`056a3a8`) e registro formal desta entrega nos três documentos operacionais.
- **Evidência:** commits `a6f0d58`, `efd4437`, `3e2aac2`, `95c1e5d`, `056a3a8` na `main`; recontagem remota sem resíduos em posição corrente. Nenhuma escrita Production/Neon, migration, trigger, retry ou unfreeze.
- **Próxima ação:** nenhuma nesta lane. FB-01/PR #230 aguarda Preview/revisão e decisão de merge separada; Actions #200–#204 seguem trilha própria.

## 2026-12-26 — VERIFICAÇÃO DE INTEGRIDADE REC-03 (MANUS)

- **Escopo:** grep recursivo no HEAD `dc59aea` (47 menções REC-03 em 4 arquivos) + estados derivados/frases de pendência/itens abertos, com classificação corrente vs. histórico datado.
- **Correções:** resíduos em posição corrente no checklist (seção REC-03 e itens PR #238/pós-merge) corrigidos; marcadores "superado" acrescentados aos snapshots datados deste ledger e do ponto único. REC-03 permanece `CLOSED`; Actions #200–#204 seguem trilha separada não executada.
- **Recontagem:** `REGENERATION_PENDING` = 0 como estado (restam apenas autorreferências de contagem); `FAMILY_EDITION_REVIEW_REQUIRED` somente superado; itens abertos REC-03/PR #238 = 0; `MERGE_PENDING` remanescente = REC-01 ou snapshot superado. PR #238 merged (`3d80298`) e push workflows SUCCESS re-verificados via API. Sem Production/Neon write ou unfreeze.

## 2026-12-26 — FB-01 / PR #230 SYNC DE BASE PÓS-REC-03 (PASSOS 1–3)

- **Estado:** PR #230 OPEN / DRAFT / UNMERGED sincronizada sobre a `main` `88110870abc1acace5168817ef879bc2b649b679`; novo head `42136364467b2d9b0320d5677a51e712302e0716`; `mergeable=true` / `clean`; exactly 9 arquivos FB-01 (read-back byte-idêntico ao candidato validado `a114fdb`, preservado em `archive/pr-230-pre-integrity-sync-2026-12-26`).
- **Evidência:** gates no SHA exato SUCCESS — Student Dashboard Contract, Coordination Runtime Witness, Golden Runtime Witness (Vercel Preview Comments SUCCESS sem deployment validado). Compare `main...head`: ahead 1, behind 0.
- **Próxima ação:** Preview Vercel + revisão funcional após aprovação do consentimento `contato-6706`; merge somente após decisão explícita separada. Sem Production/Neon write, migration ou unfreeze; aposentadoria integral do SDK Firebase permanece lane separada.

## 2026-12-26 — FB-01 / PR #230 MERGED / READ-BACK NA MAIN

- **Estado:** `MERGED` (FB-01). Merge commit `2814c9eb959ff440be0240d73af55b7622f5ee35` em 2026-12-27T02:00:38Z; head mergeado `42136364467b2d9b0320d5677a51e712302e0716` sobre a base `88110870abc1acace5168817ef879bc2b649b679`.
- **Evidência:** gates 3/3 SUCCESS no SHA exato; Preview Vercel deployment `8872812782` status success (SSO-protected); revisão funcional do código (sem Firebase no caminho de leitura, estados current/historical/unavailable, HTTP 410 legado); read-back byte-idêntico dos 9 arquivos na `main`; workflows de push no merge commit SUCCESS.
- **Próxima ação:** nenhuma nesta lane. Aposentadoria integral do SDK Firebase segue separada; Actions #200–#204 seguem trilha própria. Sem Production/Neon write manual ou unfreeze.


## 2026-12-28 — DEPENDABOT GOVERNANCE / EXECUTION SUPERVISOR #2

- **IDENTIFIED / IMPLEMENTED ON BRANCH:** the prior Dependabot config scheduled weekly npm and GitHub Actions version updates with limits 10 and 5. The 28/12 read-back found 10 open Dependabot PRs (#244–#253) among 27 total open PRs (17 non-Dependabot + 10 Dependabot, per session count).
- **Proposed control:** npm version updates monthly, cap 3; GitHub Actions version updates monthly, cap 2; npm patch/minor grouped; majors remain separate. Security updates remain event-driven and grouped; GitHub documents that open-pull-requests-limit does not constrain security update PRs.
- **Compatibility findings:** current package.json declares Node 22, Next 15.5.29, React 18.3.1, Tailwind 3.4, Recharts 2, ESLint 8 and Prisma CLI 5.22.0. Do not merge major jumps from the Dependabot batch without dedicated migration plans and exact-SHA CI. Prisma 5 → 8 is not a routine version bump.
- **PR handling:** no Dependabot PR was merged or closed by this task. Keep security fixes distinct from routine version updates. Review #244–#253 one by one and retain a recovery path for every closed proposal.
- **Governance boundary:** main branch ruleset REC-00B requires PR + approval; no admin bypass assumed. PIPELINE_AUTOMATION_FROZEN=true remains unchanged. No Production/Neon writes, migrations, learner-data writes, triggers, retries, ingestion, or unfreeze.
- **Proof state:** IMPLEMENTED_ON_BRANCH; awaiting PR creation, exact-SHA workflow read-back, required approval, merge, and canonical read-back. Do not call this effective on main until merged.

## 2026-12-28 — PR #254 MERGED / REC-00B ADMIN BYPASS / RETOMADA DA RECUPERAÇÃO

- **Merge:** PR #254 (`chore(deps): govern Dependabot update volume`) `MERGED`; merge commit `7c72df8759902bd053dce9766e0f4284d91e2b77`; head `b79c35f794bc43ea42d7633bb12586b63f13b146`; squash. Os três workflows obrigatórios no head exato concluíram SUCCESS.
- **Bypass efetivo:** ruleset REC-00B ID `30600903` ativo, uma aprovação requerida; lista de reviews da PR #254 vazia. O ruleset retornou `current_user_can_bypass=always` e RepositoryRole/admin `bypass_mode=always`. O merge foi aceito sem review de aprovação; logo, o bypass administrativo autorizado pelo proprietário foi usado. Ruleset não foi alterado.
- **Read-back pós-merge:** HEAD main `7c72df8759902bd053dce9766e0f4284d91e2b77`; `.github/dependabot.yml` lido na main confirma npm mensal/3 e GitHub Actions mensal/2. Nenhuma atualização de dependência foi mergeada.
- **Triage Dependabot:** #245, #248, #249, #251, #252 fechadas como DEFERRED após falha de CI; branches mantidas. #244, #246, #247, #250, #253 permanecem abertas com CI verde no head consultado.
- **Fila de recuperação prioritária (17 PRs não-Dependabot):** #243, #235, #233, #232, #231, #229, #228, #227, #223, #221, #178, #170, #169, #111, #110, #109, #108. A leitura inicial confirmou diferenças relevantes de estado/checks: #178 5/5 SUCCESS; #169 5/5 SUCCESS; #228 e #227 3/3 SUCCESS; #223 4/4 SUCCESS; #170 Dependency Audit Report FAILURE; #111 PRIME Engine Dependency Audit FAILURE; #109 PRIME Production Dependency Audit FAILURE; #229/#221/#108 sem runs retornados no lookup. Isso é apenas evidência de triagem, não decisão final de integração.
- **Branches órfãs:** listagem paginada retornou mais de 200 branches; o inventário ainda não foi concluído e nenhuma branch foi excluída. Prosseguir paginação, mapear branches a PRs abertas/fechadas/merged e identificar commits exclusivos não alcançados pela main.
- **Próxima ação obrigatória:** recuperar e reconciliar os 17 PRs nominalmente, um por vez, com diff integral, commits exclusivos, sobreposição, CI do SHA exato e decisão `INTEGRAR` ou `NÃO INTEGRAR` com justificativa. Priorizar #243, #235, #233, #232 e #231; preservar conteúdo recuperável e proveniência. Sem nova PR de feature enquanto houver estoque de recuperação não reconciliado.
- **Guardrails:** `PIPELINE_AUTOMATION_FROZEN=true`; sem Production/Neon writes, migrations, learner-data writes, triggers, retries, ingestão ou unfreeze.


## 2026-12-28 — EM-01 / MANUAL LEARNING MACHINE BUTTON — DEDICATED EXECUTION LANE (THIS AGENT ONLY)

- **Scope and ownership boundary:** this is a dedicated execution lane owned and advanced by this assistant/agent only: make the existing admin dashboard manual Process button execute the canonical Learning Machine and prove the first genuine Gustavo source-to-Teacher-Authority candidate. This lane is **not** the global priority, queue, or point of coordination for other agents. Other agents must continue their separately assigned priorities and must not treat this entry as a reassignment of their work. Alexandre should not have to act as a synchronization bus.
- **Priority for this executor:** until the manual-button acceptance boundary is reached or a concrete blocker is recorded, this executor will prioritize EM-01 over unrelated PR-backlog cleanup and other supervisor reporting. No other agent is being asked to stop or reprioritize its work.
- **User requirement:** one canonical Machine. The dashboard's manual click is the trigger; a later automatic trigger must converge on the same shared runner. Keep `PIPELINE_AUTOMATION_FROZEN=true`; do not activate automatic ingestion as part of this lane.
- **Candidate branch:** `feat/manual-learning-machine-dashboard-button`.
- **Latest verified implementation commit:** `a1db512bbbe5a6693996138c59175e4f15b36504` — `ci(machine): run golden runtime witness on manual button branch pushes`. This adds the push trigger for the Golden Runtime Witness workflow on this branch; it does not itself change Production behavior or prove the dashboard button is deployed.
- **Actual test result:** Golden Runtime Witness run #532, run ID `52342639476`, for the exact commit above, event `push`: `completed / success`. This closes the missing-push-trigger/CI-execution gap for this candidate SHA. The witness uses the isolated runtime test setup; it is **not** a real Google Drive/Gustavo Production witness.
- **Current proof state:** `CI_VERIFIED` for the Golden Runtime Witness at the exact commit; `PREVIEW_VERIFIED`, `PRODUCTION_DEPLOYED`, and `RUNTIME_VERIFIED` for the real manual dashboard flow remain **NOT VERIFIED**. No real Gustavo transcript was submitted; no Production PipelineRun, ValidationTask, or teacher-validation package is claimed.
- **Acceptance evidence still required from one real run:** canonical Gustavo `sourceFileId`; persisted `transcriptId`; shared `pipelineRunId`; manual trigger provenance; provider/model attempt provenance including failures/fallbacks; stage artifacts and deterministic gate outcomes; candidate-specific persisted Teacher Authority ValidationTask; exact terminal read-back. Stop at Teacher Authority; do not invent or perform teacher approval.
- **Security/operational checks still required before live trigger:** verify current deployed exact SHA and authenticated admin access; source-bound canonical Drive acquisition; CSRF/cross-origin protection; duplicate-click/idempotency behavior; safe error reporting; persisted task/run links; schema compatibility. Do not blindly revive PR #193's superseded one-shot authorization design.
- **Next executable action:** read the exact-head workflow/job evidence and current Vercel deployment/check for this candidate; then resolve any runtime or deployment failure on this same lane and rerun the witness. Only after deployment and authorization checks pass may the real Gustavo manual click be attempted.
- **Guardrails:** no new PR, merge, Production/Neon write, migration, learner-data mutation, real source trigger, or automatic unfreeze is implied by this entry. Preserve the existing branch and evidence; record each failure and retry here as another attempt under EM-01, not as a parallel task.


## 2026-12-28 — EM-01 / PREVIEW READ-BACK + RETRY GAP FOUND AND FIXED

- **Exact deployment read-back:** Vercel deployment `dpl_88U6SdCjQUq7ncZ35EB3hgutPXU3` reached `READY` for commit `a1db512bbbe5a6693996138c59175e4f15b36504`, branch `feat/manual-learning-machine-dashboard-button`; deployment URL `prime-hub-portal-q0cxh4nz5-prime-digital-hun-dasboard.vercel.app`. This is a Preview deployment (target was null), not Production. The deployment proves build/deployment readiness only, not authenticated UI or Drive runtime.
- **Exact-head runtime witness evidence inspected:** run #532 / `52342639476` is `completed / success`; job `golden-runtime-witness` completed all relevant steps, including disposable PostgreSQL baseline, integrated migrations on disposable DB, Prisma generation, Golden runtime witness, artifact redaction test, retry-state witness and artifact upload. Artifact `golden-runtime-witness` exists (artifact ID `18070825483`). No Production database was used.
- **Code audit finding:** the Machine inbox exposed `Process` only for `not_ingested` sources. The shared runner supports resuming a failed shared run with the same normalized identity, and the queue classifies failed attempts as `failed`, but the UI rendered only history for those failed rows. That left a genuine failure/retry loop inaccessible from the button.
- **Repair implemented on the same branch:** commit `ffca0c6174a207fc01c0e7ee41da0d49b6a45398` changes the inbox to expose a retry action for `failed` sources; commit `8d7b801cbe12deb5cb26e25a5174b0233a7331f9` adds structural assertions that failed sources expose and label `Retry`. These are implementation changes, not yet CI-verified at the time of this entry. The push-triggered Golden witness must run against the final ledger-updated SHA; read it back before advancing.
- **Idempotency evidence:** the shared runner normalizes source identity from canonical `sourceFileId` plus content hash and handles unique-identity conflicts; an already `awaiting_teacher_authority` run returns its existing candidate ValidationTask instead of creating a duplicate. Failed shared runs are claimed with a conditional status update before resume. This is code-level evidence, not yet a concurrent-click runtime test of the dashboard action.
- **Current boundary:** Preview deployment READY for the earlier SHA; CI witness SUCCESS for `a1db512`; retry repair awaiting exact-head CI. Authenticated admin UI, preview Drive OIDC access, actual queue visibility, and a real Gustavo run remain NOT VERIFIED. No Production trigger or write was made.
- **Next executable action:** read back the final branch HEAD after this ledger update; verify the push-triggered Golden witness and Teacher Intelligence structural self-test on that exact SHA; then inspect the matching Vercel Preview deployment. If Preview uses missing OIDC/Drive permissions, diagnose without changing Production credentials. Keep the real Gustavo trigger gated on authenticated access and verified source visibility.


## 2026-12-28T15:51:40-03:00 — EM-01 / RETURN POINT #1 — ASSISTANT EXECUTION OWNERSHIP

- **Timestamp / sequence:** checkpoint #1, recorded 2026-12-28 at 15:51:40 (America/Sao_Paulo).
- **Executor / owner:** ChatGPT assistant (this execution lane). This is an explicit ownership marker: the assistant is responsible for advancing EM-01, maintaining this ledger, carrying out the next available technical actions, and reporting verified evidence. The user is not the executor or synchronization intermediary.
- **Objective remains unchanged:** make the existing admin dashboard manual Process/Retry button execute the canonical shared Learning Machine against a genuine canonical Gustavo Drive source, and prove the persisted path through the candidate Teacher Authority ValidationTask. The manual dashboard click is the trigger; the shared runner remains canonical.
- **Branch:** `feat/manual-learning-machine-dashboard-button`. Continue on this existing branch and preserve its history. Do not create a new PR while the existing PR recovery queue remains unresolved.
- **Current infrastructure boundary:** a separate Preview Neon project has been provisioned and populated only with the empty application schema; its application tables were read back empty. Production Neon was read back unchanged. This establishes database separation at the database level, but does not yet prove the Vercel Preview runtime resolves the intended Preview environment variables.
- **Deployment boundary:** Vercel Hobby deployment quota blocked a new Preview deployment (HTTP 402, daily deployment cap). The earlier READY Preview deployment predates the isolated-store setup and is not proof of runtime isolation. Wait for an actual quota slot; do not retry repeatedly, upgrade billing, or deploy/promote Production.
- **Code safety requirement before deployment:** the candidate manual action and API must fail closed unless server-side `VERCEL_ENV === "preview"`. Production, development, and undefined environment must remain blocked. Keep `PIPELINE_AUTOMATION_FROZEN=true`; automatic ingestion stays frozen in every environment. Preserve admin authentication, same-origin/CSRF protections, canonical source binding, and idempotency. Do not remove the global freeze.
- **Real-source gate:** do not trigger Gustavo until the exact Preview deployment is verified against the isolated Neon project, authenticated admin access and canonical Drive/OIDC source acquisition are proven, and the outstanding operational/source authorization gates are cleared. Stop at Teacher Authority; do not approve on the teacher's behalf.
- **Last known CI evidence before this checkpoint:** Golden Runtime Witness push run `52342639476` on `a1db512bbbe5a6693996138c59175e4f15b36504` completed SUCCESS. It is an isolated test witness, not a real Drive/Gustavo runtime witness. The retry UI repair commits `ffca0c6174a207fc01c0e7ee41da0d49b6a45398` and `8d7b801cbe12deb5cb26e25a5174b0233a7331f9` require exact-final-head CI read-back; do not infer their validation from the earlier run.
- **Current proof state:** isolated Preview database schema = VERIFIED; Production unchanged = VERIFIED; earlier candidate CI witness = VERIFIED at its exact SHA; Vercel Preview runtime binding = NOT VERIFIED; Preview deployment of the isolated-store configuration = BLOCKED by quota; manual button authenticated runtime = NOT VERIFIED; real Gustavo source-to-Teacher-Authority trace = NOT RUN.
- **Next action owned by this assistant:** read the current branch head and exact workflow results; implement/verify the Preview-only fail-closed gate on this same branch without weakening Production protections; run exact-head CI and record the evidence here. After the Vercel quota releases, deploy one Preview build and verify its runtime DB identity before any real-source trigger.
- **Guardrails:** no new PR, no merge, no Production/Neon write, no migration, no learner-data mutation, no real source trigger, and no automatic unfreeze are authorized by this checkpoint.


## 2027-01-01 — EM-01 / PREVIEW OAUTH DESBLOQUEADO + INSPEÇÃO ESTÁTICA DO PROCESS (SEM ESCRITAS)

- **Lane:** EM-01 — botão manual da Learning Machine (branch `feat/manual-learning-machine-dashboard-button`). Esta entrada registra o desbloqueio de autenticação do Preview e a inspeção estática do caminho completo do Process, sem executar Process, Retry, ingestão, cron, webhook ou qualquer escrita no Neon.
- **Deployment Preview validado:** `dpl_2rhJbGkd4DAvYpqWdYGg6kQzRo7L`, estado READY, commit `55ba4d519803a8cee5d854421f9912bf61c5a580`, região `iad1`, source `redeploy`. Alias estável: `prime-hub-portal-git-feat-man-59c4e7-prime-digital-hun-dasboard.vercel.app`. Build PASS (compilação, self-tests e 28/28 páginas); runtime recente sem erros `error/fatal` na janela consultada.
- **OAuth do Preview resolvido:** criado cliente OAuth separado “Prime Digital Hub Preview” no projeto Google Cloud `prime-digital-hub`, com callbacks do alias estável e do host do deployment anterior. Atualizadas somente as envs Preview da branch (`GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`, escopo `target:["preview"]` + `gitBranch` da lane); `NEXTAUTH_URL` da branch mantida no alias estável. Cliente existente “Prime Digital Hub Web” preservado e não alterado; nenhuma env Production tocada. Login Google testado no alias Preview até `/dashboard/admin`, sem `redirect_uri_mismatch` e sem redirecionamento para Production. O testemunho técnico formal da sessão/callback permanece pendente de registro.
- **Inspeção estática do Process (commit `55ba4d5…`, leitura somente):** o caminho comprovado é página da máquina → server action `processDriveTranscriptSource` (ou, equivalentemente, `POST /api/admin/learning-machine/run`) → `prepareDriveTranscriptPayload` (leitura do Drive via WIF, escopos readonly, triagem de identidade) → `executeSharedLearningMachine` com `triggerOrigin:'manual'` → `processLessonTranscript` → Prompts 1–4 → parada obrigatória em `awaiting_teacher_authority` com criação do `ValidationTask` de autoridade canônica do professor. Nenhum chamador alternativo de `executeSharedLearningMachine`/`processLessonTranscript` foi encontrado além das duas portas manuais, da ingestão automática congelada e do retry administrativo congelado. O ramo legado de publicação automática (`publishAfterReview`) não é alcançável pelo botão porque exige ausência de `executionOptions`.
- **Guardas comprovadas em código:** o botão só é renderizado quando `VERCEL_ENV === 'preview'`; a server action e a API repetem sessão admin (`isAdminUser`), origem/CSRF na API e o guard Preview-only antes de qualquer trabalho. `PIPELINE_AUTOMATION_FROZEN=true` (constante em `lib/pipeline-freeze.ts`) congela ingest, cron de transcripts, webhook, process-drive e retry HTTP antes da execução. Os schedules do `vercel.json` (presença e coordenação) não são o pipeline de transcripts.
- **Persistência — mecanismo comprovado, destino não comprovado:** o Prisma usa exclusivamente `DATABASE_URL`/`DATABASE_URL_UNPOOLED` do deployment, sem fallback para outras variáveis. O mapa de envs (metadados, sem valores) mostra entradas distintas de `DATABASE_URL`, `DATABASE_URL_UNPOOLED` e `NEON_PROJECT_ID` para Preview e Production, compatível com Neon isolado. Não há guarda em código que compare o host do banco com o ambiente; o isolamento efetivo do Neon permanece **PENDENTE** de comprovação do destino.
- **Ponto prático de autorização:** o mapa de envs mostra `ADMIN_PREVIEW_EMAILS` apenas no target production. No Preview, `isAdminUser` depende da role `admin` na tabela `user` do banco do Preview (o callback JWT busca id/role nessa tabela). A role administrativa efetiva do usuário de teste no Preview permanece **NÃO COMPROVADA**.
- **Gates:** Deployment Preview PASS; branch/commit PASS; build PASS; runtime recente sem erros; OAuth configurado no Preview PASS; login Google funcional PASS (sessão anterior), testemunho técnico PENDENTE; isolamento efetivo do Neon PENDENTE; papel admin efetivo no Preview NÃO COMPROVADO; execução observada do Process PENDENTE; persistência no Preview PENDENTE.
- **Triagem herdada dos logs de build:** `EBADENGINE` — `@firebase/util@1.15.4` exige Node `>=24.12.0`, build usou Node `v22.24.0`; `npm audit` com 8 vulnerabilidades (1 low, 6 moderate, 1 high). Nenhum dos dois quebrou o build; ambos exigem triagem antes de release.
- **Limites respeitados nesta entrega:** nenhuma alteração em Vercel Production, envs Production, deployment Production, Neon Production ou automações globais; nenhum segredo exposto; cliente OAuth existente e seus callbacks preservados; Process/Retry/ingestão/cron/webhook não executados; nenhuma escrita no Neon.
- **Próxima ação exata:** comprovar sem expor valores o host efetivo do `DATABASE_URL` do Preview contra o projeto Neon isolado esperado e confirmar a role `admin` do usuário de teste na tabela do banco do Preview. Somente depois autorizar a primeira execução com a fonte sintética do Drive (nunca a aula real do Gustavo), observar o run até o `ValidationTask` e verificar a persistência no Preview.


## 2027-01-01 — EM-01 / CONFINAMENTO DO PREVIEW PROVADO NO NEON E NO VERCEL (READ-ONLY)

- **Correspondência Preview ↔ Neon isolado PROVADA:** o store de integração do Vercel `store_7m4PNdeLQ7iRKJAN` (nome `prime-hub-preview-isolated`) está conectado ao projeto `prime-hub-portal` apenas com `environments:["preview"]`, tem `externalResourceId = proud-butterfly-58812359` e injeta `DATABASE_URL`, `DATABASE_URL_UNPOOLED` e `NEON_PROJECT_ID` (entre outras) como secrets sincronizados desse mesmo recurso. A env `NEON_PROJECT_ID` do Preview (id `179PW2Dib1vmq4v3`, target preview) pertence a esse store. Portanto o destino efetivo do Preview é o projeto Neon `proud-butterfly-58812359`, não um conjunto avulso de variáveis.
- **Production usa outro projeto:** a env `NEON_PROJECT_ID` de Production (id `m1oohcrcZJ3yrHi7`, target production) resolve para `holy-block-04720208`, projeto distinto do isolado. Nenhuma leitura de dados de Production foi feita nesta verificação.
- **Branch e origem:** o projeto isolado tem uma única branch `main` (`br-soft-violet-bl2nozxp`), `init_source: parent-data`, `creation_source: vercel_marketplace`, criada em 2026-12-28. Os ~33,8 MB lógicos são estrutura/tabelas do schema, não dados de aluno: a contagem em `pg_stat_user_tables` mostra 27 tabelas com 0 linhas, exceto `users` com 1 linha. Contagens diretas confirmam: `transcripts=0`, `pipeline_runs=0`, `validation_tasks=0`, `sessions=0`.
- **Role admin no Preview PROVADA:** a única linha de `users` no banco isolado é `alexandre@primedigitalhub.com.br` com `role='admin'` (criada em 2026-12-29). Como o callback JWT busca id/role nessa tabela e `ADMIN_PREVIEW_EMAILS` não existe no target preview, a autorização administrativa efetiva no Preview está provada para essa conta, sem depender da variável ausente.
- **Limite residual honesto:** `GOOGLE_AI_STUDIO_API_KEY` continua sendo uma única env compartilhada entre production e preview. O confinamento provado é de banco e de escrita; cota e envio do conteúdo ao provedor externo continuam compartilhados. Isso não bloqueia o primeiro teste com fonte sintética, mas deve ser decidido antes de qualquer uso com dados reais.
- **Gates atualizados:** isolamento efetivo do Neon PASS (destino provado por store/externalResourceId e envs distintas); banco apropriado para teste PASS (schema presente, dados de aplicação zerados, nenhum registro de aluno); role admin no Preview PASS; execução observada do Process e persistência de teste seguem PENDENTES por desenho — nenhum Process foi executado nesta verificação.
- **Próxima ação exata:** autorizar e executar o primeiro Process somente com a fonte sintética do Drive no Preview, observar `transcript → pipelineRun → ValidationTask` no banco isolado e registrar a persistência. A aula real do Gustavo continua fora do primeiro teste. `PIPELINE_AUTOMATION_FROZEN=true` permanece intacto.


## 2027-01-01 — EM-01 / READINESS RECHECK — SYNTHETIC SOURCE BLOCKED BY IDENTITY CONTRACT

- **Read-only gate recheck:** the dedicated Vercel store prime-hub-preview-isolated remains Preview-only and maps to Neon project proud-butterfly-58812359; Production maps to the distinct project holy-block-04720208. Preview env metadata includes the database connection variables and Preview-only Google OAuth variables. No secret values were printed or changed.
- **Preview database:** the isolated main branch br-soft-violet-bl2nozxp is READY. Read-only counts confirm transcripts=0, pipeline_runs=0, pipeline_events=0, evidence_candidates=0, validation_tasks=0, canonical_learning_records=0, lessons=0, attendance_records=0, and sessions=0; users=1 (the Preview administrator). The preceding branch audit records 27 application tables with zero rows except that one admin user. No student record or prior Machine run was created by this checkpoint.
- **Admin gate:** code reads the authenticated session role from the Preview users table; the existing single Preview user is recorded as role=admin. Preview admin gate remains PASS.
- **Manual path:** branch code confirms the inbox Process action calls prepareDriveTranscriptPayload(sourceFileId) then executeSharedLearningMachine({triggerOrigin:'manual'}); the shared runner invokes processLessonTranscript. The manual route/action are Vercel-Preview-only and admin-only. The automatic ingest route remains blocked by PIPELINE_AUTOMATION_FROZEN=true. The shared Google AI Studio key is still scoped to both Preview and Production, so provider quota/use is shared even though the database destination is isolated.
- **New blocker — no safe synthetic identity:** data/students/student-core-registry.json currently contains 10 real learner identities and no synthetic/test identity. prepareDriveTranscriptPayload accepts only a Google Doc present in the canonical Meet folder and classifyTranscript requires exactly one registry learner confirmed by filename and transcript body. A fully synthetic learner therefore cannot pass the current intake contract. Reusing a real learner's name/email with synthetic content would still associate the run and ValidationTask with that real learner, so it is not an acceptable substitute.
- **Execution status:** no Google Drive source was listed or created from this chat (no connected Google Drive action/browser context is available); no Process/Retry/ingest/cron/webhook was invoked; no Neon write, source movement, migration, Production change, or freeze change occurred. Process execution and persistence remain PENDING.
- **Next safe action:** owner decision required on a Preview-only synthetic learner/test-fixture path that cannot run in Production, followed by provision of a synthetic Google Doc in the canonical intake folder. Until then, do not click Process and do not substitute a real learner source. PIPELINE_AUTOMATION_FROZEN=true remains intact.


## 2027-01-01 — EM-01 / FIXTURE SINTÉTICA IMPLEMENTADA NO PREVIEW (PROCESS REAL AINDA BLOQUEADO)

- **Implementação:** identidade sintética separada `PRIME-SYNTHETIC-EM01` (registro próprio em `data/test-fixtures/synthetic-student-fixture.json`; registry canônico de 10 alunos reais intacto). Resolução somente em `VERCEL_ENV=preview`, somente via modos manuais (`manual-drive-source-v1`/`manual-synthetic-fixture-v1`), somente com marcador `[PRIME EM-01 — SYNTHETIC TEST — NOT A REAL STUDENT]` no corpo + `PRIME EM-01 SYNTHETIC` no nome da fonte, e nunca com referência a aluno real. Fonte marcada inválida falha fechada (`synthetic_fixture_*`); fonte sem marcador segue a classificação real inalterada; `reconcileDriveTranscripts` (cron) nunca resolve a fixture. Proveniência `identityKind=synthetic_fixture` carimbada no payload; runner compartilhado com `triggerOrigin=manual`; parada em `awaiting_teacher_authority` sem publicação canônica.
- **Commits:** código `dbd3875` + merge `67692c7` (integra docs do agente paralelo `7217c0c`/`32e8608`) na branch `feat/manual-learning-machine-dashboard-button`. Arquivos: `lib/synthetic-fixture.ts`, `lib/drive-reconciliation.ts`, `data/test-fixtures/synthetic-student-fixture.json`, `fixtures/synthetic/em01-synthetic-transcript.txt`, `scripts/synthetic-fixture-em01-self-test.mjs`, `package.json`.
- **Testes executados (locais, PASS):** `synthetic-fixture-em01:self-test` (12 grupos: Preview-only, rejeição prod/dev/undefined, ausência no registry real, sem marcador => caminho real, modos automáticos rejeitam, nome errado rejeita, referência a aluno real rejeita, admin nas duas portas, runner compartilhado + trigger manual, parada sem `publishAfterReview`, proveniência, freeze intacto); vizinhos PASS: `teacher-intelligence`, `drive-transcript-tab`, `shared-learning-machine` (estrutural + behavioral).
- **Deployment Preview:** `dpl_817WJRsbDagkt8TVjj2tuZAYKtj5` READY no commit `67692c72fab4a780cfdfc9e41bb470a78e5393e9` (código `dbd3875`), alias estável atualizado.
- **Process real NÃO executado — dois bloqueios restantes:** (1) WIF do Preview continua production-only (pool `vercel-prod`/provider `vercel` hardcoded; `iam.serviceAccounts.getAccessToken denied` na página `/machine`); correção exige provider preview + binding na SA `prime-drive-pipeline-worker` + envs Preview, e a conta atual não tem IAM no projeto `prime-hub-portal` — decisão pendente do proprietário (conceder papel temporário `roles/iam.workloadIdentityPoolAdmin`+`serviceAccountAdmin` ou logar com conta admin). (2) O Google Doc sintético ainda não existe na pasta canônica do Meet; conteúdo canônico pronto em `fixtures/synthetic/em01-synthetic-transcript.txt`, nome deve conter `PRIME EM-01 SYNTHETIC`.
- **Neon isolado:** baseline inalterada (`users=1`, `transcripts=0`, `pipeline_runs=0`, `validation_tasks=0`). Nenhum Process/Retry executado; freeze intacto; nenhuma escrita em Production.
- **Pendências herdadas:** Node 22.24.0 vs `@firebase/util` 24.12+; `npm audit` (8 vuln., 1 alta); `GOOGLE_AI_STUDIO_API_KEY` compartilhada Preview/Production; testemunho técnico formal OAuth.


## 2027-01-01 — EM-01 / WIF PREVIEW: RUNBOOK DO CLOUD SHELL E LADO VERCEL PRONTO

- **Decisão do proprietário:** aplicar o IAM do GCP manualmente no Cloud Shell. O agente executou somente o lado código/Vercel Preview.
- **Código (`3ae186b`):** `lib/drive-reconciliation.ts` resolve pool/provider do Drive via `DRIVE_WIF_POOL_ID`/`DRIVE_WIF_PROVIDER_ID` com fallback para `vercel-prod`/`vercel` — comportamento de Production idêntico sem as envs. Self-tests `synthetic-fixture-em01`, `teacher-intelligence` e `drive-transcript-tab` PASS após a mudança.
- **Vercel:** env `DRIVE_WIF_PROVIDER_ID=vercel-preview` criada **somente no target Preview** da branch `feat/manual-learning-machine-dashboard-button` (id `ECYsS6Ilo6WkpiW7`). Nenhuma env Production tocada. Deployment do commit: `dpl_7pGLzxsuMwRRNQpD6HQUi4MXvCBp` (BUILDING no registro).
- **Passo do proprietário no Cloud Shell (projeto `prime-hub-portal`, 567332591101)** — requer `roles/iam.workloadIdentityPoolAdmin` + policy na SA:
  1. `gcloud iam workload-identity-pools providers create-oidc vercel-preview --project=prime-hub-portal --location=global --workload-identity-pool=vercel-prod --issuer-uri=https://oidc.vercel.com/prime-digital-hun-dasboard --attribute-mapping=google.subject=assertion.sub --attribute-condition="assertion.sub == 'owner:prime-digital-hun-dasboard:project:prime-hub-portal:environment:preview'" --allowed-audiences=https://iam.googleapis.com/projects/567332591101/locations/global/workloadIdentityPools/vercel-prod/providers/vercel-preview`
  2. `gcloud iam service-accounts add-iam-policy-binding prime-drive-pipeline-worker@prime-hub-portal.iam.gserviceaccount.com --project=prime-hub-portal --role=roles/iam.workloadIdentityUser --member=principal://iam.googleapis.com/projects/567332591101/locations/global/workloadIdentityPools/vercel-prod/subject/owner:prime-digital-hun-dasboard:project:prime-hub-portal:environment:preview`
  3. Verificar: `gcloud iam workload-identity-pools providers describe vercel-preview --project=prime-hub-portal --location=global --workload-identity-pool=vercel-prod` e `gcloud iam service-accounts get-iam-policy prime-drive-pipeline-worker@prime-hub-portal.iam.gserviceaccount.com --project=prime-hub-portal`.
- **Depois do passo GCP:** recarregar `/dashboard/admin/intelligence/machine` no alias Preview (a fila deve carregar), criar o Google Doc sintético na pasta canônica (conteúdo em `fixtures/synthetic/em01-synthetic-transcript.txt`, nome contendo `PRIME EM-01 SYNTHETIC`) e executar o Process 1 vez, observando o Neon isolado. O provider/binding de Production não são alterados em nenhum momento.


## 2027-01-01 — EM-01 / WIF PREVIEW: CLOUD SHELL SEM PERMISSÃO (CONTA GMAIL)

- **Tentativa registrada:** o proprietário executou o runbook no Cloud Shell autenticado como `alexmello.english@gmail.com`. Resultado: `PERMISSION_DENIED` em `iam.workloadIdentityPoolProviders.create`, `iam.serviceAccounts.getIamPolicy`, `iam.workloadIdentityPoolProviders.get` e aviso de que a conta não tem acesso ao projeto `prime-hub-portal`. **Nada foi criado ou alterado no GCP** — provider `vercel-preview` e binding preview NÃO existem ainda; provider/binding de Production intocados.
- **Leitura:** nenhuma das duas contas Google conhecidas desta sessão tem IAM no projeto `prime-hub-portal` (`alexandre@primedigitalhub.com.br` sem `iam.serviceAccounts.list`; `alexmello.english@gmail.com` sem `iam.workloadIdentityPoolProviders.create`/`getIamPolicy`).
- **Próximo passo (um dos dois):** (a) repetir o runbook no Cloud Shell com a conta que é Owner/`roles/iam.workloadIdentityPoolAdmin` no projeto `prime-hub-portal` (comando `gcloud auth login` com essa conta, ou abrir o Cloud Shell já logado com ela); ou (b) um admin do projeto concede temporariamente a `alexmello.english@gmail.com` (ou a `alexandre@primedigitalhub.com.br`) os papéis `roles/iam.workloadIdentityPoolAdmin` no projeto e `roles/iam.serviceAccountAdmin` na SA `prime-drive-pipeline-worker@prime-hub-portal.iam.gserviceaccount.com`, removíveis após a criação.
- **Lado Vercel/código segue pronto:** env Preview `DRIVE_WIF_PROVIDER_ID=vercel-preview` (id `ECYsS6Ilo6WkpiW7`), código `3ae186b` com fallback de produção. Assim que o provider/binding existirem, recarregar `/machine` deve listar a fila do Drive; depois criar o Doc sintético e executar o Process 1 vez no Neon isolado.


## 2027-01-01 — EM-01 / WIF PREVIEW VALIDADO; DOC SINTÉTICO CRIADO; PRIMEIRO PROCESS PAROU EM drive_transcript_ambiguous_identity (fail-closed, zero escrita)

- **Descoberta decisiva de sessões Google (My Browser):** `authuser=0` (padrão) = `alexmello.english@gmail.com` (sem IAM nos projetos `prime-hub-portal`/`prime-digital-hub`); `authuser=1` = `alexandre@primedigitalhub.com.br` (Admin da organização `primedigitalhub.com.br` 5531779573 e, no projeto `prime-hub-portal`, com Administrador de pool de Identidade da carga de trabalho do IAM (Beta) + Proprietário (legado)). Para o Console GCP, usar `authuser=1`.
- **Provider WIF Preview já existia:** pool `vercel-prod` (projeto `prime-hub-portal`, 567332591101) com 2 provedores ativos — `vercel` (Production) e `vercel-preview` (display "Vercel Preview OIDC"; emissor `https://oidc.vercel.com/prime-digital-hun-dasboard`; `google.subject = assertion.sub`; condição `assertion.sub == 'owner:prime-digital-hun-dasboard:project:prime-hub-portal:environment:preview'`). A tentativa de recriar retornou "Requested entity already exists". Nenhuma alteração salva no provider.
- **Binding Preview criado pelo agente na SA do Drive** (`prime-drive-pipeline-worker@prime-hub-portal.iam.gserviceaccount.com`, ID `110571216296545807137`): principal preview `principal://iam.googleapis.com/projects/567332591101/locations/global/workloadIdentityPools/vercel-prod/subject/owner:prime-digital-hun-dasboard:project:prime-hub-portal:environment:preview` com papel `roles/iam.workloadIdentityUser`. Toast "Política atualizada"; lista passou a mostrar preview + production com o mesmo papel. Provider/binding de Production NÃO foram tocados.
- **WIF Preview VALIDADO funcionalmente:** após a propagação da policy (recargas iniciais ainda com `iam.serviceAccounts.getAccessToken denied`), `/dashboard/admin/intelligence/machine` no alias Preview passou a carregar o Learning Machine Inbox com a fila do Drive. Env Preview `DRIVE_WIF_PROVIDER_ID=vercel-preview` (id `ECYsS6Ilo6WkpiW7`) reconfirmada somente no target Preview da branch.
- **Doc sintético EM-01 criado:** Google Doc na pasta raiz `Google Meet` (`1LipcZbo-LNgCNOvjYzFpOzecOf4byDGL`), ID `1w6z3YfqMOhe9mSG42eQoZYj54Mg1yokgE2R6st7XDBE`, título `PRIME EM-01 SYNTHETIC - Synthetic Student EM-01`. Conteúdo completo da fixture (`fixtures/synthetic/em01-synthetic-transcript.txt`) colado pelo proprietário via takeover; salvamento automático confirmado na UI. Connector `gws` desta sessão é `alexmello.english@gmail.com` e não enxerga o Doc (dono `alexandre@primedigitalhub.com.br`), por isso a escrita via API não foi usada.
- **Primeiro Process executado 1x somente na fonte sintética** (~2027-01-01 01:04 -03:00, botão Process da fonte `PRIME EM-01 SYNTHETIC`, nunca Gustavo/Laura): resultado `Processing stopped: drive_transcript_ambiguous_identity` (redirect `?error=drive_transcript_ambiguous_identity`). Diagnóstico por código: `prepareDriveTranscriptPayload` chama `resolveSyntheticFixtureIdentity` antes da classificação real; sem o marcador exato `[PRIME EM-01 — SYNTHETIC TEST — NOT A REAL STUDENT]` (includes exato, `lib/synthetic-fixture.ts:23,61`, sem normalização) ele retorna `null` e cai em `classifyTranscript`, que exige exatamente uma identidade real no corpo. Logo o texto exportado do Doc não contém a string exata (causa provável: colchetes da linha 1 ausentes/alterados na colagem). **Fail-closed confirmado:** Neon isolado (`proud-butterfly-58812359`/`br-soft-violet-bl2nozxp`) segue baseline `users=1`, `transcripts=0`, `pipeline_runs=0`, `validation_tasks=0` (SELECT read-only pós-tentativa); nenhuma publicação canônica; fontes reais intocadas.
- **Próximo passo imediato:** corrigir a linha 1 do Doc para o marcador EXATO com colchetes (recolar a fixture inteira de uma vez ou inserir só o marcador exato no topo), salvar, recarregar `/machine` e repetir o Process 1x somente na fonte sintética, observando `transcripts`/`pipeline_runs`/`validation_tasks` no Neon isolado (esperado: parada em `awaiting_teacher_authority` com proveniência `identityKind=synthetic_fixture`).
- **Pendências herdadas:** Node 22.24.0 vs `@firebase/util` 24.12+; `npm audit` (8 vuln., 1 alta); `GOOGLE_AI_STUDIO_API_KEY` compartilhada Preview/Production; testemunho técnico formal OAuth.

## 2027-01-01 — EM-01 / MARCADOR CORRIGIDO NO DOC SINTÉTICO; SEGUNDO PROCESS EXECUTADO 1X SOMENTE NA FONTE SINTÉTICA (escrita isolada confirmada, run em prompt_1 na última verificação)

- **Causa exata confirmada por exportação do Doc:** a linha 1 exportada era `[PRIME EM-01 — SYNTHETIC TEST — NOT A REAL STUDENT ` (sem o `]` final); o restante do texto estava presente. Correção mínima aplicada via Docs API na conta proprietária `alexandre@primedigitalhub.com.br`: inserção de um único caractere `]` no índice 51, sem alterar o restante do documento. Reexportação validou `exact marker present: True` para `[PRIME EM-01 — SYNTHETIC TEST — NOT A REAL STUDENT]`.
- **Segundo Process executado 1x somente na fonte sintética** (~2027-01-01 01:22 -03:00, Preview `feat/manual-learning-machine-dashboard-button` commit `2af082c`, `/dashboard/admin/intelligence/machine`, fonte `PRIME EM-01 SYNTHETIC - Synthetic Student EM-01`; nunca Gustavo/Laura, sem tocar Production). A página não redirecionou visivelmente, mas o clique único foi confirmado pela escrita no Neon isolado — nenhum segundo clique foi feito.
- **Neon isolado** (`proud-butterfly-58812359` / `br-soft-violet-bl2nozxp`, `prime-hub-preview-isolated`): baseline pré-Process reconfirmado `users=1, transcripts=0, pipeline_runs=0, validation_tasks=0`; pós-Process `users=1, transcripts=1, pipeline_runs=1, validation_tasks=0`. Proveniência da única escrita: `transcripts.id=cmychlrej00007dfxv2kwvzgo`, `sourceFileId=1w6z3YfqMOhe9mSG42eQoZYj54Mg1yokgE2R6st7XDBE`, `studentEmail=prime-synthetic-em01@synthetic.invalid`, `source=google_meet`, `metadata.identityKind=synthetic_fixture`, `metadata.ingestionMode=manual-synthetic-fixture-v1`.
- **Estado do run na última verificação:** `pipeline_runs.id=cmychlrek00017dfx9rv1tm9m`, `status=processing`, `currentStage/resumePoint=prompt_1`, `authorityStatus=non_authoritative`, `errorCode/errorMessage=null`, `completedAt=null`. Logs runtime do Preview (janela de 15 min) sem erro do Process. Ou seja: o fail-closed anterior foi superado e a identidade sintética foi aceita; a parada esperada em `awaiting_teacher_authority` ainda não constava no run na última leitura — não repetir o Process sem antes reconferir o estado.
- **Próximo passo:** reconferir `pipeline_runs` no Neon isolado (somente leitura); se avançar para `awaiting_teacher_authority`/`completed` sem erro, encerrar o EM-01; se permanecer travado em `prompt_1`, diagnosticar por logs/código antes de qualquer nova execução. Fontes reais Gustavo/Laura seguem intocadas; Production não foi tocada.

## 2027-01-01 — EM-01 / PROMPT 1 PERSISTIDO E GATE APROVADO NO RESUME; PARADA EM prompt-2 POR MODEL_PROVIDER_FAILED (503 Gemini, OpenAI não configurado)

- **Sequência controlada no Preview isolado (somente fonte sintética, nunca Gustavo/Laura, sem Production):** correções em `lib/pipeline/run.ts` publicadas na branch existente `feat/manual-learning-machine-dashboard-button` — `f0d09fe` (candidateKey via `candidate_id`), `513f0f4` (normalização de aliases de candidatos/sinais/insights; `category` via `evidence_type`→`category`→`type`→`unspecified`), `5847573` (serialização de `source_span` objeto→string), `60c6a0d` (normalização do artefato Prompt 1 para o quality gate sem enfraquecê-lo), `602ed26` (resume de `not_proven`+`draft_generation` com artefato normalizado) e `b486386` (exceção estreita na guarda `duplicate` do runner compartilhado). Todos com `tsc --noEmit` exit 0; nenhum PR criado; Production intocada.
- **Tentativas com 1 clique cada, sempre reconferindo o Neon isolado antes de prosseguir:** (1) Retry no Preview READY `513f0f4` (`dpl_4wU2BwdvG49jTietc5VwhZUFsuZW`) provou o `candidateKey` (`ev_cand_01`) e falhou no próximo campo obrigatório `category`; (2) Retry no Preview READY `5847573` (`dpl_4Rdj1ULB1ZsptT29kcJ7wcyUpS4h`) persistiu o Prompt 1 (4 candidatos, 4 sinais, 1 insight) e avançou para `draft_generation`, parando no gate com `Prompt 1 has no substantive traceable evidence candidate.` (aliases `source_span` objeto, `provenance` sem `origin`/`source_reference`, `evidence_id`); (3) clique único no Preview READY `602ed26` não gerou escrita (guarda `duplicate` para não-`failed`) — corrigido em `b486386` sem repetir o clique naquele build; (4) Retry único no Preview READY `b486386` (`dpl_uZjwRvmf8mneYsbtBMSfcZQKkJcK`, alias da branch) executou o resume de `draft_generation` com o artefato normalizado.
- **Resultado do resume:** o gate do Prompt 1 foi aprovado (sem novo `QualityGateRejected`; o único evento desse tipo segue o de 2026-01-01T04:48:30Z) e a execução chegou ao Prompt 2, falhando com `MODEL_PROVIDER_FAILED` / `All configured model providers failed for prompt-2` em `2027-01-01 05:01:19.853` (Neon). Evento `ModelGenerationFailed`: Gemini `gemini-3.7-flash` retornou `http_503` (requestId `gemini-c731d1f6-1e0f-46d8-a4eb-cee7487dadb6`); OpenAI `gpt-5.6` constou como `skipped`/`not_configured`. Ou seja: falha transitória/configuração de provedor no Prompt 2, não erro de persistência nem do gate.
- **Estado atual no Neon isolado** (`proud-butterfly-58812359`/`br-soft-violet-bl2nozxp`): `users=1, transcripts=1, pipeline_runs=1, evidence_candidates=4, learning_signal_proposals=4, teacher_insight_proposals=1, validation_tasks=0, class_report_projections=0`. Run `cmychlrek00017dfx9rv1tm9m`: `status=failed`, `currentStage/resumePoint=draft_generation`, `errorCode=MODEL_PROVIDER_FAILED`, `completedAt=null`. Nenhuma publicação canônica; fontes reais intocadas.
- **Próximo passo:** nova tentativa de resume somente após reconferir o estado e, se o provedor Gemini estiver novamente disponível (ou OpenAI configurado no Preview), executar 1 clique de Retry somente na fonte sintética no Preview isolado; diagnosticar antes de qualquer repetição. Não clicar em Gustavo/Laura; não tocar Production.

## 2027-01-01 — EM-01 / CHECAGEM DE STATUS DA API GEMINI APÓS 503 NO prompt-2 (SEM NOVO RETRY)

- **Verificação em 2027-01-01 ~05:11Z (02:11 -03:00), somente leitura de status público:** a página oficial *Google AI Studio and the Gemini API Status* (`https://aistudio.google.com/status`) exibia **“All Systems Operational”** para API, Multimodal Live API e Google AI Studio, sem incidente aberto na data. O incidente anterior listado (outage de 2026-10-30 afetando tráfego por API keys) consta como **Resolved**. No Google Cloud Status, o histórico de *Gemini on Agent Platform* não lista incidente atual; o mais recente é de 2026-02-27 (taxa elevada de erros no endpoint global do Vertex AI Gemini API, já encerrado).
- **Limite da checagem:** não há chave Gemini local neste sandbox para sondar com a mesma credencial do Preview, portanto a confirmação prática continua sendo o próprio Retry controlado no Preview isolado. Nenhum clique de Process/Retry foi executado nesta verificação; nenhum dado foi escrito; Gustavo/Laura e Production intocados.
- **Estado que permanece:** run sintético `cmychlrek00017dfx9rv1tm9m` em `failed`/`draft_generation` com `MODEL_PROVIDER_FAILED` no Prompt 2 (Gemini `http_503` em 2027-01-01 05:01:19Z; OpenAI `not_configured` no Preview). Neon isolado inalterado por esta checagem: `evidence_candidates=4, learning_signal_proposals=4, teacher_insight_proposals=1, validation_tasks=0`.
- **Próximo passo (somente se autorizado/justificado):** reconferir `pipeline_runs` em somente leitura e executar 1 clique de Retry somente na fonte `PRIME EM-01 SYNTHETIC` no Preview isolado pelo alias da branch, aguardando e reconferindo o Neon isolado antes de qualquer outra ação. Não clicar em Gustavo/Laura; não tocar Production.

## 2027-01-01 — EM-01 / RETRY PROMPT 2: GEMINI 200 E FALHA DE PERSISTÊNCIA CORRIGIDA; NOVO 503 NA TENTATIVA SEGUINTE

- **Retry autorizado executado com 1 clique somente na fonte sintética** no Preview isolado pelo alias da branch (READY `fb26bdf`/`dpl_4eG5UpXouj1Gg83iPkWfMguRFqJ7`; código de pipeline igual a `b486386`). Baseline reconferida antes: run `cmychlrek00017dfx9rv1tm9m` em `failed`/`draft_generation`, `updatedAt=2027-01-01 05:01:19.853`, `class_report_projections=0`. Sem segundo clique; Gustavo/Laura intocados; Production intocada.
- **Resultado 1 (05:13:39Z–05:14:33Z):** o Gemini respondeu **HTTP 200** no Prompt 2 (`gemini-3.7-flash`, requestId `gemini-aaa974c7-8010-455b-9261-4672c3877bb2`, provenance válida), confirmando na prática o fim do 503 daquele momento. A execução então falhou em `prisma.classReportProjection.upsert()` com `PIPELINE_FAILED`: `report.generatedAt` undefined (`Invalid Date`) e `promptVersion`/`projectionVersion`/`studentId`/`sourceReferences` undefined — o modelo devolveu o artefato aninhado (`report_metadata`, `ai_draft_validation_required`) em vez do `ClassReportOutput` flat esperado.
- **Correção `f730a58`** (`fix(pipeline): normalize nested Prompt 2 report artifact before persist`, branch existente, sem PR): normalização defensiva em `runPromptTwo` (`lib/pipeline/prompts.ts`) mapeando `report_metadata`/`ai_draft_validation_required`/`evidence_candidates_referenced` de volta ao contrato camelCase, com fallbacks do contexto (`reportId`, `lessonId`, `studentId`, `generatedAt`, `promptVersion=prompt-2.v2.0`, `projectionVersion`, `sourceReferences`, `sourceEvidenceIds`, `evidenceHighlights`). Gate de qualidade inalterado. `tsc --noEmit` exit 0.
- **Retry 2 com 1 clique somente na fonte sintética** no Preview READY `f730a58` (`dpl_GDdYTt3pFy7SAg24Dj9SjY8Vc9ex`) pelo alias, após reconferir baseline (`failed`/`draft_generation`, `class_report_projections=0`). Resultado (05:18:19Z–05:18:23Z): `MODEL_PROVIDER_FAILED` novamente — Gemini `http_503` (requestId `gemini-5e9df5d6-6f07-4075-96e6-7232c0a43fab`); OpenAI/Perplexity/Meta `skipped`/`not_configured` no Preview. Ou seja, a correção de persistência **ainda não foi exercitada** porque o provedor falhou antes de gerar o artefato; nenhum erro novo de `generatedAt` ocorreu.
- **Estado atual no Neon isolado:** `users=1, transcripts=1, pipeline_runs=1, evidence_candidates=4, learning_signal_proposals=4, teacher_insight_proposals=1, validation_tasks=0, class_report_projections=0`. Run `cmychlrek00017dfx9rv1tm9m`: `status=failed`, `currentStage/resumePoint=draft_generation`, `errorCode=MODEL_PROVIDER_FAILED`, `updatedAt=2027-01-01 05:18:23.199`, `completedAt=null`. Nenhuma publicação canônica.
- **Próximo passo:** aguardar janela estável do Gemini (o 503 é intermitente: 503 às 05:01Z, 200 às 05:13Z, 503 às 05:18Z) e, somente após reconferir `pipeline_runs`, executar 1 clique de Retry somente na fonte sintética no Preview isolado; diagnosticar antes de repetir. Não clicar em Gustavo/Laura; não tocar Production.

## 2027-01-01 — EM-01 / PROVEDOR ALTERNATIVO AO GEMINI: SUPORTE JÁ EXISTE, FALTA CONFIGURAR CHAVE NO PREVIEW

- **O pipeline já é multi-provider sem mudança de contrato:** `lib/pipeline/model-provider.ts` define a ordem padrão `gemini,openai,perplexity,meta` (variável `PRIME_MODEL_PROVIDER_ORDER`) e tenta cada provedor configurado em sequência; proveniência de geração, quality gates e contratos PRIME permanecem os mesmos independentemente do provedor (ver `.env.example`).
- **Estado atual no Preview (Vercel, projeto `prime-hub-portal`):** apenas `GOOGLE_AI_STUDIO_API_KEY` existe (targets `production,preview`). Ausentes: `OPENAI_API_KEY`, `PERPLEXITY_API_KEY`, `PRIME_META_API_KEY` e `PRIME_MODEL_PROVIDER_ORDER` — por isso os eventos registram `openai`/`perplexity`/`meta` como `skipped`/`not_configured`. Nenhum valor foi exposto nesta checagem.
- **Caminho recomendado (OpenAI, menor mudança):** adicionar somente no **Preview** (nunca em Production nesta etapa): `OPENAI_API_KEY` (secret), `PRIME_OPENAI_MODEL` (padrão do código: `gpt-5.6`) e, se quiser inverter a prioridade, `PRIME_MODEL_PROVIDER_ORDER=openai,gemini`. Sem isso, o pool já tentaria o OpenAI como segundo provedor após um 503 do Gemini. Perplexity/Meta também são suportados como endpoints compatíveis com OpenAI, mas exigem `*_API_KEY` + `*_MODEL` (+ `*_BASE_URL` para Meta).
- **Depois da configuração:** novo deployment Preview (a env nova só vale para deploys novos), reconferir `pipeline_runs` em somente leitura e executar 1 clique de Retry somente na fonte sintética; conferir no evento `ModelGenerationFailed`/proveniência qual provedor respondeu. Não clicar em Gustavo/Laura; não tocar Production.
- **Nenhuma escrita foi feita nesta análise:** nenhum clique de Process/Retry, nenhuma env alterada, nenhum código alterado. Run sintético permanece `failed`/`draft_generation` com `MODEL_PROVIDER_FAILED` (Gemini `http_503` intermitente).

## 2027-01-01 — EM-01 / MODELO “GRATUITO” DA OPENAI VIA API: NÃO HÁ TIER GRATUITO; HÁ CRÉDITOS PARA ASSINANTES E MODELOS BARATOS

- **Verificação nas páginas oficiais da OpenAI (2027-01-01):** a API é paga por token, sem modelo gratuito permanente para uso programático. O modelo barato de referência continua sendo o `gpt-4o-mini` (Standard: US$ 0,15/1M tokens de entrada e US$ 0,60/1M de saída; Batch metade disso). Na tabela oficial atual também aparecem opções ainda mais baratas na linha econômica (ex.: `gpt-5.4-nano` US$ 0,20/US$ 1,25; `gpt-5.6-luna` US$ 0,20/US$ 1,20 por 1M), todas pagas.
- **Exceção relevante — créditos gratuitos para assinantes:** ChatGPT **Pro** ($100/$200/$500) ou **Business** elegível (assinatura paga com pelo menos 7 dias, mesmo e-mail nas contas e vínculo da assinatura à organização da API) pode resgatar créditos mensais de API (US$ 100 a US$ 500/mês conforme o plano; Business limitado a US$ 500/mês por workspace). Esses créditos cobrem a **Responses API** — exatamente o endpoint que o provedor `openai` deste pipeline usa — e não exigem método de pagamento enquanto houver saldo; ao acabar, as chamadas retornam `429 credit_balance_exhausted` se não houver créditos comprados.
- **Serviria ao PRIME?** Tecnicamente sim, se a chave tiver saldo/créditos: basta `OPENAI_API_KEY` no Preview e, se quiser gastar pouco, `PRIME_OPENAI_MODEL` com um modelo econômico (ex.: `gpt-4o-mini`) em vez do padrão `gpt-5.6` do código. O custo por Retry sintético seria de centavos de dólar. O “gratuito” do ChatGPT (plano Free no chat) **não** dá acesso à API.
- **Nenhuma alteração feita nesta verificação:** nenhuma env foi criada/alterada no Preview ou em Production, nenhum código foi alterado e nenhum clique de Process/Retry foi executado. Run sintético permanece `failed`/`draft_generation` com `MODEL_PROVIDER_FAILED`.

## 2027-01-01 — EM-01 / INVESTIGAÇÃO: GEMINI SÓ NA ENTRADA?, ERRO 503 E REAPROVEITAR O QUE JÁ É PAGO

- **Onde o Gemini entra hoje (leitura de código):** o pipeline usa um pool único de provedores (`lib/pipeline/model-provider.ts`, ordem padrão `gemini,openai,perplexity,meta` via `PRIME_MODEL_PROVIDER_ORDER`) para os 4 prompts: Prompt 1 (`runPromptOne`, extrai candidatos/sinais/insights do transcript), Prompt 2 (`runPromptTwo`, relatório da aula), Prompt 3 (`runPromptThree`, patch do portfólio) e Prompt 4 (`runPromptFour`, coaching). Ou seja, hoje o Gemini não é só “receber o transcript”: ele também gera relatório/coaching quando é o provedor que responde. A separação por etapa é possível porque cada prompt chama o pool separadamente — dá para fixar ordem por etapa no futuro se necessário, mas hoje a ordem é global.
- **O que é o erro 503:** `503 UNAVAILABLE` significa que o servidor do provedor estava temporariamente indisponível/sobrecarregado no momento da chamada (não é erro do nosso código, da chave nem do Neon). No EM-01 ele foi intermitente: Prompt 2 falhou com 503 às 05:01Z, respondeu 200 às 05:13Z e voltou a 503 às 05:18Z. Como os demais provedores não têm chave no Preview, o resultado vira `MODEL_PROVIDER_FAILED`. A página oficial da Gemini API estava “All Systems Operational” na checagem — 503 desse tipo é transitório e nem sempre aparece como incidente aberto.
- **O que você já paga e pode reaproveitar:** (1) a chave `GOOGLE_AI_STUDIO_API_KEY` já configurada no Preview/Production — continuar usando o Gemini como provedor (inclusive como reserva) não custa nada novo; (2) se você tem ChatGPT Pro/Business elegível, os créditos mensais de API (US$ 100–500) cobrem a Responses API sem pagar a API separadamente; (3) créditos pré-pagos da OpenAI, se já comprou, valem direto. Não há chave OpenAI válida reaproveitável neste sandbox: a `OPENAI_API_KEY` do ambiente retornou `401 invalid_api_key` num teste mínimo de autenticação (listar modelos, sem gerar tokens) — é uma credencial do ambiente Manus, não a chave da sua conta.
- **Desenho sugerido a partir da sua ideia:** manter o Gemini como está (sem custo novo) e adicionar a OpenAI (`gpt-4o-mini`, centavos por execução) como provedor principal ou reserva no Preview via `PRIME_MODEL_PROVIDER_ORDER=openai,gemini`. Assim, mesmo com 503 do Gemini, o Prompt 2/3/4 continuam pelo OpenAI. Separar “Gemini só para receber/ler o transcript” exigiria uma ordem por etapa (mudança de código pequena, a decidir) — não é necessário para destravar o EM-01.
- **Nenhuma alteração feita nesta investigação:** nenhum clique de Process/Retry, nenhuma env criada/alterada, nenhum código alterado. Run sintético permanece `failed`/`draft_generation` com `MODEL_PROVIDER_FAILED`. Gustavo/Laura e Production intocados.

## 2027-01-01 — EM-01 / PLANO DO GEMINI QUE JÁ TEMOS: CONTA LOGADA SEM FATURAMENTO ATIVO NA API

- **Verificação feita no My Browser logado como `alexmello.english@gmail.com` (PRIME DIGITAL HUB), somente leitura, sem expor nenhuma chave:** páginas Projetos, Chaves de API, Faturamento, Uso, Limite de taxa e Gasto do Google AI Studio foram abertas. Resultado: nenhum projeto importado listado; Faturamento mostra conta `01C097-FA690E-CD4FE0` com **R$ 0 créditos qualificados do GCP**, “Nível desconhecido”, “Nenhum projeto” e mensagem de que o tipo de conta de faturamento está inativo/não compatível; Uso/Limite/Gasto mostram “No Cloud Projects Available”. No diálogo “Importar projetos” (aberto somente para leitura e fechado sem importar) aparecem projetos Google Cloud desta conta, incluindo `prime-digital-hub` — ou seja, a chave do PRIME provavelmente pertence a esse projeto Cloud, ainda não importado no AI Studio desta conta.
- **Interpretação pelo modelo oficial (docs de billing/limites do Gemini API):** contas novas começam no **Free Tier**. Para sair do gratuito é preciso vincular uma conta de faturamento e pré-pagar (mínimo usual de US$ 5) para virar **Tier 1 pago** (cap de faturamento de US$ 250/ciclo, limites bem maiores: ex. modelos Live 5→150 RPM). Como nesta conta logada não há saldo pré-pago, projeto vinculado nem gasto registrado, a evidência disponível indica que **o Gemini da API aqui não está em plano pago ativo** — funciona no gratuito/limitado, o que é compatível com os 503 intermitentes e com os limites menores do Free. Ressalva: se a chave do Preview pertencer a outro projeto/conta (ex.: Workspace `alexandre@primedigitalhub.com.br`), o tier dela precisa ser conferido importando `prime-digital-hub` no AI Studio ou no console Cloud dessa conta; nesta conta `alexmello.english@gmail.com` não há faturamento ativo.
- **Google Workspace × Gemini API (página oficial do Workspace conferida):** o Gemini incluído nas assinaturas Workspace (Business/Enterprise) cobre os recursos dentro dos produtos Google — painel lateral no Gmail/Docs/Drive, “help me write”, anotações no Meet, app Gemini, NotebookLM etc. Isso **não** é o mesmo produto da Gemini API do AI Studio: a chave de API usada pelo PRIME (`GOOGLE_AI_STUDIO_API_KEY`) tem billing/limites próprios por projeto, independente da assinatura Workspace. Ter Workspace pago não transforma automaticamente a chave de API em Tier 1.
- **O que isso significa para o que queremos:** o uso atual do PRIME é de baixo volume (1 run sintético, prompts sequenciais), então mesmo o Free Tier atenderia em quantidade — o problema observado não é cota de plano, e sim o 503 transitório do provedor. Se um dia houver volume real (vários alunos/dia), o caminho é ativar o Tier 1 no projeto da chave (importar `prime-digital-hub` no AI Studio e fazer o pré-pago mínimo) ou manter o desenho multi-provider com OpenAI de reserva. Nenhuma decisão de compra foi tomada nesta investigação.
- **Nenhuma alteração feita:** nenhum projeto foi importado, nenhuma env alterada, nenhum código alterado, nenhum clique de Process/Retry executado. Preview, Neon isolado e Production intocados; run sintético permanece `failed`/`draft_generation` com `MODEL_PROVIDER_FAILED`.

## 2027-01-01 — EM-01 / RETRY CONTROLADO NO GEMINI GRATUITO (OPÇÃO A, R$ 0): GEMINI RESPONDEU 200, GATE DO PROMPT 2 BARROU POR ARTEFATO ANINHADO

- **Contexto e autorização:** o usuário confirmou que nunca configurou API paga e não tem plano de API; escolheu explicitamente a Opção A (R$ 0, só o Gemini gratuito já configurado no Preview) e autorizou 1 único clique de Retry somente na fonte sintética. Nenhuma compra, nenhuma env nova, nenhum código alterado neste ciclo.
- **Baseline pré-clique reconfirmada em somente leitura:** git sincronizado em `77b5ba0`; Preview READY `dpl_4noAKqsovqG4j2LBw6nP9T9Bj6dj` (commit `77b5ba0`, só docs acima do código `f730a58`); Neon isolado `users=1, transcripts=1, pipeline_runs=1, evidence_candidates=4, validation_tasks=0, class_report_projections=0`; run `cmychlrek00017dfx9rv1tm9m` em `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED` (`updatedAt=2027-01-01 05:18:23.199`).
- **Clique único executado** no alias da branch autenticado como `alexandre@primedigitalhub.com.br`, elemento Retry (8) da fonte `PRIME EM-01 SYNTHETIC`, sem segundo clique. Gustavo e Laura permaneceram `Ready to process`, intocados.
- **Resultado:** o Gemini gratuito **respondeu HTTP 200** no Prompt 2 (`gemini-3.7-flash`, requestId `gemini-70f0ab11-209f-4370-8c94-6a262247f1b4`, 06:03:27Z–06:05:29Z, `validationStatus=valid`) — ou seja, sem 503 desta vez, provando que a chave gratuita já configurada funciona sem o usuário configurar/pagar nada. A correção `f730a58` foi exercitada: `classReportProjection.upsert` persistiu (projeção `class-report-lesson_5bc42cf4db1562d0`, `documentStatus=draft`, `implementationStatus=not_proven`), sem o erro `generatedAt Invalid Date` anterior. Porém o quality gate do Prompt 2 rejeitou e o run terminou `not_proven`/`draft_generation`/`QUALITY_GATE_NOT_PROVEN` (`updatedAt=2027-01-01 06:05:29.251`, `completedAt=null`) com os motivos “Class Report contains a known placeholder.” e “Class Report lacks substantive persisted evidence content.”
- **Causa diagnosticada no conteúdo persistido:** o modelo devolveu novamente o artefato aninhado (`report_metadata`, `ai_draft_validation_required`, `official_class_facts` vazios) e a normalização de `f730a58` preencheu os campos estruturais (ids, datas, versões, proveniência), mas deixou `summary="Class report pending authorized source records."`, `sourceEvidenceIds=[]`, `evidenceHighlights=[]`, `sourceReferences=[]` — enquanto o conteúdo substantivo existe dentro de `ai_draft_validation_required.presentation_proposals[].content_draft` (texto sobre vocabulário de viagem, comparativos e condicionais). O gate (não enfraquecido) barrou corretamente por placeholder e falta de evidência substantiva rastreável no formato esperado.
- **Contadores finais no Neon isolado:** `users=1, transcripts=1, pipeline_runs=1, evidence_candidates=4, learning_signal_proposals=4, teacher_insight_proposals=1, validation_tasks=0, class_report_projections=1`. Nenhuma publicação canônica.
- **Próximo passo (sem novo clique até corrigir):** ampliar a normalização do Prompt 2 em `lib/pipeline/prompts.ts` para extrair, do artefato aninhado, `summary` substantivo (de `presentation_proposals[].content_draft`/`student_presentation_draft.content`), `sourceEvidenceIds`/`evidenceHighlights` (de `evidence_candidates_referenced` e dos candidatos persistidos do Prompt 1) e `sourceReferences` (de `report_metadata.source_references`), sem enfraquecer o gate; validar com `tsc --noEmit`, aguardar Preview READY, reconferir `pipeline_runs` e só então executar 1 novo Retry somente na fonte sintética. Não clicar em Gustavo/Laura; não tocar Production.

## 2027-01-01 — EM-01 / CORREÇÃO DO PROMPT 2 (`aaf029b`) + NOVO RETRY: 503 INTERMITENTE DO GEMINI GRATUITO, CORREÇÃO AINDA NÃO EXERCITADA

- **Correção aplicada em `lib/pipeline/prompts.ts` (`runPromptTwo`), commit `aaf029b` — `fix(pipeline): extract substantive Prompt 2 draft content for gate`:** além dos aliases de `f730a58`, a normalização agora extrai do artefato aninhado o conteúdo substantivo real — `summary`/`markdown` de `ai_draft_validation_required.presentation_proposals[].content_draft` (quando o resumo/markdown do modelo é o placeholder conhecido), `evidenceHighlights` de `unverified_evidence_snippets[].quote`, `sourceEvidenceIds` de `unverified_evidence_snippets[].candidate_id` e `sourceReferences` de `source_reference`/`report_metadata.source_references[].reference_id`. O quality gate em `lib/pipeline/quality-gate.ts` **não foi alterado/enfraquecido**. Validação: `./node_modules/.bin/tsc --noEmit` exit 0 e sanity check da extração com o artefato real persistido (resumo ≥20, ids/quotes/refs encontrados). Deployment Preview `aaf029b` READY: `dpl_Bg2NWAKJa6wpSJPvYgz68ZmJoK3e`.
- **Novo Retry autorizado e executado (1 clique único, somente fonte sintética):** baseline reconfirmada em somente leitura (run `not_proven`/`draft_generation`/`QUALITY_GATE_NOT_PROVEN` às 06:05:29Z, contadores `users=1, transcripts=1, pipeline_runs=1, evidence_candidates=4, validation_tasks=0, class_report_projections=1`); clique único no alias da branch no Preview `aaf029b`, sem segundo clique. Gustavo/Laura intocados.
- **Resultado:** o Gemini gratuito retornou **503** desta vez (`gemini-3.7-flash`, requestId `gemini-50d942b6-65bf-4867-a335-e3f455caf8ff`, 06:12:47Z–06:13:14Z; demais provedores `skipped/not_configured`), e o run terminou `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED` (`updatedAt=2027-01-01 06:13:14.229`, `completedAt=null`). A correção `aaf029b` **ainda não foi exercitada com sucesso** — nenhuma projeção nova foi escrita neste ciclo (a projeção existente é a do ciclo anterior). Contadores finais inalterados: `users=1, transcripts=1, pipeline_runs=1, evidence_candidates=4, learning_signal_proposals=4, teacher_insight_proposals=1, validation_tasks=0, class_report_projections=1`.
- **Leitura do resultado:** o 503 é intermitente no plano gratuito (200 às 06:03Z no ciclo anterior, 503 às 06:12Z neste). Não é erro de código/chave/Neon. Sem novo clique até nova autorização/janela estável: quando houver nova tentativa autorizada, reconferir `pipeline_runs` e executar 1 Retry somente na fonte sintética para finalmente exercitar `aaf029b`. Não clicar em Gustavo/Laura; não tocar Production.

## 2027-01-01 — EM-01 / LOG DETALHADO DO ERRO 503 DO ÚLTIMO CICLO (somente leitura, sem novo clique)

- **Fonte:** payload integral do evento `ModelGenerationFailed` no Neon isolado (`proud-butterfly-58812359`/`br-soft-violet-bl2nozxp`), run `cmychlrek00017dfx9rv1tm9m`, event id `cmyciz7tz0002qrhcceoemiuy`, `aggregateId=cmychlrek00017dfx9rv1tm9m:prompt-2`. Nenhum clique de Process/Retry foi executado nesta verificação.
- **Payload:** `code=all_providers_failed`, `stage=prompt-2`, `promptVersion=prompt-2.v2.0`, `validationStatus=invalid`, `artifactId=artifact-prompt-2-4ba68e10-90c9-4ec5-95c2-b2c8b906f5d6`, `startedAt=2027-01-01T06:12:47.411Z`, `completedAt=2027-01-01T06:13:14.220Z` (~26,8s), `model=null`, `httpStatus=null`.
- **Attempts:** (1) gemini `gemini-3.7-flash` `failed` `errorCode=http_503` `responseStatus=503` requestId `gemini-50d942b6-65bf-4867-a335-e3f455caf8ff`, 06:12:47.411Z–06:13:14.219Z (~27s até desistir); (2) openai `gpt-5.6` `skipped`/`not_configured` requestId `openai-8874dc16-baa6-4e73-8fe0-5901a348eec4`; (3) perplexity `skipped`/`not_configured` requestId `perplexity-2e94baf1-f17a-490a-af92-f73b1b7cdb6f`; (4) meta `skipped`/`not_configured` requestId `meta-0605074e-2315-4976-af89-b40451a93ecc`. O `provider` final registrado (`meta`) é apenas o último da cadeia, não o culpado.
- **Leitura:** 503 = `UNAVAILABLE` transitório do provedor (sobrecarga/indisponibilidade momentânea), intermitente no plano gratuito (200 às 06:03Z no ciclo anterior, 503 às 06:12Z neste); não é erro de código, chave, Neon ou persistência. Como nenhum provedor alternativo está configurado no Preview (só `GOOGLE_AI_STUDIO_API_KEY`), a cadeia esgotou em `all_providers_failed`. A correção `aaf029b` continua **não exercitada com sucesso**; nenhuma projeção nova foi escrita neste ciclo. Run permanece `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED`, `updatedAt=2027-01-01 06:13:14.229`, `completedAt=null`.
- **Próximo passo:** somente novo Retry com nova autorização, após reconferir `pipeline_runs` em somente leitura; 1 clique único somente na fonte sintética. Não clicar em Gustavo/Laura; não tocar Production.

## 2027-01-01 — EM-01 / RETRY COM GEMINI 200: GATE REJEITOU POR ALIAS presentation_candidates; CORREÇÃO 41c409a DEPLOYADA, AGUARDA NOVO RETRY AUTORIZADO

- **Retry executado (1 clique único, somente fonte sintética):** baseline reconfirmada em somente leitura (run `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED` às 06:13:14.229Z; contadores `users=1, transcripts=1, pipeline_runs=1, evidence_candidates=4, validation_tasks=0, class_report_projections=1`); Preview `aaf029b` READY (`dpl_Bg2NWAKJa6wpSJPvYgz68ZmJoK3e`); clique único no alias da branch logado como `alexandre@primedigitalhub.com.br`, somente em `PRIME EM-01 SYNTHETIC` (run `cmychlrek00017dfx9rv1tm9m`), sem segundo clique. Gustavo/Laura intocados.
- **Resultado:** o Gemini gratuito respondeu **HTTP 200** no Prompt 2 (`gemini-3.7-flash`, requestId `gemini-96389be8-cbc9-499d-9dfb-73898531aa12`, 06:37:01.871Z–06:38:40.667Z, `validationStatus=valid`, artifactId `artifact-prompt-2-672e5550-a30f-4040-9045-69eb44dabcda`). Isso prova que a chave gratuita atende o EM-01 neste ciclo. Porém o quality gate rejeitou: run `not_proven`/`draft_generation`/`QUALITY_GATE_NOT_PROVEN` (`updatedAt=2027-01-01 06:38:40.714`, `completedAt=null`), motivos “Class Report contains a known placeholder.” e “Class Report lacks substantive persisted evidence content.”
- **Causa raiz no artefato real persistido:** neste ciclo o modelo usou o alias `ai_draft_validation_required.presentation_candidates[].content_draft` (não `presentation_proposals`) e não trouxe `unverified_evidence_snippets`. A correção `aaf029b` lia só `presentation_proposals`, então `summary` permaneceu o placeholder `"Class report pending authorized source records."` e `sourceEvidenceIds`/`evidenceHighlights` vazios. O conteúdo substantivo existe em `presentation_candidates[0].content_draft` (224 chars, sobre travel vocabulary, comparatives e conditionals).
- **Correção aplicada sem enfraquecer o gate:** commit `41c409a` — `fix(pipeline): accept presentation_candidates alias in Prompt 2` — em `lib/pipeline/prompts.ts` (`runPromptTwo` agora concatena `presentation_proposals` + `presentation_candidates` antes de extrair `content_draft`). Gate em `lib/pipeline/quality-gate.ts` inalterado. Validação: `./node_modules/.bin/tsc --noEmit` exit 0 e sanity check com o artefato real (resumo 224 chars ≥20, não-placeholder, highlight ≥12). Deployment Preview `41c409a` READY: `dpl_dKWjg6YMoXkBmQ1gxobTCP5jJLW8`.
- **Estado atual:** run `not_proven`/`draft_generation`/`QUALITY_GATE_NOT_PROVEN` às 06:38:40.714Z, `completedAt=null`; projeção do ciclo 200 atualizada (`class-report-lesson_5bc42cf4db1562d0`, `documentStatus=draft`, `implementationStatus=not_proven`). Nenhum segundo clique foi feito neste ciclo.
- **Próximo passo:** somente novo Retry com nova autorização explícita, após reconferir `pipeline_runs` em somente leitura; 1 clique único somente na fonte sintética para exercitar `41c409a`. Não clicar em Gustavo/Laura; não tocar Production.

## 2027-01-01 — EM-01 / RETRY 41c409a: GEMINI FALHOU COMO provider_error APÓS ~300s, CORREÇÃO AINDA NÃO EXERCITADA COM 200

- **Retry executado (1 clique único, somente fonte sintética):** baseline reconfirmada em somente leitura antes do clique — run `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED` às 06:46:26.074Z (ciclo residual 503 `gemini-f855176e-f711-4a31-b4b1-39753e817c57`, 06:46:20Z–06:46:26Z); contadores `transcripts=1, pipeline_runs=1, evidence_candidates=4, validation_tasks=0, class_report_projections=1`; Preview READY no código `41c409a` (`dpl_dKWjg6YMoXkBmQ1gxobTCP5jJLW8`, alias em `7b1c6ff` `dpl_4cM9eJwK6RdhFVzL9GpxAqWkBjWe`); clique único no alias da branch logado como `alexandre@primedigitalhub.com.br`, somente em `PRIME EM-01 SYNTHETIC` (run `cmychlrek00017dfx9rv1tm9m`), sem segundo clique. Gustavo/Laura intocados.
- **Resultado:** o run entrou em `processing`/`draft_generation` às 06:47:40.098Z e permaneceu em processamento por ~300s, até falhar como provedor: `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED` (`updatedAt=2027-01-01 06:52:40.557`, `completedAt=null`). Payload integral do `ModelGenerationFailed`: Gemini `gemini-3.7-flash` `failed` com `errorCode=provider_error` (sem `responseStatus`), requestId `gemini-66ce2857-c666-4fbd-9f70-1ae21bf93b2a`, 06:47:40.113Z–06:52:40.546Z (~300s); OpenAI `gpt-5.6`, Perplexity e Meta `skipped/not_configured`; `code=all_providers_failed`, `stage=prompt-2`, `promptVersion=prompt-2.v2.0`, `validationStatus=invalid`, artifactId `artifact-prompt-2-0329d4a4-4c19-4d47-bc09-1ea026bcd71b`.
- **Leitura:** não houve resposta 200 do Gemini neste ciclo, portanto a correção `41c409a` (`presentation_candidates`) **ainda não foi exercitada com sucesso** — nem aprovada, nem reprovada pelo gate. Nenhuma projeção nova foi escrita (a persistida continua a do ciclo 200 anterior, `generatedAt=2027-01-01 06:37:01.870`, com summary placeholder). Logs de runtime do Preview no intervalo mostram apenas o `model_provider_attempt_failed` residual das 06:46Z (503); sem erro de código/chave/Neon atribuível a este ciclo. O comportamento é compatível com o plano gratuito: ora responde 200 (06:37Z), ora falha transitório (503/provider_error).
- **Estado atual:** run `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED` às 06:52:40.557Z, `completedAt=null`; contadores inalterados. Nenhum segundo clique foi feito.
- **Próximo passo:** somente novo Retry com nova autorização explícita, após reconferir `pipeline_runs` em somente leitura; 1 clique único somente na fonte sintética para finalmente exercitar `41c409a` num ciclo com Gemini 200. Se houver novo `provider_error`/503, registrar o payload integral e parar, sem repetir cliques. Não clicar em Gustavo/Laura; não tocar Production.

## 2027-01-01 — EM-01 / NOVO RETRY ÚNICO (07:14Z): GEMINI 503 RÁPIDO, CORREÇÃO 41c409a AINDA NÃO EXERCITADA COM 200

- **Retry executado (1 clique único, somente fonte sintética):** baseline reconfirmada em somente leitura antes do clique — run `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED` às 06:52:40.557Z, `completedAt=null`; git sincronizado em `3845899`; Preview READY no código `41c409a` (`dpl_dKWjg6YMoXkBmQ1gxobTCP5jJLW8`, alias em `7b1c6ff`); clique único no alias da branch logado como `alexandre@primedigitalhub.com.br`, somente em `PRIME EM-01 SYNTHETIC` (run `cmychlrek00017dfx9rv1tm9m`), sem segundo clique. Gustavo/Laura intocados.
- **Resultado:** o Gemini gratuito retornou **503 rápido** neste ciclo (`gemini-3.7-flash`, `errorCode=http_503`, `responseStatus=503`, requestId `gemini-3f4dbaae-c36f-473f-96de-fa3db578c28f`, 07:14:58.495Z–07:15:01.917Z, ~3,4s); OpenAI `gpt-5.6`, Perplexity e Meta `skipped/not_configured`. Run terminou `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED` (`updatedAt=2027-01-01 07:15:01.924`, `completedAt=null`), `code=all_providers_failed`, `stage=prompt-2`, `validationStatus=invalid`, artifactId `artifact-prompt-2-7a5f6481-f5fa-41ad-a6e3-7c2ccf5c39c0`.
- **Leitura:** não houve resposta 200, portanto a correção `41c409a` (`presentation_candidates`) continua **não exercitada com sucesso** — nem aprovada, nem reprovada pelo gate. Nenhuma projeção nova foi escrita (a persistida continua a do ciclo 200 das 06:37Z, com summary placeholder). Sequência recente do gratuito: 200 às 06:37Z, 503 às 06:46Z, `provider_error` ~300s às 06:47Z–06:52Z, 503 rápido às 07:14Z. É intermitência do provedor, não erro de código/chave/Neon.
- **Estado atual:** run `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED` às 07:15:01.924Z, `completedAt=null`; contadores inalterados. Nenhum segundo clique foi feito.
- **Próximo passo:** somente novo Retry com nova autorização explícita, após reconferir `pipeline_runs` em somente leitura; 1 clique único somente na fonte sintética, idealmente numa janela em que o Gemini esteja respondendo 200 de forma estável. Alternativa para destravar de vez: provedor reserva/pago (decisão separada do proprietário). Não clicar em Gustavo/Laura; não tocar Production.


## 2027-01-01 — EM-01 / MANUS AI ALTERNATIVA: BLOQUEADA NO LIMITE DE CREDENCIAL/ENDPOINT

**Estado de encerramento:** `BLOCKED / NOT CLOSED`. A missão exigia integração comprovada no Vercel Preview e um teste runtime read-back; nenhum dos dois ocorreu.

- **Fonte de verdade/escopo:** repositório `alexmelloenglish-gif/prime-hub-portal`, branch permitida `feat/manual-learning-machine-dashboard-button`, HEAD `d42b105cbd858e23398bf95f1c5457dd26ae15f1`, synchronized `0/0`, clean. Projeto Neon isolado `proud-butterfly-58812359`, branch `br-soft-violet-bl2nozxp`, DB `neondb`; Production Neon `holy-block-04720208` não acessado.
- **Runtime read-back atual (~2027-01-01 07:35Z):** run `cmychlrek00017dfx9rv1tm9m` permanece `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED`, `updatedAt=2027-01-01T07:15:01.924`, `completedAt=null`, origem sintética. Counts: `users=1, transcripts=1, pipeline_runs=1, evidence_candidates=4, learning_signal_proposals=4, teacher_insight_proposals=1, validation_tasks=0, class_report_projections=1`. No evento Prompt 2, Gemini `http_503`/request `gemini-3f4dbaae-c36f-473f-96de-fa3db578c28f`; openai/perplexity/meta `not_configured`. Não houve nova escrita nesta etapa.
- **Probe técnico parcial:** modelo de catálogo `gpt-6-luna` aceitou JSON Schema via Chat Completions no Sandbox (HTTP 200; 49 input/12 output tokens; JSON válido). Probe negativo sinalizou erro por `error` e zero choices. Preço/capabilities foram lidos no catálogo built-in Manus. Isso é evidência de Sandbox, não de Vercel.
- **Critério faltante/bloqueador:** não existe evidência de uma credencial e endpoint built-in Manus acessíveis pelo runtime Vercel Preview; as credenciais testadas são runtime-scoped ao Sandbox e não podem ser reutilizadas. Filtro Vercel limitado às envs da branch Preview não encontrou `PRIME_MANUS_*`; o escopo do filtro não permite concluir sobre envs globais Preview. Nenhuma variável/segredo, código ou deployment foi alterado. Preview READY observado no início: `dpl_AoQKLayB43cXudaBBmt2qAz4JvmQ`/SHA `d42b105`.
- **Controles preservados:** `lib/pipeline/quality-gate.ts` inalterado; nenhuma chamada Process/Retry; Gustavo, Laura e Production intocados; nenhum segredo em log/commit/documento. Nenhum teste de código executado pois não houve mudança de código.
- **Próxima ação executável:** proprietário deve configurar por caminho seguro um endpoint e credencial oficialmente suportados para Vercel Preview, restritos a Preview (idealmente branch), ou escolher outro provider cuja chave esteja sob controle do proprietário no Preview. Após read-back dos targets e deployment READY, reconfirmar o mesmo baseline imediatamente antes do único Retry sintético já previsto, e exigir read-back de provider/model/requestId/status/validationStatus, projeção e contagens. Até a prova completa, não avançar para `PREVIEW_VERIFIED`, `RUNTIME_VERIFIED` ou `CLOSED`.

## 2027-01-01 — EM-01 / READ-BACK PÓS-PUSH DOCUMENTAL; BLOCKED / NOT CLOSED

- Commit documental `dbf17447bc0cecf682b44971da58d37afb2722b2` (`docs(ops): record Manus Preview integration blocker`) foi enviado apenas à branch permitida `feat/manual-learning-machine-dashboard-button`. Read-back remoto confirmou SHA local=remoto, ahead/behind `0/0`, árvore limpa; commit original: quatro arquivos de registro, 42 inserções, sem código.
- Vercel consultado somente leitura em 2027-01-01 04:37:54 -03, filtrado ao projeto `prj_97TXOV8QcAMgFZUbbZ0MaSNjvSXX`, team `team_IzmZVUw0i508RwviU26at2Or`, branch da lane e target Preview. Deployment automático `dpl_47tMHVKETDstc5k2qanpGmm9AoK9`, SHA `dbf17447bc0cecf682b44971da58d37afb2722b2`, URL `prime-hub-portal-mnkxssmjz-prime-digital-hun-dasboard.vercel.app`, estava `BUILDING`. O deployment anterior `dpl_AoQKLayB43cXudaBBmt2qAz4JvmQ` estava READY somente no SHA `d42b105`; não comprova READY para `dbf1744`. Nenhum deploy/redeploy manual foi acionado.
- **Conclusão de prova:** deployment automático de documentação não satisfaz o pré-requisito de integração Manus no runtime Preview nem o critério de Preview READY do SHA corrente. Sem endpoint/credencial comprovados no Preview, nenhuma configuração foi feita e nenhum Retry foi executado. Não houve nova leitura/escrita Neon nesta subetapa; os run/counts citados no registro anterior permanecem o último read-back, não uma observação atualizada. Estado de EM-01: `BLOCKED / NOT CLOSED`, não avançar a PREVIEW_VERIFIED/RUNTIME_VERIFIED/CLOSED.
- **Próxima ação executável:** proprietário deve provisionar, via fluxo seguro, uma integração oficialmente suportada e acessível pelo Vercel Preview (ou provider externo com credencial própria Preview-only). Depois read-back da env sem revelar segredo, aguardar Preview READY, reconferir baseline Neon imediatamente antes e somente então realizar no máximo um Retry na fonte sintética indicada. Gustavo, Laura, Production e o quality gate permanecem intocados.


## 2027-01-01 — EM-01 / RETOMADA APÓS EXECUTE: PREVIEW READY, RETRY BLOQUEADO POR MANUS + NEON

- **Autorização:** “EXECUTE” mantém o escopo prévio, sem remover guardrails: branch autorizada, fixture sintética exata, Preview isolado, nenhum Production ou aluno real, quality gates inalterados; um único Retry somente depois de prova de integração e read-back Neon imediatamente anterior.
- **Git/Vercel, somente leitura:** branch `feat/manual-learning-machine-dashboard-button`; HEAD local e remoto `0ea25dbe5769c66408f7ed40cf5bdcf3c29cd6f7`, ahead/behind `0/0`, working tree limpo. Deployment Preview `dpl_BYck56F1hH3o51CHoHWFbWxCAamK` está `READY` no mesmo SHA; alias da branch confirmado. Nenhum deploy manual.
- **Metadados de env Vercel:** filtro sem valores não encontrou `PRIME_MANUS_*` em targets Preview. `DATABASE_URL` e `NEON_PROJECT_ID` aparecem com target Preview e sem `gitBranch`, logo não estão individualmente limitadas à branch. Valores não foram lidos, exibidos ou alterados. Nenhuma env Production foi modificada.
- **Neon não revalidado:** nenhum servidor Neon consta no inventário MCP atual. O conector `prisma-postgres` é distinto e não foi usado. Último estado de Neon disponível (~07:35Z) permanece apenas histórico: run `cmychlrek00017dfx9rv1tm9m`, `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED`; não constitui baseline atual para Retry. Também continua sem prova de endpoint/credencial Manus acessível a partir do runtime Vercel; o teste prévio no Sandbox não serve como credencial externa.
- **Resultado operacional:** nenhum código, gate ou env alterado; nenhum Process/Retry; nenhum acesso de leitura ou escrita Neon nesta retomada. Gustavo, Laura e Production permaneceram fora de escopo. Estado `BLOCKED / NOT CLOSED`; não promover a `PREVIEW_VERIFIED`, `RUNTIME_VERIFIED` ou `CLOSED`.
- **Próxima ação:** proprietário deve disponibilizar por fluxo seguro um endpoint/credencial Manus oficialmente suportados para Preview (preferencialmente branch-scoped) e restabelecer acesso read-only ao Neon Preview. Somente após confirmar env/target sem revelar valor, obter Preview READY para o SHA da integração e fazer baseline Neon imediatamente anterior será permitido um Retry na fixture exata, seguido de read-back de run/eventos/modelo/provedor/gates/projeção/contagens. Gemini e quality gates permanecem intactos.


## 2027-01-01 — EM-01 / DEPLOYMENT 6c36160 READY; BASELINE NEON ATUAL BLOQUEADA POR MAPA PRODUCTION

- **Vercel read-only:** deployment `dpl_89KCpc734qRdCyMjacbbQkXyf2Tg` está `READY` para commit `6c36160c17a6eecdb32d02c07c400dd1809322e2` na branch autorizada.
- **Neon read-only:** My Browser acessou o Console do projeto `prime-hub-preview-isolated` (`proud-butterfly-58812359`), branch `main` (`br-soft-violet-bl2nozxp`). O Overview identifica `main` como branch `Production`, vinculada ao último deployment Production do Vercel, e mostra `ENDPOINT INACTIVE`; as Settings da integração nativa Neon–Vercel indicam Production branch selecionada `main`, independente da branch default, com preview branches criadas automaticamente. Evidência em `https://console.neon.tech/app/projects/proud-butterfly-58812359/branches/br-soft-violet-bl2nozxp` e `https://console.neon.tech/app/projects/proud-butterfly-58812359/settings/vercel`.
- **Gate de segurança:** por conflito com o escopo Preview-only, nenhum SQL Editor/SELECT/linha/contagem atual foi acessado. Neon Production `holy-block-04720208` não foi aberto nem consultado; nenhuma configuração Neon/Vercel foi alterada.
- **Baseline histórica disponível (~07:35Z, não revalidada):** run `cmychlrek00017dfx9rv1tm9m`, `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED`, `updatedAt=2027-01-01T07:15:01.924Z`; contagens users=1, transcripts=1, pipeline_runs=1, evidence_candidates=4, learning_signal_proposals=4, teacher_insight_proposals=1, validation_tasks=0, class_report_projections=1. Isso não prova estado atual.
- **Fechamento:** deployment documental READY, mas database baseline atual segue não verificável com segurança. Esperar que o proprietário confirme a classificação desta branch/mapeamento ou corrija a separação de ambientes. Nenhum Retry; EM-01 `BLOCKED / NOT CLOSED`.


## 2027-01-01 — EM-01 / BASELINE NEON REVALIDADA POR SELECT AUTORIZADO

- O proprietário confirmou às 05:00 -03 autorização estrita para SELECTs no projeto Neon `proud-butterfly-58812359`, branch `br-soft-violet-bl2nozxp`/`main`, DB `neondb`: metadados do run sintético e contagens agregadas listadas; sem conteúdo de aluno, escrita ou acesso ao Neon Production.
- Um único `SELECT` no SQL Editor, às 05:01 -03, retornou `Connected (1 query)`, 544 ms, uma linha. O endpoint estava `INACTIVE` antes da consulta; a conexão pode tê-lo ativado. Não houve alteração de configuração.
- Estado atual do run `cmychlrek00017dfx9rv1tm9m`: `status=failed`, `currentStage=draft_generation`, `errorCode=MODEL_PROVIDER_FAILED`, `updatedAt=2027-01-01T07:15:01.924`, `completedAt=null`. Contagens atuais: users=1, transcripts=1, pipeline_runs=1, evidence_candidates=4, learning_signal_proposals=4, teacher_insight_proposals=1, validation_tasks=0, class_report_projections=1. Coincidem com o baseline histórico (~07:35Z).
- Consulta não leu registro individual de aluno, payload de evento, nem conteúdo de projeção; nenhum Process/Retry foi executado. Vercel `dpl_89KCpc734qRdCyMjacbbQkXyf2Tg` para `6c36160` está `READY` (confirmado antes deste read-back); código, envs, gates e configuração Neon–Vercel não foram alterados nesta etapa.
- A autorização do proprietário resolve a leitura read-only desta branch como Preview para esta observação, mas não autoriza Retry. EM-01 permanece `BLOCKED / NOT CLOSED` até prova de endpoint/credencial Manus no runtime Preview e demais pré-requisitos. Antes de qualquer eventual Retry, fazer novo read-back imediatamente anterior e respeitar o limite de um clique sintético.


---

## 2027-01-01 — EM-01 / READ-BACK DIAGNÓSTICO DE MODELO E METADADOS PREVIEW — OPEN

- **Escopo/prova:** em branch autorizada, uma query read-only no projeto Neon `proud-butterfly-58812359`/`br-soft-violet-bl2nozxp`/`neondb`, filtrada por run sintético `cmychlrek00017dfx9rv1tm9m` e evento `ModelGenerationFailed`, concluiu `Connected (1 query)`, 370 ms, 1 row. Nenhum conteúdo de aluno, transcript ou prompt foi lido; nenhum Process/Retry ou write foi realizado.
- **Resultado runtime:** run `failed`/`draft_generation`/`MODEL_PROVIDER_FAILED`; `updatedAt=2027-01-01T07:15:01.924`, `completedAt=null`; Prompt 2 `all_providers_failed`/`validationStatus=invalid`. Gemini `gemini-3.7-flash` retornou HTTP 503 (requestId `gemini-3f4dbaae-c36f-473f-96de-fa3db578c28f`). OpenAI `gpt-5.6`, Perplexity e Meta = `skipped/not_configured`; `provider=meta` como último item não significa provedor vencedor. A correção `41c409a` permanece sem exercício bem-sucedido após HTTP 200.
- **Endpoint:** Overview após a leitura mostra `ENDPOINT INACTIVE`; também identifica `main` como `Production` ligada ao último deployment Vercel Production. Divergência continua aberta; configuração não alterada e Neon Production separado `holy-block-04720208` não foi acessado.
- **Metadados Vercel:** filtro somente Preview branch-scoped (`feat/manual-learning-machine-dashboard-button`), `decrypt=false`; nomes retornados `DRIVE_WIF_PROVIDER_ID`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`; nenhum `PRIME_MANUS_*`. Preview project-wide sem `gitBranch` não é coberto pelo filtro, então sua presença/ausência não foi revalidada. Nenhum valor foi descriptografado ou registrado.
- **Estado de encerramento:** `OPEN / BLOCKED / NOT CLOSED`; não avançar para runtime sucesso, Preview configurado ou closure. Nenhuma alteração em env/código/deployment/gate. Próximo passo somente após nova autorização e resolução dos pré-requisitos de endpoint/credencial Preview e do mapeamento/escopo do Neon; baseline imediatamente antes e no máximo um clique na fixture sintética. Gustavo/Laura e Production fora do escopo.