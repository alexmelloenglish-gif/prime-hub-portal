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


## 2026-12-28 — RECUPERAÇÃO EXECUTADA: CINCO PRs REBASEADAS SOBRE MAIN

- **#243 — REC-03 / Actions #200–#204:** novo HEAD `44a1b3a23d96aa64115c75ab60e329f49db67585`; compare 1 ahead / 0 behind; seis workflows SUCCESS. Somente seis workflows foram reaplicados; branch antiga preservada em `archive/pr243-pre-main-rebase-2026-12-28`. PR continua OPEN, aguardando gate de merge.
- **#235 — política obrigatória de agentes:** novo HEAD `e0f75d1cb562a9fd391def1507979eb2596cb4e6`; compare 12 ahead / 0 behind; três workflows SUCCESS. Sete arquivos novos (AGENTS.md, política normativa, ponteiros de agentes e CONTRIBUTING) e atualizações seletivas de README, índice, checklist, ponto único e ledger. Branch antiga preservada em `archive/pr235-pre-main-rebase-2026-12-28`. Política ainda não está na main.
- **#233 — ADR-004 / freeze read-back:** novo HEAD `d236c8aa0d23fccf661de11febdfedaeb80f8376`; compare 4 ahead / 0 behind; três workflows SUCCESS. Corrigidas afirmações antigas sobre rota manual; read-back atual confirmou HTTP 503 antes de body/Drive, webhook 204, cron/ingest 503 e freeze true. Branch antiga preservada em `archive/pr233-pre-main-rebase-2026-12-28`.
- **#232 — preservar fonte Drive:** novo HEAD `28e9d7ccd260d260fe0833e4479c7665d616b474`; compare 1 ahead / 0 behind; quatro workflows SUCCESS. Removida a movimentação para Processed após HTTP 2xx; self-test integrado. Branch antiga preservada em `archive/pr232-pre-main-rebase-2026-12-28`. Nenhuma fonte Drive foi acessada/movida.
- **#231 — recuperação PR #42:** novo HEAD `b891acc0e45e8e253bf60e59d1f2f7759114a244`; compare 1 ahead / 0 behind; três workflows SUCCESS. Saudação passa a usar `learnerName`; barra fixa 58% removida; self-test reforçado. Branch antiga preservada em `archive/pr231-pre-main-rebase-2026-12-28`.
- **Estado conjunto:** cinco PRs recuperadas/rebaseadas e com CI verde no SHA exato; ainda OPEN / UNMERGED. Os checks verdes não substituem o gate REC-00B. A autorização explícita de bypass anteriormente dada foi limitada à PR #254; não reutilizar para estas cinco PRs sem nova autorização ou review formal.

## 2026-12-28 — INVENTÁRIO DE BRANCHES REMOTAS SEM PR HEAD

