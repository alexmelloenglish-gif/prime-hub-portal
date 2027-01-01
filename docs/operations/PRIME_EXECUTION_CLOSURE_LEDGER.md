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


## 2026-12-28 — PR #233 / ADR-004 FREEZE READ-BACK RECONCILIADO

- **Current main read-back:** `00bbd10e412ad43c088464f906092231f5dae1b7`. Admin manual route returns HTTP 503 before parsing body/sourceFileId or acquiring Drive when `PIPELINE_AUTOMATION_FROZEN=true`; webhook acknowledges authenticated Pub/Sub with 204 while frozen; Drive cron and ingest return 503; `vercel.json` schedules Meet Attendance only; freeze constant remains true.
- **Correction:** PR #233's useful delta corrects three outdated manual-route statements in ADR-004 and adds a precise read-back of the current route behavior. No operational action was executed.
- **Preservation/rebase:** original head `c544adb4535b300b882e38c718fd5112bb0c42cc` preserved in `archive/pr233-pre-main-rebase-2026-12-28`; selective current-main recovery branch `docs/recover-pr233-freeze-readback-current-main-2026-12-28`.
- **State:** `RECOVERED_ON_CURRENT_MAIN_BRANCH / CI_PENDING`; merge not yet performed. Issue #112 Gates A/B/C remain BLOCKED / NOT STARTED. No Drive source accessed, trigger, Production/Neon write, migration, retry, ingestion or unfreeze.


## 2026-12-28 — RECOVERY UPDATE AFTER PR #229 MERGE

- **Integrated PRs:** #243, #233, #232, #231, #221, #223, #227 and #229. Count: **8/17 integrated; 9 remain open** (#235, #228, #178, #170, #169, #111, #110, #109, #108).
- **PR #229:** merged after exact-head CI 4/4 SUCCESS; merge commit `34bb5c4837462365c59746b89107c984a851ba1d`. The runtime witness now fails closed unless both database URLs target the exact disposable local PostgreSQL fixture. Original and intermediate heads were preserved in archive refs. This is CI/runtime-witness safety, not permission to unfreeze Production automation.
- **PR #235:** mandatory agent policy, AGENTS.md, Copilot instructions and provider pointers are still unmerged. Its prior candidate `2556a81c0fd5c91df9db6baa91fa72f1e381ef4f` is preserved in `archive/pr235-pre-pr229-merge-sync-2026-12-28`; the branch is being reapplied to current main@34bb5c. New SHA requires fresh exact-head checks and read-back. Until merged, the policy is not globally present on main.
- **Remaining work:** #235 first; then #178/#169/#170 as one overlapping Firebase/Neon family; then #108–#111 as the Issue 58 family; #228 after #169 disposition. #228, #178, #170, #169, #111, #110, #109 and #108 remain open and must each receive a final decision.
- **Separate automation lane:** manual processing and automatic-run trigger remain with the other agent. This recovery lane does not edit those paths and must not block unfreezing the automation work once its owner-defined gates are met.
- **Guardrails:** `PIPELINE_AUTOMATION_FROZEN=true`; no Production/Neon/Firestore writes, migrations, learner-data mutations, triggers, retries, ingestion or unfreeze were performed.
- **Counting rule:** only merged plus read-back counts. A rebase, green CI or documentation branch is not closure.

## 2026-12-28 — EXECUTION TRACE / CORREÇÃO LIVE DE PRs E OPERAÇÕES

**Snapshot GitHub:** main = db12b716aa1da7641a869b529e954761c4111484. Contagem da fila original de 17 PRs: 9 MERGED / 1 DO NOT INTEGRATE (CLOSED/UNMERGED) / 7 OPEN. Inspeção ou rebase não contam como integração.

### Disposição live da fila original

| PR | Estado live | Evidência / destino |
|---:|---|---|
| #243 | MERGED | 0627e60e14bf9d5b2a985847fd1b815bc71c8869 — REC-03 / Actions #200–#204. |
| #235 | MERGED | db12b716aa1da7641a869b529e954761c4111484 — política normativa, AGENTS.md, ponteiros Copilot/Claude/Gemini/Cursor e CONTRIBUTING. |
| #233 | MERGED | 86fcc9f0729de7d1dbe2e9705bb5233beee22b5d — read-back ADR-004/freeze. |
| #232 | MERGED | 8bd010082d40b40e73621dde8ecda9c9300dc3b0 — preservação da fonte Drive até prova durável. |
| #231 | MERGED | 1665ce6e61e67c451e56af7cc9e1f2f7759114a244 — neutralidade da apresentação da jornada / PR #42. |
| #229 | MERGED | 34bb5c4837462365c59746b89107c984a851ba1d — guard fail-closed para banco descartável nos runtime witnesses. |
| #227 | MERGED | 652f96ae39066b12813c0813f9ec5f1e9f8b99f9 — rota da jornada vinculada a sessão autenticada e studentId canônico. |
| #223 | MERGED | 26a7e0cc595273c499a9a1715d924f62688ceda4 — recuperação de guardrails pedagógicos / Portfolio vNext. |
| #221 | MERGED | 2c60f304240cc4ccbcce6bbc348c1e8e9fff6a06 — reconciliação documental das PRs. |
| #170 | CLOSED / UNMERGED — DO NOT INTEGRATE | Disposição explícita: trabalho útil de disponibilidade histórica já representado em main; estados/proveniência mais completos seguem em #178; remoção dos scripts operacionais Firestore/GCloud é rejeitada. Branch original preservada em archive/pr170-superseded-by-current-dashboard-state-2026-12-28 no SHA f2aae0ba323085199f4d0c0af9b988a96aabbb4e. |
| #228 | OPEN / DRAFT | Aguardar decisão #169; documentação de auditoria não deve ser integrada isoladamente sem atualizar base/proveniência. |
| #178 | OPEN | Sucessora funcional da separação Neon-current / mixed / historical e vínculo sourceRunId → relatório publicado. |
| #169 | OPEN | Remoção do Firebase Admin runtime; sobreposição com #170/#178 precisa ser reconciliada seletivamente. |
| #111 | OPEN | Parte da família Issue #58; dependência/retry e runtime witness. |
| #110 | OPEN | Parte da família Issue #58; checklist operacional, não substitui gates reais. |
| #109 | OPEN | Parte da família Issue #58; witnesses e ledger. |
| #108 | OPEN / DRAFT | Fechamento Issue #58; itens operacionais ainda bloqueados, sem autorização implícita de Production. |

### Auditoria específica de #170 — ação observada e trilha de auditoria

- Estado live, eventos, comentários, reviews, branch e patch por arquivo foram consultados. O patch tinha 22 arquivos.
- O diff foi inspecionado nos pontos de maior risco: remoção do Firebase runtime/auth-check; lib/student-data-status.ts; components/dashboard/data-availability-notice.tsx; mudanças em lib/admin-dashboard.ts e lib/student-data.ts; e exclusão dos scripts scripts/upsert-student-firestore.mjs e scripts/upsert-students-gcloud.mjs.
- Read-back de main confirmou que o módulo de status e o aviso de disponibilidade já existem. A #178 acrescenta a distinção mixed e exige prova por relatório publicado antes de tratar uma projeção como atual. A #169 é a sucessora para a remoção do runtime Firebase.
- A exclusão dos dois scripts de manutenção não é incorporada: são caminhos operacionais preservados. O head histórico foi preservado no archive acima.
- GitHub timeline registra evento closed em 2026-12-28 17:18:31Z, actor alexmelloenglish-gif; o comentário de disposição também está publicado por essa conta. Isso identifica a conta registrada pelo GitHub, não prova quem operou a ferramenta ou credencial. Esta sessão não executou chamada de fechamento da #170.

### Distinção #17 versus #170

- PR #17 (chore security: harden legacy automation surface) está MERGED desde 2026-09-12 02:00:26Z, merge commit 841a190edf4a1a6d35c2564c06ffc3100ebbe2a2. Não foi fechada como superseded nesta execução e não integra a fila das 17 PRs atuais.
- PR #170 é a que foi fechada em 28/12 sem merge, com disposição DO NOT INTEGRATE (superseded) descrita acima.

### Trilha de execução que precisa permanecer visível

1. Read-back de APIs: estado de PRs, SHA de branches, merge commits, reviews, eventos e comentários foram consultados para #17, #170, #235, #229, #227, #243, #233, #232, #231, #221, #223, #178, #169, #228 e #108–#111. A referência live de main foi confirmada em db12b716.
2. PR #229: head original 6f7ba2c6f553c3a9ceba991a964b34db8af981c3 arquivado em archive/pr229-pre-main-rebase-2026-12-28; head intermediário 59765301148e9d146d146eeb7dca5ee27ea46c96 arquivado em archive/pr229-pre-pr227-merge-sync-2026-12-28. Sete arquivos foram reaplicados seletivamente sobre main após o merge #227; compare confirmou 1 commit ahead / 0 behind. Checks exatos no SHA 9da926d5186de94f151ae5118bee9063c789a7ca: Golden Runtime Witness, Coordination Runtime Witness, Dependency Audit Report e Student Dashboard Contract — 4/4 SUCCESS. Merge executado com expected-head SHA e resultado 34bb5c4837462365c59746b89107c984a851ba1d.
3. PR #227: checks exatos — Dependency Audit Report, Coordination Runtime Witness, Student Dashboard Contract e Golden Runtime Witness — 4/4 SUCCESS; merge executado no head a7806d3adf1471969112580550b5af8d877f036f, resultado 652f96ae39066b12813c0813f9ec5f1e9f8b99f9.
4. PR #235: branch docs/agent-execution-preservation-policy-2026-12-26 foi reconstruída em cima da main corrente por replicação seletiva de blobs/árvore, preservando arquivos normativos e atualizando handoff, return point, ledger, checklist e índice. GitHub registrou force-pushes dos heads e0f75d1cb562a9fd391def1507979eb2596cb4e6, d333df87352dd6dc5f3f9a3b445427f4b0cee252, a7ccab597374697de0a70d52bf2065e2109945fd, 2652d58ab162e971bb30b0b7839cd48007766357, b631a13fcf66350657588a4d5cad8041105da5d8 e d3ad3380c6287137da2843b9ad38cd7bbc219aa7. PR #235 foi mergeada às 17:17:12Z, merge commit db12b716. O evento/merge é atribuído pelo GitHub à conta alexmelloenglish-gif; esta sessão não chamou a operação de merge da #235.
5. Correção pós-merge da #235: esta sessão avançou a branch antiga até 9c4f8e98223160b97059bcc9855c608301910708 para registrar atribuição correta do agente e do histórico. Esse commit ocorreu depois do merge da PR #235 e não está em main. Não o contar como integrado. A atualização documental corrente está sendo reaplicada em branch nova a partir de main@db12b716, para passar por PR/review sem bypass.
6. PR #170: fechamento e decisão foram observados no evento/comentário acima; o archive foi conferido pelo ref remoto. Não houve merge. Não atribuir a ação ao Copilot sem prova: o ator do evento é a conta GitHub alexmelloenglish-gif.
7. Política dos agentes / Copilot: AGENTS.md, .github/copilot-instructions.md e PRIME_AGENT_EXECUTION_AND_PRESERVATION_POLICY.md agora estão em main via merge da #235. .github/copilot-instructions.md é arquivo de instruções para quando Copilot é usado; não comprova que Copilot esteja executando a lane manual/automatic-run.
8. Lane manual / automatic-run: o branch feat/manual-learning-machine-dashboard-button tinha head observado d686a85555ab8238098c3615d89cb124d2ad7841, com commits ffca0c6174a207fc01c0e7ee41da0d49b6a45398, 8d7b801cbe12deb5cb26e25a5174b0233a7331f9 e d686a85555ab8238098c3615d89cb124d2ad7841 registrados pela API sob author/committer alexmelloenglish-gif. Metadado de commit não identifica qual agente/ferramenta realizou a operação. Identidade técnica do agente = UNCONFIRMED; titularidade = NOT_USER_OWNED, conforme declaração do proprietário; participação do GitHub Copilot = NOT_ESTABLISHED. Esta lane não foi modificada pela reconciliação das PRs.

### Próxima execução e limites

- Fila ainda aberta: #228, #178, #169, #111, #110, #109 e #108. Próxima unidade: concluir a reconciliação funcional #178/#169 e registrar o destino de cada arquivo exclusivo; depois fechar a família Issue #58 (#108–#111) com decisão por PR. #228 depende da disposição de #169.
- Não abrir features novas. Não editar a lane manual/automatic-run em paralelo.
- PIPELINE_AUTOMATION_FROZEN=true permanece. Não houve Production/Neon/Firestore write, migration, learner-data write, trigger, retry, ingestion ou unfreeze nesta reconciliação.

## Addendum — read-back da execução observada no aplicativo móvel (2026-12-28, 17:18–17:26 UTC)

Este bloco registra apenas alterações confirmadas por estado remoto do GitHub, compare, commits, comentários e refs. A atividade visual no cliente não é, isoladamente, prova de conclusão. Author/committer alexmelloenglish-gif identifica a conta gravada no GitHub, não identifica qual agente, dispositivo ou ferramenta a operou.

### Operações confirmadas

1. **PR #178 — integrada.** Fechada como merged em 2026-12-28 17:23:29 UTC. Merge commit e novo main: e1293eb3ab8ae85fe259e955d67ac105876d60c7. O commit registra 7 arquivos e consolida estado mixed, distinção de campos históricos versus relatórios Neon publicados e guarda de proveniência que só aceita projeção de Portfolio vinculada a relatório publicado. Não permanece na fila aberta.
2. **PR #169 — escopo reduzido e preservação do original.** Comentário de disposição publicado às 17:24:45 UTC; branch original 090f8e514d50060b9755dec4f490491fdd68e127 preservada em archive/pr169-pre-selective-recovery-2026-12-28. Branch ativa arch/remove-firebase-admin-v2 tem head da7564849cb3360663ef6c503fecbd3508dde52b; compare com main e1293eb3ab8ae85fe259e955d67ac105876d60c7 = 1 ahead / 0 behind, um arquivo alterado. Escopo atual: correção da lista Teacher Students para diferenciar current/mixed/historical/unavailable, contagem de relatórios históricos versus publicados no Neon e linguagem que não presume que um pacote antigo seja estado atual. PR permanece OPEN; CI do exact head ainda é gate de merge.
3. **PR #108 — branch histórica arquivada e branch ativa sincronizada seletivamente.** Head original 06bd1f39ff0b7e9213c93af4e87452b6d81ac8e4 preservado em archive/pr108-pre-current-main-recovery-2026-12-28. Branch ativa chore/issue-58-prime-engine-closure foi reconstruída sobre main e1293eb3ab8ae85fe259e955d67ac105876d60c7; compare = 1 ahead / 0 behind. Novo head 5f6247a30f5bf7e39a70f659849cce58fb6ca461, com seis arquivos de implementação: health endpoint de providers protegido por token; autorização de learner no check-in Gustavo; continuação canônica validando Teacher Authority persistida por ValidationTask; persistência de authorityStatus no manifest; export de ProviderId e módulo provider-health. PR permanece OPEN / DRAFT; não foi mergeada. Exact-head CI ainda deve ser verificado. O corpo descritivo da PR ainda contém SHAs/divergência históricos e precisa ser atualizado antes da conclusão.
4. **PR #170 — não integrar.** Fechada sem merge às 17:18:31 UTC, com comentário de disposição DO NOT INTEGRATE (superseded); branch original preservada em archive/pr170-superseded-by-current-dashboard-state-2026-12-28. O comentário de disposição foi publicado pela conta GitHub alexmelloenglish-gif; isso não prova quem operou a credencial.
5. **PR #17 versus #170.** #17 é histórica e já estava MERGED desde 2026-09-12 (merge 841a190edf4a1a6d35c2564c06ffc3100ebbe2a2). A PR fechada como superseded em 28/12 é #170, não #17.
6. **PR #256 — registro documental em revisão, não incorporado à main.** Branch docs/ops-live-reconciliation-2026-12-28, head 0a0fec281b45a3bce11947a031242b74f6bcd4e9, dois commits, cinco arquivos documentais. Compare com main após #178: 2 commits ahead / 1 behind; a divergência é a integração posterior de #178. Exact-head GitHub Actions observados: Golden Runtime Witness, Coordination Runtime Witness e Student Dashboard Contract = 3/3 SUCCESS. Vercel Preview ainda aparecia BUILDING/PENDING. Codex review foi concluída com findings e unresolved findings; portanto, a PR não está pronta para merge. Este adendo será validado por nova revisão e read-back.
7. **Comentários/integrações automáticas.** Os comentários Vercel nas PRs #108 e #169 tiveram updated_at em 17:25:58 e 17:24:37 UTC, respectivamente. A PR #256 recebeu comentário Vercel às 17:22:57 UTC e comentário de resumo de Codex às 17:23:09, atualizado às 17:25:53 UTC, indicando findings não resolvidos. Esses eventos são atividade dos bots correspondentes, não comentários manuais desta sessão.
8. **Identidade da execução.** Os commits e comentários citados mostram a conta GitHub alexmelloenglish-gif; a API consultada não identifica se a operação veio de ChatGPT Work, Copilot, Codex, outro agente, aplicativo móvel ou credencial manual. Não atribuir execução ao Copilot apenas pela existência de .github/copilot-instructions.md.

### Estado após o read-back

