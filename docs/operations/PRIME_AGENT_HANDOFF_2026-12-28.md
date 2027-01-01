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


## 2026-12-28 — RECOVERY UPDATE AFTER PR #229 MERGE

- **Integrated PRs:** #243, #233, #232, #231, #221, #223, #227 and #229. Count: **8/17 integrated; 9 remain open** (#235, #228, #178, #170, #169, #111, #110, #109, #108).
- **PR #229:** merged after exact-head CI 4/4 SUCCESS; merge commit `34bb5c4837462365c59746b89107c984a851ba1d`. The runtime witness now fails closed unless both database URLs target the exact disposable local PostgreSQL fixture. Original and intermediate heads were preserved in archive refs. This is CI/runtime-witness safety, not permission to unfreeze Production automation.
- **PR #235:** mandatory agent policy, AGENTS.md, Copilot instructions and provider pointers are still unmerged. Its prior candidate `2556a81c0fd5c91df9db6baa91fa72f1e381ef4f` is preserved in `archive/pr235-pre-pr229-merge-sync-2026-12-28`; the branch is being reapplied to current main@34bb5c. New SHA requires fresh exact-head checks and read-back. Until merged, the policy is not globally present on main.
- **Remaining work:** #235 first; then #178/#169/#170 as one overlapping Firebase/Neon family; then #108–#111 as the Issue 58 family; #228 after #169 disposition. #228, #178, #170, #169, #111, #110, #109 and #108 remain open and must each receive a final decision.
- **Separate automation lane:** manual processing and automatic-run trigger remain with the other agent. This recovery lane does not edit those paths and must not block unfreezing the automation work once its owner-defined gates are met.
- **Guardrails:** `PIPELINE_AUTOMATION_FROZEN=true`; no Production/Neon/Firestore writes, migrations, learner-data mutations, triggers, retries, ingestion or unfreeze were performed.
- **Counting rule:** only merged plus read-back counts. A rebase, green CI or documentation branch is not closure.


## 2027-01-01 — PR #108 provider-health closure correction

- Scope: /api/health/providers is a protected, read-only diagnostic endpoint. It requires the independent PRIME_HEALTH_TOKEN; missing configuration returns 503 and invalid token returns 401. No token was generated, committed, or configured by this work.
- OpenAI model correctness: the health probe now uses the same configured/default model as generation (PRIME_OPENAI_MODEL or gpt-5.6) and verifies that exact model ID is present in the authenticated /models catalog. A 2xx catalog response without the selected model is unhealthy with stable model_not_available; malformed catalogs fail closed. This avoids reporting the OpenAI provider healthy solely because the API key can list models.
- Synthetic verification: scripts/provider-health-self-test.ts now covers a matching model catalog and a 2xx catalog that omits the configured model. Run with npm run model-provider:self-test; all fetches are injected synthetic responses and do not contact external providers.
- Operational status: no provider credentials were read into logs or changed; no secret was created; no Production request, data write, deployment, or unfreeze occurred. Vercel Preview remains NOT VERIFIED for this repository/commit. This entry records code and test intent; it is not a claim of passing CI until the exact new SHA completes its workflows.
