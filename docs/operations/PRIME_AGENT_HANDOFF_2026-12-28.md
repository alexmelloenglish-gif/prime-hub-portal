# PRIME DIGITAL HUB — HANDOFF VIGENTE
## 2026-12-28 — Execution Supervisor #2

### Estado confirmado
- Repositório: `alexmelloenglish-gif/prime-hub-portal`.
- HEAD `main`: `7c72df8759902bd053dce9766e0f4284d91e2b77`.
- PR #254 merged via squash. Os três workflows obrigatórios passaram no SHA exato `b79c35f794bc43ea42d7633bb12586b63f13b146`.
- REC-00B (ruleset 30600903) segue ativo. Exige PR + 1 aprovação; a PR #254 não tinha aprovação registrada. O GitHub aceitou o merge pela capacidade de bypass sempre habilitada para RepositoryRole/admin, autorizada explicitamente pelo proprietário. Nenhuma alteração ao ruleset.
- Dependabot agenda updates rotineiros mensalmente, limite npm 3 e Actions 2. Cinco PRs problemáticas (#245, #248, #249, #251, #252) foram fechadas como DEFERRED; branches preservadas. #244, #246, #247, #250 e #253 continuam abertas.

### Missão prioritária — recuperar 17 PRs
A prioridade não é ampliar governança ou criar funcionalidades novas. É recuperar trabalho existente e reduzir backlog com decisões completas e rastreáveis.

Fila nominal: #243, #235, #233, #232, #231, #229, #228, #227, #223, #221, #178, #170, #169, #111, #110, #109, #108.

Para cada PR:
1. Ler PR, commits completos e diff por arquivo.
2. Comparar a branch com a main atual e identificar conteúdo exclusivo, sobreposição, commits já incorporados e dependências.
3. Ler CI no SHA exato; se ausente ou obsoleto, identificar o que precisa ser reexecutado.
4. Verificar se branch ainda existe, se tem commits não alcançados por main e se está associada a outra PR.
5. Decidir explicitamente `INTEGRAR` ou `NÃO INTEGRAR`, justificando com evidência.
6. Quando integrar, reaplicar seletivamente o conteúdo útil sobre main atual, preservar autoria/proveniência e validar antes do merge.
7. Atualizar o ponto único, Closure Ledger e este handoff após cada entrega confirmada.

Não usar categorias vagas como “parcialmente analisada”. Uma PR só sai da fila com decisão final, evidência e recuperação concluída ou justificativa fundamentada de não integração.

### Prioridade de execução
1. #243 — REC-03 / Actions #200–#204.
2. #235 — política obrigatória de execução/preservação dos agentes.
3. #233 — ADR-004 e leitura do freeze.
4. #232 — preservar fonte Drive até prova durável da Learning Machine.
5. #231 e #227 — recuperação PR #42 / neutralidade de apresentação e jornada data-driven.
6. Depois, #229, #228, #223, #221, #178, #170, #169, #111, #110, #109 e #108, reordenando somente quando dependências comprovadas exigirem.

### Branches órfãs e commits não alcançados
- A listagem inicial excedeu 200 branches e não foi completada em todas as páginas.
- Não excluir branches, refs archive ou branches de PRs fechadas antes de mapear seus commits exclusivos.
- Construir matriz branch → PR(s) → main ancestry → commits exclusivos → conteúdo recuperável → destino.
- Distinguir branches realmente órfãs de branches preservadas intencionalmente como archive/recovery e de branches ativas sem PR.

### Guardrails que permanecem
- `PIPELINE_AUTOMATION_FROZEN=true`.
- Sem Production/Neon write, migration, learner-data write, trigger, retry, ingestão ou unfreeze sem autorização explícita.
- Sem merge cego. O bypass REC-00B só deve ser usado quando autorizado explicitamente e com CI/diff verificados; nunca simular aprovação de revisor.
- Não declarar progresso por inspeção: contabilizar somente PRs com decisão final e conteúdo recuperado/descartado justificadamente.

### Fonte canônica e read-back
- Ponto único: `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`.
- Ledger: `docs/operations/PRIME_EXECUTION_CLOSURE_LEDGER.md`.
- Este handoff é instrução de execução e fila nominal; o ponto único continua sendo a fonte do estado corrente.
- O handoff histórico `PRIME_AGENT_HANDOFF_2026-11-05.md` não deve ser tratado como estado vigente.

**Próxima ação imediata: abrir o diff integral da PR #243 e executar sua recuperação/decisão; não iniciar nova auditoria geral.**


### 2026-12-28 — PR #233 ADR-004 freeze read-back
- Confirmed current main SHA `00bbd10e412ad43c088464f906092231f5dae1b7`: manual Admin route returns 503 before body/sourceFileId/Drive acquisition while frozen; webhook 204, Drive cron 503, ingest 503; `vercel.json` schedules Meet Attendance only; freeze literal true.
- PR #233's documentation delta was selectively reapplied over current main in `docs/recover-pr233-freeze-readback-current-main-2026-12-28`; original branch preserved as `archive/pr233-pre-main-rebase-2026-12-28`.
- State `RECOVERED_ON_CURRENT_MAIN_BRANCH / CI_PENDING`. No source access or trigger; Issue #112 Gates A/B/C remain BLOCKED / NOT STARTED.


## 2026-12-28 — RECOVERY UPDATE AFTER PR #227 / PR #229 REBASE

- **PRs integrated from the 17-PR recovery queue:** #243, #233, #232, #231, #221, #223 and #227. Count: **7/17 integrated; 10 remain open** (#235, #229, #228, #178, #170, #169, #111, #110, #109, #108).
- **PR #227:** merged after exact-head CI 4/4 SUCCESS; merge commit `652f96ae39066b12813c0813f9ec5f1e9f8b99f9`. The Gustavo Family Journey route now resolves the authenticated account through `getStudentDashboardState(session.user)`, fails closed without access, and checks canonical studentId `stu_4c4da6c04ac4`. It preserves PR #231's neutral `JourneyPresentationConfig` and adds an access self-test. No learner data was written.
- **PR #229:** original head `6f7ba2c6f553c3a9ceba991a964b34db8af981c3` preserved in `archive/pr229-pre-main-rebase-2026-12-28`; intermediate candidate `59765301148e9d146d146eeb7dca5ee27ea46c96` preserved in `archive/pr229-pre-pr227-merge-sync-2026-12-28`. Current branch rebased selectively onto main@652f96a; new head `9da926d5186de94f151ae5118bee9063c789a7ca`, one commit ahead / zero behind, seven files. Added fail-closed disposable-PostgreSQL guard to Golden Runtime Witness and retry-state witness, plus CI gates and self-test. Exact-head checks have not yet appeared; do not count #229 as integrated.
- **PR #235:** policy content (AGENTS.md, Copilot instructions, single normative policy and provider pointers) remains unmerged. Prior head `2652d58ab162e971bb30b0b7839cd48007766357` preserved in `archive/pr235-pre-pr227-main-sync-2026-12-28`; this recovery commit reapplies the policy files to current main and refreshes the operational records. Its new SHA must pass exact-head CI before merge. Until merge/read-back, these instructions are not globally present on main.
- **Next execution order:** (1) verify #229 exact-head checks and resolve any workflow failures; (2) complete #235 current-main sync and integrate policy; (3) #178/#169/#170 as one Firebase/Neon overlap family; (4) #108–#111 as the Issue 58 closure family; (5) #228 after its #169 documentation target is settled. Reorder only for a proven dependency.
- **Other agent lane:** manual processing and automatic-run trigger remain owned by the other agent; do not edit those paths in parallel. The recovery queue is separate and must not block the automation unfreeze work.
- **Guardrails:** `PIPELINE_AUTOMATION_FROZEN=true`; no Production/Neon/Firestore writes, migrations, triggers, retries, ingestion, or learner-data mutation were performed or authorized here.
- **Counting rule:** only merged-and-read-back integrations count as resolved. Rebase, passing CI, and documentation updates alone do not.