- Main confirmado no SHA e1293eb3ab8ae85fe259e955d67ac105876d60c7 (merge de #178).
- Fila das 17: nove PRs integradas antes deste addendum mais #178 = 10/17 integradas; #170 = 1/17 DO NOT INTEGRATE; permanecem 6/17 abertas: #228, #169, #111, #110, #109 e #108. (A #256 é uma PR documental auxiliar e não pertence à fila das 17.)
- #169 e #108 têm branches ativas seletivamente sincronizadas e branches originais preservadas. #109–#111 ainda não têm archive confirmado neste read-back.
- Nenhuma operação de Production/Neon/Firestore, migração, escrita de learner, trigger, retry, ingestão ou alteração de PIPELINE_AUTOMATION_FROZEN é autorizada ou declarada por este addendum.

## Recuperação seletiva #108 / #169 — read-back 2026-12-28

- Main verificado: `e1293eb3ab8ae85fe259e955d67ac105876d60c7`.
- PR #108: branch ativa `chore/issue-58-prime-engine-closure`, HEAD `5f6247a30f5bf7e39a70f659849cce58fb6ca461`, 1 commit ahead / 0 behind, 6 arquivos (241 adições / 13 remoções). HEAD original `06bd1f39ff0b7e9213c93af4e87452b6d81ac8e4` preservado em `archive/pr108-pre-current-main-recovery-2026-12-28`.
- PR #108 CI exato: 5/5 checks SUCCESS (Student Dashboard Contract, Golden Runtime Witness, Coordination Runtime Witness, Vercel Preview Comments, validação Dependabot). Isso não equivale a deploy: Vercel falhou a implantação Preview por limite `api-deployments-free-per-day` (>100 deploys/24h). PR permanece OPEN / DRAFT / UNMERGED, sem review formal.
- PR #169: branch ativa `arch/remove-firebase-admin-v2`, HEAD `da7564849cb3360663ef6c503fecbd3508dde52b`, 1 commit ahead / 0 behind, 1 arquivo (10 adições / 10 remoções). HEAD original `090f8e514d50060b9755dec4f490491fdd68e127` preservado em `archive/pr169-pre-selective-recovery-2026-12-28`.
- PR #169 CI exato: 5/5 checks SUCCESS. Último comentário Vercel disponível neste read-back ainda mostrava Building; deploy/Preview servido não confirmado. PR permanece OPEN / UNMERGED, sem review formal.
- Decisão corrente: #169 permanece candidata a INTEGRATE seletivo após confirmação do Preview e review; #108 permanece em validação, sem decisão de merge, pois gates de aceitação operacional continuam NOT VERIFIED.
- As descrições das duas PRs foram atualizadas para refletir HEAD, escopo seletivo, checks e limites reais de deployment. Nenhuma PR foi mesclada.
- Fila original das 17: 10/17 INTEGRATE já integradas (#178 elevou o total), 1/17 DO NOT INTEGRATE (#170), 6/17 ainda abertas (#228, #169, #111, #110, #109, #108). PR #256 é documentação auxiliar e não entra nessa contagem.
- Nenhuma ação em Production/Neon/Firestore, migration, learner write, trigger, retry, ingestão ou alteração de `PIPELINE_AUTOMATION_FROZEN` foi executada.


## Recuperação seletiva Issue #58 — #109 / #110 / #111 — 2026-12-28

- Main de referência: `e1293eb3ab8ae85fe259e955d67ac105876d60c7`.
- **#110 = camada de implementação:** Teacher Authority persistida e vinculada a payload hash/reviewer; continuação pós-aprovação da Shared Learning Machine; retry API com contrato explícito; boundary G6 fail-closed; health de Meet/providers; documentação operacional. HEAD `c7b2355702fce7d37026dad7c80bf4484afd8f32`. Checks exatos: 4/4 SUCCESS, inclusive workflow Dependency Security Audit. O sucesso desse workflow comprova geração do relatório, não ausência de advisories.
- **#111 = camada complementar de regressão/witness e governança de dependências:** specs para retry legado/compartilhado, GL-003/Teacher Authority, isolamento G6 e providers; PostgreSQL descartável; audit `npm run audit:prime-engine`; ledger/specs. HEAD `1d331ea9db3d14790575ec95df74bffaedadd63a`. Checks: 3 funcionais SUCCESS; `audit-production-dependencies` FAILURE com 27 advisories de produção (3 critical, 13 high, 10 moderate, 1 low). Nenhuma dependência foi atualizada nem vulnerabilidade declarada corrigida.
- #110 e #111 partem do baseline histórico `c7b63aad7f16b506d5856791dd2a83ce840ece46` e estão 502 commits atrás do main atual. Portanto, não fazer merge integral nem confundir CI verde histórico com compatibilidade atual. Recuperar implementação de #110 seletivamente sobre main atual e trazer a cobertura #111 junto, ajustada ao código efetivamente recuperado.
- **#109 = camada histórica parcialmente sobreposta:** fechada sem merge; HEAD original `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f` preservado em `archive/pr109-superseded-by-pr111-2026-12-28`. Nove caminhos sobrepõem arquivos de #111; cinco são exclusivos de #109 e permanecem preservados para reconciliação, não descarte: `.github/workflows/prime-dependency-audit.yml`, `scripts/prime-dependency-audit.mjs`, `scripts/providers-health-self-test.mjs`, `scripts/providers-health-witness.ts`, `scripts/student-isolation-witness.ts`. #111 tem substitutos de propósito semelhante em novos caminhos, mas equivalência completa de assertions/artifacts ainda não foi provada. Decisão: não integrar #109 como um todo; transferir qualquer cobertura exclusiva ainda não atendida para o pacote combinado #110/#111.
- Estoque original de 17 após fechar #109: **10 INTEGRATE já integradas**, **2 DO NOT INTEGRATE como PR inteira** (#170 e #109), **5 ainda abertas** (#228, #169, #111, #110, #108). A decisão de #109 não autoriza apagar sua branch arquivada nem seus cinco ativos exclusivos.
- Nenhum merge foi realizado em #109/#110/#111. Nenhuma ação em Production/Neon/Firestore, migration, learner write, trigger, retry, ingestão ou alteração de `PIPELINE_AUTOMATION_FROZEN` foi executada.
- Próxima execução: recuperação seletiva conjunta #110 + #111 sobre main atual; importar e comparar os cinco ativos exclusivos de #109 contra os substitutos antes de encerrar sua reconciliação. Não criar nova PR de recuperação antes de reconciliar o estoque existente.


## Correção de estado #109 — 2026-12-28 17:43 UTC

A PR #109 foi reaberta após a identificação de três ativos de teste/witness parcialmente exclusivos. A classificação anterior como fechada/DO NOT INTEGRATE estava prematura. Estado atual: **OPEN / UNMERGED / RECOVERY INCOMPLETE**; HEAD original `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f` preservado em `archive/pr109-superseded-by-pr111-2026-12-28`.

- Os dois ativos de auditoria de dependências (#109 workflow + script) são funcionalmente superados por #111: workflow #111 verifica checkout SHA exato, agenda execução e publica JSON+Markdown; script #111 registra commit/exit code e gera relatório legível e estruturado. A auditoria histórica continua reportando 27 advisories; nenhuma correção de vulnerabilidade é afirmada.
- `scripts/providers-health-self-test.mjs`: cobertura adicional pendente para escopo Meet read-only, separação de scopes do login, proteção de API key, provider skip/failure e persistência de falha na pipeline.
- `scripts/providers-health-witness.ts`: cobertura adicional pendente para artifact próprio, generationStatus e provenance das tentativas.
- `scripts/student-isolation-witness.ts`: cobertura adicional pendente para teacher OTHER_AUTHORIZED, seleção ambígua, relação guardian revogada e assertions de dashboard/rotas.
- Os três últimos arquivos ainda não foram portados nem equivalência integral provada. Não encerrar #109 nem descartar a branch até isso ocorrer.
- **Fila corrigida:** 10/17 INTEGRATE já integradas; 1/17 DO NOT INTEGRATE fechada (#170); 6/17 ainda abertas (#228, #169, #111, #110, #109, #108). Total 17.
- Próxima ação: recuperar seletivamente os três conjuntos de assertions/witness para a implementação reconciliada de #110/#111 sobre main atual; executar CI no HEAD resultante e só então reclassificar #109. Nenhuma ação Production/Neon/Firestore, migration, learner write, retry, trigger, ingestão, deployment ou alteração de `PIPELINE_AUTOMATION_FROZEN` foi executada.


## Estudo técnico completo — reconciliação #109 / #110 / #111 — 2026-12-28

### Estado real do main versus os três ramos históricos

Main de referência: `e1293eb3ab8ae85fe259e955d67ac105876d60c7`. A comparação GitHub mostra #109 (25 commits à frente / 502 atrás), #110 (38 à frente / 502 atrás) e #111 (29 à frente / 502 atrás), com merge-base histórico `c7b63aad7f16b506d5856791dd2a83ce840ece46`. Merge integral de qualquer um é inadequado.

Main já contém versões próprias de `lib/learner-account-resolution.ts`, `lib/learning-machine/canonical-continuation.ts`, `lib/meet-attendance-collector.ts`, `lib/pipeline-freeze.ts`, `app/api/admin/pipeline/retry/route.ts`, `scripts/golden-runtime-witness.ts` e `scripts/pipeline-retry-state-witness.ts`. Esses caminhos devem ser reconciliados por diff funcional, não copiados por cima.

Ativos novos de #110 ainda ausentes do main no read-back: `lib/teacher-authority-decision.ts`, `lib/dashboard-access-boundary.ts`, `app/api/admin/meet-healthcheck/route.ts`, `scripts/dashboard-access-boundary-self-test.mjs` e `scripts/g6-account-learner-authorization-witness.ts`, além de modificações nos arquivos existentes. Ativos novos de #111 ausentes: workflow `prime-engine-dependencies.yml`, `scripts/audit-prime-engine.mjs` e as suítes em `tests/auth`, `tests/integration` e `tests/pipeline`. Os cinco caminhos exclusivos de #109 continuam ausentes: workflow e script de audit antigos, self-test e witness de provider, witness de isolamento.

### Evidência recuperada e lida — #109

Artifacts do workflow 42167415975 foram baixados e seus JSONs foram lidos/parsing com sucesso:
- Golden Runtime Witness PASS.
- Pipeline Retry State Witness PASS: retry legado FAILED → attempt 2; shared retry concorrente preserva a mesma PipelineRun e uma única claim; COMPLETED/PROCESSING são duplicados; Transcript órfão preserva identidade.
- Provider Fallback Witness PASS: Gemini 503 → OpenAI mock 200; esgotamento de provider produz `all_providers_failed`; nenhuma chamada externa.
- Student Isolation Witness PASS em seis cenários: self learner; bloqueio cross-learner; responsável autorizado; responsável com vínculo revogado bloqueado; professor explicitamente autorizado; seleção obrigatória quando professor possui múltiplos learners. Sessões e identidades eram sintéticas; não houve OAuth real ou Production.

Esses seis cenários de isolamento são cobertura útil que não pode desaparecer. A #111 cobre self, cross-learner, responsável autorizado/negado e ausência de relação, mas não reproduz o caso de vínculo revogado nem a ambiguidade de professor. A #109 também preserva verificações estáticas que faltam na #111: persistência de `ModelGenerationFailed`/`MODEL_PROVIDER_FAILED` e detalhe das tentativas; Meet read-only scope `meetings.space.readonly`; códigos de escopo/organizador ausente; falha fail-closed do collector. Esses asserts devem ser transportados/adaptados, não manter um segundo workflow duplicado sem necessidade.

### Evidência recuperada e lida — #110

Artifacts do workflow 42167503609 confirmam execução sintética completa: serviço `shared_teacher_authority_decision_service`, role persistida verificada, reviewer estudante rejeitado, evento de decisão durável, G2/G3/G4/G5 verificados, Class Report publicado, Portfolio/Learning Intelligence projections VERIFIED, PipelineRun `completed`, manifesto final presente e replay idempotente sem aumentar contagens. Limite explícito: `authenticatedTeacherSession=false`; a fixture não prova sessão Google de professor em browser nem requests HTTP autenticadas.

Defeitos/gates encontrados:
1. A rota de retry da #110 não verifica `PIPELINE_AUTOMATION_FROZEN`; a rota de main verifica. Recuperar o classificador 400/401/403/404/409/502/500 sem remover nem enfraquecer o freeze guard do main.
2. O artefato `g6-account-learner-authorization-witness.json` da #110 foi baixado do run 42167503609 e falha `JSON.parse`: o script grava `JSON.stringify(...) + '\\n'`, acrescentando os dois caracteres literais `\\n` depois do objeto. O workflow passou porque executou o script, mas não fez parse/read-back do arquivo G6. Corrigir para newline real e adicionar validação explícita do artefato.
3. Três review threads Codex continuam não resolvidas no HEAD #110: (a) G5 VERIFIED seguido de falha de publicação deixa o run em `failed/communication_projection`, mas a UI esconde o formulário G5 e não expõe botão de retry da finalização; (b) `Stored shared-run identity no longer matches the preserved transcript` não corresponde aos substrings do classificador e cai em 500, não 409; (c) JSON G6 inválido, confirmado pelo artifact. A função de finalização suporta o estado failed/resumePoint, mas o caminho de recuperação não está apresentado na UI quando G5 já é VERIFIED.
4. A pré-checagem G2–G5 usa `Promise.all` de três leituras antes do bloco try/catch da finalização. Uma rejeição de leitura propaga erro antes da claim e da captura de falha. São leituras, portanto não representam escrita parcial; porém, combinadas com a ausência de ação de retry quando G5 já está VERIFIED, podem deixar o operador sem caminho de retomada visível.
5. `checkMeetAttendanceProviderHealth` consulta `/conferenceRecords?pageSize=1` no Google Meet. Obtém token pelo `getMeetAccessToken`, que pode renovar token salvo e atualizar o registro de conta se expirado. Não altera presença/learner, mas o GET de saúde não é estritamente sem efeito: pode renovar credencial OAuth. A rota nova exige sessão admin e retorna 503 em falha; ainda falta teste específico da rota/limite temporal da chamada.
6. A #110 teve 4/4 checks SUCCESS, inclusive Dependency Security Audit. Esse status demonstra que o relatório foi gerado; não demonstra zero advisory nem correção das vulnerabilidades.

### Evidência recuperada e lida — #111

No HEAD `1d331ea9...`, Golden Runtime Witness, Student Dashboard Contract e Coordination Runtime Witness passaram; a suíte `test:prime-engine` foi executada dentro do workflow. O artifact mostra Golden Runtime Witness e Pipeline Retry State Witness PASS. O artefato G6 dedicado da #110 não é criado por #111.

As suítes novas são úteis, mas seus limites são:
- `tests/auth/student-isolation.spec.ts`: banco descartável + fixtures sintéticas; testes de resolver e asserts textuais sobre guards do dashboard/audio/vocabulary/retry/machine; não executa browser/login Google nem endpoints HTTP autenticados. A montagem usa `Promise.all` para criar quatro usuários e só preenche `fixtureUserIds` depois que todos resolvem. Se uma criação falhar, as outras não são canceladas; a limpeza pode não conhecer os IDs parcialmente criados. O banco é descartável no CI, então o risco é higiene/flakiness do teste, não vazamento para Production. Trocar por criação rastreável/limpeza incremental ou `Promise.allSettled`.
- `tests/integration/providers-health.spec.ts`: mocka `globalThis.fetch`, testa Gemini→OpenAI e falha dos quatro providers, restaura env/fetch em `finally`, e faz asserts textuais de auth/status para Gemini e cron Meet. Não é healthcheck real Google nem prova o novo endpoint admin Meet da #110.
- `tests/pipeline/retry-legacy.spec.ts` e `retry-shared.spec.ts`: contratos/regex de implementação somados ao runtime witness de PostgreSQL descartável. Não substituem o witness comportamental; devem ser mantidos juntos.
- `gl003-teacher-authority.spec.ts`: parte dos asserts é baseada em regex sobre witness/continuation; não prova sessão Google autenticada. O runtime finalizador da #110 deve ser incluído no witness executável combinado.
- A auditoria exata de produção no commit #111 terminou com npm exit 1 e artifact de relatório gerado: 27 advisories (3 critical, 13 high, 10 moderate, 1 low). Não houve atualização de dependências nesse ramo.

### Auditoria de dependências: distinção entre baseline histórico e main atual

O relatório 27/3/13/10/1 é do lockfile antigo no baseline `c7b63aad...`, não uma medição do main de 28/12. Main atual apresenta versões diferentes para algumas dependências afetadas no relatório histórico: Next 15.5.29; next-auth 4.24.15; @vercel/oidc 4.0.8; sharp 0.35.5; postcss 8.5.23; firebase-admin 14.7.0. Isso indica que houve evolução do lockfile, mas **não** substitui `npm audit` no main atual. Não afirmar que os 27 permanecem no main nem que foram todos corrigidos sem auditoria nova no SHA atual.

### Decisão de recuperação integrada

- #110: **INTEGRATE seletivamente**, como fonte de implementação Teacher Authority / finalização / health route / retry contract / dashboard boundary, preservando o freeze guard e incorporando as correções de revisão antes da aceitação.
- #111: **INTEGRATE seletivamente** como suite de regressão, especificações e gate de dependências, adaptada ao código realmente recuperado de #110 e atual main.
- #109: **DO NOT INTEGRATE como PR inteira**, mas recuperar obrigatoriamente o conteúdo exclusivo: revogação/ambiguidade nos seis casos de G6, asserts de segurança Meet/provider e evidência de fallback. Workflow/script de audit duplicado deve ser consolidado em um único gate, não copiado em paralelo.
- Não houve merge, write em Neon/Firestore/Production, retry de learner, execução de healthcheck real, migration, token refresh real ou alteração do freeze nesta auditoria.

### Tentativas de execução interrompidas / promises

Uma busca do conector que tentou ler dezenas de arquivos em paralelo foi interrompida pelo limite interno de chamadas por execução; nenhum write foi realizado nessa chamada. A leitura foi retomada em lotes menores e os arquivos/artifacts acima foram recuperados. Não encontrei nos workflows #109–#111 um log de Promise abortada como falha de CI. As questões de Promise confirmadas no código são o `Promise.all` de criação de fixtures em #111 e o `Promise.all` de pré-leituras G2–G5 em #110, com os limites descritos acima.

### Fila original das 17 após a reconciliação de #109

10 integradas; 2 decisões DO NOT INTEGRATE como PR inteira (#170 e #109); 5 abertas (#228, #169, #111, #110, #108). #110/#111 seguem abertas e são o próximo pacote de recuperação seletiva; PR #256 é documentação auxiliar, fora das 17.


## Recuperação seletiva #110 sobre main atual — 2026-12-28 17:48 UTC

- A branch da PR #110 foi reancorada sobre a main atual `e1293eb3ab8ae85fe259e955d67ac105876d60c7`, substituindo a base histórica obsoleta. O HEAD original `c7b2355702fce7d37026dad7c80bf4484afd8f32` continua preservado em `archive/pr110-original-2026-12-28`.
- Novo HEAD candidato: `b8f57c260b66a5d9ea8964f982731fcc5cb89e1d`; 1 commit ahead / 0 behind; 3 arquivos, +239/-22. PR #110 continua OPEN / UNMERGED.
- Implementado: `lib/teacher-authority-decision.ts` com revalidação do papel do revisor no banco, hash do payload exato, transição atômica pending→approved/rejected, replay idempotente e evento durável `TeacherAuthorityDecisionRecorded`.
- A página de ValidationTask usa esse serviço para decisões de autoridade canônica. Depois de G5 VERIFIED, somente uma task canônica já aprovada pode invocar `executeCanonicalContinuation` do main atual, que valida a autoridade persistida, canonicaliza, verifica read-back, projeta Portfolio/Learning Intelligence e persiste o manifesto final.
- A rota HTTP de retry agora valida JSON/body e retorna códigos HTTP distintos para malformed request, not found, conflict, provider failure e erro interno. O guard `PIPELINE_AUTOMATION_FROZEN` existente permanece antes da execução e não foi removido ou alterado.
- Validação exata do novo HEAD: GitHub reportou apenas `Vercel Preview Comments` e `.github/dependabot.yml` SUCCESS. Ainda não há resultados Golden Runtime Witness, Coordination Runtime Witness, Student Dashboard Contract, TypeScript/build ou testes para este SHA. **Não merge-ready.**
- Nenhuma execução de retry, gravação de dados de alunos, migration, trigger, ingestão, operação Production/Neon/Firestore, deployment ou alteração do freeze foi realizada.
- Próximo passo: obter CI/runtime witnesses no novo HEAD; corrigir falhas se surgirem. Depois, portar os witnesses de #109 e a camada de testes da #111 contra esta implementação atual, sem substituir a main.


## Correção de evidência — #110 HEAD b8f57c2 / read-back final — 2026-12-28 17:50 UTC

Este registro **corrige/complementa** a seção anterior de recuperação #110. A branch mudou e os checks terminaram; não se deve repetir o estado pendente de CI descrito no checkpoint 17:48.

### Estado exato atual
- #110 HEAD: `b8f57c260b66a5d9ea8964f982731fcc5cb89e1d`; base/main `e1293eb3ab8ae85fe259e955d67ac105876d60c7`; 1 commit ahead / 0 behind; 3 arquivos (+239/-22): rota retry, página ValidationTask e `lib/teacher-authority-decision.ts`.
- Checks atuais no SHA exato: **5/5 SUCCESS** — Golden Runtime Witness, Coordination Runtime Witness, Student Dashboard Contract, Vercel Preview Comments e Dependabot config.
- Isso não torna #110 merge-ready: os witnesses verdes não exercitam a ação de servidor que foi alterada no commit.

### Falha funcional da nova chamada Teacher Authority → canonical continuation

O novo `app/dashboard/admin/intelligence/validation/[taskId]/page.tsx` carrega uma `ValidationTask` aprovada e chama `executeCanonicalContinuation`, passando `task.id` no campo `reviewTaskId`.

No `main` atual, `executeCanonicalContinuation` chama `assertPersistedPublicationAuthority`, que procura `prisma.reviewTask.findUnique({id: reviewTaskId})` e exige evento `PublicationReviewApproved`. O novo serviço `recordTeacherAuthorityDecision` persiste uma `ValidationTask` e evento `TeacherAuthorityDecisionRecorded`. O contrato de leitura e o contrato de gravação não coincidem. A chamada com o ID da ValidationTask falha na revalidação de autoridade antes da continuação; o ID não pode ser tratado como ReviewTask. A correção precisa aceitar explicitamente ValidationTask + evento + hash + reviewer, mantendo o caminho ReviewTask legado separado.

### Falha independente: callback de publicação ausente

O novo G5 action chama `executeCanonicalContinuation` **sem** `communicationProjection`. A assinatura torna esse callback opcional; a implementação só executa a etapa quando callback existe, mas persiste manifesto `completed` e checkpoint `completed` depois mesmo quando ela foi ignorada. Assim, mesmo após corrigir o mismatch de autoridade, essa chamada pode declarar a Machine concluída sem publicar o Class Report/Portfolio communication projection. Deve ser exigido um callback válido; o status completed só pode ser persistido depois da publicação e read-back `published/proven`. Ausência/falha do callback deve manter estado recuperável, nunca sucesso falso.

### Evidência concreta do novo Golden Runtime Witness — artifact 18073572289

O artifact do run exato `52351076590` foi baixado e seu JSON lido:
- Golden Runtime Witness PASS; G2/G3/G4/G5 read-back/projections estão PASS/VERIFIED.
- PipelineRun permanece `awaiting_teacher_authority`, `resumePoint=awaiting_teacher_authority`, `authorityStatus=non_authoritative`, `completedAt=null`, `finalManifestPresent=false`.
- Class Report permanece `draft`; `legacyPublicationCount=0`.
- `authenticatedTeacherSession=false`; provider é mock/in-process, sem chamada externa.
- O script `scripts/golden-runtime-witness.ts` faz update direto da ValidationTask para approved e executa G2–G5; **não chama** `recordTeacherAuthorityDecision` e **não chama** a ação `executeCanonicalContinuation` da UI. Portanto os cinco checks verdes não validam o serviço adicionado nem a nova ponte UI → continuação → publicação.

### Itens ainda pendentes no HEAD seletivo
- O classificador retry continua sem o texto exato `Stored shared-run identity no longer matches the preserved transcript`; os padrões atuais incluem `normalized identity`, mas não `shared-run identity`. Essa divergência permanece classificada como 500, não 409.
- `scripts/g6-account-learner-authorization-witness.ts` não foi portado para a branch seletiva #110; permanece só no snapshot da branch original arquivada. A versão antiga grava JSON acrescido dos caracteres literais `\\n` e seu artifact falha `JSON.parse`. Portar a testemunha com newline real e teste de parse/read-back.
- Os três Codex review threads históricos seguem não resolvidos/outdated; não foram marcados resolved. A nova implementação não fecha esses achados.
- A UI não oferece uma ação de retomada dedicada quando G5 já está VERIFIED e a etapa de comunicação falha; a seção existente mostra estado G5 verificado, mas não um botão para repetir a publicação.

### Promises e execução parcial
- `executeCanonicalContinuation` usa `Promise.all` para projetar Portfolio e Learning Intelligence em duas operações distintas. `Promise.all` não cancela a operação irmã quando uma rejeita; uma projeção pode ter persistido enquanto a outra falha. As funções são idempotentes por projectionKey e a retomada a partir de `canonical_projections` pode reler/reexecutar, mas o witness precisa provar explicitamente: falha de uma projeção, estado persistido de ambas, retry e conclusão sem duplicar.
- `recordTeacherAuthorityDecision` usa `Promise.all` apenas para ler reviewer + ValidationTask dentro de uma transação antes do update; não é o mesmo risco de duas escritas independentes.
- `tests/auth/student-isolation.spec.ts` ainda cria usuários sintéticos com `Promise.all` e só atribui IDs de cleanup depois de todas as promessas resolverem. Se uma falha, outras podem concluir sem os IDs entrarem no cleanup; ambiente é Postgres descartável do CI, não Production. Recomenda-se criação rastreável/cleanup incremental ou `Promise.allSettled`.
- Não há log nos workflows #109–#111 de uma Promise abortada como falha de CI; esses pontos são riscos de concorrência/recuperabilidade identificados no código, não incidentes já observados em Production.

### Estoque e decisão corrigidos
- A contagem anterior que classificou #109 como encerrada deve ser lida como avaliação de **não integrar a PR inteira**, não como estado remoto fechado. O GitHub confirma #109 **OPEN**, aguardando port dos três assets de teste/witness exclusivos. Não fechá-la enquanto essa recuperação não estiver concluída.
- Fila atual das 17: **10 integradas**, **1 DO NOT INTEGRATE já fechada sem merge (#170)** e **6 abertas (#228, #169, #111, #110, #109, #108)**. #109 fica aberta para rastrear recuperação dos assets; #256 continua fora das 17.
- Decisão técnica: #110 permanece **INTEGRATE seletivamente / NOT MERGE-READY** até compatibilidade ValidationTask/evento, callback de comunicação, recuperação após falha G5, classificador 409, testemunha G6 válida e runtime witness da finalização real. #111 continua sendo a camada de regressão/dependency gate, com cobertura #109 exclusiva preservada/portada.
- Um comentário técnico detalhado foi registrado na conversa da PR #110 (GitHub comment ID `8159116173`) para que o agente que trabalha na branch possa corrigir os dois contratos e os gates adicionais.
- Nenhuma alteração em Production, Neon, Firestore, learner state, migrations, retries, triggers, ingestion, deployment ou `PIPELINE_AUTOMATION_FROZEN`; nenhum merge foi executado.


## Read-back técnico final — recuperação Issue #58 (#109 / #110 / #111) — 2026-12-28

### Estado remoto no último checkpoint

- Main: `e1293eb3ab8ae85fe259e955d67ac105876d60c7`.
- #110 HEAD: `ef6505a8842db7a1e05a0adf589e73fadf15ad6f`; 4 commits ahead / 0 behind; 16 arquivos alterados (+1.303 / -26). PR OPEN / unmerged.
- #109 OPEN / unmerged; cabeça histórica `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f` preservada em `archive/pr109-superseded-by-pr111-2026-12-28`.
- #111 OPEN / unmerged; cabeça histórica `1d331ea9db3d14790575ec95df74bffaedadd63a` preservada em `archive/pr111-original-2026-12-28`.
- PR #256 continua auxiliar de documentação e fora da fila original das 17.

### Recuperação comprovada de conteúdo #109 → #110

Os três arquivos de teste/witness antes exclusivos de #109 foram portados para a branch atual #110; os blobs foram comparados e são idênticos aos originais:
- `scripts/providers-health-self-test.mjs` — SHA `a8fdad292a55b71c771634169c84d0e92ec3800b`.
- `scripts/providers-health-witness.ts` — SHA `71a5de7e736e7450831e871df78b5da5af61cfca`.
- `scripts/student-isolation-witness.ts` — SHA `3b90da2f149b42c374597ad6e5096263efabf997`.

O witness G6 recuperado usa fixtures sintéticas em PostgreSQL descartável, cria usuários serialmente, rastreia IDs imediatamente e limpa em `finally`. Seus seis cenários: learner A→A autorizado; A→B negado; responsável autorizado; vínculo revogado negado; professor OTHER_AUTHORIZED; professor com múltiplos learners sem seleção explícita = NOT_OBSERVABLE. O provider witness usa fetch interceptado; prova Gemini 503 → OpenAI mock 200 e esgotamento com `all_providers_failed`; não contacta provider externo. O self-test também valida escopo Meet read-only, separação entre escopo OAuth do aluno e do organizador, ausência de exposição de API key, persistência `MODEL_PROVIDER_FAILED` e detalhes de tentativas.

Os dois ativos de auditoria históricos #109 (`prime-dependency-audit.yml` e `prime-dependency-audit.mjs`) foram considerados substituídos pelo gate mais completo de #111; não foram simplesmente esquecidos. A PR #109 fica aberta até a equivalência/transferência final dos três witnesses e revisão da descrição. Nenhum ativo original foi apagado.

### Correção da continuação Teacher Authority na #110

O commit `ef6505a...` substituiu a chamada anterior que passava o ID de uma `ValidationTask` como `reviewTaskId` para `executeCanonicalContinuation`. Agora a página chama `finalizeSharedLearningMachineAfterTeacherAuthority({ validationTaskId })`.

O finalizador novo:
1. exige uma ValidationTask canônica aprovada ligada a PipelineRun;
2. revalida reviewer teacher/admin no banco, `TeacherAuthorityDecisionRecorded`, payload hash e decisão aprovada;
3. exige G2 committed e G3/G4/G5 VERIFIED para o mesmo canonical record;
4. adquire claim condicional para a fase `communication_projection`;
5. chama `publishAfterReview` usando a autoridade de ValidationTask;
6. lê o Class Report de volta e exige `published/proven`;
7. só então persiste final manifest, status completed e `TeacherAuthorityDecisionConsumed`.

Isso corrige o mismatch ValidationTask/ReviewTask e repõe o callback/publicação de comunicação que a chamada anterior não fornecia.

### CI exato da #110 — HEAD ef6505a

- Student Dashboard Contract: **SUCCESS**.
- Coordination Runtime Witness: **SUCCESS**.
- Read-only production dependency audit: **SUCCESS**.
- Vercel Preview Comments: SUCCESS somente; não existe deployment Preview vinculado confirmado para esse commit.
- Golden Runtime Witness: **FAILURE** em `npm run test:prime-engine`, antes de materializar schema/migrations.

Causa reproduzida no log do job `161922112306` / run `52352101454`:
- quatro subtestes de `tests/auth/student-isolation.spec.ts` falham no before hook: `public.users` não existe, pois o workflow executa a suíte antes de `prisma db push`, migrations e `prisma generate`;
- teste 16 em `tests/pipeline/retry-shared.spec.ts` falha porque exige uma regex de texto-fonte `sharedRuns[0].normalizedRunIdentity, sharedOptions.normalizedRunIdentity` que não existe no witness atual; assertion obsoleta, não evidência de falha da lógica de retry;
- provider fallback/exhaustion (testes 5–7), GL-003 static specs (8–10), retry legado (11–13) e primeiros testes shared retry (14–15) passam;
- por causa do fail inicial, os passos posteriores de migrations, Golden runtime, retry PostgreSQL e student isolation witness não são executados.

A correção de workflow requerida é separar testes sem DB dos DB-backed ou mover `test:prime-engine` para depois do baseline/migrations/Prisma generate. Corrigir a assertion 16 para validar resultado/witness persistido, não um trecho interno de código que pode mudar.

### Auditoria de dependências atual versus histórica

Artifact atual da auditoria do SHA `ef6505a...`: `18073766569`. Foi baixado, descompactado e lido. `npm audit --omit=dev` contém `vulnerabilities: {}`, total **0 advisories de produção** em 268 dependências de produção (0 critical/high/moderate/low). O `npm ci` imprimiu 6 moderate advisories no install completo; isso não contradiz o relatório `--omit=dev`, mas também não autoriza dizer que todo o grafo de desenvolvimento está limpo.

O resultado histórico de #111 — 27 advisories (3 critical, 13 high, 10 moderate, 1 low) — é do lockfile/base histórico `c7b63aad...`, não deve ser repetido como achado do lockfile atual. Nenhuma versão de dependência foi alterada neste pacote e nenhuma remediação foi executada; a melhora observada deriva do grafo/lockfile atualizado na base atual.

### Pendências funcionais apesar da correção do finalizador

1. **Retomada visível após G5:** o formulário G5 só aparece enquanto `existingG5Projection.projectionStatus !== 'VERIFIED'`. Se comunicação falhar depois de G5 VERIFIED, o estado fica `failed/communication_projection`, mas, ao recarregar, a UI só mostra o resumo G5 VERIFIED e não oferece botão de retomada do finalizador.
2. **Claim stranded:** o finalizador devolve duplicate se o PipelineRun está `finalizing`. Se o processo morrer depois de adquirir claim e antes de manifestar ou cair no catch, o registro pode ficar preso nesse estado. Precisa lease/expiração/reentrada segura sem permitir dois finalizadores simultâneos.
3. **Retry HTTP 409:** o classificador ainda não reconhece a mensagem literal `Stored shared-run identity no longer matches the preserved transcript`; permanece risco de retornar 500 em vez de 409.
4. **G6 spec fixture:** `tests/auth/student-isolation.spec.ts` ainda cria quatro usuários via `Promise.all` e só grava os IDs de cleanup após todas as promessas resolverem. Corrigir para criação serial/rastreável ou `Promise.allSettled` com cleanup incremental. A testemunha standalone recuperada já tem abordagem serial segura.
5. **Wit­ness de finalização real:** os testes atuais não demonstram ainda o caminho de UI/server action completo usando `recordTeacherAuthorityDecision` + finalizador + publicação + Class Report read-back + manifesto, replay idempotente e falha de comunicação retomável.

### Promises e efeitos parciais

- O fail de G6 aconteceu porque o banco ainda não tinha schema, não por Promise abortada. A stack aponta explicitamente para `prisma.user.create` em `before()`.
- `Promise.all` de quatro criações no spec pode não cancelar as criações irmãs depois da primeira rejeição; como IDs só são guardados depois de resolução coletiva, há risco de fixture parcial sem cleanup conhecido. O DB é descartável no CI; não há evidência de vazamento em Production.
- O novo finalizador usa `Promise.all` apenas para três leituras G2/G3/G4/G5, não para writes. Se uma leitura falha, a etapa para antes da claim; não há write parcial nessa parte.
- A função histórica `executeCanonicalContinuation` usa projeções paralelas de Portfolio e Learning Intelligence; se uma gravação resolver e a outra rejeitar, `Promise.all` não cancela a primeira. As operações são idempotentes por projection identity, mas witness de falha parcial + retry/read-back deve ser exigido antes de confiar em reexecução. O novo finalizador específico não usa essa escrita paralela.
- Não foi encontrado no log de CI dos workflows #109–#111 incidente real de Promise abortada em Production; os pontos acima são riscos de concorrência/limpeza identificados no código.

### Decisão corrente e fila

- #110: **INTEGRATE seletivamente / NÃO MERGE-READY**. Finalizador corrigido e código útil preservado, mas Golden Runtime Witness falha por ordem incorreta da suíte + assertion stale; faltam CTA de retomada, recuperação de claim stranded, 409 correto e witness ponta a ponta.
- #111: **INTEGRATE seletivamente** como camada de regressão/spec/gate; manter aberto até compatibilizar cobertura com implementação e corrigir o workflow.
- #109: não integrar como PR inteira; seus três testes/witnesses exclusivos foram copiados para #110 com blobs idênticos; dois arquivos de audit são superseded pela #111. Manter aberto até read-back/CI provar cobertura equivalente e então fechar com disposição documentada.
- Estoque original de 17: **10 integradas**, **1 DO NOT INTEGRATE fechada (#170)**, **6 abertas (#228, #169, #111, #110, #109, #108)**. #256 é auxiliar e fica fora da fila.
- Nenhum merge, deploy, Production/Neon/Firestore write, migration, retry real de learner, trigger, ingestão ou alteração de `PIPELINE_AUTOMATION_FROZEN` foi realizado.


## 2026-12-28 — READ-BACK FINAL G6 / ISSUE #58 / PRs #109–#111 (fonte de estado mais recente)

Este bloco é o checkpoint operacional mais recente destes quatro documentos e **prevalece sobre qualquer snapshot anterior que cite #110 em `ef6505a`, `b8f57c2`, ou marque a testemunha G6 como pendente de port**. A atualização é documental e não declara G6 concluído.

### Estado remoto confirmado no GitHub

- PR #110: **OPEN / UNMERGED**, branch `ops/issue58-closure-checklist-execution-2026-11-06`, HEAD exato `380cc89e9ed6cf9fb6e7032b729d5c310e1c6941`. A PR informa 6 commits ahead / 0 behind no checkpoint atual; sua descrição ainda contém alguns campos históricos e não substitui este read-back.
- PR #109: **OPEN / UNMERGED**, HEAD original `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f`; ref original preservada em `archive/pr109-superseded-by-pr111-2026-12-28`.
- PR #111: **OPEN / UNMERGED**, HEAD original `1d331ea9db3d14790575ec95df74bffaedadd63a`; ref original preservada em `archive/pr111-original-2026-12-28`.
- PR #108: **OPEN / DRAFT / UNMERGED**, HEAD `5f6247a30f5bf7e39a70f659849cce58fb6ca461`.
- PR #169: **OPEN / UNMERGED**, HEAD `da7564849cb3360663ef6c503fecbd3508dde52b`.
- PR #178: **MERGED**, merge commit `e1293eb3ab8ae85fe259e955d67ac105876d60c7`.
- PR #228: **OPEN / DRAFT / UNMERGED**, HEAD `8d2bcfe3a650c01face470411776d7bbb1efffed`.
- Fila original de 17 PRs: **10 integradas** (#243, #235, #233, #232, #231, #229, #227, #223, #221, #178); **1 fechada sem merge / DO NOT INTEGRATE** (#170); **6 abertas** (#228, #169, #111, #110, #109, #108). PR #256 é documentação auxiliar e não entra nessa contagem.
- Main de referência para esta reconciliação: `e1293eb3ab8ae85fe259e955d67ac105876d60c7`. Não inferir SHA de Production a partir desse SHA Git.

### G6 — resultado exato, sem promoção indevida de status

**G6 segue OPEN / NOT COMPLETE / NOT ACCEPTED.** A implementação/testemunha parcial de autorização conta como recuperação de componentes, não como entrega G6 ponta a ponta.

No HEAD #110 `380cc89e9ed6cf9fb6e7032b729d5c310e1c6941`:
- Existe `scripts/g6-account-learner-authorization-witness.ts`, com fixture sintética em PostgreSQL descartável, cobrindo vínculo próprio autorizado, tentativa de acesso a outro learner negada e múltiplos vínculos sem seleção explícita como `NOT_OBSERVABLE / AMBIGUOUS_RELATION`; a escrita do artifact inclui newline real e leitura/parse de volta.
- O witness de isolamento recuperado cobre seis cenários: learner self; cross-learner denied; guardian autorizado; guardian revogado negado; teacher `OTHER_AUTHORIZED`; teacher com múltiplos learners sem seleção explícita.
- O teste estático/resolver G6 no Student Dashboard Contract passou no SHA exato; isso não comprova execução do witness PostgreSQL standalone nem a projeção consumida pelo dashboard.
- GitHub Actions no SHA exato `380cc89...`: Student Dashboard Contract **SUCCESS** (run `52352693590`); Coordination Runtime Witness **SUCCESS** (run `52352693709`); Dependency Audit Report **SUCCESS** (run `52352693488`); Golden Runtime Witness **FAILURE** (run `52352693370`).
- Job Golden `161924151015`: `npm run test:prime-engine` falhou com **10/16 testes PASS e 6/16 FAIL**. Quatro testes de isolamento falharam porque `public.users` não existia: a suíte DB-backed executa antes da criação do schema descartável. O teste 9 de Teacher Authority falhou por assertion incompatível com a forma atual do artefato/contrato. O teste 16 de retry compartilhado falhou por regex de código-fonte obsoleta. Os passos posteriores de baseline/migrations, Golden runtime, retry-state, provider, student-isolation e **G6 authorization witness foram SKIPPED**. Portanto, não houve resultado de execução G6 standalone nesse run.
- A correção de workflow ainda necessária é separar os testes sem DB dos DB-backed ou executar os DB-backed após baseline, migrations e Prisma generate; corrigir as assertions 9 e 16 por comportamento/artefato, não por regex frágil.
- A leitura de `app/dashboard/layout.tsx` no checkpoint anterior ainda mostrava lookup primário baseado em `activeUser.email` / `studentEmail`; o consumidor não foi demonstrado como migrado para a cadeia autorizada account → relation → `studentId` → `canonicalRecordId` → G5 VERIFIED projection → G6 consumer projection → render/read-back.
- Permanecem critérios de aceite: consumo real da relação autorizada sem fallback por e-mail; seleção explícita em relações múltiplas; preservação da linhagem/hash/version do G5; projeção G6 persistida/consumida e read-back/render; idempotência quando aplicável; testes de acesso A→A/A→B e guardian em rota autenticada; witness Gustavo-only quando autorizado; nenhuma reconstrução de autoridade por legado.
- **Conclusão G6:** componente de resolução + witness foram recuperados no branch candidato; o workflow ainda não executou o witness; o dashboard consumer projection não está comprovado. G6 permanece aberto e não merge-ready.

### Issue #58 — decisão de recuperação por PR

- **#110 — INTEGRATE seletivamente / NOT MERGE-READY.** É a camada de implementação atual (Teacher Authority persistida, finalizador após aprovação, retry API hardening, recuperação seletiva dos witnesses #109/#111 e G6 authorization witness). Não integrar a PR inteira enquanto Golden falhar. Pendências de aceite incluem ordem do workflow e assertions, CTA para retomar publicação quando G5 já está VERIFIED, recuperação segura de claim preso em `finalizing`, classificação HTTP 409 para `Stored shared-run identity no longer matches the preserved transcript`, e witness ponta a ponta da ação real Teacher Authority → finalizador → publicação → Class Report `published/proven` read-back → manifesto → replay idempotente → falha/recuperação.
- **#111 — INTEGRATE seletivamente / NOT MERGE-READY.** Camada complementar de regressão, witnesses e dependency governance. Não é substituta da implementação #110 e não deve ser mergeada integralmente a partir de sua base histórica. O audit histórico da #111 reportou 27 advisories (3 critical, 13 high, 10 moderate, 1 low) no lockfile/base daquela branch; isso não deve ser apresentado como resultado atual da main. Nenhuma atualização/remediação de dependências foi feita nesta entrega.
- **#109 — NÃO INTEGRAR COMO PR INTEIRA; manter OPEN até fechamento de proveniência/equivalência.** Dois ativos de auditoria foram considerados superseded pelo gate/report mais forte de #111. Os três assets exclusivos de teste/witness foram portados byte-idênticos para a branch #110 conforme comparação de blob: `scripts/providers-health-self-test.mjs` SHA `a8fdad292a55b71c771634169c84d0e92ec3800b`; `scripts/providers-health-witness.ts` SHA `71a5de7e736e7450831e871df78b5da5af61cfca`; `scripts/student-isolation-witness.ts` SHA `3b90da2f149b42c374597ad6e5096263efabf997`. A PR continua aberta até CI/read-back comprovar cobertura equivalente no branch atual e a descrição/disposição ser reconciliada.
- As branches históricas #109/#110/#111 permanecem preservadas; não executar merge/cherry-pick wholesale. Não encerrar #109 apenas porque a PR inteira foi classificada como não integrável.

### Segurança, não-ação e próxima execução

- Nenhum merge de #109/#110/#111, deploy, write Production/Neon/Firestore, learner-data mutation, migration de Production, retry real, trigger, ingestão, OAuth reauthorization ou mudança de `PIPELINE_AUTOMATION_FROZEN` foi executado nesta atualização.
- O PostgreSQL observado no job é serviço descartável do GitHub Actions. Não é Production.
- Próxima execução única: corrigir a ordem do workflow e os testes 9/16 na branch ativa #110; rodar o workflow completo no novo SHA; só então confirmar se o witness G6 executa. Em paralelo, não marcar G6 como aceito até implementar e provar o consumidor/dashboard projection e a cadeia de linhagem definida nos contratos G6. Atualizar novamente os quatro documentos e o corpo da PR #256 com o SHA e resultados exatos após cada avanço verificável.


## 2026-12-28 — READ-BACK DE EXECUÇÃO #110 / IMPLEMENTAÇÃO DO CONSUMIDOR G6 (checkpoint mais recente)

Este checkpoint **substitui os estados anteriores que descreviam #110 em `380cc89` como Golden FAIL e G6 consumer não implementado**. O resultado de falha anterior permanece no histórico como diagnóstico; não representa o estado do HEAD atual.

### Estado remoto exato

- PR #110: **OPEN / UNMERGED**, branch `ops/issue58-closure-checklist-execution-2026-11-06`, HEAD `f4dd68ca43a74f2e72e0a5ea2f35b2fa37b46fa5`.
- Base main: `e1293eb3ab8ae85fe259e955d67ac105876d60c7`; compare: **31 commits ahead / 0 behind**.
- Corpo da PR #110 atualizado com escopo, CI exato, G6 consumer, limites de aceitação e bloqueio Vercel.
- #109 permanece OPEN/UNMERGED na HEAD histórica `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f`; #111 permanece OPEN/UNMERGED na HEAD histórica `1d331ea9db3d14790575ec95df74bffaedadd63a`. Refs históricas preservadas.
- Fila original das 17 permanece: 10 integradas (#243, #235, #233, #232, #231, #229, #227, #223, #221, #178), 1 DO NOT INTEGRATE (#170), 6 abertas (#228, #169, #111, #110, #109, #108). PR #256 é auxiliar e não conta nas 17.

### CI no HEAD exato #110 — 4/4 SUCCESS

- Student Dashboard Contract: SUCCESS — run `52357130630`, inclui TypeScript gate, G6 authority gate e Next build.
- Golden Runtime Witness: SUCCESS — run `52357130528`.
- Coordination Runtime Witness: SUCCESS — run `52357130656`.
- Dependency Audit Report: SUCCESS — run `52357130637`.
- O Golden workflow executou com sucesso: guard do PostgreSQL descartável, baseline, migrations integradas, verificação de migrations, Prisma generate, `test:prime-engine`, Golden runtime, redaction, retry-state, provider fallback, student isolation, G6 account-to-learner e G6 dashboard consumer witness; artifact foi carregado.
- O erro antigo `public.users does not exist` foi corrigido ao executar a suíte DB-backed somente depois do schema/migrations. As assertions 9 e 16 foram corrigidas para verificar decisão/status e estado persistido, em vez de contratos/regex obsoletos. Os witnesses TS passaram a usar `tsx` para resolver aliases `@/*`.

### G6 — implementação entregue no código e witness sintético aprovado

Arquivos principais no branch #110:
- `lib/g6-dashboard-consumer.ts`: consumer read-only; account session → `AccountLearnerRelation` explícita → `studentId` → G5 VERIFIED → verificação de canonical/G3/hash → consumer hash determinístico.
- `components/dashboard/g6-learning-intelligence-view.tsx`: renderização da projeção, com lineage não visível no DOM.
- `app/dashboard/layout.tsx` e `app/dashboard/page.tsx`: contas com vínculo G6 não usam lookup por email; seleção explícita via `studentId`; pedido explícito não autorizado falha fechado.
- `scripts/g6-dashboard-consumer-self-test.mjs`: structural/privacy/read-only gate incluído no build.
- `scripts/g6-dashboard-consumer-witness.ts`: witness PostgreSQL descartável incluído no Golden Runtime Witness.

Resultado literal do artifact no run Golden `52357130528`:
- `G6 DASHBOARD CONSUMER WITNESS PASS`.
- Account → learner: `AUTHORIZED`.
- Verified G5 read: PASS; canonical + G3 lineage: PASS; G5 projection hash: PASS; G6 consumer hash gerado; deterministic replay: PASS.
- learnerEmail / accountContactEmail / guardianEmail: `NOT_OBSERVABLE`.
- Cross-learner: `ABSENT`; múltiplos vínculos sem seleção: `NOT_OBSERVABLE`.
- O witness também assertou duas opções explícitas de perfil quando existem dois vínculos.
- PostgreSQL usado exclusivamente no serviço descartável do GitHub Actions; somente fixtures sintéticas, removidas em `finally`; `productionTouched=false`; nenhum provider externo contactado.

### Limites de aceite G6 — não promover CI sintético a Production

- O consumer G6 é produzido deterministicamente em memória e é **read-only**; não foi criada tabela G6 nem migration. O consumer hash liga a conta/relação, CLR, G3 e G5.
- A implementação atual seleciona o **G5 VERIFIED mais recente** para o learner; agregação longitudinal de múltiplos G5 em uma timeline cumulativa ainda não foi demonstrada.
- Contas sem relação G6 continuam no caminho de compatibilidade legado já existente; isto não é cutover global. Para contas com relação G6, o dashboard usa o consumer G6 e não cai no lookup email-first.
- Nenhuma relação real de aluno/responsável/professor foi criada ou lida em Production. Nenhum login OAuth/browser real, rota autenticada de Production ou learner witness real foi executado. Portanto: **G6 code-level consumer + CI witness = PASS; Production rollout / real account relation = NOT VERIFIED**.
- Não afirmar que G6 está globalmente aceito/concluído. O rollout depende de relações explícitas autorizadas e evidência real, sob autorização separada.

### Vercel — bloqueio externo no HEAD atual

- Combined commit status do SHA `f4dd68c...`: Vercel **FAILURE**, target informa `api-deployments-free-per-day` / `upgradeToPro=build-rate-limit`.
- Não há Preview deployment, alias ou served runtime SHA verificado neste HEAD. Os quatro workflows GitHub SUCCESS não equivalem a deploy Vercel.

### Pendências remanescentes #110

1. Witness ponta a ponta da ação real Teacher Authority → finalizer → Class Report `published/proven` read-back → manifest → replay idempotente → falha/recuperação de comunicação.
2. CTA/ação de retomar publicação quando G5 já está VERIFIED.
3. Recuperação segura de claim preso em `finalizing`, com lease/expiração sem finalizadores concorrentes.
4. Classificar `Stored shared-run identity no longer matches the preserved transcript` como HTTP 409.
5. Confirmar se o requisito de timeline cumulativa demanda agregar mais de um G5 VERIFIED no G6 consumer.
6. Preview/Production served SHA e rollout real permanecem NOT VERIFIED.

### Segurança

Nenhum merge, deploy bem-sucedido, Production/Neon/Firestore write, migration de Production, learner/attendance/projection mutation, OAuth reauthorization, retry real, trigger, ingestion, dependency remediation ou mudança de `PIPELINE_AUTOMATION_FROZEN` foi executado. Nenhum dado de learner real foi criado/modificado. Todas as escritas do witness foram fixtures sintéticas no PostgreSQL descartável e limpas no `finally`.

### Próxima execução

Prosseguir com as pendências remanescentes #110, começando pelo witness ponta a ponta de Teacher Authority e recuperação da projeção de comunicação. Não fazer merge enquanto Vercel Preview e os gates de autoridade/finalização estiverem pendentes. Atualizar este ponto único, Ledger, Handoff, checklist e corpo da PR #256 com o próximo SHA e resultados exatos.


## 2026-12-28 — Teacher Authority communication recovery (PR #110)

**Execution branch:** `ops/issue58-closure-checklist-execution-2026-11-06`  
**PR #110:** OPEN / UNMERGED / no merge authorization  
**Exact HEAD:** `51814674892dfb4bcdd43c87b7dd1b5e8f325cd9`  
**Base main:** `e1293eb3ab8ae85fe259e955d67ac105876d60c7`  
**Compare:** 36 commits ahead / 0 behind; 25 changed files.  
**Auxiliary documentation PR:** #256 remains OPEN and is not part of the original 17-PR recovery count.

### Implementation and exact-head evidence

- Added a disposable-runtime-only `afterCommunicationProjection` fault-injection seam to `finalizeSharedLearningMachineAfterTeacherAuthority`. It runs only when an internal caller explicitly supplies the optional callback; the production server action does not supply it.
- Extended `scripts/golden-runtime-witness.ts` to persist the Class Report and portfolio communication side effects, hold the first finalizer, prove a concurrent finalizer sees `finalizing` and returns `duplicate`, then force a failure after publication.
- The witness verifies the failed run is `failed` at `resumePoint=communication_projection`, the already-published Class Report remains present exactly once, the same approved Teacher Authority decision can resume finalization, the run reaches `completed`, and a further replay is idempotent.
- The exact artifact `golden-runtime-witness`, GitHub Actions artifact ID `18078400882`, records:
  - `forcedPostPublicationFailure=true`
  - `concurrentFinalizerReturnedDuplicate=true`, observed status `finalizing`
  - failed run status `failed`, resume point `communication_projection`
  - preserved published Class Report count `1`
  - recovery status `completed`
  - idempotent replay `true`
  - final publication event count `1`
- Artifact SHA-256: `1206b95eaf0a93bdc3c523e9d14007d05a2cfbc593a1e16ae09d9e7d7196464c`.
- All writes were synthetic disposable PostgreSQL fixtures; `productionTouched=false`; no external provider was contacted.

### Exact-head CI — 4/4 SUCCESS

All four GitHub Actions workflows completed successfully on `51814674892dfb4bcdd43c87b7dd1b5e8f325cd9`:

- Student Dashboard Contract #52360971882 — SUCCESS, including TypeScript and Next build.
- Golden Runtime Witness #52360971934 — SUCCESS.
- Coordination Runtime Witness #52360971798 — SUCCESS.
- Dependency Audit Report #52360971967 — SUCCESS.

### Corrected gate inventory

The following two items were previously listed as outstanding but are already present in the exact source and were read back:

- G5 VERIFIED validation page already exposes `Publish communication projection / resume finalization` for an approved Teacher Authority task while the linked run is not completed.
- Retry route already classifies `Stored shared-run identity no longer matches the preserved transcript` as HTTP 409.

### Remaining blockers / not verified

1. **Stale `finalizing` after process death:** still OPEN. The conditional claim is now runtime-tested against concurrent callers, but there is no durable lease token, expiry or heartbeat. A time-only reclaim could allow a slow live finalizer and a second finalizer to overlap. Do not add unsafe reclaim or a schema migration without explicit authorization and a complete concurrency design.
2. **Vercel:** exact-head status is FAILURE, description `Deployment rate limited — retry in 24 hours`, target `upgradeToPro=build-rate-limit`. No Preview deployment, alias or served runtime SHA is verified. Do not spend another build attempt before the limit clears.
3. **G6 longitudinal scope:** current consumer reads the latest VERIFIED G5 projection; aggregation across multiple canonical lesson records is not demonstrated.
4. **Real Production relation/session:** real account-to-learner relation, real learner record, authenticated Production browser session and live rollout remain NOT VERIFIED.

### Safety and disposition

No merge, successful Vercel deployment, Production/Neon/Firestore write, Production migration, real learner mutation, OAuth reauthorization, real retry, trigger, ingestion, dependency remediation, or change to `PIPELINE_AUTOMATION_FROZEN` was performed. Original branches and refs remain preserved. The original 17-PR queue is unchanged; #256 is auxiliary documentation only.

### Next execution

Continue with a durable stale-finalization lease design without time-only reclaim, then determine whether G6 needs longitudinal aggregation. Keep #110 OPEN / UNMERGED. Do not create a new PR or feature front. Re-read this point, the Ledger, Handoff and checklist before the next action.


## 2026-12-28 — Finalizer lease recovery validated (PR #110)

**PR #110:** OPEN / UNMERGED — no merge authorization.  
**Branch:** `ops/issue58-closure-checklist-execution-2026-11-06`  
**Exact HEAD:** `532b09d88c5fb4e2247139252323b57a5fd097cc`  
**Base main:** `e1293eb3ab8ae85fe259e955d67ac105876d60c7`  
**Compare:** 44 commits ahead / 0 behind; 25 changed files.

### Teacher Authority recovery and stale-finalization lease

- The finalizer uses a durable lease marker in the existing `PipelineRun.finalManifest` JSON field; no schema migration was added.
- Lease expiry is **35 minutes**, five minutes beyond Vercel's documented maximum 30-minute extended Node.js function duration: https://vercel.com/docs/functions/configuring-functions/duration
- New claims use the run status and observed `updatedAt`. Stale JSONB lease reclaim uses PostgreSQL JSONB exact-marker/token compare-and-set plus the observed `updatedAt`. Legacy stale rows with `finalManifest IS NULL` require the null predicate and exact observed timestamp. This avoids relying on millisecond-only version comparison.
- Failure cleanup updates only the exact JSONB lease marker owned by that worker. Before completed-manifest persistence, the finalizer verifies that the active token still belongs to it.
- The successful path writes the `TeacherAuthorityDecisionConsumed` event before the completed-manifest transaction, leaving the completed manifest as the final durable write.
- The G5 VERIFIED page's `Publish communication projection / resume finalization` action already exists. The retry API already maps `Stored shared-run identity no longer matches the preserved transcript` to HTTP 409; both were confirmed by exact-source read-back.

### Exact-head CI — 4/4 SUCCESS

All four workflows passed on `532b09d88c5fb4e2247139252323b57a5fd097cc`:

- Student Dashboard Contract #52363551096 — SUCCESS (TypeScript + Next build).
- Golden Runtime Witness #52363551006 — SUCCESS.
- Coordination Runtime Witness #52363551016 — SUCCESS.
- Dependency Audit Report #52363551027 — SUCCESS.

Golden artifact ID `18077578327`, SHA-256 `7ce50843825efe0bc6a1eaca88465398d4bc421b22e3eb294b64aa560c29aea1`, records:

- expired new lease reclaimed = `true`;
- legacy stale `finalizing` row with `finalManifest=NULL` reclaimed = `true`;
- legacy replay duplicate = `true`;
- forced failure after communication publication = `true`;
- concurrent finalizer returned duplicate while first held `finalizing` = `true`;
- failed run returned to `resumePoint=communication_projection`;
- published Class Report preserved exactly once;
- recovery completed; idempotent replay = `true`; final publication event count = `1`.

All evidence uses synthetic disposable PostgreSQL. Artifact states `productionTouched=false`; no external provider was contacted.

### G6 and Portfolio scope clarification

- The frozen G6 acceptance contract defines a single-record consumer vertical slice from a VERIFIED G5 projection; it does not require the G6 dashboard consumer itself to aggregate multiple G5 rows.
- The 21 December Unified Lesson & Portfolio Contract separately freezes the complete Portfolio as the confirmed lesson archive plus cumulative learning memory. The dashboard/G6 consumer summary must not replace that complete Portfolio.
- Therefore, do not add multi-G5 aggregation to G6 without a separate scope decision. Cumulative Portfolio banks and the historical PR #42 requirement remain a distinct implementation-reconciliation obligation, not an invented G6 blocker.

### Remaining verification boundaries

1. **Vercel Preview / served SHA:** NOT VERIFIED. Exact-head Vercel status is FAILURE: `Deployment rate limited — retry in 24 hours` (`upgradeToPro=build-rate-limit`). No Preview deployment, alias or served runtime SHA is verified. No further Vercel build attempt before the limit clears.
2. **Real Production account relation/session:** NOT VERIFIED. No Production relation was created; no real learner record, authenticated Production browser session or live rollout was tested. G6 migration remains unapplied.
3. **PR #110 disposition:** remains OPEN / UNMERGED. No merge, migration, Production/Neon/Firestore write, learner mutation, real retry, trigger, ingestion or `PIPELINE_AUTOMATION_FROZEN` change was performed.

The original 17-PR queue is unchanged; PR #256 is auxiliary documentation and is not counted in the 17. Original branches and refs remain preserved.

### Next execution

Proceed with the next named historical PR in the original recovery queue; keep the Vercel Preview/served-SHA gate blocked until the rate limit clears. Re-read this Return Point, Closure Ledger, Handoff and Recovery Checklist before the next action.


## 2026-12-28 — 17-PR recovery delta: #109 and #228 closed

**Queue reconciliation:** original 17-PR recovery queue = **10 INTEGRATED + 3 DO NOT INTEGRATE + 4 OPEN**. Auxiliary PR #256 is excluded from the 17.

### Newly closed, preserved, not merged

- **#109 — DO NOT INTEGRATE separately; CLOSED / UNMERGED.** Original head `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f` remains preserved at `archive/pr109-superseded-by-pr111-2026-12-28`. Its three formerly unique test/witness files were verified byte-identical on #110 head `ffd9e4dae1daa00b269ecf8ded88d71d05276687`: provider-health self-test, provider-health witness and student-isolation witness. Shared workflow/runtime/retry paths are represented in #110/#111. Its Issue 58 documentation and stronger redaction assertions remain assigned to #111's recovery lane; its older dependency-audit workflow/report is superseded by #111's consolidated audit. This does **not** claim #111's unique files have merged to main.
- **#228 — DO NOT INTEGRATE; CLOSED / UNMERGED.** Original head `8d2bcfe3a650c01face470411776d7bbb1efffed` remains preserved on `docs/reconcile-pr169-disposition-2026-12-23`. Its three documentation paths already exist on current main with newer blobs and subsequent reconciliation. Current main's audit/index/checklist records #228 as historical documentation on a stale base (6 ahead / 241 behind). Functional successor #230 is already merged.

### Remaining original queue — 4 OPEN

| PR | Current disposition | Evidence / blocker |
|---:|---|---|
| #108 | OPEN / DRAFT — selective implementation candidate | 1 ahead / 0 behind main; 6 files; historical exact-head GitHub checks 5/5 SUCCESS. Vercel deployment was rate-limited; no Preview/served SHA or operational acceptance verified. |
| #110 | OPEN — active Issue 58 implementation lane | Latest observed head `532b09d88c5fb4e2247139252323b57a5fd097cc`; branch changed concurrently. Do not overwrite another agent's work. |
| #111 | OPEN / RECOVERY REQUIRED — do not merge wholesale | Original head `1d331ea9db3d14790575ec95df74bffaedadd63a`; 29 ahead / 502 behind its historical base relation to current main. Three runtime workflows passed; dependency audit failed with 27 production advisories (3 critical, 13 high, 10 moderate, 1 low). Seven unique docs/audit assets still require selective current-main recovery. |
| #169 | OPEN — selective one-file UI correction; hold | 1 ahead / 0 behind; 1 file; exact-head GitHub checks 5/5 SUCCESS. Vercel status is FAILURE; no Preview deployment or maintainer review verified. |

### Next execution

1. Recover #111's unique files without overwriting the active #110 branch: `.github/workflows/prime-engine-dependencies.yml`, four Issue 58 documents, `scripts/audit-prime-engine.mjs`, and the stronger `scripts/golden-runtime-witness-redaction-self-test.mjs`. Reconcile against current main before porting.
2. Resume #110 only after its active branch update stabilizes.
3. Keep #108 and #169 open behind their Vercel/acceptance gates; do not spend another deployment attempt while the account limit is active.
4. No new PRs, blind merges, historical-ref deletion, dependency updates, Production/Neon/Firestore writes, learner-data mutations or changes to `PIPELINE_AUTOMATION_FROZEN`.

**Counting:** #170, #109 and #228 are DO NOT INTEGRATE; #109 and #228 were just closed. They are not counted as integrations. The 17-PR queue is 10 integrated + 3 DO NOT INTEGRATE + 4 OPEN.


## 2026-12-28 — PR #111 current-main recovery and exact-head CI

### PR #111 — selective current-main recovery

- Original branch head `1d331ea9db3d14790575ec95df74bffaedadd63a` preserved at `archive/pr111-original-2026-12-28`.
- Active branch rebuilt from current main with force-with-lease; new head `cb3a4da4c61581d2c2b9ea514adf0434803a0b70`.
- Compare: **1 commit ahead / 0 behind**; 7 changed files.
- Scope now limited to Issue 58 closure criteria/specification, production dependency ledger/audit, audit workflow/script, and a historical append-only ledger record. The regression specs and Golden workflow invocation are assigned to #110; no duplicate test suite is proposed here.
- Exact-head GitHub Actions: **5/5 SUCCESS**:
  - PRIME Engine Dependency Audit #52364976340
  - Dependency Audit Report #52364976338
  - Coordination Runtime Witness #52364976341
  - Golden Runtime Witness #52364976465
  - Student Dashboard Contract #52364976302
- Production dependency audit artifact #18079536490, SHA-256 `3ccbc854097b151ee5da57e332008a81c6308ba6c3bb7e73a720a3afe838d8e0`, was downloaded and read back. It records `npm audit --omit=dev`, npm exit code 0, **0 total production advisories** (0 critical/high/moderate/low). No dependency or lockfile version was changed.
- Vercel exact-head status remains FAILURE due deployment rate limit; no Preview/served SHA verified. Keep #111 OPEN pending owner review and deployment gate.

### PR #110 — active implementation lane

- Current observed head `106d325304ea078e17d1466751057c30b09c08a1`.
- Exact-head GitHub Actions **4/4 SUCCESS**:
  - Student Dashboard Contract #52364777138
  - Golden Runtime Witness #52364777142
  - Dependency Audit Report #52364777236
  - Coordination Runtime Witness #52364777244
- The branch had been updated by the active implementation agent. Do not overwrite it without a fresh head/blob read-back. Vercel Preview/served SHA remains unverified; no merge or Production action is claimed.

### Original 17-PR queue — current count

- **10 INTEGRATED**
- **3 DO NOT INTEGRATE:** #170, #109, #228 (the latter two closed without merge in this recovery)
- **4 OPEN:** #108, #110, #111, #169
- Auxiliary #256 remains outside the original 17.

### Next execution

1. Preserve the current #110 head and exact-head CI evidence; continue only after its active branch stabilizes.
2. Keep #111 as the clean documentation/audit lane; review/merge only after owner review and the deployment gate is resolved or explicitly waived.
3. Keep #108 and #169 open as selective candidates; do not claim Preview or Production acceptance.
4. No new PR, blind merge, dependency upgrade, historical-ref deletion, Production/Neon/Firestore write, learner-data mutation, or `PIPELINE_AUTOMATION_FROZEN` change.


## 2026-12-28 — #110 finalizer lease and redaction proof

### PR #110 — finalizer lease and redaction recovery

- Exact head: `9568d98188836502db3e4562f49d70fa6f553a88`.
- GitHub Actions: **4/4 SUCCESS**:
  - Student Dashboard Contract #52365670329
  - Golden Runtime Witness #52365670306
  - Dependency Audit Report #52365670379
  - Coordination Runtime Witness #52365670299
- Golden artifact #18079012441, SHA-256 `3f3e7847fcf35dbc20fc927c0eb27a53e678b0a0b790e70d7f9982fe62de94a4`, downloaded and read back.
- Recovered redaction assertions: Teacher Authority `status=approved`, `decision=approved`, `reviewerRole=teacher`, `authorityScope=lesson_canonicalization`, 64-character approval hash. Redaction self-test passed.
- Lease witness confirms `staleLeaseReclaimed=true`, `legacyStaleLeaseReclaimed=true`, concurrent finalizer duplicate while status `finalizing`, forced post-publication failure at `communication_projection`, Class Report preserved exactly once, recovery completed, idempotent replay true, publication event count 1.
- Synthetic disposable PostgreSQL only; `productionTouched=false`; no external provider contacted. Real Production account relation/session and rollout remain NOT VERIFIED.
- Vercel Preview/served SHA remains unverified due deployment rate limit. Keep #110 OPEN / UNMERGED.

### Correction to #109 asset destination

The stronger Teacher Authority redaction assertions are now confirmed in **#110**, not #111. The four Issue 58 governance/specification documents, dependency-audit workflow and audit script are in **#111**. This corrects the earlier interim assignment note. #109 remains CLOSED / DO NOT INTEGRATE separately; its original head is preserved.

### PR #111 — final state at this checkpoint

- Head `cb3a4da4c61581d2c2b9ea514adf0434803a0b70`; 1 ahead / 0 behind current main; 7 files.
- Exact-head GitHub Actions **5/5 SUCCESS**.
- Production-only `npm audit --omit=dev`: **0 advisories**; artifact #18079536490 read back.
- Vercel Preview/served SHA remains unverified due deployment rate limit. Keep #111 OPEN / UNMERGED pending owner review and deployment gate.

### Original 17-PR queue

**10 INTEGRATED + 3 DO NOT INTEGRATE (#170, #109, #228) + 4 OPEN (#108, #110, #111, #169).** #256 is auxiliary and excluded from the 17. No merge or Production operation was performed in this checkpoint.


## 2026-12-28 — current blockers on #108 and #169

### PR #108 — concurrent head supersedes previous success

- Previous head `5f6247a30f5bf7e39a70f659849cce58fb6ca461` had 5/5 GitHub checks and Vercel SUCCESS (`Deployment has completed`). This evidence is historical and does not apply to the active head.
- The branch moved concurrently to `6b5f9c40b397a1e015542f7026c2f953c9266d09`; no exact-head workflow run was listed at read-back.
- Vercel status for the new SHA is FAILURE due deployment rate limit. Do not carry forward the old 5/5 or Vercel success. Preserve the concurrent branch update; revalidate after it stabilizes.

### PR #169 — exact-head hold

- Head remains `da7564849cb3360663ef6c503fecbd3508dde52b`; 1 ahead / 0 behind, one UI file, GitHub checks 5/5 SUCCESS.
- Exact-head Vercel status is FAILURE (deployment `2DgHcCbJuk7eiSYZF6GCay5UdWps`); no Preview URL, alias or served SHA. No maintainer review recorded. Keep OPEN / UNMERGED.

### Other original open PRs unchanged

- #110: `9568d98188836502db3e4562f49d70fa6f553a88`, GitHub Actions 4/4 SUCCESS; Golden artifact #18079012441 confirms Teacher Authority role/scope redaction and stale/legacy finalizer lease recovery. Vercel/Production runtime remain unverified.
- #111: `cb3a4da4c61581d2c2b9ea514adf0434803a0b70`, GitHub Actions 5/5 SUCCESS; production-only dependency audit 0 advisories. Vercel/Preview remains unverified.
- #109 and #228 remain CLOSED / UNMERGED / DO NOT INTEGRATE, with original refs preserved.

Original 17-PR queue remains **10 INTEGRATED + 3 DO NOT INTEGRATE + 4 OPEN**. #256 remains auxiliary.


## 2026-12-28 — exact-head refresh for #108 and #111

### PR #108 — latest exact-head result

- Current head `39b69e72d5e337656a1f864bde972e0313c9990f`; compare 11 ahead / 0 behind; 10 files.
- Exact-head GitHub Actions **5/5 SUCCESS**:
  - Student Dashboard Contract #52366632280
  - Golden Runtime Witness #52366632362
  - Coordination Runtime Witness #52366632420
  - Agent Coordination Bus #52366632364
  - Dependency Audit Report #52366632305
- Exact-head Vercel status **FAILURE** due deployment rate limit. No Preview URL, alias, served SHA or authenticated runtime read-back. Keep #108 OPEN / DRAFT / UNMERGED; prior Vercel SUCCESS on superseded SHA `5f6247a` does not carry forward.

### PR #111 — latest exact-head result

- Current head `ea11f70c327288c3b0c1e4cbff85c023b18c43bd`; compare 2 ahead / 0 behind; 7 files.
- Exact-head GitHub Actions **5/5 SUCCESS**:
  - Dependency Audit Report #52366813015
  - Student Dashboard Contract #52366813040
  - Golden Runtime Witness #52366813050
  - Coordination Runtime Witness #52366813043
  - PRIME Engine Dependency Audit #52366812996
- Production-only audit artifact #18079059394 (SHA-256 `faa0c769d34ace1bfa795a7c089d64bb95e0f603dc2bb4393a11e14324da4df3`) downloaded/read back: `npm audit --omit=dev`, npm exit code 0, **0 production advisories**. The Dependency Ledger now records this exact result; historical 27-advisory result remains historical.
- Vercel exact-head status **FAILURE** due deployment rate limit; no Preview/served SHA. Keep #111 OPEN pending owner review/deployment gate.

### Remaining two original open PRs

- #110: head `9568d98188836502db3e4562f49d70fa6f553a88`, GitHub Actions 4/4 SUCCESS; Golden artifact #18079012441 read back confirms teacher role/scope, redaction pass, stale + legacy lease reclaim, concurrent exclusion, post-publication recovery and idempotent replay. Vercel/Production runtime remain unverified.
- #169: head `da7564849cb3360663ef6c503fecbd3508dde52b`, GitHub checks 5/5 SUCCESS, Vercel FAILURE, no Preview/alias/served SHA or maintainer review.

#109 and #228 remain CLOSED / UNMERGED / DO NOT INTEGRATE with original refs preserved. Original 17-PR queue: **10 INTEGRATED + 3 DO NOT INTEGRATE + 4 OPEN**. #256 remains auxiliary.


## 2026-12-28 — PR #42 current-main recovery status

### PR #42 — explicit remaining work, separate from the original 17-PR queue

- PR #223 merged (head eae66c7d687fab5246627a730d5f6e5343561f6f, merge 26a7e0cc595273c499a9a1715d924f62688ceda4): six historical provenance documents are now on main.
- PR #227 merged (head a7806d3adf1471969112580550b5af8d877f036f, merge 652f96ae39066b12813c0813f9ec5f1e9f8b99f9): data-driven young-learner journey correction is in main.
- PR #42 itself remains closed without merge; never restore its old UI/runtime snapshot or two learner JSONs wholesale.
- **Unresolved requirement:** Portfolio = Lesson Archive + Cumulative Learning Memory. G6 currently consumes the latest VERIFIED G5 projection; this is not the cumulative Portfolio bank.
- **Unresolved requirement:** persisted Family Awareness lifecycle (VIEWED/ACKNOWLEDGED), independent of canonical learner state.
- #110 synthetic Golden witness now covers idempotent replay, same-approved-decision communication recovery, concurrent finalizer exclusion and stale/legacy lease reclaim. It does not close all 15 PR #42 Golden criteria.
- Remaining deterministic witnesses: rejected-interpretation propagation; correction/version/derived projection; late-arriving lesson chronology; stale proposal reconciliation; planned-vs-completed activity; independent Teacher/Learner/Family projections; persisted awareness lifecycle; communication/canonical-state isolation; Next verification transport and audience badge language.
- Preserve current Eduarda and Louise JSON records; no reprocessing, replacement or status promotion.
- PR #42 recovery is a separate requirement track, not part of the original 17-PR count. Do not create a new PR while the four original PRs remain unresolved.



## 2027-01-01 — EXECUTION SUPERVISOR #2 — LIVE RECONCILIATION / SELECTIVE RECOVERY

**Live main at checkpoint:** `0229da14dba9764a6bc1edd7224ef2e9b16157b6`. The 17 original PRs were individually read from GitHub: **10 MERGED** (#243, #235, #233, #232, #231, #229, #227, #223, #221, #178); **3 CLOSED / UNMERGED** (#228, #170, #109); **4 OPEN / UNMERGED** (#169, #111, #110, #108). Auxiliary PR #256 is not part of the 17.

### Verified delta work
- **#232 — ABSORBED.** Branch `recovery/pr-232-preserve-drive-source-main-2026-12-27`, head `16047570afce023f3715578dda1266812315ac78`. Its `lib/drive-reconciliation.ts` blob exactly matches current main: `528e169a22f5720ba2f833a9009476a706982d0e`. No cherry-pick/reapplication is needed.
- **#169 — selectively rebased onto current main.** Old head `f1c747ea49b55b72bd7b20759e812d2c0a389f00` preserved at `archive/pr169-pre-main-sync-2027-01-01`. New head `33b14e0f94ea6bc787a58f3168c4ffe6ae2e22a5`, parent current main, 1 ahead / 0 behind, exactly two changed files. Read-back confirms provenance-safe admin wording and negative self-test assertion. Exact-head check state at checkpoint: Coordination Runtime Witness IN_PROGRESS; Golden Runtime Witness IN_PROGRESS; Student Dashboard Contract IN_PROGRESS; Vercel Preview Comments SUCCESS. No review recorded; PR remains OPEN / UNMERGED. Do not transfer old-SHA CI.
- **#169 acceptance boundary:** wording/data-availability correction does not prove real authenticated learner runtime, current Neon state, or Production behavior. Await exact-head checks and human review.

### Branch crosswalk — current batch
- `recovery/pr-232-preserve-drive-source-main-2026-12-27`: ABSORBED (exact blob match).
- `obs/coordination-dispatch-logging-2026-12-27`: PENDING_SECURITY_REVIEW; unique route logging currently records raw exception messages. Do not integrate before safe error-code redaction and payload review.
- `fix/issue-58-dependency-audit`: DO NOT INTEGRATE as written; push-triggered workflows grant `contents: write`, run `npm audit fix`, allow `npm ci || npm install`, and auto-commit/push dependency changes.
- `arch/remove-firebase-admin`: DO NOT INTEGRATE as a whole; six commits / 493 behind main, historical Lot H/dependency work, package and lockfile differ from current main. Preserve source history.
- `docs/pr42-status-reconciliation-2026-12-23`: PENDING_SEMANTIC_CROSSWALK; dated snapshot 2026-12-23 and 141 commits behind. Compare unique requirement evidence against the current PR42 matrix before adoption.
- `feat/teacher-intelligence-eduarda-v2-candidate`: PRESERVED_NOT_INTEGRATED / LEARNER_DATA_PROTECTED. No rewrite, promotion, exposure or merge without teacher-authority and source-lineage review.
- `docs/perplexity-complaint`: PRESERVED_OUTSIDE_PRODUCT_SCOPE; do not merge complaint/support material into PRIME product runtime.
- `railway-migration`: DO NOT INTEGRATE; unapproved hosting/platform migration and administrator-level PowerShell command center, unrelated to current Vercel architecture.
- `landing-asset-audit`: PENDING_ASSET_PROVENANCE; three unreferenced `tmp/` assets require source/rights/destination validation. No deletion.
- No branches deleted. GitHub API cannot reveal uncommitted local working-tree changes.

### Next executable actions
1. Finish #169 exact-head checks and obtain human review; no bypass.
2. Continue exact-head diff/review/dependency analysis for #111, #110 and #108.
3. Finish remaining no-PR branch crosswalks, especially safe logging, PR42 requirements, asset provenance and protected learner artifacts.
4. Update counts only from live API results.

### Guardrails
`PIPELINE_AUTOMATION_FROZEN=true`. No Production/Neon/Firestore writes, migrations, learner-data writes, Drive operations, triggers, retries, ingestion, deployment or unfreeze. REC-00B unchanged; no bypass used.



## 2027-01-01 — SELECTIVE REBASE OF ISSUE 58 PRS

Current main `0229da14dba9764a6bc1edd7224ef2e9b16157b6` changed only the operations Return Point after the original Issue 58 branch base `e1293eb3ab8ae85fe259e955d67ac105876d60c7`. The three Issue 58 branches had no overlap with that main-only file delta, so each was selectively rebased without changing its patch content. Original heads were archived before ref updates.

| PR | Archived original head | New exact head | Files | Compare | Exact-head checks at checkpoint |
|---|---|---|---:|---|---|
| #111 | `ea11f70c327288c3b0c1e4cbff85c023b18c43bd` | `7581d86a94b5d4af7323846e84fe667445e48c2a` | 7 | 1 ahead / 0 behind | 5 Actions checks in progress; Vercel Preview Comments SUCCESS |
| #110 | `9568d98188836502db3e4562f49d70fa6f553a88` | `0ffc2f8945bade4f9b35d7114b810ebee0b0de29` | 26 | 1 ahead / 0 behind | 4 Actions checks in progress/queued; Vercel Preview Comments SUCCESS |
| #108 | `39b69e72d5e337656a1f864bde972e0313c9990f` | `d2ca5032fc989a4f6e202e1357a9793f6f93ae60` | 10 | 1 ahead / 0 behind | 5 Actions checks in progress; Vercel Preview Comments SUCCESS |

Archive refs:
- #111: `archive/pr111-pre-main-sync-2027-01-01`
- #110: `archive/pr110-pre-main-sync-2027-01-01`
- #108: `archive/pr108-pre-main-sync-2027-01-01`

These are rebases, not integrations. No old-SHA CI was reused. All three PRs remain OPEN / UNMERGED; no human approval or merge was recorded. Wait for every new exact-head check to complete, inspect artifacts/annotations, and obtain the required human review. No bypass.


## 2027-01-01 — PR #170 COMPLETE 22-PATH DELTA RECONCILIATION

**PR:** #170, CLOSED / UNMERGED; original head `f2aae0ba323085199f4d0c0af9b988a96aabbb4e`; source preserved at `archive/pr170-superseded-by-current-dashboard-state-2026-12-28`. Decision: **DO NOT INTEGRATE as a whole**. All 22 changed paths are now assigned a disposition and destination. This is not a claim that every old line is still needed.

| # | PR #170 path | Disposition | Destination / evidence |
|---:|---|---|---|
| 1 | `.env.example` | DO NOT ADOPT credential/config deletion | Current main retains Firebase variables for the separately preserved manual-maintenance scripts; they are not dashboard runtime dependencies. |
| 2 | `README.md` | SELECTIVE RECOVERY | The inaccurate Firestore-dashboard statements were corrected in the existing #256 branch (blob `a7dae660863541221009e5ec233c6e1881c9ab4d`, commit `2c8085602a11af7dc2f7a065bf9c7efbfbc5d0b9`). Historical seeding instructions are explicitly labeled non-runtime/reference only. |
| 3 | `app/api/admin/firestore-auth-check/route.ts` | KEEP COMPATIBILITY TOMBSTONE | Current main keeps the authenticated diagnostic endpoint at HTTP 410; do not delete the safe tombstone or re-enable Firestore. |
| 4 | `app/dashboard/admin/page.tsx` | SUPERSEDED | Current main (#178 lineage) distinguishes current/mixed/historical/unavailable and uses published vs historical report counts; PR #170's current/historical-only display is incomplete. |
| 5 | `app/dashboard/layout.tsx` | SUPERSEDED | Current main still mounts `DataAvailabilityNotice` (blob `a515886d6d6d4d42234e44ec876d0602169af938`) with the current status contract. |
| 6 | `components/dashboard/data-availability-notice.tsx` | SUPERSEDED | Current main blob `796766915b65da9b8ca0506ed8ceed58b61890cb` adds a dedicated mixed-state explanation; do not replace with the older two-state notice. |
| 7 | `docs/PRIME_PRODUCTION_OPERATIONS_RUNBOOK.md` | DO NOT INTEGRATE TRUNCATED REWRITE | PR #170 removes 489 lines and substitutes an 84-line summary. Preserve the current main runbook and its operating history; do not adopt the reduced file as a replacement. |
| 8 | `docs/access-recovery.md` | DO NOT INTEGRATE TRUNCATED REWRITE | PR #170 removes 103 lines. Keep the current main recovery content and the specialized current access/Neon/Drive runbooks; historical Firestore references are not authority to change external infrastructure. |
| 9 | `docs/audits/FIREBASE-REMOVAL-V2-VALIDATION-2026-11-10.md` | HISTORICAL EVIDENCE ONLY | Unique audit is retained on the archived PR #170 source. Its Nov 10 base/branch results are not current-main, Preview, Production or runtime proof; no need to duplicate it as an active audit. |
| 10 | `docs/vercel-gcp-wif-setup.md` | SELECTIVE RECOVERY; PRESERVE ACTIVE WIF | The Firebase-dashboard scope is now explicitly historical while the Drive/Docs OIDC→WIF path is preserved (blob `f690886cda8c768c196e3fd222dff95c1c61a4cd`, commit `7ffb5d6caf458e18ef05480494f8e5f4cb41956f`). Do not replace this file with the PR's 13-line removal note or delete WIF resources. |
| 11 | `lib/admin-dashboard.ts` | SUPERSEDED | Current main blob `a1c877a433500bbd75ea94ffc7036fc6950c71f0` has mixed-state classification, separate published/historical counts and unavailable handling. |
| 12 | `lib/firebase-admin.ts` | ABSORBED | File is absent on current main following the dashboard runtime removal in PR #230; no second deletion needed. |
| 13 | `lib/student-data-status.ts` | SUPERSEDED | Current main blob `bb499e99c1c2fb39ba2724da95225419d32a7344` includes mixed status and published-report provenance, beyond PR #170's three-state implementation. |
| 14 | `lib/student-data.ts` | PARTIALLY ABSORBED / REMAINDER SUPERSEDED | The Firebase Admin dashboard read path is already gone via #230. Current main's published-run lineage filtering and status bridge are newer; do not copy the old wholesale rewrite. |
| 15 | `package-lock.json` | DO NOT INTEGRATE | PR #170 removes Firebase Admin and Prisma CLI dependency lineage. Current main retains `firebase-admin@14.7.0` for manual maintenance and Prisma CLI `5.22.0`; the old lockfile is not a safe current-main lockfile. |
| 16 | `package.json` | DO NOT INTEGRATE | Preserve the current explicit Prisma CLI and Firebase Admin dependency used by the retained manual maintenance scripts; the dashboard runtime removal does not authorize deleting the SDK/project. |
| 17 | `scripts/canonical-dashboard-projection-self-test.mjs` | SUPERSEDED | Current main has a newer dashboard/projection contract; do not import an old test-loader change without a failing current test. |
| 18 | `scripts/golden-runtime-witness.ts` | NO FUNCTIONAL PATCH REQUIRED | The three environment cleanup deletions do not recover a missing dashboard behavior; keep the current Golden witness and validate it on its exact SHA. |
| 19 | `scripts/student-dashboard-contract-self-test.mjs` | SUPERSEDED | Current main contains a stronger contract and exact-head checks; do not replace it with the older assertions. |
| 20 | `scripts/student-data-availability-self-test.mjs` | SUPERSEDED | Current main test covers mixed data, published-report/run provenance and negative cases; PR #170's six assertions are a narrower predecessor. |
| 21 | `scripts/upsert-student-firestore.mjs` | REJECT DELETION / KEEP | Current main retains the manual writer for controlled maintenance. Not a dashboard runtime path; do not run or remove it as part of this PR recovery. |
| 22 | `scripts/upsert-students-gcloud.mjs` | REJECT DELETION / KEEP | Current main retains the manual GCloud writer for controlled maintenance. Not a dashboard runtime path; do not run or remove it as part of this PR recovery. |

**Closure:** 22/22 changed paths assigned; 1 source file removal already absorbed by #230; two documentation corrections selectively recovered in #256; UI/data/status/test deltas superseded by #178/#230 current main; truncated runbooks and obsolete package changes rejected; manual writer deletion rejected; historical audit preserved as historical. No branch, archive ref, student artifact, external Firebase resource or credential was deleted or changed. The whole #170 PR remains CLOSED / UNMERGED and is not integrated.



## 2027-01-01 — FINAL STATUS OF THE 10-OPEN-PR RECOVERY MISSION

**Live `main`:** `0229da14dba9764a6bc1edd7224ef2e9b16157b6`. All ten PRs open at mission entry now have individual dispositions. The active stock is five open; five Dependency PRs are closed/deferred without merge.

### Ten PRs — final mission disposition

| PR | Final state | Current exact head / preserved source | Evidence and disposition |
|---|---|---|---|
| #244 | CLOSED / DEFERRED — DO NOT INTEGRATE AS SUBMITTED | Original `fda9593259f98a8219abdd56e8ee56a0b3f056eb`; invalid attempt archived at `archive/pr244-invalid-rebase-attempt-2027-01-01` | Stale package-lock transplant removed current main's `runtime-witness:db-guard:self-test`; Golden Runtime failed. Original branch restored and archived. No dependency changes to main. |
| #246 | CLOSED / DEFERRED — DO NOT INTEGRATE AS SUBMITTED | Archive `archive/pr246-deferred-major-google-auth-2027-01-01` | Google Auth 10→11 major migration; dedicated auth/OAuth/Preview compatibility witness required. |
| #247 | CLOSED / DEFERRED — DO NOT INTEGRATE AS SUBMITTED | Archive `archive/pr247-deferred-major-recharts-2027-01-01` | Recharts 2→3 major migration; dedicated chart/API/visual regression required. |
| #250 | CLOSED / DEFERRED — DO NOT INTEGRATE AS SUBMITTED | Archive `archive/pr250-deferred-major-lucide-2027-01-01` | Lucide 0.x→1.x major migration; current icon imports and visual coverage require dedicated compatibility work. |
| #253 | CLOSED / DEFERRED — DO NOT INTEGRATE AS SUBMITTED | Archive `archive/pr253-deferred-major-vercel-oidc-2027-01-01` | Vercel OIDC 4→6 major auth/runtime migration; callback, Google sign-in and WIF Preview witness required. |
| #169 | OPEN / CI-VERIFIED / HUMAN REVIEW PENDING | `33b14e0f94ea6bc787a58f3168c4ffe6ae2e22a5` | 1 ahead / 0 behind; 2 files; 4/4 checks SUCCESS. Prior head archived. No human review; no linked Vercel Preview deployment. |
| #108 | OPEN / DRAFT / CI-VERIFIED / OPERATIONAL ACCEPTANCE PENDING | `d2ca5032fc989a4f6e202e1357a9793f6f93ae60` | 1 ahead / 0 behind; 10 files; 5 Actions SUCCESS plus Vercel Preview Comments SUCCESS. DRAFT intentionally retained. No actual Preview deployment, served SHA, authenticated learner/Production witness or operational closure. |
| #110 | OPEN / CI-VERIFIED / HUMAN REVIEW PENDING | `d087879ccb39488dc5d7b91b42d329439ed5572d` | 3 ahead / 0 behind; 26 files; Golden Runtime, Coordination Runtime, Student Dashboard Contract and Dependency Audit Report SUCCESS. Eight automated review threads were individually replied to and resolved against exact-head source evidence. Vercel deployment unavailable/not linked; no human approval. Codex review service setup failed on retry; no bot approval claimed. |
| #111 | OPEN / PRODUCTION AUDIT ZERO / FINAL HEAD CHECKS PENDING | `4b3f2af5847da096e2a22ab18fce96076f354553` | 3 ahead / 0 behind; 8 files. On preceding code SHA `97bcf5e4d8307e58861f744d2f9b213b3f5d42ea`, production audit zero after @grpc/grpc-js 1.14.6; on ledger-bearing SHA `5d15f89555c0cbdeef09df7442bd8b34e4792d80`, 5/5 Actions SUCCESS and artifact `18387866229`. The newest commit `4b3f2af` only appends that exact artifact record, so its own exact-head checks must complete before closure. |
| #256 | OPEN / DOCS CI-VERIFIED / HUMAN REVIEW PENDING | `29f630c605b03c531b2b754e1f6335f866e88743` | 18 ahead / 0 behind; 10 docs files; 4/4 checks SUCCESS. Six inline review findings resolved with evidence. #170 22-path map completed; README and WIF scope corrected; live Return Point/Handoff synchronized. Its next docs commit will require fresh exact-head checks. |

### Recovery work that is complete
- Original heads for #169, #108, #110, #111 and #256 were archived before selective rebase/ref updates. #244's invalid transplant was separately preserved, then active branch restored to original head.
- All active branches are based on current main and show zero behind at their recorded heads.
- #110's eight review findings were answered/resolved. Current code has: safe retry conflict 409, DB baseline before DB tests, finalizer lease expiry/reclaim, TeacherAuthority event backfill on idempotent replay, and correct Next.js redirect handling.
- #111's first candidate exposed two LOW production advisories through @grpc/grpc-js 1.14.5. The existing override/lockfile was updated to 1.14.6; exact main-based production-only audit then returned zero advisories. Full npm install still reported 7 dev-inclusive advisories (6 moderate, 1 high); this is not a zero-vulnerability full install claim.
- #170's 22/22 changed paths have explicit destinations in the Closure Ledger and Recovery Checklist. Whole old bundle is DO NOT INTEGRATE; two useful doc clarifications were recovered; #230 absorbed the Firebase runtime removal; manual Firestore/GCloud writers remain preserved.
- #256 corrected legacy README and WIF claims: Firebase Admin/Firestore no longer serve the dashboard, but Drive/Docs OIDC→WIF remains preserved.
- #232 Drive source-preservation delta was confirmed byte-identical on current main.

### Remaining release gates (not silently waived)
- No submitted human review on any of the five still-open PRs. Do not merge until human/owner review is complete. No bypass has been used.
- No Vercel Preview deployment/served SHA is linked to the five current PR commits in the Vercel connector; Vercel Preview Comments SUCCESS is not a deploy.
- #108 remains DRAFT and operational acceptance pending.
- #111's newest ledger-bearing exact SHA `4b3f2af` needs a new round of checks.
- #256's next documentation head needs a new round of checks.
- No Production runtime, live learner, Google OAuth session, Neon write, migration, or real Drive processing was executed by this recovery.

### Safety
`PIPELINE_AUTOMATION_FROZEN=true`. No Production/Neon/Firestore writes, migrations, learner-data writes, Drive operations, triggers, retries, ingestion, deployment or unfreeze. REC-00B unchanged; no bypass.



## 2027-01-01 — POST-REVIEW FINAL DELTA UPDATE

**Current main remains:** `0229da14dba9764a6bc1edd7224ef2e9b16157b6`.

### Exact-head updates superseding earlier rows above
- **#169:** latest head `2a3b688a4a1e50ef1b79ff863c0471fdd2050b6c`, 3 ahead / 0 behind, 2 files; exact-head Coordination Runtime Witness, Golden Runtime Witness, Student Dashboard Contract and Vercel Preview Comments **4/4 SUCCESS**. Latest Codex finding required an explicit `Attendance:` label; code and self-test fixed, review thread replied/resolved. No unresolved review threads. Human approval/merge pending.
- **#108:** latest head `0340f5322aacdf7f4bdd9d0d03e7ce4c6c844644`, 5 ahead / 0 behind, 10 files; exact-head Read-only Production Dependency Audit, Coordination Runtime Witness, Agent Coordination Bus, Golden Runtime Witness, Student Dashboard Contract and Vercel Preview Comments **6/6 SUCCESS** (Upsert high/critical issue job skipped by condition). New Codex findings fixed: self-perception write now requires `relationType === 'LEARNER_SELF'`, and Perplexity/Meta health returns `not_configured` until required generation model is present. Both findings answered/resolved; no unresolved threads. PR remains DRAFT pending human/operational acceptance.
- **#111:** latest head `4b3f2af5847da096e2a22ab18fce96076f354553`, 4 ahead / 0 behind, 8 files; exact-head Golden Runtime, Coordination Runtime, Student Dashboard Contract, Dependency Audit Report, PRIME Engine Dependency Audit and read-only audit **all SUCCESS**. Production-only `npm audit --omit=dev` exit code 0, zero advisories. Latest workflow run `53104606570`, artifact `18388055272`, digest `sha256:c495bdc1d959bde16abfdeebd9860345eeda8bca615f9948f0bb916e8cf355ef`. Full `npm ci` still reports 7 dev-inclusive advisories (6 moderate, 1 high); do not call the full install tree clean. Human review pending.
- **#110:** latest head remains `d087879ccb39488dc5d7b91b42d329439ed5572d`, 3 ahead / 0 behind, 26 files; Golden Runtime, Coordination Runtime, Student Dashboard Contract and Dependency Audit Report **4/4 SUCCESS**. Eight review threads answered/resolved. No human approval; automated Codex review setup reported an infrastructure error on retry. No Vercel Preview deployment/served SHA.
- **#256:** latest checked docs head `d382ba5a15963463f0530ab98476c9941384dca9`, 24 ahead / 0 behind, 10 docs files; Golden Runtime, Coordination Runtime, Student Dashboard Contract and Vercel Preview Comments **4/4 SUCCESS**. Six Codex documentation threads replied/resolved; Return Point, Handoff, Closure Ledger, Checklist, Index and Audit Register synchronized. This file is on the same live PR branch; this final delta itself will produce a new branch head and must be rechecked.
- **#244/#246/#247/#250/#253:** remain CLOSED / DEFERRED without merge, original heads preserved, no updates on main.

### Review boundary
The automated review re-ran on #169/#108 after targeted corrections; the three newly surfaced findings were fixed and the threads resolved. #110's earlier eight findings are resolved; its Codex review setup failed on retry. No human submitted approval is recorded for any of the five open PRs. The Vercel connector reports no Vercel project linked to these repository commits; Vercel Preview Comments is not proof of a deployed Preview or served SHA.

### Final mission count
10 original open PRs reconciled: **5 CLOSED / DEFERRED / NO MERGE + 5 OPEN / RECOVERED ON CURRENT MAIN-BASED BRANCHES / REVIEW PENDING**. No PR merged; no bypass used. The owner must approve/review before merge; #108 additionally remains DRAFT and requires Preview/operational acceptance.




## 2026-11-06 — PRIME Learning Engine / Issue 58 execution branch

**Base:** main@c7b63aad7f16b506d5856791dd2a83ce840ece46  
**Branch:** engine/issue-58-regression-and-closure-2026-11-06  
**Status at that checkpoint:** implementation in review; exact-head CI evidence pending.

### Artifacts added
- Pipeline regression specs: retry-legacy, retry-shared and GL-003 Teacher Authority.
- G6 database-backed synthetic student/guardian isolation spec.
- Provider fallback/health contract spec using intercepted fetch and synthetic credentials.
- audit:prime-engine script and production-only dependency ledger.
- canonical Learning Engine specification and Issue 58 closure criteria.

### Runtime witness strengthening
- Pipeline retry-state witness asserts that concurrent shared retry retains the same PipelineRun ID, idempotency/normalized identity and persisted resumePoint after exactly one retry claim.
- Golden Runtime Witness emits Teacher Authority decision, status, reviewer role, authority scope, validation-task/decision references and payload approval hash. Its fixture is synthetic and does not claim an authenticated teacher session.
- Golden Runtime Witness workflow runs npm run test:prime-engine after disposable-Postgres migrations and Prisma generation.

### Proof status at the historical checkpoint
| Lane | State then | Evidence boundary |
|---|---|---|
| Legacy retry | IMPLEMENTED; exact-head CI pending | Disposable-Postgres witness covers FAILED → attempt 2, COMPLETED duplicate and PROCESSING no duplicate |
| Shared retry | IMPLEMENTED; exact-head CI pending | Disposable-Postgres witness proves one concurrent claim and preserves run identity/resumePoint |
| GL-003 / Teacher Authority | IMPLEMENTED; exact-head CI pending | Synthetic provider + explicit persisted approval + G2–G5 read-back; not a real authenticated teacher session |
| G6 student/guardian isolation | IMPLEMENTED; exact-head CI pending | Synthetic relation rows in disposable PostgreSQL; API/dashboard G6 end-to-end integration remains OPEN |
| Provider health/fallback | IMPLEMENTED; exact-head CI pending | Mocked Gemini/OpenAI/Perplexity/Meta transport; Meet route failure contract only, no live Meet OAuth witness |
| Dependencies | AUDIT GATE ADDED; production result pending CI | No package versions or lockfile changed; historical 35-advisory full-tree snapshot is not a production-only count |

**No item was marked CLOSED by that historical ledger update.** Issue 58 remained OPEN until exact-head workflows, production-only advisory disposition and authenticated route/Meet/Production evidence met the Issue 58 closure criteria.

---

## 2026-11-06 — Exact-head execution evidence for PR #111

**Branch:** engine/issue-58-regression-and-closure-2026-11-06  
**Tested code SHA:** 0ec3d723ee370a817205c00f612a54c61910b11b  
**PR:** #111 — Issue 58 regression and closure suite

### CI evidence on the exact tested SHA
| Workflow | Result | Evidence |
|---|---|---|
| Student Dashboard Contract | SUCCESS | Run 42170923399: TypeScript, Student Dashboard v1.0, canonical strict, G6 authority, Shared Learning Machine and Next build passed |
| Coordination Runtime Witness | SUCCESS | Run 42170923693 |
| Golden Runtime Witness | SUCCESS | Run 42170923532: PRIME regression suite 16/16; Golden Runtime Witness, redaction self-test and Pipeline Retry State Witness passed |
| PRIME Engine Dependency Audit | FAIL — expected risk gate | Run 42170923524: 27 production advisories (3 critical, 13 high, 10 moderate, 1 low); report artifact 13480763768 |

Golden artifact: 13480712190. Both runtime witnesses used synthetic records, disposable PostgreSQL and intercepted provider transport. No production database, learner data or external provider was used.

### Remaining explicit OPEN boundaries at that checkpoint
- Production dependency remediation or approved time-bounded acceptance: OPEN.
- Authenticated dashboard G6 integration and real session A→A/A→B plus guardian HTTP read-back: OPEN.
- Real authenticated teacher session and real Production source-to-canonical run: OPEN.
- Live Meet OAuth organizer scope and scheduled reconciliation: OPEN.
- Vercel Preview status was build-rate-limit for that PR; no Production deployment was performed.

**Decision at that historical checkpoint:** Issue #58 remained OPEN. This evidence is historical and does not override the later successful exact-head production-only audit recorded for merged PR #111.

## 2027-01-01 — OWNER-AUTHORIZED BYPASS AND MERGE READ-BACK

**Live main after two integrations:** `9214faf5102d639799ff9978b67e24b7336ba51e`.

### Explicit authorization and scope
On 2027-01-01, the repository owner explicitly authorized bypass of the REC-00B required-review gate **only for PRs #169, #111 and #256**. The repository ruleset `Protect main (REC-00B)` remains active and unchanged; its one-approval requirement was not edited or disabled. The available bypass permission was exercised only within the owner's stated three-PR scope. No bypass authorization is inferred for #108 or #110.

### Merges completed
- **PR #169 — MERGED (squash).** Source head: `2a3b688a4a1e50ef1b79ff863c0471fdd2050b6c`. Merge commit: `65a0a408b69940235f3330477bcccb3dfb4d58e6`. Exact-head Coordination Runtime Witness, Golden Runtime Witness, Student Dashboard Contract and Vercel status were SUCCESS. The attendance-label review thread was resolved before merge.
- **PR #111 — MERGED (squash).** Source head: `4b3f2af5847da096e2a22ab18fce96076f354553`. Merge commit: `9214faf5102d639799ff9978b67e24b7336ba51e`. Exact-head Student Dashboard Contract, Coordination Runtime Witness, PRIME Engine Dependency Audit, Dependency Audit Report, Golden Runtime Witness and Vercel status were SUCCESS. The production-only `npm audit --omit=dev` returned zero advisories; the full dev-inclusive install still had 7 advisories (6 moderate, 1 high), so the entire dependency tree is not described as clean.

Both merge responses returned `merged: true`; subsequent GitHub pull-request read-back showed #169 and #111 CLOSED / MERGED with the merge SHAs above. Current `main` was read back as `9214faf5102d639799ff9978b67e24b7336ba51e`.

### Remaining mission state
- **#256:** remains OPEN / UNMERGED while this appendix synchronizes the Return Point, Handoff, Closure Ledger and Recovery Checklist. Its exact-head checks and deployment state must be re-read after these documentation commits. Owner authorization for its bypass remains in scope.
- **#108:** OPEN / DRAFT; not authorized for bypass. Latest Codex review left a P1 operational-documentation finding and a P2 OpenAI configured-model validation finding unresolved. Do not merge until both are resolved, the PR is ready for review, and its exact-head checks are revalidated.
- **#110:** OPEN / UNMERGED; not authorized for bypass. Its Vercel deployment status was FAILURE at the latest read-back. Do not merge until deployment is repaired and exact-head validation is repeated.
- **#244, #246, #247, #250 and #253:** remain CLOSED / DEFERRED / NOT MERGED, with preserved branches/archives; no package changes from these PRs were integrated by this mission.

### Safety and operational boundary
`PIPELINE_AUTOMATION_FROZEN=true`. These merges did not authorize Production/Neon/Firestore writes, migrations, learner-data writes, Drive operations, ingestion, triggers, retries, deployment promotion or unfreeze. REC-00B remains active. The bypass is an owner-authorized review-gate exception for the named PRs, not a general policy change.


## 2027-01-01 — FINAL POST-MERGE READ-BACK (PR #256)

**PR #256 — MERGED (squash).** Source head: `767d322f41327075a15ee293dd78426daeeff643`. Merge commit: `76c768b901109e0e1c8edf38ae0d7ebcb511e132`. GitHub returned `merged: true`; subsequent PR read-back must remain CLOSED / MERGED. The final documentation commit carried the #169/#111 merge record, the PR #170 22-path destination reconciliation, README/WIF clarifications, and the historical Issue 58 evidence retained from merged #111.

### Final original 10-PR recovery count
- **3 MERGED:** #169 (`65a0a408b69940235f3330477bcccb3dfb4d58e6`), #111 (`9214faf5102d639799ff9978b67e24b7336ba51e`), #256 (`76c768b901109e0e1c8edf38ae0d7ebcb511e132`).
- **2 OPEN / NOT MERGED:** #108 (DRAFT; P1 operational-documentation and P2 OpenAI configured-model review findings remain unresolved; not authorized for bypass), and #110 (latest Vercel deployment status FAILURE; not authorized for bypass).
- **5 CLOSED / DEFERRED / NOT MERGED:** #244, #246, #247, #250 and #253, with the preservation/archive decisions recorded above.

The owner-approved REC-00B bypass was used only for #169, #111 and #256. The ruleset itself remains active and unchanged. On the rebased final PR #256 head, Coordination Runtime Witness, Golden Runtime Witness and Student Dashboard Contract all completed SUCCESS; the PR had zero unresolved review threads, no merge conflict, and was one commit ahead / zero behind `main` before merge. Vercel status was still pending and Vercel's authenticated connector could not inspect a deployment for this SHA because the required team scope was not authorized and no project link was found; **no Preview/served-SHA validation is claimed**. This was a documentation-only PR; Vercel was not a required REC-00B status rule.

### Final safety boundary
`PIPELINE_AUTOMATION_FROZEN=true`. No Production/Neon/Firestore writes, migrations, learner-data mutations, Drive processing, ingestion, triggers, retries, deployment promotion or unfreeze were performed or authorized by these merges. No bypass authorization extends to #108 or #110.


## 2027-01-01 — PR #108 provider-health closure correction

- Scope: /api/health/providers is a protected, read-only diagnostic endpoint. It requires the independent PRIME_HEALTH_TOKEN; missing configuration returns 503 and invalid token returns 401. No token was generated, committed, or configured by this work.
- OpenAI model correctness: the health probe now uses the same configured/default model as generation (PRIME_OPENAI_MODEL or gpt-5.6) and verifies that exact model ID is present in the authenticated /models catalog. A 2xx catalog response without the selected model is unhealthy with stable model_not_available; malformed catalogs fail closed. This avoids reporting the OpenAI provider healthy solely because the API key can list models.
- Synthetic verification: scripts/provider-health-self-test.ts now covers a matching model catalog and a 2xx catalog that omits the configured model. Run with npm run model-provider:self-test; all fetches are injected synthetic responses and do not contact external providers.
- Operational status: no provider credentials were read into logs or changed; no secret was created; no Production request, data write, deployment, or unfreeze occurred. Vercel Preview remains NOT VERIFIED for this repository/commit. This entry records code and test intent; it is not a claim of passing CI until the exact new SHA completes its workflows.


## 2027-01-01 — PR #110 merged; PR #108 re-anchored

- PR #110 was merged by squash after rebase to current main, exact-head CI 5/5 SUCCESS, 8/8 review threads resolved, clean mergeability and owner authorization. Merge commit: e55ad5128cc4caf72a0b3cc3e52b22be5b1853c5. Its preserved pre-rebase head is archive/pr110-pre-main-merge-rebase-2027-01-01.
- PR #108 was then reconstructed on top of that merge commit to preserve both PRs' Student Dashboard workflow gates and package scripts. Its original pre-PR110-rebase head is preserved at archive/pr108-pre-pr110-merge-rebase-2027-01-01. The main-branch @grpc/grpc-js 1.14.6 override is retained.
- PR #108 now includes the protected provider-health endpoint, exact OpenAI model-catalog validation, Gustavo learner-self relation guard, synthetic regression tests and operational documentation. Final exact-head CI is pending; do not carry forward checks from earlier SHAs.
- No Vercel Preview is available: the Vercel connector reports no project linked to this repository/commit. Real Production learner relation/session remains NOT VERIFIED. No Production/Neon/Firestore writes, migration, learner mutation, deployment promotion or unfreeze occurred.


## 2027-01-01 — PR #108 exact-head execution read-back (supersedes prior pending-CI note)

- Live main: `e55ad5128cc4caf72a0b3cc3e52b22be5b1853c5`. PR #108 is OPEN / READY FOR REVIEW / UNMERGED (not draft); branch `chore/issue-58-prime-engine-closure`; exact reviewed head before this documentation synchronization: `52d0268be83a629e9d7f32e6395454526e135b25`; compare: 2 commits ahead / 0 behind, 14 changed files, mergeable.
- Exact-head GitHub Actions on `52d0268be83a629e9d7f32e6395454526e135b25`: 6 checks SUCCESS (Read-only production dependency audit, audit-production-dependencies, Coordination Runtime Witness, Agent Coordination Bus, Golden Runtime Witness, Student Dashboard Contract); the conditional “Upsert high/critical dependency issues” job was SKIPPED. Do not describe this as 7/7 success.
- Exact-head Vercel status: FAILURE due to deployment rate limit (“retry in 24 hours”); no Preview URL, deployment detail, alias, or served SHA is verified. This is an infrastructure/build-quota failure, not evidence of an application test failure.
- Automated Codex review was explicitly requested for exact HEAD `52d0268be83a629e9d7f32e6395454526e135b25` in PR comment `8276689740`; its response is pending. Four earlier review threads exist; findings from superseded heads must not be silently treated as fresh-head approval.
- The current exact-head diff contains the provider-health endpoint, OpenAI configured-model catalog validation, Gustavo LEARNER_SELF-only self-perception guard, synthetic tests, and synchronized updates to this Return Point, Handoff, Closure Ledger and Recovery Checklist.
- No human APPROVED review is recorded. REC-00B remains active; no bypass was used or authorized for #108. Do not merge until the required human approval is recorded and the final exact-head checks are re-read. Owner authorization to validate/merge is not an approval event and does not itself bypass the ruleset.
- Operational acceptance remains separate: real authenticated learner/guardian session, Production relation verification, GL-003, Gustavo historical-source witness and any live provider/Meet evidence remain NOT VERIFIED. `PIPELINE_AUTOMATION_FROZEN=true`; no Production/Neon/Firestore writes, learner-data changes, migrations, Drive operations, deployment promotion, triggers, retries or unfreeze.
- This synchronization changes the PR branch head. The above CI and Vercel results apply only to `52d0268be83a629e9d7f32e6395454526e135b25`; all required checks must rerun on the new documentation commit before merge consideration.


## 2027-01-01 — FINAL LIVE READ-BACK: ORIGINAL 10-PR EXECUTION MISSION

**Authoritative GitHub main:** `8cf4ec819a7f15fb31c418271e01364f9ee733d6` (commit timestamp 2027-01-01T08:19:28Z). This supersedes all earlier snapshots in this document that describe #108/#110 as open or pending.

### PR dispositions verified directly from GitHub
- **#169 — CLOSED / MERGED**, merge commit `65a0a408b69940235f3330477bcccb3dfb4d58e6`; exact-head Actions: 3/3 SUCCESS.
- **#111 — CLOSED / MERGED**, merge commit `9214faf5102d639799ff9978b67e24b7336ba51e`; exact-head Actions: 5/5 SUCCESS.
- **#256 — CLOSED / MERGED**, merge commit `76c768b901109e0e1c8edf38ae0d7ebcb511e132`; exact-head Actions: 3/3 SUCCESS.
- **#110 — CLOSED / MERGED**, merge commit `e55ad5128cc4caf72a0b3cc3e52b22be5b1853c5`; exact-head Actions: 5/5 SUCCESS.
- **#108 — CLOSED / MERGED**, merge commit `8cf4ec819a7f15fb31c418271e01364f9ee733d6`; exact-head Actions: 6/6 SUCCESS. Merge is a code/CI milestone only; operational acceptance remains OPEN / NOT VERIFIED for real authenticated learner/guardian session, Production relation, GL-003, historical-source witness and provider/Meet live evidence.

### Dependabot dispositions — all five CLOSED / UNMERGED / DO NOT INTEGRATE AS WHOLE PR
- **#244:** stale lockfile candidate invalidated because rebasing it removed the current Golden DB-guard script. Preserve the source and failed attempt; do not reintroduce the old lockfile.
- **#246:** Google Auth 10.6.2 → 11.4.1 is a major-version change; defer pending a dedicated compatibility/security migration and exact-head CI.
- **#247:** Recharts 2.x → 3.11.3 is a major-version change; defer pending chart API migration and visual/regression coverage.
- **#250:** Lucide React 0.x → 1.96.0 is a major-version change; defer pending import/API compatibility checks and exact-head CI.
- **#253:** Vercel OIDC 4.0.8 → 6.0.8 is a major-version change; defer pending OIDC/WIF compatibility validation and exact-head CI.
- None of these five dependency deltas was integrated into `main`. Their branches/source commits remain historical evidence; do not treat closure as proof that the dependency upgrade was implemented.

### Final counts for this 10-PR mission
- 5 merged: #169, #111, #256, #110, #108.
- 5 closed unmerged / deferred: #244, #246, #247, #250, #253.
- 0 open among these ten PRs.
- Main push workflows on `8cf4ec819a7f15fb31c418271e01364f9ee733d6`: Student Dashboard Contract, Dependency Audit Report and PRIME Engine Dependency Audit — all completed SUCCESS.
- Repository-wide open-PR status is a separate inventory and must not be inferred from this 10-PR mission count.

### Safety and closure boundary
`PIPELINE_AUTOMATION_FROZEN=true`. No Production/Neon/Firestore writes, migrations, learner-data changes, Drive processing, triggers, retries, deployment promotion or unfreeze were performed by this read-back. The PR #108 operational acceptance work remains OPEN even though its PR is merged. Historical recovery outside this 10-PR mission, including the 58 closed-without-merge inventory and PR #42 provenance, is not declared complete.


## 2027-01-01 — FOLLOW-UP READ-BACK: DOCUMENTATION CHECKPOINT CI

- Current documentation checkpoint at time of this read-back: `755704bd5e71a5ec85a9e95d6e70ca4a4cb3b545`.
- GitHub Actions for push event on that exact SHA: **Dependency Audit Report — COMPLETED / SUCCESS** (run 53112749252); **Student Dashboard Contract — COMPLETED / SUCCESS** (run 53112749264). These are 2 successful workflow runs; do not inflate the count or claim other workflows ran on this SHA.
- The prior Vercel status for this checkpoint was **FAILURE: deployment rate limited; retry in 24 hours**. No successful Vercel deployment, Preview URL, Production alias, or served SHA has been verified. GitHub Actions success does not resolve the Vercel deployment block.
- The three canonical documents (this Return Point, Agent Handoff, and Execution Closure Ledger) are synchronized with this read-back. The subsequent documentation-only commits created by this synchronization require their own fresh CI read-back; results from the parent SHA are not transferable.
- Still not complete: full historical recovery/reconciliation of the 58 closed-without-merge PRs; complete named 77-PR checklist and evidence-backed per-PR INTEGRATE / DO NOT INTEGRATE decisions; PR #42 provenance/content recovery and disposition; verification of orphan branches and lost work; PR #108 operational acceptance evidence; successful Vercel deployment validation. No broad historical closure is claimed.
- Safety boundary unchanged: `PIPELINE_AUTOMATION_FROZEN=true`; no Production/Neon/Firestore writes, migrations, learner-data changes, deployment promotion, retries, triggers, or unfreeze authorized/performed by this read-back.


## 2027-01-01 — CONSOLIDATED RETURN-POINT READ-THROUGH / UNRESOLVED WORK REGISTER

**Source baseline read:** `main@dc456cea4406748bc894d91d251b727fc76f2e00`. The complete Return Point was read in sequential line ranges. The supporting Audit Register, Documentation Index, Closure Ledger, active PR Recovery Checklist, `AGENTS.md` and execution/preservation policy were cross-read for precedence and latest recorded evidence. This appendix consolidates omissions and corrects stale summaries; it does not claim that the underlying engineering or operational gaps have been closed.

### Authoritative PR counts — keep scopes separate
- **10-PR mission that began with ten open PRs:** CLOSED as a mission. Five merged (#169, #111, #110, #108 and auxiliary docs #256); five closed without merge/deferred (#244, #246, #247, #250, #253). The five dependency deltas were not integrated as submitted.
- **Original 17-PR Issue 58 recovery queue:** the last recorded state before the final four merges was 10 integrated + 3 closed without merge (#170, #109, #228) + 4 open (#108, #110, #111, #169). Those four subsequently merged. Derived disposition: 14 merged + 3 closed without merge; #256 is auxiliary and outside the 17.
- **Repository-wide inventory:** the last explicit full API snapshot in the Return Point is 82 unmerged PRs = 24 open + 58 closed without merge (26 Dec 2026). This is a historical baseline, not a fresh 1 Jan repository-wide recount. The old 77-PR checklist is superseded by the 82-PR recovery checklist and must not be reported as the live denominator. Refresh the full PR API inventory before publishing a current repository-wide count or claiming all 58 closed PRs resolved.

### Confirmed remaining work — not found as completed in the Return Point
1. **Historical PR and branch recovery:** per-PR semantic reconciliation of the 58 closed-without-merge inventory is not certified complete. The 82-item checklist records destinations, but the latest mission closure only closes the ten-PR mission and the 22-path #170 map. The orphan/no-PR branch census remains incomplete; the 33 branches previously identified without a PR were not semantically compared in full. GitHub cannot reveal uncommitted local working-tree changes.
2. **PR #42 / Golden Witness:** preserve its six provenance documents and the merged #223/#227 recovery. Do not merge the historical branch wholesale. Still open: the remaining Golden Witness criteria, independent Family Journey portability, persisted Family Awareness lifecycle, separate Teacher/Learner/Family projections, cumulative Portfolio memory, rejected-interpretation propagation, correction/version/derived-projection behavior, late lesson chronology, stale proposal reconciliation, planned-versus-completed activity, Next verification transport and audience badge language. Existing Eduarda seven-lesson and Louise approved canonical records must not be reprocessed or overwritten; their remaining tracker/lessonId equivalence needs evidence.
3. **Production acceptance / Issue #112:** Gates A/B/C remain BLOCKED / NOT STARTED in the latest recorded gate review. The Preview Google login was reported successful by the owner; that is not proof of Machine execution. G6 Process click and G7 Neon Preview persistence were NOT EXECUTED. Real authenticated learner/guardian relation, real teacher session, GL-003, Gustavo historical-source witness, live provider/Meet evidence, and Production served-SHA/runtime remain NOT VERIFIED.
4. **Neon / migrations / schema:** Production ledger has 20 completed migrations; 16/20 hashes were verified in the recorded read-only check. Five migration names were absent from main; one source was recovered from a historical branch and matched its ledger checksum, while four sources remained unrecovered. Do not fabricate SQL or run migrations. Reconcile live nullable `pipeline_runs.transcriptId` versus required Prisma field, `transcripts.pipelineRunId` lineage, and the authority-table/model drift before proposing any schema action.
5. **Automation and external access:** `PIPELINE_AUTOMATION_FROZEN=true` remains. Drive/Meet automation, manual source execution, retry and ingestion are not authorized by CI or documentation. Meet organizer OAuth/refresh-token scope and the archival boundary of `moveToProcessed()` remain unresolved. The manual Firebase/GCloud writer scripts are preserved; SDK/script retirement is not complete.
6. **Documentation audit:** D1 is CLOSED only for internal navigation in its stated 112-document scope; external HTTP/authentication was not tested. D2 remains IN PROGRESS (three overlap passes, not a completed full authority matrix). D3 remains NOT STARTED. Do not call the documentation audit complete.
7. **REC lanes:** REC-01 CLOSED; REC-02 MERGED / CI_VERIFIED; REC-03 CLOSED; REC-04's bounded privacy inventory is merged, but retention policy remains POLICY_REVIEW_REQUIRED and is not approved/operational. REC-05–REC-11 must be read from the lane register and individually evidenced; no blanket closure is established here.
8. **Branch protection:** REC-00B ruleset is recorded active with one approval and owner/admin bypass. The non-admin direct-push rejection test was not performed; the verification remains partial. The explicitly scoped bypass authorization was for #169, #111 and #256 only; do not extend it by inference.
9. **Vercel / current documentation commit:** on `dc456cea4406748bc894d91d251b727fc76f2e00`, GitHub Actions Dependency Audit Report and Student Dashboard Contract completed SUCCESS (runs 53113242817 and 53113242841). Combined Vercel status is FAILURE due to deployment rate limit. No Preview/Production served SHA or Production alias is proven by this result.

### Corrections to previous summaries
- The 10-PR mission is complete, but the wider 82-PR historic inventory is not thereby complete.
- PR #42 has recovered provenance and selected implementation, not complete product/acceptance closure.
- The 58 closed-without-merge count is from the 26 Dec inventory snapshot, not a fresh current count.
- Commit `dc456cea` updated the Closure Ledger only; it did not synchronize the Return Point, Handoff and Ledger together. This branch is the corrective synchronized documentation pass. Its commits are not yet merged into main and no PR is created by this appendix.

### Next single control sequence
1. Reconcile the live repository-wide PR/branch inventory against the 82-item checklist, with one disposition per PR and one destination per unique delta; include all closed PRs and orphan branches.
2. Continue #42 requirement-to-code-to-test reconciliation, without new features or wholesale historical merges.
3. Keep Production acceptance, migration/schema reconciliation and automation activation blocked until their own gates and explicit authorizations are satisfied.
4. Re-read all affected canonical documents after this branch update; only then decide whether a documentation PR is appropriate. Do not merge this branch or alter Production as part of this read-through.

**Safety:** no Production/Neon/Firestore writes, migrations, learner-data changes, Drive operations, triggers, retries, ingestion, deployment promotion, secret/OAuth change or unfreeze was performed by this documentation pass.
