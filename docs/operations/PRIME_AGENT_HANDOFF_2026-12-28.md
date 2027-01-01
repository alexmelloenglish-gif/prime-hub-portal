# PRIME DIGITAL HUB — HANDOFF VIGENTE

## 2027-01-01 — HANDOFF LIVE / 10-PR RECOVERY

- Current main: `0229da14dba9764a6bc1edd7224ef2e9b16157b6`.
- Initial 10 open PRs: #244, #246, #247, #250, #253, #169, #111, #110, #108 and #256.
- **Closed/deferred without merge:** #244, #246, #247, #250 and #253. Original refs and the invalid #244 rebase attempt are preserved; no package changes from those PRs reached main.
- **Open:** #169, #108, #111, #110 and #256.
- #169 exact head `33b14e0f94ea6bc787a58f3168c4ffe6ae2e22a5`: 4/4 exact-head checks SUCCESS, two-file UI correction, no human review.
- #108 exact head `d2ca5032fc989a4f6e202e1357a9793f6f93ae60`: five Actions workflows SUCCESS + Vercel Preview Comments SUCCESS; still DRAFT. The older 28 Dec entry for head `5f6247a` and rate-limited deployment is historical and superseded by this exact-head CI result; no Preview deployment/served SHA or operational acceptance is proven.
- #111 exact head `97bcf5e4d8307e58861f744d2f9b213b3f5d42ea`: five exact-head Actions workflows SUCCESS; `npm audit --omit=dev` reports zero production advisories after the `@grpc/grpc-js 1.14.6` correction. Full install advisories include dev dependencies and are not a production finding.
- #110 exact head `d087879ccb39488dc5d7b91b42d329439ed5572d`: new exact-head checks for Golden Runtime, Coordination Runtime and Student Dashboard are in progress after event-backfill and redirect correctness fixes. No old-head CI transferred; no approval or merge.
- #256 documentation PR remains auxiliary and open; review findings on the single return point and per-file #170 delta map are being corrected on its existing branch.
- Only merge after complete exact-head checks, resolved review findings, human approval and applicable owner authorization. No bypass used.

### Immediate next actions
1. Re-read #110 latest checks and review after the new commits; address only findings confirmed against current code.
2. Verify #111 final audit artifact and update the dependency ledger with exact SHA/run evidence.
3. Reconcile the #170 22-file disposition map and the #108 stale check-status text in #256; re-run documentation checks and automated review.
4. Obtain human review on #169 and #108. Their CI passes are not equivalent to runtime acceptance or Production proof.

### Safety
`PIPELINE_AUTOMATION_FROZEN=true`; no Production/Neon/Firestore writes, migrations, learner-data writes, Drive operations, triggers, retries, ingestion, deployment or unfreeze. REC-00B unchanged; no admin bypass.
## 2026-12-28 — Execution Supervisor #2

### Estado confirmado
- Repositório: `alexmelloenglish-gif/prime-hub-portal`.
- HEAD `main`: `db12b716aa1da7641a869b529e954761c4111484` (live GitHub read-back).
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

## LIVE OVERRIDE — 2026-12-28 / main db12b716aa1da7641a869b529e954761c4111484