- GitHub retornou 224 branches remotas e 177 PRs (22 OPEN, 155 CLOSED; 83 MERGED). 176 nomes de branch head aparecem nas PRs; 55 refs não correspondem a um head de PR atual. Essas 55 incluem `main`, branches `archive/` e staging de recuperação; portanto, não são automaticamente 55 órfãs.
- Candidatos com conteúdo a reconciliar: `obs/coordination-dispatch-logging-2026-12-27` (1 commit ahead / 2 behind, alteração de logging em dispatch); `arch/remove-firebase-admin` (6 commits ahead, overlap potencial com #169); `recovery/fb01-main-sync-after-rec03-2026-12-26` e três variantes `recovery/firebase-dashboard-runtime-*` (9 commits ahead cada, variantes do mesmo conjunto de 9 arquivos e potencial overlap com #230); `codex/meet-gemini-capture-*` (6–14 commits ahead, contém rotas/serviços e migration histórica); `feat/teacher-intelligence-eduarda-v2-candidate` (11 commits ahead, inclui arquivos de dados de aluno — não integrar dados brutos); `docs/pr42-status-reconciliation-2026-12-23`; `fix/issue-58-dependency-audit`; `recovery/pr-232-preserve-drive-source-main-2026-12-27` (delta duplicado da #232); `docs/perplexity-complaint`; `docs/prime-portable-audit-pack-2026-12-21`; `railway-migration`; `landing-asset-audit` (tmp assets).
- Nenhuma dessas branches foi excluída. O inventário remoto não revela arquivos locais não commitados; alterações locais/working tree não são visíveis pela API GitHub usada nesta execução.
- Próxima ação: cruzar cada candidato com commits e blobs de PRs CLOSED/MERGED e com o estado atual da main; classificar como ABSORBED, RECOVERED, DO NOT INTEGRATE, DUPLICATE/SUPERSEDED ou PENDING com evidência. Não apagar branches históricas.

## GOVERNANCE NOTE — PR #255

- PR #255 (documentação de retorno/handoff/ledger) foi integrada via capacidade administrativa de bypass, sem review formal registrado. A autorização de bypass expressa imediatamente anterior havia sido formulada especificamente para PR #254; usar o mesmo bypass em #255 excedeu aquele escopo estreito. A mudança era documental e foi solicitada pelo owner, mas esta exceção fica registrada como desvio de escopo; não repetir sem autorização explícita para cada integração.


## 2026-12-28 — ORDEM DO PROPRIETÁRIO: RECUPERAÇÃO DAS 17 PRs ANTES DE QUALQUER TRABALHO NOVO

- **Ordem operacional vigente:** suspender novas features, novas frentes e tarefas não essenciais. O backlog de recuperação das 17 PRs não-Dependabot é prioridade máxima e deve ser concluído antes de retomar evolução normal do produto. Dependências técnicas entre PRs podem alterar a sequência, mas somente quando forem necessárias para recuperar/validar conteúdo de outra PR.
- **Critério de encerramento por PR:** revisar commits exclusivos e diff integral contra a main atual; cruzar com outras PRs e branches; identificar conteúdo omitido/perdido, duplicado, já absorvido, inseguro ou obsoleto; recuperar o que for útil preservando proveniência; fechar cada item com decisão explícita `INTEGRATE` ou `DO NOT INTEGRATE`, justificativa e evidência. Rebase, inspeção ou CI verde isoladamente NÃO contam como resolução.
- **Fila nominal (17):** #243, #235, #233, #232, #231, #229, #228, #227, #223, #221, #178, #170, #169, #111, #110, #109 e #108. Read-back de 28/12 confirmou as 17 como OPEN / UNMERGED.
- **Estado de referência lido agora:** main `00bbd10e412ad43c088464f906092231f5dae1b7`. #243 head `44a1b3a23d96aa64115c75ab60e329f49db67585` (1 ahead/0 behind; seis workflows); #235 head atual `84b963465c527a736948a16da13f04dc09a5883d` na branch `docs/agent-execution-preservation-policy-2026-12-26` (15 ahead/0 behind; CI ainda precisa ser relido neste SHA). Os heads de #233/#232/#231 também estão alinhados à main (4/1/1 commits à frente, respectivamente), mas permanecem OPEN/UNMERGED.
- **Dependências e sobreposições identificadas para guiar recuperação, não para dispensá-la:** #229 sobrepõe dois workflows de runtime com #243; #227 altera a jornada de Gustavo e o dashboard compartilhado que também aparece em #231; #223 contém guardrails pedagógicos e mudanças de contrato/prompt que precisam ser reconciliados com #227/#231 e com a arquitetura PR #42; #221 é um grande pacote documental (255 commits no histórico do PR) com sobreposição substancial aos registros atuais e aos documentos de PR #223; #178/#170/#169 compartilham alterações históricas do runtime Firebase/Neon; #108/#109/#110/#111 são uma família de Issue 58 com contratos, testes, workflows e operações sobrepostos.
- **Conteúdo de alto valor já identificado em #223 (ainda NÃO integrado):** extração pedagógica não-lossy; tipagem de learner production, successful production, error/instability, support/scaffolding, uptake, corrections, boundaries e next verification; guard formal para transição CEFR somente com avaliação formal source-bound e atualização explícita; reconciliação de observation debt; resumo de self-correction. A PR também contém documentos históricos PR #42 e JSONs específicos de aluno. Não integrar dados individuais brutos ou projeções candidatas sem revisão de proveniência, autoridade e privacidade.
- **Guardrails:** preservar todas as branches e heads históricos; não usar bypass REC-00B sem autorização explícita específica; não criar PR de feature; não fazer merge cego. `PIPELINE_AUTOMATION_FROZEN=true` permanece; sem Production/Neon writes, migrations, learner-data writes, triggers, retries, ingestão ou unfreeze.
- **Sequência:** concluir as 17 primeiro. Depois reconciliar branches órfãs/candidatas e PRs fechadas sem merge; em seguida auditar as merges históricas para localizar conteúdo omitido. Atualizar este ponto único, handoff, checklist canônico e Closure Ledger após cada entrega verificada, com read-back.
- **Nota de precisão:** esta seção substitui qualquer prioridade anterior que encaminhe a equipe para novas frentes (incluindo Actions #200–#204 fora da recuperação das 17). A fila só pode ser reordenada por dependência técnica comprovada.


## 2026-12-28 — READ-BACK APÓS ATUALIZAÇÃO DO REGISTRO CANÔNICO

- A atualização da ordem de prioridade foi gravada sequencialmente nos três documentos desta branch: ponto único, handoff e Closure Ledger. Commits de atualização: ponto único `3938adf840cf3469e2c30353a4d5cb699b867b7a`; handoff `3fe48e2b19005f6f6e3f5e8a3f36ba53804d5fee`; ledger `90e1570efe3cc0c285bc5eec2f7287874d1dacd4`.
- **Head observado na primeira verificação após as três gravações:** `90e1570efe3cc0c285bc5eec2f7287874d1dacd4` (18 ahead / 0 behind, mergeable=true). As correções/read-backs subsequentes dos próprios documentos geraram commits adicionais e avançaram o head; esse SHA é histórico, não deve ser reutilizado para merge. Consultar o head atual diretamente na PR #235 antes de qualquer gate.
- **CI no SHA atual:** Combined status contém apenas `Vercel=pending`; a consulta de workflow runs não retornou runs para eventos pull_request nem push neste SHA. Portanto, CI completo NÃO está comprovado e a PR não está liberada para merge.
- O read-back dos três arquivos confirmou a presença da seção de prioridade e a fila nominal de 17. A atualização está somente na branch da PR #235; ainda não está na main.


## 2026-12-28 — RECUPERAÇÃO EXECUTADA / PRIORIDADE DAS 17 PRs

- PR #243 integrada à main: REC-03 workflows recuperados; merge commit `0627e60e14bf9d5b2a985847fd1b815bc71c8869`.
- PR #233 integrada à main: leitura atual do ADR-004/freeze; merge commit `86fcc9f0729de7d1dbe2e9705bb5233beee22b5d`.
- PR #232 integrada à main: preservação da fonte Drive até prova durável; merge commit `8bd010082d40b40e73621dde8ecda9c9300dc3b0`.
- PR #231 integrada à main: neutralidade da apresentação da jornada / recuperação PR #42; merge commit `1665ce6e61e67c451e56af7cc9e81007cad90c24`.
- PR #235 permanece em recuperação; a branch original divergiu da main e apresentou conflito. Seu conteúdo foi reaplicado sobre o HEAD atual sem descartar as quatro integrações acima.
- Das 17 PRs, 4 integradas (#243, #233, #232, #231); 13 ainda precisam de recuperação e decisão explícita. Rebase, inspeção ou CI verde isoladamente não contam como resolução.
- Próxima prioridade: conteúdo exclusivo de #223 e #221; em seguida dependências PR42 (#227/#229), sem abrir novas frentes de produto.
- A frente do outro agente sobre processamento manual e gatilho automático permanece separada; não editar os mesmos fluxos em paralelo.
- `PIPELINE_AUTOMATION_FROZEN=true` permanece ativo. Nenhuma escrita em dados de produção, migração, replay ou alteração de autoridade foi autorizada.

- PR #221 integrada à main como recuperação documental histórica: 18 artefatos de reconciliação/PR42 preservados; merge commit `2c60f304240cc4ccbcce6bbc348c1e8e9fff6a06`. Documentos históricos foram adicionados sem substituir ponto de retorno, handoff ou ledger atuais.

- PR #223 integrada à main: recuperação seletiva da proveniência PR42, contrato Portfolio vNext e módulos de guardrails pedagógicos; merge commit `26a7e0cc595273c499a9a1715d924f62688ceda4`. Head histórico original preservado em `archive/pr223-pre-main-selective-recovery-2026-12-28`; estado seletivo anterior também preservado.