- Fila original das 17: 9 MERGED (#243, #235, #233, #232, #231, #229, #227, #223, #221); 1 DO NOT INTEGRATE / CLOSED-UNMERGED (#170); 7 OPEN (#228, #178, #169, #111, #110, #109, #108).
- PR #235 MERGED em db12b716; PR #170 CLOSED/UNMERGED por disposição superseded; PR #17 é histórico e foi MERGED em 12/09/2026.
- Lane manual/automatic-run é independente e de identidade técnica não confirmada; não afirmar que é Copilot ou do proprietário. Não tocar nessa lane em paralelo.
- Próxima ação: resolver #178/#169 com recuperação seletiva e, depois, a família #108–#111. #228 depende de #169.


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
3. **PR #108 — branch histórica arquivada e branch ativa sincronizada seletivamente.** Head original 06bd1f39ff0b7e9213c93af4e87452b6d81ac8e4 preservado em archive/pr108-pre-current-main-recovery-2026-12-28. Branch ativa chore/issue-58-prime-engine-closure foi reconstruída sobre main e1293eb3ab8ae85fe259e955d67ac105876d60c7; compare = 1 ahead / 0 behind. Novo head 5f6247a30f5bf7e39a70f659849cce58fb6ca461, com seis arquivos de implementação: health endpoint de providers protegido por token; autorização de learner no check-in Gustavo; continuação canônica validando Teacher Authority persistida por ValidationTask; persistência de authorityStatus no manifest; export de ProviderId e módulo provider-health. PR permanece OPEN / DRAFT; não foi mergeada. Snapshot histórico superseded: o head atual de #108 (`d2ca5032fc989a4f6e202e1357a9793f6f93ae60`) passou cinco workflows Actions e Vercel Preview Comments; não equivale a deploy/Preview ou aceitação operacional. O corpo descritivo da PR ainda contém SHAs/divergência históricos e precisa ser atualizado antes da conclusão.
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


## 2026-12-28 — exact-head refresh #108/#111

### PR #108 — selective recovery verified

- Exact head `39b69e72d5e337656a1f864bde972e0313c9990f`; 11 ahead / 0 behind; 10 files; OPEN / DRAFT / UNMERGED.
- Broad umbrella DO NOT INTEGRATE. Active branch retains only Gustavo check-in account/learner relation guard and token-protected provider-health endpoint, plus minimal type export, env documentation and tests. Uncalled ValidationTask overload and manifest authorityStatus extension were removed.
- Provider health: Gemini default model aligned, 5-second abort timeout, stable sanitized error codes, unconfigured providers excluded from pool health calculation. Synthetic runtime test covers healthy/degraded/unhealthy/not_configured, timeout, sanitization and credential redaction.
- Exact-head GitHub Actions **5/5 SUCCESS**: Student Dashboard #52366632280 (provider health runtime PASS, check-in access test, TypeScript, Next build), Golden #52366632362, Coordination #52366632420, Agent Coordination #52366632364, Dependency Audit #52366632305.
- Vercel status FAILURE: daily deployment limit. No Preview/served SHA. Real Gustavo/guardian Production relation NOT VERIFIED; route correctly denies until an authorized relation exists. No relation/learner/Production write.
 
### PR #111 — exact-head validation refreshed

- Exact head `ea11f70c327288c3b0c1e4cbff85c023b18c43bd`; 2 ahead / 0 behind; 7 files; OPEN / UNMERGED.
- Exact-head workflows **5/5 SUCCESS**: #52366813015, #52366813040, #52366813050, #52366813043, #52366812996.
- Production-only npm audit artifact #18079059394; SHA-256 `faa0c769d34ace1bfa795a7c089d64bb95e0f603dc2bb4393a11e14324da4df3`; npm exit 0; **0 advisories**. The earlier 27-advisory result belongs to stale historical head only.
- Vercel status FAILURE due deployment rate limit; no Preview/served SHA.

### Current original queue

- #110: `9568d98188836502db3e4562f49d70fa6f553a88`, 4/4 SUCCESS, Golden artifact #18079012441 confirms teacher authority redaction and lease recovery; Vercel/Production runtime not verified.
- #169: `da7564849cb3360663ef6c503fecbd3508dde52b`, 5/5 GitHub check-runs SUCCESS; Vercel FAILURE, empty Preview URL, no served SHA or maintainer review.
- #109, #170, #228: CLOSED / DO NOT INTEGRATE. Original refs preserved.
- Queue remains 10 INTEGRATED + 3 DO NOT INTEGRATE + 4 OPEN (#108, #110, #111, #169). #256 is auxiliary, not part of 17.
- No merge, deployment, Production writes/migrations, learner mutation, relation creation, real retry, trigger, ingestion or change to `PIPELINE_AUTOMATION_FROZEN`.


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




### PR #170 — 22-path map complete
- #170 is CLOSED / UNMERGED and remains DO NOT INTEGRATE as a whole. Its 22 changed paths now have explicit destinations in the Closure Ledger and Recovery Checklist. Do not repeat this inventory or import the stale lockfile/runbook package. The useful README/WIF scope corrections are selectively recovered in the current docs PR #256; manual writer scripts and Firebase SDK maintenance path remain preserved. #230 already absorbed the dashboard runtime removal; #178/main supersedes older availability code.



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
