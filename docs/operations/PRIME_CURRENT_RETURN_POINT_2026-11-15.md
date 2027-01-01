# PRIME Digital Hub — ponto único de retomada

## 2027-01-01 — LIVE OPEN-PR RECOVERY SUPERVISOR

**Live repository baseline:** `main = 0229da14dba9764a6bc1edd7224ef2e9b16157b6`. This is the current GitHub main read-back; older dated snapshots below remain historical evidence only.

### Mission stock — 10 PRs open at mission entry
- **5 closed / deferred, no merge:** #244 (stale lockfile rebase removed the current Golden DB-guard script; invalid candidate preserved), #246 (Google Auth major migration), #247 (Recharts major migration), #250 (Lucide major migration), #253 (Vercel OIDC major migration). Source heads and the failed #244 attempt remain in separate archive refs. No dependency update from these PRs was placed on main.
- **5 remain open:** #169, #108, #111, #110 and auxiliary documentation PR #256. All remain unmerged and require human review; no admin bypass was used.
- #169 — head `33b14e0f94ea6bc787a58f3168c4ffe6ae2e22a5`, 1 ahead / 0 behind, 2 files, exact-head checks 4/4 SUCCESS. No submitted human review.
- #108 — head `d2ca5032fc989a4f6e202e1357a9793f6f93ae60`, 1 ahead / 0 behind, 10 files, exact-head Actions 5/5 SUCCESS plus Vercel Preview Comments SUCCESS. It is still DRAFT; no Preview deployment/served SHA or operational acceptance has been proven.
- #111 — head `97bcf5e4d8307e58861f744d2f9b213b3f5d42ea`, 2 ahead / 0 behind, 8 files. Exact-head workflows 5/5 SUCCESS; production-only npm audit reports **0 advisories** after updating `@grpc/grpc-js` to 1.14.6. The full install still prints development-inclusive advisories; do not call the full dependency tree clean.
- #110 — head `d087879ccb39488dc5d7b91b42d329439ed5572d`, 3 ahead / 0 behind, 26 files. Exact-head Golden Runtime, Coordination Runtime and Student Dashboard workflows are rerunning after two targeted fixes (idempotent approval-event backfill and truthful finalization redirect). Await their completed results and a fresh review; previous-head CI does not certify this new SHA.
- #256 — current docs branch head `c95dde2531d0c9ec301c86f8d0e5b55aa2a5592f` before this review-fix update; 8 documentation files, exact-head checks 4/4 SUCCESS. Documentation review findings are being resolved in this branch; it is not merged.

### Prioritized action
Finish the exact-head checks and automated review on #110; read back the final dependency ledger and exact audit artifact on #111; resolve the documentation findings in #256; then obtain owner/human review on #169 and #108. Do not merge or use REC-00B admin bypass without explicit owner authorization. Do not infer Preview/runtime or Production acceptance from Vercel Preview Comments.

### Guardrails
`PIPELINE_AUTOMATION_FROZEN=true` remains. No Production/Neon/Firestore writes, schema migrations, learner-data writes, Drive changes, triggers, retries, ingestion, deploys or unfreeze were performed in this mission.

## 2026-12-28 — HISTORICAL SNAPSHOT / SUPERSEDED BY LIVE 2027-01-01 CHECKPOINT

- Snapshot live: main = db12b716aa1da7641a869b529e954761c4111484. Da fila original de 17: 9 MERGED (#243, #235, #233, #232, #231, #229, #227, #223, #221); 1 CLOSED/UNMERGED — DO NOT INTEGRATE (#170); 7 OPEN (#228, #178, #169, #111, #110, #109, #108).
- #170: evento de fechamento em 28/12 17:18:31Z, actor GitHub alexmelloenglish-gif; comentário registra DO NOT INTEGRATE (superseded), com archive SHA f2aae0ba.... Ação de fechamento não foi executada por esta sessão. Detalhes e motivos no log abaixo.
- #235: MERGED em 28/12 17:17:12Z; merge commit db12b716.... A política, AGENTS.md e instruções Copilot já estão em main. Um commit adicional de correção pós-merge 9c4f8e9... existe somente na branch antiga e não está integrado; a correção está sendo reaplicada em PR documental nova.
- #17 não é #170: PR #17 foi merged em 12/09/2026 (841a190e...); não foi fechada como superseded agora.
- Lane manual/automatic-run: execução externa de identidade técnica não confirmada; não é atribuída ao Copilot nem ao proprietário. Não editar em paralelo.
- Prioridade imediata: #178/#169 e depois #108–#111; #228 depende da decisão #169. Sem novas features.

---
## 2026-12-28 — EXECUTION SUPERVISOR #2 / PR #254 MERGED / RECOVERY PRIORITY

- **PR #254 MERGED:** `chore(deps): govern Dependabot update volume` foi integrada à `main` por squash. Merge commit: `7c72df8759902bd053dce9766e0f4284d91e2b77`; head validado: `b79c35f794bc43ea42d7633bb12586b63f13b146`. Os três workflows obrigatórios no head exato concluíram SUCCESS.
- **REC-00B / bypass:** ruleset `Protect main (REC-00B)` (ID `30600903`) estava ativo, exigindo PR e uma aprovação. A PR #254 não tinha review de aprovação registrado (`reviews=[]`). O ruleset declara `current_user_can_bypass=always` e RepositoryRole/admin com `bypass_mode=always`. A operação de merge foi aceita pelo GitHub sem aprovação; portanto, o bypass administrativo autorizado pelo proprietário foi efetivamente exercido nesta integração. O ruleset permaneceu ativo e inalterado.
- **Read-back na main:** `.github/dependabot.yml` confirma npm monthly / limit 3 e GitHub Actions monthly / limit 2; grupos npm patch/minor e security mantidos. Merge commit `7c72df8759902bd053dce9766e0f4284d91e2b77` é o HEAD da `main` confirmado após a integração.
- **Dependabot triage executada:** PRs #245, #248, #249, #251 e #252 foram fechadas como DEFERRED após falhas no CI do head consultado; branches preservadas. PRs #244, #246, #247, #250 e #253 continuam abertas. Não foi feito merge de atualização de dependência.
- **PRIORIDADE MÁXIMA — RECUPERAÇÃO DOS 17 PRs:** a fila de trabalho não-Dependabot identificada nesta retomada é #243, #235, #233, #232, #231, #229, #228, #227, #223, #221, #178, #170, #169, #111, #110, #109 e #108. Não classificar como recuperadas apenas por terem sido inspecionadas. Para cada PR: comparar diff/commits com main, identificar conteúdo exclusivo, verificar branch e CI no SHA exato, decidir INTEGRAR / NÃO INTEGRAR com justificativa e recuperar conteúdo útil sem perder proveniência. A prioridade inicial é #243 (REC-03 / Actions #200–#204), depois #235 (política obrigatória dos agentes), #233 (ADR-004/freeze), #232 (preservação de fonte Drive) e #231/#227 (PR #42 / jornada data-driven).
- **Inventário de branches:** a listagem de branches excedeu 100 resultados e ainda não foi concluída em todas as páginas. Branches órfãs e commits não alcançados permanecem uma frente explícita; não excluir branches ou refs históricas durante a recuperação.
- **Limites inalterados:** `PIPELINE_AUTOMATION_FROZEN=true` permanece; nenhuma escrita Production/Neon, migration, learner-data write, trigger, retry, ingestão ou unfreeze foi autorizada/executada nesta entrega.
- **Próxima execução:** recuperar conteúdo dos 17 PRs acima, começando pelo #243, sem criar novas PRs de feature antes de concluir a reconciliação do estoque. Registrar cada decisão e cada integração neste ponto único, no Closure Ledger e no handoff vigente.
## 2026-12-28 — PR #233 / ADR-004 FREEZE READ-BACK RECUPERADO

- **Read-back live da main:** commit `00bbd10e412ad43c088464f906092231f5dae1b7`. A rota manual Admin verifica `PIPELINE_AUTOMATION_FROZEN` e retorna HTTP 503 antes de ler o body ou `sourceFileId`, adquirir o documento Drive ou invocar `executeSharedLearningMachine()`.
- **Demais entradas:** webhook Pub/Sub autenticado responde HTTP 204 enquanto congelado, sem enqueue durável; Drive cron retorna HTTP 503; ingest retorna HTTP 503 antes do runner; `vercel.json` agenda Meet Attendance, não Drive reconciliation; `lib/pipeline-freeze.ts` mantém `PIPELINE_AUTOMATION_FROZEN = true`.
- **Recuperação:** PR #233 corrige três afirmações antigas da ADR-004 e adiciona read-back detalhado. A branch original `docs/adr004-current-freeze-readback-2026-12-26` foi preservada em `archive/pr233-pre-main-rebase-2026-12-28`. A reaplicação seletiva sobre main atual está em `docs/recover-pr233-freeze-readback-current-main-2026-12-28`.
- **Estado:** `RECOVERED_ON_CURRENT_MAIN_BRANCH / CI_PENDING`; o read-back é documental e não autoriza trigger manual, Drive access, Production write, ingest, retry, migration ou unfreeze. Issue #112 Gates A/B/C permanecem BLOCKED / NOT STARTED.
- **Próxima ação:** validar o head rebaseado e os workflows do SHA exato; integrar somente após gates e autorização de merge aplicável. Nenhuma fonte Drive foi acessada ou movida.

## Estado operacional corrente — 26/12/2026 (prioridade de leitura)

- **Main base final da FB-01:** `2814c9eb959ff440be0240d73af55b7622f5ee35` (merge da PR #230 em 26/12/2026, sobre a base sincronizada `88110870abc1acace5168817ef879bc2b649b679`); PR #236 permanece integrada em `938fb17ec2be25fc769d9dcf206670abb4df7f90`. A atualização desta entrega registra o Preview, a revisão funcional e o merge com read-back (ver seção final FB-01 MERGE).
- **REC-01:** fechada quanto ao delta da PR #234; merge commit `b56c61511163edd35b2bea9a41b84a13050575e3`.
- **REC-02:** **MERGED / CI_VERIFIED**. PR #236 merged em 26/12/2026 às 20:19:30Z; merge commit `938fb17ec2be25fc769d9dcf206670abb4df7f90`. O HEAD de código validado antes do merge foi `0a3a9798ed2bbd5e4baac65dce0e762b4e6151c2`; commits posteriores na branch eram documentais. No merge commit, os workflows de push `Dependency Audit Report` e `Student Dashboard Contract` concluíram SUCCESS. Os witnesses Coordination e Golden Runtime, npm ci, TypeScript e Next build passaram no SHA de código validado. Auditoria `npm audit --omit=dev`: zero vulnerabilidades.
- **Escopo REC-02:** Prisma CLI 5.22.0 declarada; overrides Lot H, `@vercel/oidc` 4.0.8, PostCSS 8.5.23, Firebase Admin 14.7.0 e cadeia Google Cloud reconciliados. Nenhuma migration/alteração de schema, aplicação, dado de aluno ou Production write foi executada.
- **Firebase — FB-01 / PR #230:** **MERGED** em 26/12/2026 às 02:00:38Z; merge commit `2814c9eb959ff440be0240d73af55b7622f5ee35`. Head mergeado `42136364467b2d9b0320d5677a51e712302e0716` sobre a base `88110870abc1acace5168817ef879bc2b679`; gates 3/3 SUCCESS no SHA exato (Student Dashboard Contract, Coordination Runtime Witness, Golden Runtime Witness); Preview Vercel `success` para o SHA (deployment `8872812782`), protegido por SSO. Read-back na `main`: 9 arquivos byte-idênticos ao head; workflows de push no merge commit SUCCESS. O caminho de leitura do dashboard não importa Firebase Admin nem consulta Firestore; `lib/firebase-admin.ts` foi removido e o endpoint legado permanece HTTP 410. `firebase-admin@14.7.0` e `scripts/upsert-student-firestore.mjs` continuam preservados para manutenção manual; o merge retira Firebase do runtime de leitura do dashboard, não aposenta SDK/projeto/Firestore. Aposentadoria integral permanece lane separada.
- **REC-03:** `CLOSED` — PR #238 merged em 26/12/2026 (`3d80298`), read-back na `main` com drift zero (ver seção final REC-03 CLOSED). Regeneração executada sob a decisão pedagógica explícita do proprietário; CI verde no SHA `10f770b`. PRs #200–#204 são candidatas históricas fechadas sem merge (trilha separada não executada). SHAs de release conferidos; #200/#202/#204 tiveram checks verdes; #201/#203 falham somente no `Generated portfolio drift gate` por divergência na Family Edition de Gustavo, resolvida pela regeneração aprovada e mergeada na PR #238.
- **Próxima ação imediata:** trilha Actions #200–#204 (lote único com pin SHA; bloqueio de drift resolvido pela REC-03) ou a próxima fatia da REC-05/G6 (`mixed`, proveniência item a item, testes de autorização A→B). FB-01 está integrada à `main`; a aposentadoria integral do SDK Firebase permanece separada até substituir/aposentar o script manual. REC-03 está `CLOSED` (PR #238 merged, drift zero na main).
- **Node/Vercel:** `package.json` declara Node `22.x`; runtime efetivo da Vercel permanece **UNVERIFIED**.
- **Proteção da branch main (REC-00B):** **PROTEGIDA — Opção A aplicada em 27/12/2026** (ver seção final REC-00B). Ruleset ativo `Protect main (REC-00B)` (ID `30600903`) sobre `refs/heads/main`: PR obrigatória, 1 aprovação, dismiss stale, resolução de conversas, bloqueio de deleção e force-push, sem required-checks nesta fase; bypass restrito a RepositoryRole/admin (`bypass_mode=always`). A proteção clássica segue ausente por desenho (404 esperado com ruleset). Registro documental integrado à `main`: PR #240 mergeada com bypass deliberado de admin em 27/12/2026 (merge commit `7eb1e725e8135f6196a1e34762ffa46a96d07cc4`, read-back 3/3 idêntico, workflows de push SUCCESS; ver seção final de fechamento). Pendência residual: teste de rejeição com ator não-admin não executado (admin tem bypass por desenho; push de teste com o mesmo SHA foi inconclusivo, sem escrita na `main`).
- `PIPELINE_AUTOMATION_FROZEN=true` permanece intacto. Nenhum Production write, Neon write, migration de Production, learner-data write, trigger, retry, ingestão, unfreeze ou deploy foi executado nesta reconciliação.

## 2026-12-26 — DECISÃO PEDAGÓGICA EXPLÍCITA DO PROPRIETÁRIO / REC-03 LIBERADA PARA REGENERAÇÃO

- **Decisão:** o proprietário/responsável do projeto declarou nesta sessão, em 26/12/2026: "Está aprovada. Você tem decisão pedagógica explícita para a regeneração. Revisão pedagógica pendente? Não, já está aqui aprovada. Registra."
- **Efeito:** a revisão pedagógica da Family Edition deixa de estar pendente como bloqueio de aprovação. O estado `FAMILY_EDITION_REVIEW_REQUIRED` está superado pela decisão explícita acima; a regeneração da Family Edition está autorizada, sem aguardar família adicional.
- **Escopo preservado:** esta decisão não autoriza, por si só, merge da PR #230, deploy, escrita em Production/Neon, migration, alteração de dados de aluno fora da regeneração aprovada, trigger, retry, ingestão ou descongelamento de `PIPELINE_AUTOMATION_FROZEN=true`. Permanecem exigidos read-back, gates no SHA final e registro da entrega antes de qualquer fechamento.
- **FB-01 / PR #230 (estado lido nesta sessão):** reconciliação já executada por sessão anterior/paralela sobre a base `ed3746e4159d56fe33d0760a8043fc7d1285edea`, head `8bfd71fcc3909c1bb696c491f5335efdb87c5cd6`, OPEN / DRAFT / UNMERGED, `mergeable=true`. Os três gates de CI no SHA exato (Coordination Runtime Witness, Golden Runtime Witness, Student Dashboard Contract) estão SUCCESS. O check `Vercel` consta como falha por rate-limit de build ("Deployment rate limited — retry in 24 hours"), sem Preview validado; isso é limitação de plataforma, não falha do código. A branch está atrás da `main` apenas em commits documentais, sem divergência de arquivos de código.
- **Próxima ação:** (1) ~~executar a regeneração REC-03~~ — **concluída e mergeada** (PR #238, ver seção final REC-03 CLOSED); (2) revisão funcional/Preview da PR #230 quando o rate-limit da Vercel permitir, antes de qualquer decisão de merge; (3) aposentadoria integral do SDK Firebase permanece lane separada, após substituir/aposentar `scripts/upsert-student-firestore.mjs`.

Este snapshot prevalece sobre estados históricos mais abaixo neste documento. Os registros antigos de REC-02 que dizem OPEN/DRAFT/UNMERGED são snapshots superados pela confirmação da PR #236 merged; estados antigos da PR #230 anteriores ao head `8bfd71f` também são históricos.

**Documento-base:** 15 de novembro de 2026  
**Última atualização operacional:** 28 de dezembro de 2026 (PR #254 merged; recuperação dos 17 PRs como prioridade)
**Projeto:** `alexmelloenglish-gif/prime-hub-portal`
**Branch de referência:** `main`
**HEAD da `main` verificado no início da retomada de 21/12/2026 (baseline de entrada; não é SHA de Production):** `af99e65d29a072fd63a4ce1852c799cf9eec4c86`  
**HEAD da `main` lido antes da sincronização documental anterior (23/12/2026):** `6e3529ecc556c73b82e11091cd3f9fce675645e6` — `docs: record PR 205 disposition` (histórico; não é SHA de Production).  
**HEAD da `main` lido nesta análise consolidada (23/12/2026):** `acc5799ad9676ca42fd0fd92477e9b3be1258a94` — commit documental anterior à presente atualização; não é SHA de Production.  
**Produção:** [www.primedigitalhub.com.br](https://www.primedigitalhub.com.br)

## Como usar este documento — porta única de entrada

**Todo agente começa por este arquivo e por nenhum outro.** Não comece pelo handoff, por issue, PR, backlog, relatório Neon ou conversa anterior. Depois de ler este ponto único, siga esta sequência: (1) [registro único de auditoria e fila anti-retrabalho](./PRIME_DOCUMENTATION_AUDIT_REGISTER_2026-12-21.md), para identificar o item ativo e não repetir trabalho; (2) [índice documental](./PRIME_DOCUMENTATION_INDEX.md), para localizar a fonte especializada correta; (3) [Closure Ledger](./PRIME_EXECUTION_CLOSURE_LEDGER.md), para critérios de prova e encerramento; (4) Issue #112 e ADRs aplicáveis, quando a tarefa afetar aceitação ou arquitetura; (5) documento especializado indicado pela fila. O [handoff de 05/11](./PRIME_AGENT_HANDOFF_2026-11-05.md) é exclusivamente histórico e só deve ser consultado quando a fila ou este ponto único indicar necessidade de contexto histórico — nunca é leitura obrigatória de entrada nem fonte de estado concorrente. **Não refaça trabalho comprovado; não promova para concluído o que está aberto ou não verificado.**

## Estado executivo em uma frase

O PRIME tem uma base de produto publicada, protegida e com melhorias recentes de segurança, dependências e controle de retry; o próximo salto de valor não é reescrever a Engine, mas comprovar uma execução real ponta a ponta e somente depois decidir sobre a automação Drive/Meet.

## O que mudou desde 05/11

- `main` avançou de `e92b0bc` para `fa2e028`.
- Foram publicados updates de segurança para Next/Sharp, `next-auth` e `websocket-driver` por meio dos PRs #165, #166 e #167.
- O workflow de auditoria de dependências passou a ser somente leitura e a abrir/atualizar issues para achados high/critical, sem auto-fix cego.
- O mecanismo de retry foi reforçado para distinguir fonte nova, transcript órfão, execução falha e execução existente; foi adicionado witness sintético com Postgres descartável para concorrência e preservação de identidade.
- O healthcheck Gemini passou a usar a mesma precedência de modelo da configuração de produção.
- O build deixou de depender de download remoto de Google Fonts e passou a usar stacks de fontes offline.
- A recuperação de infraestrutura foi documentada sem registrar secrets.

## Snapshot de produção observado em 15/11/2026 (não revalidado nesta reconciliação)

- **Deployment mais recente observado:** `dpl_CxijiWjnj5R8RhCV7L3eNLgN6YeL`.
- **Commit servido:** `fa2e0282af9d358a8580f5316e619023977de772`.
- **Estado:** `READY` / Production.
- **Domínios:** `www.primedigitalhub.com.br` e `primedigitalhub.com.br`.
- **Projeto Vercel:** `prj_97TXOV8QcAMgFZUbbZ0MaSNjvSXX`.
- **Observação operacional:** `package.json` declara Node `22.x`; o runtime efetivo da Vercel permanece UNVERIFIED. A antiga referência a Node `20.x` não foi revalidada e não deve ser usada como fato.

### Leituras públicas executadas em 15/11

- `/` → `200`.
- `/api/seed` → `410`; seed HTTP continua desativado.
- `/dashboard` → `307`; exige sessão.
- Jornadas de Gustavo e Cláudio → `307`; não ficam abertas para visitantes.
- Portfolio de Gustavo → `307`; atalho externo continua protegido.
- Headers observados: HSTS, COOP, CORP, Referrer-Policy, nosniff, X-Frame-Options e Permissions-Policy.

Esses são smoke tests sem sessão. Eles não provam login Google, isolamento entre alunos ou fluxo de responsável.

## O que está concluído ou comprovado

- Hardening das superfícies autenticadas e proteção das jornadas públicas.
- Seed administrativo HTTP desativado.
- Build e deployments recentes em estado `READY`.
- Atualizações de dependências críticas publicadas.
- Auditoria automatizada de dependências com escopo read-only.
- Contratos e self-tests de dashboard, identidade, narrativa e Learning Machine presentes no build.
- Retry sintético com preservação de tentativa e controle de concorrência implementado no código/teste.
- Documentação de recuperação de infraestrutura sem secrets em `INFRA_ACCESS_RECOVERY.md`.

## O que ainda não está comprovado

- Login Google/NextAuth real em produção com conta Owner/Admin.
- Isolamento runtime aluno A→A e tentativa negativa A→B.
- Autorização de responsável/guardian.
- Uma execução real completa `Drive/Meet → transcript → PipelineRun → provider provenance → Evidence → Learning Signal → Teacher Insight → Teacher Authority → CLR → dashboard/Portfolio read-back`.
- Funcionamento real do Gemini após o healthcheck; healthcheck corrigido não equivale a uma aula processada.
- Reautorização OAuth e read-back idempotente do cron de presença do Google Meet.
- Estado do projeto Neon pelo conector de gerenciamento; a aplicação continua com bindings de banco no Vercel, mas a visibilidade administrativa do Neon não foi confirmada.
- Retenção, anonimização, exclusão e migração de áudio como política aprovada e executada.

## Trava que não deve ser removida sem testemunha

`PIPELINE_AUTOMATION_FROZEN = true` permanece no código. Não reativar cron, webhook, retry de aluno real, Teacher Authority, exclusão/anonymização ou migração de dados apenas porque o build está `READY` ou porque existe uma implementação no repositório.

## Próxima ação recomendada

A prioridade imediata é concluir a reconciliação dos 10 PRs ainda abertos (#221–#230) e corrigir as lacunas de recuperação antes de qualquer witness real. A ordem de segurança/valor é:

1. #222 — freeze operacional: rebasear sobre a main atual e revalidar o bloqueio das rotas manuais de run/retry. O freeze global continua ligado; esta PR não autoriza execução.
2. #230 — disponibilidade do dashboard: a linha limpa remove Firebase Admin/Firestore do runtime do dashboard e distingue current/historical/unavailable. O head atual passou 3/3 workflows; Preview segue rate-limited. Integrar somente após review e sincronização documental.
3. #223–#226 — recuperação pedagógica: consolidar extração não-lossy (#30), CEFR/G2, ObservationDebt e self-correction (#46), corpus/proveniência (#49/#52), preservando os deltas exclusivos sem merge paralelo.
4. #227 com a lógica de #218: combinar componente data-driven/familyMode com relação persistida AccountLearnerRelation e projeção atual por studentId. Nem o resolver isolado com perfil estático nem o resolvedor por email isolado satisfazem o contrato completo.
5. #229 — segurança de runtime witness: rebasear, executar Actions no SHA exato e ampliar a cobertura; o primeiro guard de banco não fecha os 15 critérios Golden Witness.
6. #221/#228 — documentação: portar seletivamente o inventário de 18 frentes, 33 branches órfãs e audit #169; não mesclar branches documentais divergentes como pacote.

Não executar GL-003, replay de aluno, retry manual, migration, alteração de Teacher Authority, escrita Production/Neon ou deploy por inferência. PIPELINE_AUTOMATION_FROZEN=true permanece. A próxima entrega só conta como recuperada quando o código estiver na main atual, os testes passarem no SHA final e a evidência/runtime correspondente estiver read-back.

## PRs abertos relevantes

- #221 — inventário integral de PRs/branches; documentação ampla, branch divergente; usar como fonte de reconciliação seletiva.
- #222 — freeze nas rotas manuais; correção de segurança prioritária; head antigo, rebase obrigatório.
- #223 — recuperação pedagógica e Portfolio vNext; linha única candidata para #30/#42/#46/#52.
- #224–#226 — extração não-lossy, CEFR/G2 e ObservationDebt; sobreposição com #223, preservar deltas sem merges paralelos.
- #227 — jornada young learner data-driven; precisa de integração com a relação persistida de #218.
- #228 — audit documental da #169; port seletivo, branch antiga.
- #229 — primeira fatia de segurança do runtime witness; CI exact-head ainda necessário.
- #230 — isolamento Firebase do dashboard sobre main atual; 3/3 workflows SUCCESS, Preview rate-limited, Draft.
- Dependências relacionadas, mas fora da fila de 10: #195 (Lot H) e #197 (linha antiga sucedida funcionalmente pela #230).

## Regras de continuidade

- Alexandre não deve ser usado como memória ou sincronizador entre agentes.
- Não solicitar secrets já registrados nas plataformas.
- Nunca colocar secrets em GitHub, issues, PRs, chat ou documentos.
- Não executar SQL de escrita, migrations, movimentos no Drive ou processamento de learner sem autorização explícita.
- Não chamar um problema de resolvido sem commit, deployment e evidência runtime/read-back compatíveis com o tipo de tarefa.

**Ponto de retorno:** este arquivo. **Handoff vigente:** `PRIME_AGENT_HANDOFF_2026-12-28.md`. O `PRIME_AGENT_HANDOFF_2026-11-05.md` permanece exclusivamente histórico. **Critério de fechamento:** `PRIME_EXECUTION_CLOSURE_LEDGER.md`.

---

## 2026-12-21 — CHECKPOINT ATUALIZADO / NEON, ADR-004 E PR #194

**Este checkpoint é a atualização operacional mais recente deste ponto único de retomada.** Ele complementa e, nos assuntos abaixo, prevalece sobre as fotografias históricas de 15/11 e 06/11. Os registros anteriores permanecem preservados como histórico.

### Estado documental e arquitetura

- PR #113 — ADR-004 Automation × Learning Machine — está **MERGED**, merge commit `ece0911eb1b85f49b4adcd30affbfa843c5812a8`.
- Os dois documentos ADR-004 incorporados à `main` são:
  - `docs/architecture/ADR-004-AUTOMATION-LEARNING-MACHINE-INTEGRATION_2026-11-09.md`
  - `docs/architecture/ADR-004-AUTOMATION-LEARNING-MACHINE-TRACEABILITY_2026-11-09.md`
- A ADR-004 preserva a separação entre Source Orchestration/Automation e PRIME Learning Machine. Fonte, processamento/run, tentativa de provider, revisão humana e projeção têm ciclos de vida distintos. AI propõe; a autoridade pedagógica continua humana.
- A Issue #112 continua indicada como controle operacional de aceitação e Gates A/B/C. O corpo atualmente lido da Issue contém referências de estado de 07/11 e SHAs antigos; portanto, esses campos não devem ser tratados como fotografia atual sem reconciliação explícita. Nenhum gate é considerado fechado por inferência.

### Neon Production — leitura read-only de 21/12/2026

**Alvo confirmado:** projeto `holy-block-04720208`, branch `main`, database `neondb`, Postgres 17, AWS US East 1. A conexão disponível permitiu inspeção read-only. Nenhuma escrita foi executada.

#### Ledger de migrations

- `public._prisma_migrations`: 20 registros; 20 com `finished_at`; zero rollback e zero unresolved.
- 16/20 checksums foram comprovados contra arquivos-fonte recuperados.
- Migration recuperada em branch histórica `codex/candidate-review-firewall`: `20260912031500_add_intelligence_authority_firewall`; SHA-256 `3ef0165f49dc48806f5375b731853b8ed4ba2d84bcba06ac637a11526477822e`, correspondente ao checksum Production.
- Quatro fontes e hashes permanecem sem recuperação:
  1. `20260817000000_init_schema_baseline`
  2. `20260817160000_complete_pipeline_contract`
  3. `20260819070000_reconcile_legacy_schema`
  4. `20260826090000_adopt_pipeline_schema`
- A busca histórica por branches não foi exaustiva; não afirmar inexistência em todos os branches, PRs, artifacts ou arquivos locais.

#### Schema e drift observados

- Production: 31 tabelas da aplicação (32 incluindo `_prisma_migrations`) e 424 colunas de aplicação.
- Prisma da `main` inspecionada: 27 modelos e 373 campos escalares.
- Quatro tabelas físicas de autoridade sem modelos na versão atual do Prisma:
  - `intelligence_candidate_records`
  - `intelligence_review_transitions`
  - `intelligence_canonicalizations`
  - `intelligence_authorized_projections`
- As quatro tabelas somam 50 colunas. O schema histórico em `codex/candidate-review-firewall` contém modelos correspondentes aos 50 campos comparados. Usar como fonte de recuperação aditiva, não como substituto integral do schema atual.
- `transcripts.pipelineRunId` existe em Production, mas não está declarado no Prisma da `main`; há índice único associado. Origem, semântica e consumidores ainda precisam ser rastreados.
- Divergências de nulabilidade: `pipeline_runs.transcriptId` é nullable no banco e required no Prisma; `evidence_candidates.pipelineRunId` também é nullable no banco e required no Prisma. A consulta agregada encontrou zero valores nulos nas colunas verificadas, mas isso não elimina o drift estrutural.
- 98/98 índices esperados pelo Prisma da `main` estão presentes; 117 índices físicos foram observados, incluindo 19 adicionais.
- Constraints/FKs das quatro tabelas de autoridade estão instaladas e validadas. Três funções de proteção e cinco triggers físicos de autoridade foram observados; os cinco triggers estavam habilitados.

### PR #194 — registro documental da reconciliação

- PR: [#194 — docs: record Neon Production reconciliation](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/194)
- Estado verificado nesta atualização: **OPEN / DRAFT / UNMERGED**.
- Branch: `docs/neon-reconciliation-2026-12-21`.
- Head SHA: `202ea8da5682020bc785a6aec7131714fcc9ae53`.
- O documento `docs/operations/NEON_PRODUCTION_RECONCILIATION_2026-12-21.md` registra os achados acima e sua relação com a ADR-004 e a matriz de evidências.
- O preview Vercel associado à PR foi reportado READY por comentário do bot. Isso é preview da PR, não deployment Production nem prova de runtime/E2E.
- A PR não foi mergeada. Nenhuma autorização para mudança em Production decorre dela.

### Decisão operacional atual

**NEON RECONCILIATION: OPEN / READ-ONLY.** Não avançar para migration, DDL, `prisma migrate deploy`, `prisma db push`, `migrate resolve`, mutação de dados, ingestão, retry, resume, webhook, cron, execução manual/admin ou Teacher Authority.

Próximas etapas permitidas, em ordem:

1. Recuperar os quatro arquivos de migration e verificar os quatro checksums restantes em fontes históricas adicionais.
2. Rastrear a introdução e os consumidores de `transcripts.pipelineRunId`, incluindo semântica do índice.
3. Preparar diff aditivo e revisável do Prisma, preservando os modelos atuais e recuperando os quatro modelos de autoridade.
4. Explicar e documentar as duas divergências de nulabilidade sem alterar Production.
5. Atualizar a Issue #112 e o Closure Ledger com evidências compatíveis, reconciliando os estados antigos antes de declarar qualquer gate fechado.
6. Submeter qualquer proposta de escrita a revisão separada e aprovação explícita antes de execução.

### Invariantes de continuidade

- `PIPELINE_AUTOMATION_FROZEN=true` permanece preservado.
- Não criar outro projeto, branch, database, user ou role Neon como atalho para a reconciliação.
- Não alterar secrets, OAuth, Production, schema ou dados durante esta investigação.
- Não confundir migration ledger concluído com hashes de todas as fontes verificados.
- Não confundir tabelas/triggers de autoridade presentes com decisão real de professor.
- Não confundir CI ou preview READY com runtime/E2E em Production.
- Não executar witness real de learner antes de resolver os bloqueios de schema/migrations e obter as autorizações próprias.
- O ponto único de retomada deve ser atualizado a cada mudança material, junto dos registros especializados. Nenhum agente deve depender do proprietário como sincronizador de estado.

**Ponto único de retomada:** este arquivo.  
**Reconciliação Neon detalhada:** `docs/operations/NEON_PRODUCTION_RECONCILIATION_2026-12-21.md` na PR #194 (ainda não incorporada à `main`).  
**Arquitetura normativa:** os dois ADR-004 acima.  
**Aceitação operacional:** Issue #112 e `docs/operations/PRIME_EXECUTION_CLOSURE_LEDGER.md`.


### 2026-12-21 — organização dos documentos de retomada

- `PRIME_AGENT_HANDOFF_2026-11-05.md` foi classificado explicitamente como **registro histórico detalhado**, não como ponto de retomada concorrente. Seus checkpoints de 05–15/11 permanecem preservados como histórico.
- Foi acrescentada ao handoff uma seção de orientação que direciona todos os agentes para este ponto único, define a função de cada documento e registra o estado operacional vigente em 21/12.
- Commit do handoff: `45ddfa83fb4fd91ca0cd936aac6feb17fb8e1fc2`; blob SHA: `94c8947b4bf209074710ac2545c683f900ed04b4`.
- Regra: manter o ponto único atualizado após toda mudança material; atualizar handoff apenas para preservar histórico/corrigir interpretação, e atualizar os documentos especializados/Closure Ledger quando aplicável.


## 2026-12-21 — RECONCILIAÇÃO DOCUMENTAL E HIERARQUIA CANÔNICA

Esta seção é o índice normativo para continuidade. Os blocos anteriores datados permanecem como fotografias históricas; não devem ser interpretados como estado corrente quando contraditos por esta seção ou por evidência posterior identificada.

### Hierarquia e função dos registros

1. Este arquivo — ponto único de retomada: única porta de entrada para qualquer agente; resume estado atual, bloqueios e próxima ação executável.
2. PRIME_AGENT_HANDOFF_2026-11-05.md — handoff histórico: preserva decisões, contexto e evidências da transição de novembro. Não é um segundo ponto de retomada.
3. PRIME_EXECUTION_CLOSURE_LEDGER.md — controle de encerramento: registra critérios de prova e estado das lanes/gates. Não substitui este resumo.
4. Issue #112 — aceitação operacional: acompanha Gates A/B/C e restrições de release. Continua OPEN; SHAs e estados de novembro no corpo são históricos até reconciliação explícita.
5. ADR-004 e matriz de traceabilidade — contratos arquiteturais e distinção entre especificação, implementação, CI sintético, merge, deploy, runtime, persistência e E2E.
6. Relatórios especializados — evidências detalhadas por domínio. PR não mergeada não é fonte incorporada à main.
7. DO_NOT_REINVESTIGATE.md — guardrail anti-retrabalho histórico; não é fonte de estado corrente.

### Drift documental confirmado

- DO_NOT_REINVESTIGATE.md ainda apresenta baseline e filas de setembro/outubro, incluindo PR #90 OPEN, incompatível com o merge #90 registrado em 10/10. É snapshot antigo.
- PRIME_EXECUTION_CLOSURE_LEDGER.md contém checkpoints extensos de outubro/novembro e filas que não foram integralmente reconciliadas com o estado atual. Não usar sua fila antiga sem conferir PRs/Issues atuais.
- Issue #112 permanece OPEN e ainda aponta PR #108 e SHA de novembro; não declarar Gates A/B/C concluídos. Seu texto proíbe operações Production e merge/unfreeze sem autorização explícita.
- INFRA_ACCESS_RECOVERY.md afirma que o acesso read-only Neon não foi demonstrado. Em 21/12, a sessão conectada Neon permitiu leitura read-only do projeto holy-block-04720208, branch br-cold-cloud-anwml3lu, DB neondb. Isso supersede a indisponibilidade de leitura direta apenas para esta sessão; não prova restauração de Neon CLI/API ou outras sessões.
- A matriz ADR-004 contém conflitos que são fotografias de 09/11. Preservar como histórico e usar estados mais recentes confirmados aqui.
- PR #194 continua OPEN / DRAFT / UNMERGED; seu relatório Neon não está incorporado à main.

### Próxima ação documental

Concluir reconciliação append-only: (a) override atual no DO_NOT_REINVESTIGATE; (b) correção no Closure Ledger; (c) correção da nota de acesso Neon; (d) comentário na Issue #112 sem alterar gates ou conceder autorização; (e) nota atualizadora na matriz ADR-004. Depois fazer read-back e registrar commits neste ponto único.

### Invariantes

Não reescrever snapshots silenciosamente; não fechar gates por inferência; não realizar merge/deploy/DB write/OAuth/ingestão/Teacher Authority; manter PIPELINE_AUTOMATION_FROZEN=true. Toda mudança material exige atualização deste ponto único.


### Registro de execução — reconciliação documental 2026-12-21 (read-back concluído)

Foram atualizados na main, por apêndices datados e sem apagar snapshots históricos:

- `docs/DO_NOT_REINVESTIGATE.md` — override canônico e correção PR #90: commit `c3192f1814fd8e965263244157f7994ef70746fd`; blob `2ef19e828a9fe63c3fe29225ab876268b4fdea65`.
- `docs/operations/PRIME_EXECUTION_CLOSURE_LEDGER.md` — ponte para o ponto único e correções de estado: commit `7507208df8aa2e0a319a891e055b959e01b49ed4`; blob `358c87d7b9bf3186b28df92d667c7d9070b6698c`.
- `docs/operations/INFRA_ACCESS_RECOVERY.md` — correção do acesso Neon read-only demonstrado nesta sessão: commit `01329269ef05b7d1ea24d576702eb06766463ed5`; blob `44458a2dbae770da9fd06dce32f20812434d7e89`.
- `docs/architecture/ADR-004-AUTOMATION-LEARNING-MACHINE-TRACEABILITY_2026-11-09.md` — nota de vigência dos snapshots: commit `d7e80ee818c5a3c58bc522725d76d4f021fabf94`; blob `ae1d666f7fa45faac21755c08d0440275120edd2`.
- Issue #112 recebeu comentário de reconciliação documental #7902375778. A issue permanece OPEN; Gates A/B/C não foram alterados nem fechados.
- Este ponto único recebeu a hierarquia e o inventário de drift neste commit: `bcec47eaf741f4c972ec1a5d183782d134af8539`; blob `097851343a2526e872c6bbd36ad5793721eefd7c`.

Read-back posterior confirmou os cinco blobs/markers esperados. Handoff de 05/11 permanece histórico e não foi reescrito nesta etapa, pois já contém regra de hierarquia e orientação para este ponto único. PR #194 continua OPEN/DRAFT/UNMERGED. Nenhuma alteração de código, merge, deploy, escrita Neon, migration, OAuth, ingestão ou unfreeze foi realizada.


### 2026-12-21 — SEGUNDA ETAPA: INVENTÁRIO E SUPRESSION DE INSTRUÇÕES DOCUMENTAIS ANTIGAS

Foi enumerada recursivamente a árvore `docs/` na `main`. Criado `docs/operations/PRIME_DOCUMENTATION_INDEX.md` para organizar funções, precedência, rotas de leitura e cautelas. Commit do índice: `590ad23daa7e3838f915a4824a85ba885f5c3a29`.

Foram acrescentados avisos/overrides datados, preservando conteúdo histórico, nos seguintes arquivos:

- `README.md` — bootstrap legado; bloqueia uso de `prisma db push`, Firebase/Firestore/seed e instruções antigas em Production. Commit `ac9558726791cc14c9405c66496ee4e0a73c688d`.
- `docs/PRIME_PRODUCTION_OPERATIONS_RUNBOOK.md` — baseline de 17/08, instruções sujeitas à autoridade atual. Commit `4a0523ee5a3c1d92e9cffd52d9d6f1f0894ed9ae`.
- `docs/PRIME_CANONICAL_CURRENT_STATE.md` — checkpoint de 11/09 explicitamente histórico. Commit `739a36a9389af3e1859ed2fefb5fdb97231dbcd3`.
- `docs/governance/PRIME_GOVERNANCE_CONTROL_CENTER_v1.md` — ordem de leitura corrigida para começar no ponto único. Commit `fe70a0434b075e87208d25412415951e79e15d5a`.
- `docs/governance/PRIME_MASTER_GOVERNANCE_AUDITOR_PROMPT_v1.md` — instrução obrigatória de entrada pelo ponto único. Commit `202f8ad4dad5148ac99756e4e4b274c59b28eeda`.
- `docs/PRIME_GL003_EXECUTION_PROTOCOL.md` — permissões históricas de trigger Production explicitamente supersedidas. Commit `ef6279b20b0a3a28278206725a5bf1e46d4d7810`.
- `docs/EXECUTION_ORDER_GEMINI_E2E.md` — execução congelada enquanto freeze/bloqueios persistirem. Commit `55a1021cbd317ef13386df54f16553ad701c057c`.
- `docs/operations/PRIME_TODO_AND_HANDOFF_2026-09-21.md` — backlog/checklists classificados como históricos. Commit `ae2bdf8a2f9aa14e01616675ab242b9b7ea38382`.
- `docs/operations/NEON_ACCESS_RECOVERY_2026-12-21.md` — corrigido escopo da verificação read-only feita na sessão conectada. Commit `2f8717be1c6741e334d75c1d3bf50a0d67d8c71a`.

O índice documenta que a revisão de 21/12 foi de inventário e classificação com correções de alto risco, não leitura integral de todos os contratos, auditorias, documentos de produto e artefatos de alunos. Não houve exclusão, movimentação ou renomeação de arquivos. Não houve alteração de código, merge, deploy, escrita Neon, migration, ingestão, retry, OAuth ou unfreeze. `PIPELINE_AUTOMATION_FROZEN=true` permanece preservado. Issue #112 continua OPEN; PR #194 continua OPEN/DRAFT/UNMERGED.

**Próxima etapa documental:** auditoria direcionada dos documentos de governança e arquitetura ainda não lidos integralmente, validação dos links internos quebrados/renomeados e classificação de documentos duplicados/superseded. Qualquer limpeza destrutiva exige inventário específico e autorização; não apagar artefatos de alunos.


### 2026-12-21 — TERCEIRA PASSADA: CONTRADIÇÕES DE TRIGGER, REGISTRY E RUNTIME

Busca textual dirigida encontrou autorizações antigas de GL-003, configuração de Drive cron/webhook, `--submit`, recomendações de trigger Google Meet, gates antigos e estados históricos de Production READY. Foram neutralizadas por avisos append-only nos sete documentos listados no índice `PRIME_DOCUMENTATION_INDEX.md` (seção 9), com commits registrados ali. Isso não removeu código nem desligou infraestrutura: apenas impediu que documentos antigos fossem interpretados como autorização atual. Nenhuma chamada de trigger, cron, webhook, scanner submit, ingestão ou runtime foi executada.

Índice documental atualizado em commit `3a0da7352655d991eb109bdb4c65f725a4bb8e69` (read-back pendente nesta sequência). A auditoria de links internos e a leitura integral de todos os arquivos permanecem abertas. Manter o freeze e não fazer limpeza destrutiva.


### Fechamento da reconciliação documental — 2026-12-21

- Índice documental consolidado e corrigido: `docs/operations/PRIME_DOCUMENTATION_INDEX.md`; commit final `3a0da7352655d991eb109bdb4c65f725a4bb8e69`, blob `b6685a884f6b7a8ad07e0048de5f6f2512e4f3a0`.
- Ponto único após as passadas de inventário: commit `8503f575295cb8e80dfb60268a03fb09c36c8fc3`, blob `acbdeed3ec72a2b0d802a17207962908e5ce3c53`.
- Read-back confirmou os marcadores de supersession nos nove documentos da terceira passada e no índice/ponto único. O índice distingue explicitamente inventário/classificação de auditoria integral: ainda faltam revisão linha a linha e validação de todos os links internos.
- Nenhum arquivo foi excluído, movido ou renomeado; nenhum artefato de aluno foi tocado. Nenhuma execução técnica/Production foi realizada. Freeze permanece.

## 2026-12-21 — CONTROLE DE CONTINUIDADE, ANTI-RETRABALHO E RETOMADA

**Este bloco é o estado operacional vigente a partir de 21/12/2026.** Os checkpoints anteriores permanecem como histórico. Em caso de divergência, este bloco prevalece até nova atualização com evidência e read-back.

### Ponto único e regra de entrada obrigatória

- **Única porta de entrada:** este arquivo. Todo agente, executor ou nova sessão deve começar aqui; não iniciar por handoff, issue antiga, PR isolada, backlog ou relatório histórico.
- **Mapa documental:** `docs/operations/PRIME_DOCUMENTATION_INDEX.md`.
- **Registro de auditoria documental e fila única:** `docs/operations/PRIME_DOCUMENTATION_AUDIT_REGISTER_2026-12-21.md`.
- **Critério de encerramento:** `docs/operations/PRIME_EXECUTION_CLOSURE_LEDGER.md`.
- **Aceitação operacional:** Issue #112.
- **Arquitetura:** ADR-004 Integration Contract + Traceability Matrix.
- **Handoff de 05/11:** somente histórico; não é ponto de retomada concorrente.

Não abrir outra investigação que já esteja registrada no Audit Register. Antes de qualquer nova tarefa, registrar sua pergunta, escopo, evidência necessária, resultado e próximo passo na fila única. Uma tarefa não pode ser marcada concluída por conversa, intenção, CI isolado, merge, preview READY ou repetição de um teste sintético.

### Fotografia do repositório verificada nesta retomada

- Os commits mais recentes listados pelo GitHub incluem `1c5da38910dabb63013df7a4e97c2da7c0af0413` (correção da referência do índice) e `ca631ed99c63c44df69c20289c6c1ba1b68b972e` (fechamento da passada documental), ambos em 21/12/2026.
- O ponto único foi lido na `main`; blob anterior a esta atualização: `3c052b24b4fd0fd5b083aa940cf45f75ca57eba6`.
- Índice documental lido na `main`; blob: `b6685a884f6b7a8ad07e0048de5f6f2512e4f3a0`.
- Closure Ledger lido na `main`; blob: `358c87d7b9bf3186b28df92d667c7d9070b6698c`.
- Issue #112 foi relida: permanece OPEN. Não houve mudança dos Gates A/B/C; não declarar nenhum gate fechado por esta atualização.
- PR #194 foi relida: OPEN / DRAFT / UNMERGED, head `202ea8da5682020bc785a6aec7131714fcc9ae53`, base `main`. O documento de reconciliação Neon continua fora da main. Preview Vercel READY é preview, não Production nem prova E2E.
- A consulta de commits não é, por si só, uma auditoria completa de todos os PRs, branches, workflows, links ou arquivos.

### Diagnóstico do retrabalho e correção do processo

O retrabalho decorre de quatro falhas de controle que agora ficam explicitamente tratadas:
1. **Múltiplas portas de entrada:** documentos históricos pareciam competir como “current/canonical”. Correção: somente este arquivo é ponto de retomada; os demais são subordinados por função.
2. **Estados sem proveniência temporal:** checklists e issues preservavam estados de novembro como se fossem atuais. Correção: todo estado deve incluir data, fonte, escopo, nível de evidência e limite.
3. **Investigações sem fila persistente:** tarefas eram repetidas entre sessões/agentes. Correção: o Audit Register é a fila única, com ID estável, status e evidência de encerramento.
4. **Conclusões sem read-back:** commit ou comentário isolado era confundido com incorporação. Correção: toda mudança documental exige commit SHA, blob SHA, read-back na branch correta e referência atualizada aqui.

### Fila de retomada — ordem obrigatória

1. **D0 — Controle documental:** conferir que este ponto único, índice, Audit Register e Closure Ledger concordam; corrigir links e referências de precedência.
2. **D1 — Auditoria de links internos:** inventariar links relativos e destinos no repositório, classificar válidos/quebrados/ambíguos/externalizados e corrigir somente links comprovadamente incorretos.
3. **D2 — Auditoria de duplicidade e canonicidade:** identificar documentos com títulos/escopos concorrentes; classificar como normativo, operacional, evidência, histórico, backlog ou duplicata; propor consolidação sem apagar/mover arquivos.
4. **D3 — Revisão de governança/arquitetura:** revisar os contratos ainda não lidos integralmente, confrontando-os com ADR-004, Issue #112 e Closure Ledger; registrar conflitos específicos e correções.
5. **T1 — Recuperação das quatro migrations ausentes:** buscar fontes históricas, PRs, branches, artifacts e arquivos locais; não declarar busca exaustiva sem cobertura comprovada.
6. **T2 — Drift Prisma/Neon:** rastrear `transcripts.pipelineRunId`, recuperar os quatro modelos de autoridade de forma aditiva e explicar as duas diferenças de nulabilidade.
7. **T3 — Retomada do witness runtime:** somente depois dos bloqueios de schema/migrations e autorizações; não executar agora.

### Regras de execução para impedir nova desorganização

- Uma única fila, um item ativo por vez; não criar documentos de retomada paralelos.
- Cada item tem ID estável, objetivo, escopo, fonte, estado, evidência, bloqueio e próximo passo.
- Status permitidos: NOT STARTED, IN PROGRESS, BLOCKED, VERIFIED, SUPERSEDED. VERIFIED exige evidência e read-back; SUPERSEDED exige apontar o substituto.
- Nenhum item pode voltar a IN PROGRESS sem motivo novo e evidência de que o estado anterior mudou.
- Não repetir busca já feita sem indicar a lacuna concreta de cobertura.
- Não editar snapshots históricos silenciosamente. Correções append-only com data e fonte.
- Não excluir, mover, renomear ou consolidar fisicamente arquivos sem inventário e autorização explícita.
- Proteger integralmente artefatos de alunos.
- Toda mudança material atualiza este ponto único e os registros especializados afetados na mesma sequência de trabalho.
- Ao encerrar uma sessão, deixar exatamente: último item ativo, o que foi verificado, evidência/SHAs, bloqueios e próxima ação executável.

### Limites que continuam vigentes

`PIPELINE_AUTOMATION_FROZEN=true`. Nenhuma escrita Neon, DDL, migration, alteração de dados, ingestão, retry, resume, webhook, cron, execução manual/admin, Teacher Authority, OAuth, secret ou deployment foi autorizada por esta retomada. Issue #112 permanece aberta e os Gates A/B/C não foram fechados. PR #194 permanece Draft e sem merge.

**Próxima ação executável:** iniciar D1 no Audit Register, após registrar este checkpoint e conferir o read-back de todos os documentos de controle. Não retomar uma auditoria ampla sem a fila e sem atualizar este ponto único.

### Read-back e sincronização dos controles — 2026-12-21

Atualizações gravadas nesta sequência, todas na `main`:
- Este ponto único: commit `1849124133e88430383785fe479473e78f7fd5ce`; blob `29625357b1c9bbd05a094691e1f8d54be08912d0`.
- Novo Audit Register: commit `d9dc5ab0046064b36876078f6b6da0b9d3fa910b`.
- Índice documental: commit `81a888f6da947e65a5326cac6d79e48416d9f48d`; blob `62993c41e9dfb060f9c2bd4f678201de1055fb5f`.
- Closure Ledger: commit `60a165a110c38f7c86b3a40f32ab22fcd330a5c5`; blob `c9b17643220f94b6b4efa59b54375ef2d8775f4f`.

**Atenção:** o commit `1849124...` deste ponto único antecede a criação do Audit Register e as atualizações subsequentes do índice/ledger. Esta nota registra a sequência, mas o read-back final dos quatro arquivos ainda precisa ser concluído antes de marcar D0 VERIFIED. O próximo agente deve conferir os quatro conteúdos na main e atualizar este parágrafo com o commit/blob final do ponto único.

### Correção de status após read-back final — 2026-12-21

O read-back dos quatro documentos de controle foi concluído na `main` após as gravações sequenciais. D0 passa a **VERIFIED** para a sincronização documental:
- Ponto único: blob `f34fdb8c5f98e19b565ea4c9983196ef8f01e4b0` (este arquivo, imediatamente antes desta nota).
- Índice: blob `62993c41e9dfb060f9c2bd4f678201de1055fb5f`.
- Audit Register: blob `03ecbdba79979b2f2ae4cf781635e555fe67b0b9`.
- Closure Ledger: blob `c9b17643220f94b6b4efa59b54375ef2d8775f4f`.
- Tree SHA da `main` lida no mesmo ciclo: `43d164984e1b7ad969e742b41be6807b4d5d752c`.

A nota anterior que dizia faltar read-back está supersedida por esta confirmação. D0 fecha somente a consistência dos quatro documentos de controle; **não** fecha D1, D2, D3, T1, T2, T3 nem a reconciliação integral do repositório.

**D1 — auditoria de links internos — IN PROGRESS.** A árvore recursiva da main foi obtida. A extração e validação dos links será registrada no Audit Register com escopo e cobertura explícitos. Nenhum link será alterado sem comprovação de destino incorreto.

### D1 — primeiro lote de links verificado — 2026-12-21

- D0 permanece VERIFIED para a sincronização dos quatro documentos de controle.
- A árvore recursiva `main` foi relida; Tree SHA observado: `e9eb7bfafbb857a09b8f0a99da72aa4c4993d209` antes desta atualização.
- Foram verificados 16 documentos prioritários (README, controles operacionais, handoff, recuperação de acesso, ADR-004, governança, GL-003, Gemini, runtime e runbook). Nenhum destino relativo ausente foi encontrado na árvore para os links Markdown extraídos.
- Cobertura parcial: 16 de 112 arquivos Markdown/MDX. Excluídos os 12 arquivos de `docs/student-portfolios/` nesta amostra inicial. Links HTML, referências Markdown, âncoras externas e validação HTTP não foram cobertos.
- D1 continua IN PROGRESS. Não declarar links globais validados.
- Registro completo de escopo/limites: `docs/operations/PRIME_DOCUMENTATION_AUDIT_REGISTER_2026-12-21.md`.

### Ledger live-state correction — 2026-12-21

O Closure Ledger foi alinhado ao read-back: D0 **VERIFIED** (somente sincronização dos quatro controles); D1 **IN PROGRESS** (16/112 arquivos, zero links Markdown relativos não resolvidos na amostra); D2/D3 ainda não iniciados; T1/T2/T3 bloqueados. O Ledger que continha D0 IN PROGRESS foi corrigido por apêndice, sem apagar o registro anterior. Commit da correção: `4533c1e81551d0d93161d1420a936fc1f685eac1`; blob: `dc0878b0664e950b0151da04c21cc189660313b9`.


---

## 2026-12-21 — retomada operacional verificada / D0 sincronizado / D1 lote 2

### HEAD e proveniência

- Repositório confirmado via GitHub: `alexmelloenglish-gif/prime-hub-portal`; default branch `main`; permissão conectada inclui pull/push/admin.
- HEAD de `main` no início desta retomada: `af99e65d29a072fd63a4ce1852c799cf9eec4c86`, commit `docs: remove conflicting PRIME handoff entry instructions`, 21/12/2026 05:40:43Z. A referência antiga `fa2e0282af9d358a8580f5316e619023977de772` estava desatualizada como HEAD. O campo acima foi renomeado explicitamente como baseline de entrada desta retomada; não representa o commit servido em Production.
- Árvore recursiva lida: Tree SHA `5530a8a14ef011d7ebf3b7fcf11dbb3f6a7ac1d7`, 586 entradas, resposta não truncada, 112 arquivos Markdown/MDX entre README e docs.

### D0 — controle documental e precedência: VERIFIED

- Ponto único, Audit Register, índice e Closure Ledger foram lidos na `main`.
- Divergência corrigida: o índice listava Closure Ledger antes do Audit Register, divergindo da ordem normativa do ponto único. O índice agora apresenta ponto único → Audit Register → índice → Closure Ledger → Issue #112/ADRs → documento especializado → handoff histórico somente se necessário.
- Índice: commit `09ac58f17a33eb9609be0950505f531b8a1008dd`, blob `f2c3dbb642071e503e343e7359c336f8c6140668`; read-back idêntico.
- Closure Ledger: commit `4b68ae6f23f60e179bb8b73ecc9d43d51fe4a1f8`, blob `028f16eb24a3e70191a0b20fcce0a65d4a9c649d`; read-back idêntico.
- Audit Register: commit `aa7e03f6f3be5e6c6b44c51f60c8735cfb8e64ea`, blob `d3250f0325d3b4dc30b8b9c4fa86b91932465da4`; read-back idêntico.
- D0 fecha a sincronização dos quatro controles quanto à hierarquia, fila e critérios de encerramento. Os checkpoints históricos foram preservados por apêndices; não foram removidos nem reescritos silenciosamente.

### D1 — auditoria de links internos: IN PROGRESS

- A amostra prioritária original de 16 documentos foi preservada, sem reinício.
- Lote 2 acrescentou 8 documentos não pertencentes a artefatos individuais de alunos: `AGENT_D_LESSON_INTELLIGENCE_SCOPE`, `DO_NOT_REINVESTIGATE`, `LEGACY_PIPELINE_FREEZE`, `PRIME_CANONICAL_CURRENT_STATE`, `PRIME_CANONICAL_MIGRATION_ARCHITECTURE_CHECKPOINT`, `PRIME_CANONICAL_PROJECT_REGISTRY`, `PRIME_DIGITAL_HUB_PORTFOLIO` e `PRIME_FORENSIC_SNAPSHOT`.
- Cobertura acumulada: **24/112** Markdown/MDX. Doze arquivos individuais de `docs/student-portfolios/` permanecem excluídos e intocados; o índice de canonicalização da pasta permanece elegível. Restam **76 arquivos elegíveis** não examinados.
- No lote 2: 3 destinos Markdown relativos extraídos fora de blocos de código; 3 resolvidos contra a árvore e 0 não resolvidos. Nenhum HTML href, referência Markdown ou URL externa foi detectado nesse lote. Não houve validação HTTP nem de âncoras externas.
- Evidências por arquivo e blob SHA estão no Audit Register, lote 2. D1 permanece IN PROGRESS; não declarar auditoria global concluída.
- Próxima ação: examinar o próximo lote controlado de 8 documentos elegíveis, mantendo os artefatos individuais de alunos fora do escopo.

### Estado operacional confirmado nesta retomada

- Issue #112: OPEN; seu corpo conserva SHAs e estados antigos de novembro. Gates A/B/C permanecem não fechados; nenhum comentário de reconciliação concede autorização para operação Production.
- PR #194: OPEN / DRAFT / UNMERGED; merge não autorizado. A PR continua sendo documentação de reconciliação Neon fora da `main`; preview READY, se reportado, não é prova de Production/runtime.
- ADR-004 Integration e Traceability estão presentes na `main`; PR #113 foi merged conforme comentário de reconciliação na Issue #112 (merge SHA `ece0911eb1b85f49b4adcd30affbfa843c5812a8`).
- Neon: os achados de 21/12 descritos acima permanecem como evidência histórica read-only; esta retomada não executou nova consulta SQL nem escrita. Reconciliação de migrations/schema continua aberta.
- `PIPELINE_AUTOMATION_FROZEN=true` permanece como invariante documental. Nenhuma execução de pipeline, OAuth, deployment, migration, DDL, ingestão, retry, Teacher Authority ou mutação de learner foi realizada nesta retomada.

### Registro de alterações desta retomada

- Índice documental corrigido e relido: commit `09ac58f17a33eb9609be0950505f531b8a1008dd`; blob `f2c3dbb642071e503e343e7359c336f8c6140668`.
- Closure Ledger atualizado append-only com D1 lote 2 e relido: commit `4b68ae6f23f60e179bb8b73ecc9d43d51fe4a1f8`; blob `028f16eb24a3e70191a0b20fcce0a65d4a9c649d`.
- Audit Register sincronizado com D0/D1 e relido: commit `aa7e03f6f3be5e6c6b44c51f60c8735cfb8e64ea`; blob `d3250f0325d3b4dc30b8b9c4fa86b91932465da4`.
- Este ponto único foi atualizado por último nesta sequência; seu commit/blob serão registrados após o read-back.


### 2026-12-21 — checkpoint final da retomada desta sessão

- HEAD de `main` consultado após os lotes documentais: `5cca6397ce5d1db2a4c62b873dc99bab3ee0ea79`. O SHA é o HEAD no instante da consulta; o commit final deste ponto único será seu sucessor documental.
- D1 lote 3 concluído: 8 arquivos adicionais examinados; nenhum destino Markdown/reference/HTML foi extraído nesses arquivos; 0 unresolved. Blobs e escopo estão no Audit Register.
- Cobertura D1 acumulada: **32/112** arquivos; 12 artefatos individuais de alunos permanecem fora da auditoria e intocados; restam **68** arquivos elegíveis. D1 segue IN PROGRESS.
- Closure Ledger lote 3: commit `23a64ce37814030153e01e580bbfa2634a3020d9`, blob `d32f3c12946b4a44c32d81e7c87db239f47b0146`, read-back idêntico.
- Audit Register lote 3: commit `5cca6397ce5d1db2a4c62b873dc99bab3ee0ea79`, blob `6cfcca5cc30bf0a155e8e9f0c1e4abf1afb8f1d0`, read-back idêntico.
- A correção de precedência no índice permanece confirmada: commit `09ac58f17a33eb9609be0950505f531b8a1008dd`, blob `f2c3dbb642071e503e343e7359c336f8c6140668`, read-back idêntico. D0 permanece VERIFIED.
- Issue #112 foi relida: OPEN; Gates A/B/C não fechados. PR #194 foi relida: OPEN / DRAFT / UNMERGED, head `202ea8da5682020bc785a6aec7131714fcc9ae53`; merge não realizado.
- ADR-004 Integration e Traceability estão presentes na `main`. A PR #113 consta como merged no comentário da Issue #112, merge SHA `ece0911eb1b85f49b4adcd30affbfa843c5812a8`.
- Neon: os achados read-only anteriores de 21/12 permanecem como baseline histórico, não reexecutados nesta sessão. Uma tentativa de consulta read-only pelo conector exigiu aprovação/entrada do usuário e foi recusada pelo host; não houve execução SQL. Não tentar novamente por esse caminho sem nova autorização.
- Nenhuma migration, DDL, escrita de banco, ingestão, retry, execução manual, OAuth, deployment, Teacher Authority, alteração de secret ou dado de aluno foi realizada. `PIPELINE_AUTOMATION_FROZEN=true` permanece como invariante; esta sessão não alterou a configuração.
- Próxima ação única: lote 4 de D1, 8 documentos elegíveis, seguido de read-back e atualização deste ponto único.


### 2026-12-21 — checkpoint de D1 lote 4

- HEAD de `main` antes desta atualização: `4bfa366e4acb6f627555bf40d1f5b9ee4d0f5426`.
- D1 lote 4: oito documentos de arquitetura examinados (ADR-001, ADR-002, ADR-003, Class Report V1/V1.1, G6 Account-Learner, G6 Identity Consumer Projection e G6 Implementation Design Refinement). Três destinos extraídos: dois relativos resolvidos e um externo; uma definição reference-style externa; zero HTML href e zero unresolved. Sem validação HTTP/âncoras externas.
- Cobertura D1 acumulada: **40/112**; 12 artefatos individuais de alunos permanecem excluídos e intocados; restam **60** documentos elegíveis. D1 permanece IN PROGRESS.
- Closure Ledger lote 4: commit `599c4bc6c773d334e3cf1ecc5e5a66072089a6f7`, blob `5f1b0b0a36620e9e5952c1de56e8e0e1f52f3f30`, read-back idêntico.
- Audit Register lote 4: commit `4bfa366e4acb6f627555bf40d1f5b9ee4d0f5426`, blob `8fddc8f3c5edacf7261e7e1c14cf2bb5468b241d`, read-back idêntico.
- Próxima ação única: lote 5 de D1, oito documentos elegíveis; manter os 12 artefatos individuais de alunos fora do escopo.


### 2026-12-21 — checkpoint D1 lote 5

- HEAD de `main` antes desta atualização: `65f493a4714adde3f91e5c0a41e2fc7f385617a9`.
- D1 lote 5: oito documentos de arquitetura/gates examinados: G6 Migration Execution Reconciliation, Implementation Gates G1–G6 e Learning Narrative Machine V1.
- Resultado da extração fora de fenced code: 1 definição Markdown reference-style externa; zero links inline, zero destinos relativos, zero HTML href e zero destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Cobertura D1 acumulada: **48/112**; 12 artefatos individuais de alunos permanecem excluídos e intocados; restam **52** arquivos elegíveis. D1 permanece IN PROGRESS.
- Closure Ledger lote 5: commit `5b02a16481590cce14645b03e7225fe41b9825e9`, blob `7188ac6cc6b8e3ef1c31e6b05cf63f19d49486d4`, read-back idêntico.
- Audit Register lote 5: commit `65f493a4714adde3f91e5c0a41e2fc7f385617a9`, blob `ed27243742e4584dfe276e0069bd9b8a0d0a6b1f`, read-back idêntico.
- Nenhum arquivo de aluno, código, schema, banco, automação, secret ou configuração foi alterado. Nenhuma operação Production foi executada.
- Próxima ação única: lote 6 de D1, oito documentos elegíveis, seguindo a ordem da árvore da `main`; manter os 12 artefatos individuais de alunos fora do escopo.


### 2026-12-21 — checkpoint D1 lote 6

- HEAD de `main` antes desta atualização: `d01d4869218bf61c1685684d11c82729ee8e40a0`.
- D1 lote 6: oito documentos examinados — checkpoint de resolução G3, especificação de remediação do registro canônico, contratos de apresentação do portfólio de aprendizagem V1/V1.1/V1.2, contrato de acesso de jovens aprendizes e dois registros de prova.
- Resultado da extração fora de fenced code: 5 links Markdown inline, todos relativos e resolvidos na árvore da `main`; zero definições reference-style, zero HTML href, zero links externos e zero destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Cobertura D1 acumulada: **56/112**; 12 artefatos individuais de alunos permanecem excluídos e intocados; restam **44** arquivos elegíveis. D1 permanece IN PROGRESS.
- Closure Ledger lote 6: commit `c87eae824f26b5d3b52b7a2320d392142cc25037`, blob `6e5c8d686bcd77a03a513e5dd0413eae5fb88d0a`, read-back idêntico.
- Audit Register lote 6: commit `d01d4869218bf61c1685684d11c82729ee8e40a0`, blob `18b4b23b54c008150e8c15e7646b1765942c2e01`, read-back idêntico.
- Nenhum arquivo de aluno, código, schema, banco, automação, secret ou configuração foi alterado. Nenhuma operação Production foi executada.
- Próxima ação única: lote 7 de D1, oito documentos elegíveis, seguindo a ordem da árvore da `main`; manter os 12 artefatos individuais de alunos fora do escopo.


### 2026-12-21 — checkpoint D1 lote 7

- HEAD de `main` antes desta atualização: `1c38a88f3f5a929a0facf4a80ce36c1f13a77fd4`.
- D1 lote 7: oito documentos de auditoria de proveniência, reconciliação de dashboard, jornada de aprendizagem, reparo de relatório e supervisão familiar examinados. A leitura foi limitada à verificação documental/navegação; nenhum conteúdo foi alterado.
- Resultado da extração fora de fenced code: 3 links Markdown inline, todos relativos e resolvidos na árvore da `main`; zero definições reference-style, zero HTML href, zero links externos e zero destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Cobertura D1 acumulada: **64/112**; 12 artefatos individuais de alunos permanecem excluídos e intocados; restam **36** arquivos elegíveis. D1 permanece IN PROGRESS.
- Closure Ledger lote 7: commit `565a256fe2080ac6f6165546ec433eac813c85cd`, blob `64bc520ec48c43af886b772b6da65050aa6a88a7`, read-back idêntico.
- Audit Register lote 7: commit `1c38a88f3f5a929a0facf4a80ce36c1f13a77fd4`, blob `fe193a0560b52dbb200795c9056f5975e4eb6ea9`, read-back idêntico.
- Nenhum artefato de aluno, código, schema, banco, automação, secret ou configuração foi alterado. Nenhuma operação Production foi executada.
- Próxima ação única: lote 8 de D1, oito documentos elegíveis, seguindo a ordem da árvore da `main`; manter os 12 artefatos individuais de alunos fora do escopo.


### 2026-12-21 — checkpoint D1 lote 8 e errata de contagem

- HEAD de `main` antes desta atualização: `13e703b72d98320a3948ad7b2ae343a387d1dd87`.
- D1 lote 8: oito documentos de pipeline e governança pedagógica examinados. Contagem corrigida: **25 destinos** extraídos (22 links Markdown inline + 3 definições reference-style), sendo 18 relativos resolvidos na árvore e 7 externos; zero HTML href e zero destinos internos não resolvidos. Sem validação HTTP/âncoras externas.
- Cobertura D1 acumulada: **72/112**; 12 artefatos individuais de alunos permanecem excluídos e intocados; restam **28** documentos elegíveis. D1 permanece IN PROGRESS.
- Closure Ledger lote 8: commit `6c51d1070206fc1609f08f2c22c90d90076c343a`, blob `e713201bd0eb900a690e795786e0427e6a66bde2`, read-back idêntico. Errata: commit `ef2d5418d12ff339965ff9d4229eab33efee782c`, blob `9cde1713457e99e275c4a26d4274d7b9cb0e6aef`, read-back idêntico.
- Audit Register lote 8 + errata: commit `13e703b72d98320a3948ad7b2ae343a387d1dd87`, blob `04cae460e485af320a15106086bcdfe83630e8cd`, read-back idêntico.
- Nenhum artefato de aluno, código, schema, banco, automação, secret ou configuração foi alterado. Nenhuma operação Production foi executada.
- Próxima ação única: lote 9 de D1, oito documentos elegíveis, seguindo a ordem da árvore da `main`; manter os 12 artefatos individuais de alunos fora do escopo.


### 2026-12-21 — checkpoint D1 lote 9

- HEAD de `main` antes desta atualização: `ace83fcf7c9f3c7d5290ef82f02bc953ba9f1cca`.
- D1 lote 9: oito documentos de governança, validação operacional e coordenação de agentes examinados.
- Resultado da extração fora de fenced code: 6 links Markdown inline — 2 relativos, ambos resolvidos na árvore da `main`, e 4 externos; zero definições reference-style, zero HTML href e zero destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Cobertura D1 acumulada: **80/112**; 12 artefatos individuais de alunos permanecem excluídos e intocados; restam **20** arquivos elegíveis. D1 permanece IN PROGRESS.
- Closure Ledger lote 9: commit `06de9cf87c4d512b0a17d40e36271969c5797efb`, blob `1c650287d0f95d4d1cbde051ab6c48b807cb1f18`, read-back idêntico.
- Audit Register lote 9: commit `ace83fcf7c9f3c7d5290ef82f02bc953ba9f1cca`, blob `a6230635bbc53f080bb64f67472a2ebd5ad713c0`, read-back idêntico.
- Nenhum artefato de aluno, código, schema, banco, automação, secret ou configuração foi alterado. Nenhuma operação Production foi executada.
- Próxima ação única: lote 10 de D1, oito documentos elegíveis, seguindo a ordem da árvore da `main`; manter os 12 artefatos individuais de alunos fora do escopo.


### 2026-12-21 — checkpoint D1 lote 10

- HEAD de `main` antes desta atualização: `d0b3fd8bea02de15fc063184ca8886f699fb0f7f`.
- D1 lote 10: oito documentos de tese de produto, registro de decisões, diagnóstico de dashboard e reconexão examinados.
- Resultado da extração fora de fenced code: 7 links Markdown inline, todos relativos e resolvidos na árvore da `main`; zero definições reference-style, zero HTML href, zero links externos e zero destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Cobertura D1 acumulada: **88/112**; 12 artefatos individuais de alunos permanecem excluídos e intocados; restam **12** arquivos elegíveis. D1 permanece IN PROGRESS.
- Closure Ledger lote 10: commit `1fd2d87dc8075c330722e5ea3bf02c0400327001`, blob `a87d01fd7964070541a84f7c2c8ea477f94bd2b7`, read-back idêntico.
- Audit Register lote 10: commit `d0b3fd8bea02de15fc063184ca8886f699fb0f7f`, blob `5376064b8104b7cc9bb58594d04cc1fbf16ba1d5`, read-back idêntico.
- Nenhum artefato de aluno, código, schema, banco, automação, secret ou configuração foi alterado. Nenhuma operação Production foi executada.
- Próxima ação única: lote 11 de D1, oito documentos elegíveis, seguindo a ordem da árvore da `main`; manter os 12 artefatos individuais de alunos fora do escopo.


### 2026-12-21 — checkpoint D1 lote 11

- HEAD de `main` antes desta atualização: `49a0f485b6f7327696bfd52b920d19bf75605046`.
- D1 lote 11: oito documentos de reconexão, provisioning de acesso jovem, snapshot de Apps Script, estratégia e contratos de apresentação do dashboard/portfólio examinados.
- Resultado da extração fora de fenced code: 3 links Markdown inline, todos relativos e resolvidos na árvore da `main`; zero definições reference-style, zero HTML href, zero links externos e zero destinos internos não resolvidos. Não houve validação HTTP nem de âncoras externas.
- Cobertura D1 acumulada: **96/112**; 12 artefatos individuais de alunos permanecem excluídos e intocados; restam **4** arquivos elegíveis. D1 permanece IN PROGRESS.
- Closure Ledger lote 11: commit `1221c0f57cbbe270f041aa7bc53611dbe0163334`, blob `4e64e6c2629b3250026efe0b624a9ebf55bddd13`, read-back idêntico.
- Audit Register lote 11: commit `49a0f485b6f7327696bfd52b920d19bf75605046`, blob `cb7dba8e1c3b38224c446e589281f07791aec9aa`, read-back idêntico.
- Nenhum artefato de aluno, código, schema, banco, automação, secret ou configuração foi alterado. Nenhuma operação Production foi executada.
- Próxima ação única: lote 12, últimos quatro documentos elegíveis, seguindo a ordem da árvore da `main`; manter os 12 artefatos individuais de alunos fora do escopo.


### 2026-12-21 — checkpoint D1 lote 12 e cobertura elegível

- HEAD de `main` antes desta atualização: `8f0e6696195917a20bb27495987c00fa36a0e3a0`.
- D1 lote 12: quatro documentos finais elegíveis examinados: template de portfólio V1.1, canonicalização da pasta de portfólios, pesquisa Vercel/GCP federation e setup WIF.
- Resultado do lote: 13 links Markdown inline — 4 relativos, todos resolvidos na árvore da `main`, e 9 externos; zero definições reference-style, zero HTML href e zero destinos internos não resolvidos. Não houve validação HTTP nem validação semântica de fragmentos/âncoras.
- Cobertura D1 do escopo elegível: **100/100 documentos examinados** (112 arquivos Markdown/MDX totais menos 12 artefatos individuais em `docs/student-portfolios/`, que permanecem preservados e intocados). D1 continua IN PROGRESS até validar fragmentos/âncoras locais e decidir, com autorização explícita, se será feita auditoria estritamente de navegação nos 12 arquivos preservados.
- Closure Ledger lote 12: commit `70206065c27b27a8acfc0f3bb6483c7eb1167047`, blob `68b447f6267213067978afaa0484c9c63a68e7bd`, read-back idêntico.
- Audit Register lote 12: commit `8f0e6696195917a20bb27495987c00fa36a0e3a0`, blob `b7c03a255626663f462c26e06ed4f20195645b29`, read-back idêntico.
- Nenhum artefato individual de aluno, código, schema, banco, automação, secret ou configuração foi alterado. Nenhuma operação Production foi executada.
- Próxima ação única: verificar fragmentos/âncoras locais nos 100 documentos elegíveis; manter os 12 artefatos individuais de alunos fora do escopo até autorização explícita.


### 2026-12-21 — checkpoint de aceitação e CI de PR #194

- HEAD de `main` antes desta atualização: `340c1c42c5f5a535437d92490772506811cf3e9e`.
- D1: os 100/100 documentos elegíveis foram examinados em 12 lotes; 12 arquivos Markdown/MDX individuais em `docs/student-portfolios/` permanecem excluídos e intocados. Nenhum destino relativo ficou sem arquivo correspondente na árvore observada. D1 segue IN PROGRESS porque fragmentos/âncoras locais ainda não foram validados semanticamente e a navegação dos 12 arquivos preservados requer decisão/autorização separada.
- PR #194 revalidada: OPEN / DRAFT / UNMERGED; head `202ea8da5682020bc785a6aec7131714fcc9ae53`; mergeable=true no momento da consulta; alteração limitada ao relatório Neon. Checks exatos SUCCESS: Vercel Preview Comments, Student Dashboard Contract, Coordination Runtime Witness e Golden Runtime Witness; status Vercel SUCCESS.
- Os dois runtime witnesses concluíram em ambiente isolado/descartável. O job Golden aplicou migrations somente ao PostgreSQL descartável; isso não comprova Neon Production, fonte real, OAuth real, teacher authority ou dashboard autenticado em Production.
- Issue #112 continua OPEN. Comentário de evidência CI/disposable witness publicado e relido: ID `7903888598`, timestamp `2026-12-21T06:35:39Z`. Gates A/B/C permanecem BLOCKED / NOT STARTED.
- Closure Ledger — reconciliação PR #194: commit `982cc2bc622587fa4edbcc081ff8907a1d61d905`, blob `9d5a3c0f7cab7fb32defb403c97c8a4f28c839d0`, read-back idêntico.
- Audit Register — reconciliação PR #194: commit `340c1c42c5f5a535437d92490772506811cf3e9e`, blob `a328cf26b140aa4529c38a13348288acfdc1f5b9`, read-back idêntico.
- Nenhuma migration/DDL/SQL de escrita, ingestão, retry, OAuth, deployment, secret change, execução Production ou unfreeze foi realizada. PR #194 permanece Draft; merge não autorizado nem executado.
- Próxima ação única: verificar fragmentos/âncoras locais nos 100 documentos elegíveis; manter os 12 artefatos individuais de alunos fora do escopo até autorização explícita.

### 2026-12-21 — independent T2 Neon read-only advancement

- This work advanced T2 independently of the other agent's D1 link/anchor audit; no D1 batch was repeated and no student portfolio artifact was accessed.
- Neon Production re-read: all four authority tables' physical definitions match the recovered four historical Prisma models and migration source; five authority triggers are enabled.
- Lifecycle counts: 1 candidate record, 0 review transitions, 0 canonicalizations, 0 authorized projections. The candidate is still `candidate` / `requiresReview=true`; no teacher-authorized lifecycle is evidenced.
- `transcripts.pipelineRunId`: 10 non-null, 0 null in the current snapshot; its semantic origin and unique-index lineage remain to be traced.
- Updated the existing Neon reconciliation report on PR #194 branch, not `main`: commit `339afd4552c25a9593a643df1b7f268439cd8c79`, blob `5f6f04aa72d307e77f51d0d21ec21eb09dcae725`; read-back verified. PR #194 remains OPEN / DRAFT / UNMERGED.
- T2 remains OPEN/BLOCKED: four authority models are still absent from current `main` Prisma; transcript lineage and two nullability differences remain unresolved. No Production write, DDL, migration, ingest, retry, manual review, or pipeline execution occurred.
- `PIPELINE_AUTOMATION_FROZEN=true` preserved. The report on PR #194 is not merged and does not authorize a schema patch or Production operation.
- Next independent T2 action: trace `transcripts.pipelineRunId` and its unique index through historical migration SQL, branch/PR history, and code consumers before drafting any Prisma reconciliation.

### 2026-12-21 — T2 source trace advanced: legacy transcript/run lineage

- Traced `transcripts.pipelineRunId` to `prisma/migrations/20260828111500_add_pipeline_run_attempts/migration.sql`: it is explicitly documented as legacy expand-phase residue, not an active field omitted accidentally from Prisma. The migration backfills `pipeline_runs.transcriptId` and `evidence_candidates.pipelineRunId` from it, then intentionally retains the legacy unique index/FK for compatibility until a later contract/contraction migration.
- Current Prisma Transcript model omits the legacy field and uses `pipelineRuns PipelineRun[]`. Production confirms the legacy field remains nullable with unique index and FK to `pipeline_runs(id)` ON DELETE CASCADE; 10 non-null / 0 null rows in this snapshot.
- New unresolved drift: migration backfills and checks the new `pipeline_runs.transcriptId` and `evidence_candidates.pipelineRunId` fields but never sets them NOT NULL; physical Production columns remain nullable while Prisma requires them. No later tightening or legacy contraction migration is present in current `main` migration directory.
- Updated the Neon reconciliation report on PR #194 branch with this source trace; PR remains OPEN / DRAFT / UNMERGED. T2 is narrowed, not closed: historical contraction provenance and nullability reconciliation remain. No Production write, DDL, migration, ingest, retry or manual execution occurred.
- Next independent action: trace the two nullability mismatches and search historical refs/PRs for the missing contraction migration; do not draft or apply schema changes until source chronology is established.


### 2026-12-21 — D1 local anchor validation completed; authorization boundary remains

- Reconciled the current tree: 121 Markdown/MDX files total; the original D1 corpus is `README.md` + `docs/**` (112 files), excluding 12 individual learner artifacts = **100 eligible documents**. Nine `work/**` files are outside this original corpus. Tree SHA examined: `aa521f138981d97cdf5696536be2379f2385efa3`.
- Re-read all 100 eligible documents in batches of 10. Outside fenced code, inspected Markdown inline links, reference-style destinations and HTML `href` values. No local fragment-bearing destination (`#...`) was found; therefore zero local anchors were pending validation and zero local anchor failures were detected. No document was modified.
- External URLs/anchors were not tested by HTTP or browser. The 12 individual learner artifacts remain excluded, unread and untouched. No code, database, migration, Neon, Production, OAuth, deployment or automation action was taken; `PIPELINE_AUTOMATION_FROZEN=true` remains intact.
- **Current D1 status: IN PROGRESS**, pending the separate explicit authorization decision for navigation-only review of the 12 preserved learner artifacts. Do not start D2 until D1 is formally closed under the approved scope.
- **Next action:** obtain that authorization decision; until then preserve the 12 artifacts and keep D1 open.


### 2026-12-21 — D1 fechado; D2 iniciado

- D1 CLOSED — internal navigation across the original 112-file scope: 100 general documents plus 12 preserved learner artifacts reviewed strictly for link/anchor navigation. The 12 contained 29 external-link occurrences / 23 unique external destinations, zero local links, zero missing local targets and zero broken local anchors. External HTTP/authenticated reachability was not tested.
- The 100 general documents had prior local relative-target resolution coverage and zero local fragment references/failures. No file was modified. The 12 learner artifacts remain excluded from pedagogical/semantic analysis.
- D2 — duplication and canonicity — is now IN PROGRESS on the general documentation corpus only. Classify documents by function/authority and identify overlaps without moving, deleting or rewriting files. Do not include individual learner artifacts in semantic comparison.
- D3 remains blocked until D2 is completed. T1/T2/T3 remain under their existing blocked states. Production, Neon, migrations, deployment, OAuth and automation remain untouched; `PIPELINE_AUTOMATION_FROZEN=true`.


### 2026-12-21 — D2 first semantic pass recorded

- D2 IN PROGRESS. The 100-document general corpus inventory has been reviewed by path/title/headings/size; the 12 individual learner artifacts remain excluded from semantic comparison.
- Dedicated matrix: `docs/operations/PRIME_D2_DUPLICATION_CANONICITY_MATRIX_2026-12-21.md`, created at commit `87d327b65c399d340b80f8ca95916942868cdee2`, read-back verified.
- Documentation Index updated at commit `1250e43833ee19cbc6503cf84d0ade3fda1f7daf`, read-back verified. It distinguishes adopted system governance from the proposed pedagogical constitution and preserves pending-adoption status for v1.1/v1.2 contracts.
- Confirmed proposal/adoption boundaries for Class Report, Portfolio/Template and Dashboard presentation versions; confirmed ADR-004 + traceability matrix as complementary artifacts; found similar-name governance files with distinct scopes. Dashboard contract-layer precedence remains unresolved.
- Next D2 work: five overlap reviews (recovery/runbooks; product narrative; pipeline/trigger/GL-003; dashboard precedence; current-state/proof/handoff) and full role/authority matrix. Do not delete, move or rename documents. D3 waits for D2 closure.
- No student artifact changes or semantic review; no Production, Neon, migration, OAuth, deployment or automation mutation. `PIPELINE_AUTOMATION_FROZEN=true`.


### 2026-12-21 — D2 second overlap pass

- Recovery/runbook family classified as complementary scopes: broad account/access recovery; current infrastructure recovery; detailed Neon management access recovery; and a historical 2026-08-17 Production Operations baseline.
- Product narrative and Learning OS v0.1 discovery thesis classified as distinct purposes, not proven duplicates.
- Six pipeline/trigger/validator/GL-003/Gemini E2E docs classified as distinct responsibilities with explicit 2026-12-21 freeze/authorization supersession. `PIPELINE_AUTOMATION_FROZEN=true` remains binding.
- D2 matrix updated at commit `c78c7da4dac5f0507caccf9d85e493e7b10ce565`, read-back blob `50b8d94d5e07ad604551c0baebf009d59279a9ff`.
- D2 remains IN PROGRESS. Next: Dashboard contract precedence crosswalk; current-state/proof/handoff overlap review; full role/authority matrix for 100 documents. No source docs moved/deleted/renamed; no student artifacts semantically reviewed.


### 2026-12-21 — D2 third pass: Dashboard and operational authority crosswalk

- Dashboard layers mapped: locked truth/projection v1.0; presentation v1.0; system standard; display budget; tracker freeze; status-color contract; presentation v1.1 proposal. Edge-case precedence across the v1.0 documents still needs a formal owner-approved map.
- Operational record roles clarified: current return point is sole current-state source; Audit Register is task/status control; Closure Ledger is execution closure evidence; Documentation Index is navigation/precedence; README is entrypoint; DO_NOT_REINVESTIGATE is guardrail; dated TODO, executive and proof records are historical context/evidence.
- D2 matrix commit `f34613ad3c219619a398df7ad531d39e6384d780`, read-back blob `548f21d506d03683a503d26d7f0da22dc6efaf04`.
- D2 remains IN PROGRESS. Next: complete role/authority matrix for all 100 general documents and review remaining audit/reconnection/implementation families. No D3 until D2 is closed.


## 2026-12-21 — PR RECONCILIATION AGAINST CURRENT MAIN (EXECUTION SUPERVISOR)

**Verified main HEAD at checkpoint:** `6576e3fb30b21fc00e74b51afc71ca6c16511dd6`. This is the repository source baseline for the checks below; it is not a Production deployment SHA. PRs listed below remain separate from main unless explicitly marked merged.

### Confirmed current code state
- Current `package.json` still declares `@vercel/oidc: 3.8.4`, `postcss: ^8.4.32`, `@prisma/client: ^5.8.0`; it does not declare Prisma CLI explicitly and does not contain the Lot H overrides shown in PR #168. Therefore Lot H is **not incorporated** in current main.
- Current `lib/student-data.ts` still imports `firebase-admin/firestore` and `@/lib/firebase-admin`; `firebase-admin` remains a dependency. Therefore Firebase Admin dashboard runtime removal is **not incorporated** in current main. Do not infer that PR #169 or #170 completed this work.
- Current main does not yet contain the PR #100/#107 retention policy and privacy-inventory implementation at their proposed paths. Neither PR is merged.
- Main still has the existing canonical dashboard/projection/self-test build chain; this does not substitute for the missing Firebase runtime removal or dependency remediation.

### PR-by-PR disposition
- **#113 — MERGED** (merge commit `ece0911eb1b85f49b4adcd30affbfa843c5812a8`). Remove from open-work queues.
- **#168 and #177 — OPEN, NOT MERGED.** Both carry Lot H package/lockfile changes and audit documentation; current main still lacks those dependency changes. #168 compares as 7 commits ahead / 111 behind; #177 as 3 ahead / 110 behind. They are stale/diverged candidates, not completed remediation. Reconcile their package-lock diffs and CI evidence before selecting one; do not merge both.
- **#169 and #170 — OPEN, NOT MERGED.** Current main still uses Firebase Admin in the dashboard runtime. #169 compares as 37 ahead / 111 behind; #170 as 3 ahead / 111 behind. Their overlapping removal work is not a safe whole-PR merge: both are diverged, and #170 contains a separate student-data availability layer. Extract/rebase and test the required behavior as one reviewed change; preserve repository snapshots and student data.
- **#100 and #107 — OPEN, NOT MERGED.** Their proposed privacy-retention policy and inventory scripts are not present in current main. They overlap on the same four paths; choose one reconciled implementation after reviewing exact differences and validating that retention periods are proposals, not approved policy. Do not activate deletion/retention jobs.
- **#108, #109 and #110 — OPEN, NOT MERGED.** Current main has moved far beyond their November bases (respectively 82/121, 25/121 and 38/121 ahead/behind against the checked main). Their file-level overlap is substantial but not identical. Treat as historical feature sources only; extract specific missing contracts/tests against current main rather than merging any whole branch.
- **#171 — OPEN, NOT MERGED.** Documentation-only branch, 24 commits ahead / 110 behind. Its content includes dated GL-003/runtime/handoff/ledger snapshots based on an older authority state. The current Return Point is the sole entry point; inspect only unique evidence not already captured before any adoption.
- **#194 — remains OPEN / DRAFT / UNMERGED** per the last verified checkpoint; its Neon report remains on its PR branch, not main.

### Immediate safe next actions
1. Prepare a focused Lot H dependency remediation against current main, using #168/#177 only as source candidates; validate lockfile reproducibility and run the repository's dependency audit/CI before proposing merge.
2. Reconcile Firebase removal from #169/#170 into one fresh, narrowly scoped branch; do not delete historical snapshots or learner artifacts. Require the existing dashboard contract and student-data availability tests plus a build before merge.
3. Compare #100/#107 file-by-file and validate privacy inventory scope; retention periods remain proposed and no deletion/TTL execution is authorized.
4. Reconcile the unique runtime witnesses/contracts from #108–#110 against current main and Issue #112; no real learner/Production witness or unfreeze is authorized by this checkpoint.

**Safety boundary unchanged:** `PIPELINE_AUTOMATION_FROZEN=true`; no Production writes, DDL, migrations, ingestion, retries, Teacher Authority action, OAuth change, deployment, data deletion, or unfreeze was performed by this reconciliation. No PR was merged or closed.


### 2026-12-21 — Lot H remediation extracted onto current main
- Created focused draft PR **#195**: `fix/security: apply Lot H remediation to current main`; branch `fix/lot-h-remediation-current-main-2026-12-21`.
- Base: `fb0a3d11594eddf2385f0753542605f6811e7e9b`; PR head: `0d4ebd1e3e2c746750e06da39c0dfbe7e2f95a4e`.
- Two files only: `package.json` and `package-lock.json`. Changes include `@vercel/oidc 4.0.8`, PostCSS `8.5.23`, explicit Prisma CLI `5.22.0`, and the ten Lot H override entries. Candidate content matches the dependency remediation already proposed in #168/#177; this is a focused rebase onto current main, not a merge of their stale branches.
- **Validation is BLOCKED / NOT RUN:** GitHub reports zero check-runs for the PR head. The Vercel commit status is FAILURE with explicit description “Deployment rate limited — retry in 24 hours.” This is a platform quota block, not a code test failure and not a passing build. `npm ci`, dependency audit and full build remain required before merge.
- PR #195 remains **OPEN / DRAFT / UNMERGED**. No merge, deployment, OAuth/secret change, DB operation or Production mutation was performed.

 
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


---

## 2026-12-21 — retomada do Execution Supervisor: reconciliação da rota manual (read-only)

**Baseline de leitura:** `main` em `8957c2a964db157fd3070524ee127daf900eaec8` (confirmado no registro operacional #58; esta atualização é documental e não altera a baseline de Production).

### Achado confirmado em código atual
- Arquivo `app/api/admin/learning-machine/run/route.ts`, blob `997340f5c20000fe58288e280ba14ec5726f41bf`.
- O código de `main` AINDA contém o fallback `parseTranscriptPayload(body)` quando `sourceFileId` não é fornecido. Portanto, a rota atual aceita uma origem de transcript fornecida pelo chamador e ainda não satisfaz o contrato de fonte canônica Drive.

### Reconciliação dos candidatos contra o mesmo baseline
- PR #192: OPEN / DRAFT / UNMERGED; head `c3a22c549e1977edf7c32251353bf9a564972b2d`; compare com main: 2 commits exclusivos, 131 commits atrás; altera somente a rota manual e o self-test. Remove o fallback, mas não inclui a autorização one-shot.
- PR #193: OPEN / DRAFT / UNMERGED; head `72974f525d5cccc9a5fbd30d53ef37c78d9b3388`; compare com main: 25 commits exclusivos, 131 atrás; alterações em 11 arquivos, incluindo rota, retry, UI, autorização persistida, schema/migration e witnesses. Inclui o comportamento de #192 e acrescenta token one-shot vinculado à fonte, hash SHA-256 e consumo atômico. A migration não foi aplicada e nenhum token/registro foi provisionado.
- PR #178: permanece OPEN / UNMERGED; sua linha ampla de dashboard/histórico/dependências não deve ser importada integralmente. A intenção específica de freeze manual/retry está refletida em #193; a revisão de propriedade/overlap ainda é necessária.
- Comparação dos PRs #194–#197 também foi refeita: todos OPEN / DRAFT / UNMERGED. #194 tem 4 commits exclusivos / 129 atrás; #195 5 / 9 atrás; #196 8 / 9 atrás; #197 17 / 9 atrás. Nenhum foi integrado por esta retomada.

### Validação e bloqueios
- O status combinado consultado para o SHA `8957c2a...` não substitui Preview ou Production read-back; o último checkpoint #58 registra Vercel rate-limit e ausência de prova atual de Production served-SHA/aliases/runtime.
- Neon: o último read-back Production registrado continua sendo #7903957714; esta retomada não fez nova leitura no Neon. Preservar os achados e limites daquele comentário como histórico atribuído, não como nova observação.
- Issue #112 permanece o tracker de aceitação. Gates A/B/C continuam BLOCKED / NOT STARTED; `PIPELINE_AUTOMATION_FROZEN=true` permanece. Nenhuma migration, token, source execution, retry, Teacher Authority, OAuth, merge, release ou alteração Production foi executada.

### Próxima ação única
**Revisão humana de ownership/diff da rota #192/#193 contra main atual e #178, antes de qualquer rebase ou nova implementação.** A revisão deve decidir qual único candidato será mantido e como reaplicar somente o delta aprovado sobre main; não abrir uma terceira rota concorrente. Até essa decisão: não rebasear, não fazer merge, não aplicar migration, não provisionar token e não acionar Gustavo.


## 2026-12-21 — DIRETRIZ DO PROPRIETÁRIO: IMPACTO DA FALHA DE CONTINUIDADE E PADRÃO DE EXECUÇÃO

Esta seção registra uma diretriz operacional expressa pelo proprietário do PRIME em 21/12/2026. Não é uma nota emocional descartável: deve orientar todos os agentes e todas as retomadas do projeto.

### Registro fiel do impacto
O proprietário declarou estar profundamente revoltado, frustrado e sentir-se traído e sabotado pelo modo como o trabalho foi conduzido. O motivo apontado é o contraste entre o trabalho árduo acumulado no PRIME — decisões arquiteturais, evidências, documentos, commits, testes e reconstrução de históricos — e falhas de continuidade e execução que lhe transferiram retrabalho e risco. Foram citados como falhas: interrupções do fluxo, pedidos repetidos de autorizações já concedidas, conclusões sem verificação suficiente, promessas de execução sem entrega correspondente e perda de continuidade entre sessões/agentes. O proprietário afirma que esse padrão o prejudicou e exige que o feedback seja incorporado imediatamente ao registro autoritativo, não apenas reconhecido em conversa.

### Regras operacionais obrigatórias decorrentes
1. **Continuidade é responsabilidade do agente, não do proprietário.** Nenhum agente deve exigir que o proprietário reconte decisões, reconstrua contexto ou sincronize agentes quando isso já estiver documentado no ponto único, nos registros técnicos ou nas evidências disponíveis.
2. **Não repetir aprovações válidas.** Antes de pedir autorização, recuperar e verificar aprovações já concedidas, seu escopo e eventuais limites. No caso Louise vNext, a aprovação do pacote de quatro relatórios, síntese longitudinal e rascunho learner-facing já foi concedida; não pedir nova aprovação docente.
3. **Executar, não substituir execução por planos.** Quando houver uma próxima ação autorizada e tecnicamente possível, executá-la. Não responder a pedidos de execução apenas com listas de etapas, promessas ou propostas genéricas.
4. **Relatar somente fatos verificados.** Distinguir claramente leitura, alteração local, commit, merge, deployment, publicação efetiva, runtime e read-back. Nunca inferir conclusão por nome de commit, campo `published`, CI verde ou promessa anterior.
5. **Bloqueios devem ser concretos.** Se a execução não puder prosseguir, identificar a operação exata, o bloqueio verificável, a evidência consultada e o menor passo necessário para removê-lo. Não mascarar bloqueio como progresso.
6. **Preservar o trabalho existente.** Antes de criar artefatos, branches, filas ou documentos novos, consultar este ponto único, o Audit Register, o índice e o Closure Ledger. Não criar registros concorrentes nem descartar decisões, evidências ou trabalho já realizado.
7. **Fechar o ciclo com read-back.** Toda alteração documental ou técnica deve ser confirmada por leitura posterior do estado efetivamente gravado; registrar caminho, branch, commit/SHA e resultado do read-back. Sem isso, não declarar a incorporação concluída.
8. **Reconstruir confiança por entrega verificável.** Reconhecimento verbal não substitui correção. A medida de recuperação é preservar o que já foi conquistado, identificar desvios com precisão e entregar resultados verificáveis, sem transferir ao proprietário o custo da descontinuidade.

### Aplicação imediata
Esta diretriz passa a integrar o contrato de continuidade do PRIME e deve ser lida por qualquer agente que retome o projeto. Ela não autoriza por si só merge, deploy, escrita em Production/Neon, alteração de dados de alunos, Teacher Authority ou descongelamento da automação; as autorizações específicas e os guardrails técnicos existentes permanecem válidos.

**Fonte:** declaração direta do proprietário nesta conversa, 21/12/2026.  
**Registro canônico:** este ponto único de retomada.  


## 2026-12-21 — INVENTÁRIO CONSOLIDADO DE EVIDÊNCIAS DA PRIME LEARNING MACHINE

Esta seção corrige a afirmação genérica de que não existiriam evidências de funcionamento da máquina. Existem implementação integrada, testes estruturais e contratuais, retry concorrente em PostgreSQL de teste, E2E sintético e witnesses automatizados em CI. O limite que permanece é a prova de execução real completa em Production com fonte/learner autorizados, Teacher Authority, persistência e read-back. Essas categorias não podem ser confundidas nem uma pode apagar a outra.

### A. Implementação e integração incorporadas historicamente
- **PR #59 — Shared Learning Machine:** head `2e4dc06192ddd2768e21b396c6497b5d2cfbf7cf`; Actions run #310 / `36095430943`: TypeScript, contracts, canonical strict, G6, Shared Learning Machine structural gate e Next build PASS; Preview `dpl_8AbvDTnajQdM8eeHNcMmJQ2noRJt` READY. A migration não estava aplicada em Production naquele checkpoint.
- **PRs #87, #89, #90, #91 e #93:** registradas como merged/integradas em 10/11, abrangendo sourceFileId/Drive trigger, lineage, runner/continuação e orquestração. PR #87 merge commit `8eecaaa0…`, head `d292553…`. A integração não descongelou a automação.
- **PR #94 — Execution Closure Ledger:** head `34f4a48e7b75e0c3611edf460dbe7c102ce1afa9`; Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness SUCCESS (runs `37368971329`, `37368971349`, `37368971351`); Preview READY.
- **PR #105 — retry/witness:** registrada como merged em dezembro.
- **PR #113 — ADR-004 Automation × Learning Machine:** MERGED, merge commit `ece0911eb1b85f49b4adcd30affbfa843c5812a8`; documentos de integração e traceability incorporados. A ADR separa Source Orchestration/Automation, fonte, run, provider attempt, revisão humana e projeção.
- Arquivos identificados nos registros: `shared-run-contract.ts`, `shared-runner.ts`, `run-history.ts`, `canonical-continuation.ts`, `pipeline/run.ts`, `drive-reconciliation.ts`, rotas de ingestão/execução manual e integrações Drive/webhook/cron. Confirmar localização/conteúdo no SHA alvo antes de alterações; a lista é índice histórico, não afirmação de que tudo esteja habilitado em Production.

### B. Retry concorrente / idempotência em PostgreSQL de teste
Registro de 06/11, **PR #111 / Shared Retry PostgreSQL**, witness associado à **PR #108**:
- `processLessonTranscript()` executado concorrentemente.
- Resultado: `successfulClaims=1`, `pipelineRunCount=1`, `providerRequestCount=1`; tentativa perdedora `duplicate=true`.
- Demonstra claim/idempotência sob concorrência no PostgreSQL de teste: um vencedor, um PipelineRun, uma chamada ao provider e duplicata reconhecida.
- É evidência de integração/concorrência em PostgreSQL de teste, não execução de aluno em Production.

### C. Shared Learning Machine E2E sintético e runtime witnesses
A cadeia E2E sintética registrada percorre:
`origem → PipelineRun → proveniência do provider → validação/revisão humana → canonicalização → read-back → projeções → replay`.
Referências:
- **PR #108 — fechamento operacional/witnesses:** head `7b348c59f223ac9f7162eb9ae834c6374c019633`; Issue #58 comentário `6678944953`; Golden Runtime Witness run `42171552035`.
- Shared Learning Machine E2E, Golden Runtime Witness, Coordination Runtime Witness e Student Dashboard Contract foram reportados SUCCESS em CI nos checkpoints de novembro.
- Heads históricos associados: `dbf2051`, `465c727d43b772b70f494e5c6bd20998070cbbb8`, `cd132db18ef3e05675af77769ad30bb8bc604c5b`. No SHA `cd132db...`, quatro workflows reportados 4/4 SUCCESS: Retry legacy, Golden Runtime Witness, Coordination Runtime Witness e Student Dashboard Contract.
- **GL-003** é protocolo de witness/fechamento; CI aprovado não equivale a Teacher Authority real em Production.
- A classificação correta é E2E sintético automatizado, não “nenhum E2E” e não “E2E real de Production”.

### D. CI recente da PR #193
No checkpoint de 21/12, para o head `72974f525d5cccc9a5fbd30d53ef37c78d9b3388`, foram reportados SUCCESS:
- Golden Runtime Witness run `295`;
- Agent Coordination Bus run `73`;
- Coordination Runtime Witness run `285`;
- Student Dashboard Contract run `721`;
- Vercel Preview READY no checkpoint.
São evidências de CI/preview daquele SHA. Não substituem served-SHA/read-back de Production.

### E. O que a leitura Neon Production de 21/12 mostrou
Inspeção read-only do projeto `holy-block-04720208`, database `neondb`: 24 PipelineRuns (4 sucessos e 20 falhas legadas), zero Shared Learning Machine runs no recorte consultado; quatro Canonical Learning Records sem `pipelineRunId` e `transcriptId`. Para a fonte Gustavo `1F3Oe87eEUgTLOO9d7MupI_C5mU-5U-ESUr_gQYC0Gks`, não foi encontrado Transcript persistido, candidate, ValidationTask ou execução compartilhada correspondente.
Isso revela ausência de trace real compartilhado naquela consulta Production. **Não invalida** implementação, testes, E2E sintético, retry PostgreSQL nem witnesses CI. Significa apenas que tais resultados não podem ser apresentados como execução real daquela fonte em Production.

### F. Matriz de força probatória
| Categoria | Referências | O que demonstram | Limite |
|---|---|---|---|
| Implementação incorporada | PRs #59, #87, #89, #90, #91, #93, #94, #105, #113 | Código/contratos integrados historicamente | Não prova execução real atual |
| Testes estruturais/contratuais | PR #59; TypeScript, contracts, canonical strict, G6, Shared Learning Machine gates | Invariantes no ambiente de CI | Não prova provider real/Production |
| Concorrência/idempotência | PR #111 / witness #108; 1 claim, 1 run, 1 provider request, duplicate=true | Retry concorrente em PostgreSQL de teste | Não prova retry de learner em Production |
| E2E sintético | Shared Learning Machine E2E / GL-003 | Encadeamento controlado até replay/read-back | Não é ingestão real em Production |
| Runtime witnesses CI | Golden, Coordination, Agent Coordination Bus | Execução automatizada de witnesses em CI | Não é runtime Production |
| Preview | Vercel Preview READY nos SHAs registrados | Preview daquele SHA | Não é Production |
| Production read-only | Neon 21/12 | Estado persistido observado naquela consulta | Não invalida CI; aponta lacuna de trace real |
| E2E real Production | Fonte real → transcript → run → provider → evidência → autoridade → canonicalização → projeções → read-back | Funcionamento real completo | Não demonstrado no checkpoint de 21/12 |

### G. Linguagem obrigatória e preservação
É incorreto dizer “a máquina não existe”, “não há evidência de que funciona” ou “nada foi testado” sem qualificar o escopo. Formulação correta:
> A Shared PRIME Learning Machine tem implementação integrada e evidências positivas de testes estruturais, contratos, retry concorrente em PostgreSQL de teste, E2E sintético e runtime witnesses em CI. Esses resultados comprovam comportamento nos ambientes e cenários testados. O que não está comprovado no checkpoint Production de 21/12 é uma execução real completa e rastreável, com fonte/learner autorizados, provider, Teacher Authority, canonicalização e read-back em Production.

Os SHAs, IDs e comentários acima foram recuperados de checkpoints/conversas históricas e são pistas concretas de auditoria. A lista **não é declarada exaustiva**: o proprietário informou que existem outras referências e artefatos fornecidos anteriormente. Os agentes devem continuar a reconciliação histórica, abrir cada PR/run/comentário e registrar URL, SHA, resultado e ambiente. Não descartar evidência por ela não aparecer na última leitura de Production.

**Fonte:** registros de conversas/checkpoints de 25/09, 06/10, 06/11, 10/11 e 21/12/2026. **Status:** inventário consolidado incorporado; verificação externa individual dos registros ainda pendente.


## 2026-12-21 — DECISÃO DE PRODUTO: LEARNING AWARENESS + LEARNING MEMORY

Esta atualização registra uma decisão sobre o PRODUTO PRIME, não um inventário patrimonial, uma nota emocional ou apenas uma regra de documentação. O centro do produto é tornar a jornada de aprendizagem compreensível e observável para o próprio aprendiz, com continuidade entre encontros e autoridade pedagógica humana.

### Decisão central
> **PRIME helps learners become better observers of their own learning journey.**

Learning Awareness + Learning Memory é a experiência de produto que dá sentido às superfícies e à infraestrutura. Transcript, Class Report, Portfolio, Current State, Error Log, Teacher Intelligence, Dashboard e Learning Machine são componentes/meios; nenhum deles isoladamente é o produto.

### Modelo multidimensional de um evento de aprendizagem
Um mesmo evento pode conter, ao mesmo tempo, significado/tópico; função comunicativa/uso; linguagem/forma; condições de performance e suporte; noticing/ajuste; learning edge; conexão longitudinal; consciência declarada pelo aprendiz; e decisão pedagógica. Essas dimensões não competem entre si e não podem ser comprimidas em um único campo como What Changed ou Current State. Nem todas estarão disponíveis em todo evento; ausência de evidência permanece desconhecida, não inferida.

### Orientação pedagógica
- Sequência preferencial: **meaning/use → language retrieval → form awareness**. Começar pelo que o aprendiz estava tentando comunicar/fazer; depois recuperar a linguagem que tornou isso possível; só então destacar a forma quando pedagogicamente útil.
- Preservar old stuff plus: o mesmo conteúdo pode reaparecer em uma relação diferente — reconhecer numa atividade, recuperar com pista, usar para comunicar algo próprio, reutilizar em novo contexto ou com menos apoio. Isso pode ser movimento de aprendizagem sem exigir nova estrutura gramatical ou mudança automática de estado.
- Awareness deve ser elicited, not announced: reflexão curta, conversacional e baseada em recuperação/noticing. 2–4 minutos é exemplo de design, não requisito rígido; não transformar toda aula em questionário metacognitivo.
- A continuidade forma um ciclo: experiência → noticing/recuperação → reflexão/significado → atenção futura/decisão docente → nova experiência → conexão com a memória acumulada.

### Consequências de produto e arquitetura
1. Manter separados evento, evidência, interpretação pedagógica, padrão e estado autorizado. Uma narrativa significativa pode existir sem mudança de Current State.
2. Preservar contexto, finalidade da tarefa, condições, suporte, temporalidade, fonte e incerteza quando disponíveis.
3. Tratar Current State e What Changed como projeções limitadas, não como recipientes de todo o evento. Class Report/Portfolio preservam contexto episódico e longitudinal mais rico.
4. Tornar a experiência learner-facing simples, humana e orientada por significado/uso/conexão; manter provenance, workflow e vocabulário de engenharia nas superfícies internas.
5. IA pode organizar, conectar e propor; o professor interpreta, valida e decide. Não inferir mastery, transfer, independência, CEFR ou retenção durável a partir de uma ocorrência isolada.
6. A aceitação de produto exige que o aprendiz consiga explicar em linguagem comum o que tentou fazer, o que o ajudou e como isso se conecta a algo anterior ou ao próximo passo; o professor deve conseguir inspecionar as evidências e manter a autoridade.

### Reconciliação com os canons existentes
Esta decisão NÃO cria uma arquitetura paralela nem substitui princípios já registrados. Ela explicita o centro de produto já distribuído em:
- `docs/product/PRIME-LEARNING-OS-PRODUCT-THESIS.md` — atualizado nesta retomada com a seção 16, Product center — Learning Awareness + Learning Memory.
- `docs/governance/PRIME-LEARNING-MACHINE-CANON.md` — evento/interpretação/estado, contexto antes da comparação, awareness e autoridade humana.
- `docs/governance/PRIME-SYSTEM-GOVERNANCE-CANON.md` — awareness, evidência gerada pelo estudante e limites de interpretação.
- `docs/architecture/LEARNING-NARRATIVE-MACHINE-V1_2026-09-19.md` — narrativa longitudinal pode existir sem state change.
- `docs/student-dashboard-presentation-contract-v1.md` — NOW → RECENT → MEMORY e apresentação learner-facing sem linguagem de engenharia.

### Execução documental confirmada
- Product Thesis atualizado em `main`: commit `981457cfbf0929f3cc46dea90ad85a6a64e32dc8`; blob `818131e518df4692f8cb15675611cda3d3c877f9`.
- Esta atualização do ponto único registra a decisão e direciona os agentes ao Product Thesis atualizado.
- A alteração é documental e normativa para produto; não afirma que toda a experiência esteja implementada no runtime. Implementação, testes, publicação e validação learner-facing precisam ser verificados separadamente.
- Não altera `PIPELINE_AUTOMATION_FROZEN=true`, gates, autoridade docente, Production, Neon, migrations, dados de alunos, deployment ou permissões.

## 2026-12-21 — GUSTAVO: PROTÓTIPO DE PORTFÓLIO COMO LEARNING JOURNEY

Decisão de produto incorporada à seção 17 de `docs/product/PRIME-LEARNING-OS-PRODUCT-THESIS.md` (commit `e9d2b18184ca7a2349c2d42549cd42bbc6ac6ba0`). Gustavo, Portfolio de setembro/2026, é o primeiro caso de teste do modelo.

**Preservar:** o Portfolio completo como Lesson Archive + Cumulative Learning Memory: cinco Class Reports, datas, attendance, linguagem produzida, correções, bancos cumulativos, contextos e suporte. Não reescrever nem descartar os registros factuais.

**Mudar:** a camada Parent Edition. Nova ordem: WHERE WE'RE GOING → THE JOURNEY SO FAR → WHAT THE EVIDENCE SHOWS → WHAT THE LEARNER CAN NOTICE → WHERE WE WALK NEXT. Remover labels amplos como Strong / Active growth / Developing como narrativa padrão. `No specific correction was recorded` significa somente ausência de correção registrada. A frase `Progress means needing less help across similar activities` está aposentada como definição de progresso.

**Narrativa factual a preservar no protótipo:** 18 Aug experiências pessoais e primeiras tentativas com passado; 25 Aug contexto escolar e leitura/escuta sobre viagem; 1 Sep revisão e `Did you rode? → Did you ride?`; 8 Sep Science (nutrição/digestão) com imagens, matching, gap-fill, sequência e apoio; 15 Sep retorno a Science e inglês geral, `I don't` → `No, I didn't`, uso de `went` e `drank` em frases pessoais e recuperação de parte do conteúdo de Science. Isso permite narrar uso, retomada e noticing; não prova mastery, independência generalizada ou retenção durável.

**Três artefatos informados como primeiro protótipo:**
- `Gustavo_5_Lesson_Journey_Report_Family.docx` — Family Journey Report.
- `Gustavo_My_English_Journey_5_Lessons.docx` — experiência Young Learner.
- `Gustavo_Journey_Check_In_Google_Forms_Blueprint.docx` — retrieval + self-awareness + self-assessment sem pontuação total.

Os nomes e funções foram registrados a partir do handoff do usuário. Os binários não estavam disponíveis neste contexto para inspeção; portanto, conteúdo, layout, implementação Google Forms e usabilidade ainda não foram auditados nem certificados. Não declarar como entregues, publicados ou validados até revisão dos arquivos e teste com usuário.

**Regra conceitual:** erro = evidência de tentativa + oportunidade de noticing/recuperação; nunca garantia automática de progresso. Autopercepção do aluno é uma perspectiva distinta da evidência docente. Suporte (independente/pista/modelo etc.) deve ser registrado como condição do evento, não como definição universal de progresso.

**Limite de execução:** atualização documental do modelo de produto; não altera dados do aluno, UI, geração de Portfolio, Google Forms, automação, produção ou autoridade docente. Próximo passo operacional: inspecionar os três DOCX reais, conferir cada afirmação contra os cinco Class Reports e testar o fluxo de check-in antes de integrar à geração do produto.

## 2026-12-21 — FAMILY JOURNEY PROJECTION + PARENT AWARENESS

**Product decision:** Family Journey is a first-class audience projection, not an improvised export. Three distinct projections now defined: Teacher Operational, Learner Awareness, Family Journey. Normative contract: `docs/architecture/FAMILY-JOURNEY-PROJECTION-AND-AWARENESS-CONTRACT-V1.0_2026-12-21.md` (commit `29eadde6e4b794f855a68457af7b5d2e30ecf3a0`). Product Thesis section 18 records awareness as the final stage of the educational loop (commit `47058a05af63ec5cb97ddb723eccb0c03304a3f7`).

**Family Journey information architecture:** WHERE WE'RE GOING → THE JOURNEY SO FAR → WHAT THE EVIDENCE SHOWS → WHAT THE LEARNER CAN NOTICE → WHERE WE WALK NEXT. Full Portfolio/Class Reports remain the evidence archive and cumulative memory; Family Journey is a separate family-facing projection.

**Parent Awareness Gate ≠ Validation Gate:** parent access/view/acknowledgement never approves, vetoes, delays or reverses canonical pedagogical state. Teacher remains pedagogical authority. Distinguish AVAILABLE, SENT, DELIVERED, VIEWED, PARENT_AWARE, optional ACKNOWLEDGED and optional FEEDBACK_RECEIVED. Do not infer awareness from availability or delivery; do not infer comprehension from a view.

**Projection ≠ Communication:** every confirmed lesson can update canonical records and dashboard through existing gates without a notification. Meaningful movement, sustained concern, milestone, cycle completion or parent action may create a communication candidate; sending requires teacher confirmation. If not viewed after a reasonable period, surface a bounded teacher follow-up task. No per-class auto-export, notification spam, invasive tracking or production messaging enabled by this decision.

**Golden Witness / portability:** Gustavo five-lesson Family Journey is the reference semantic witness. Manual output is not proof of machine reproducibility. Independent executor must receive canonical input + contract, not reference prose, and produce equivalent truthful film with same evidence boundaries, support/uncertainty and pedagogical meaning.

**Implementation status:** this checkpoint adds product/architecture specifications only. Code search surfaced existing student Portfolio contracts, family supervision and dashboard projection work, but did not establish an implemented parent-awareness lifecycle, authenticated view state, parent notification workflow or independent-executor portability test. Do not claim these capabilities exist until code and runtime evidence establish them. Automation freeze remains unchanged.

**Next execution:** (1) reconcile existing Portfolio v1.2 / family-supervision rules with this separate Family Journey contract without silently replacing the complete Portfolio; (2) inspect actual projection and dashboard code for extension points; (3) define the smallest schema/event and teacher workflow for communication candidates + view/awareness tracking; (4) implement/test a deterministic Family Journey projection against Gustavo Golden Witness; (5) only later consider authorized notification integrations. No production notifications, migration or freeze change without separate review/authority.

### Compatibility finding — existing Family Portfolio work is not absent

Direct GitHub read confirms PR #62 `Portfolio: supervised family editions for all active learners` was MERGED on 2026-09-26; merge commit `e6ddd7b10d7702720b2d5dbd5b629a5d6ac1bd12`. It added a deterministic supervised 19-section family Portfolio with four normalized labels (`Strong / Improving / Needs Focus / Not Assessed`), Class Report history preservation and a drift/supervision gate. Reuse this implementation; do not rebuild it from zero.

That implementation is not equivalent to the new five-part Family Journey projection and does not establish parent-awareness lifecycle. The new contract explicitly adds a distinct versioned projection, while leaving the complete legacy Portfolio intact. The four labels remain legacy Portfolio behavior until separately reviewed; they are not the narrative structure for Family Journey.

**Concrete next engineering action:** inspect the exact current-main files/tests introduced by PR #62 and their call sites; identify reusable generator and supervision code; design the new Family Journey projection alongside it; add Golden Witness semantic tests. Separately verify whether any existing authenticated dashboard read/view event can be safely reused. Current code search did not surface explicit `FamilyJourneyProjection`, parent-view/acknowledgement state or notification workflow symbols; this is a search result, not proof no adjacent implementation exists.

### Code-level reconnaissance — merged family edition (21 Dec 2026)

Inspected current-main files introduced by merged PR #62:
- `scripts/generate-family-portfolios.mjs` — deterministic repository family-edition generator; contains per-student `FAMILY_COPY_OVERRIDES`, including a Gustavo-specific hardcoded narrative override (`stu_4c4da6c04ac4`).
- `scripts/student-family-portfolio-supervision-self-test.mjs` — validates nine active learners, 19 required Portfolio sections, forbidden internal vocabulary and the frozen four progress labels.
- `docs/student-portfolios/family-edition/gustavo-drummond-de-andrade-salgado-family-edition.md` — current repository family edition summarizes **six** lessons and includes 29 September evidence; it is not the same scope as the original five-lesson September PDF or the manually authored five-lesson Family Journey prototype.
- `lib/canonical-portfolio-projection.ts` — canonical portfolio memory projection (`canonical-portfolio-v1`) contains structured authorized fields, but inspection of its type alone does not establish a narrative Family Journey projection.

**Interpretation:** PRIME already has a supervised family Portfolio generator and a Gustavo-specific narrative. This is meaningful prior implementation, not a blank slate. But its 19-section output, progress tracker and per-learner copy overrides are not the same thing as a portable, first-class Family Journey projection generated from canonical history by a separate executor. The new contract therefore adds a distinct projection type and portability test; it does not claim that no family presentation exists.

**Remaining verified gap:** code searches for `FamilyJourneyProjection`, parent view/acknowledgement/awareness and parent notification did not return matching implementation symbols. This is bounded search evidence only. Inspect the complete dashboard/auth/event model before deciding whether to extend an existing view event or add a new one.

## 2026-12-21 — ARCHITECTURE CHECKPOINT: UNIFIED LESSON & PORTFOLIO vNext FROZEN

**This is the current handoff checkpoint.** It is recorded in the existing single point of return; no competing handoff file or parallel backlog was created. The user proposed the label '20 Sep 2026', but this checkpoint is dated 21 Dec 2026 to preserve the actual chronology. It incorporates the 19 Sep 2026 audit baseline and subsequent Gustavo / Awareness discoveries.

### 1. Repository and chronology correction

- Repository: `alexmelloenglish-gif/prime-hub-portal`; default branch `main`.
- At the start of this execution, GitHub `refs/heads/main` resolved to `7897dc753f90f2c4a60daa6bbb1e86972a6401df` (21 Dec 2026).
- SHA `630fdf0e255554c40d602abfd1cbd796d11a9745` is a historical commit dated 19 Sep 2026 (`Add branded secure Gustavo learning dashboard shortcut`); it is **not** the current `main` HEAD. It may identify an older deployment/production artifact, but that deployment relationship was not verified in this execution.
- Do not conflate repository HEAD, a Vercel deployment commit, and production runtime. The latest Production deployment and the newly reported Prime endpoints remain to be independently reconciled against deployment metadata and runtime evidence.

### 2. Audited baseline and what it establishes

Read and reconciled:
- `docs/audits/LEARNING_JOURNEY_PRESENTATION_AUDIT_2026-09-19.md` — read-only audit; source/contract findings only, no authenticated production/database/model/deployment test. It identifies Class Report and Portfolio presentation gaps and requires acceptance scenarios before compliance claims.
- `docs/architecture/CLASS-REPORT-PRESENTATION-CONTRACT-V1.1_2026-09-19.md` — ten semantic obligations CR-01–CR-10; five-part learner-facing sequence; purpose/opportunity, support, subject/language distinction and evidence boundaries.
- `docs/architecture/STUDENT-LEARNING-PORTFOLIO-PRESENTATION-CONTRACT-V1.2_2026-09-19.md` — Portfolio = complete confirmed lesson archive + cumulative learning memory; preserves all confirmed reports; state retention is not stagnation; less support is not the sole progress definition.
- `docs/governance/PRIME-LEARNING-MACHINE-CANON.md` and `docs/governance/PRIME-SYSTEM-GOVERNANCE-CANON.md` — event, interpretation and learner-state decision are separate; teacher authority and non-destructive narrative remain mandatory.
- `docs/student-dashboard-presentation-contract-v1.1.md` — NOW / RECENT / MEMORY; event narrative must survive without state change; status labels are not a progress ladder.
- User-supplied forensic dashboard audit `Markdown(3).md colado` (820 lines, retrieved from Library) — P0s include goal-state mutation (`active`→`on-track`), stable-lesson deduplication, grammar semantic contamination, deterministic source resolution, field-level provenance, unsupported validated labels, hidden epistemic status, legacy/published conflation, implementation language in learner UI and the need for runtime/second-learner reproducibility certification. These remain implementation obligations, not claims that the audit itself tested production.

**Audit verdict retained:** specification/source audit complete for its stated scope; implementation/pilot certification not thereby complete. The audit's proposed next deliverable was the Unified Lesson & Portfolio Contract vNext.

### 3. Gustavo reference implementation — boundary

Gustavo is the historical reference case for the new model: five lesson episodes, past-language recurrence, the recorded `I don't` → `No, I didn't` adjustment, personal `went` / `drank` examples and Science content revisited after an interval. Preserve all five original Class Reports and the complete Portfolio. Do not infer mastery, independent transfer, durable Science retention or global CEFR movement.

The user reports that the Family Journey, Young Learner experience, Check-In prototype and new Prime endpoints have been produced and are functioning, with a corresponding Production deployment READY. This execution did not independently test those endpoints or re-open the deployment/runtime. Record that as owner-reported evidence pending direct verification, not as a newly certified runtime result.

PR #62 remains an existing implementation asset: merged 26 Sep 2026 (`e6ddd7b10d7702720b2d5dbd5b629a5d6ac1bd12`), supervised deterministic 19-section family Portfolio, history preservation and drift gate. Its generator includes student-specific copy overrides and frozen progress labels; it is not equivalent to a portable canonical-input Family Journey. Reuse compatible supervision/history logic; do not rebuild or silently replace the complete Portfolio.

### 4. Unified contract vNext — frozen semantic baseline

Created `docs/architecture/UNIFIED-LESSON-AND-PORTFOLIO-CONTRACT-VNEXT_2026-12-21.md`.

- Commit: `d562161139d287562d2d3d4af5cb7e595ce65624`.
- Status: OWNER-DIRECTED SEMANTIC FREEZE. Implementation and runtime enforcement are explicitly separate proof obligations.
- It unifies identity and guardian access, source authority/provenance, stable lesson identity and idempotency, multidimensional learning events, applicability and purpose/opportunity comparison, evidence/review/canonical/projection/publication/communication/awareness states, teacher authority, immutable versioning, Class Report, complete Portfolio, three audience projections, Family Journey, parent awareness, Golden Witness portability, acceptance scenarios and rollout gates.
- It explicitly incorporates P0 boundaries and prohibits silent source fallback, lesson/report duplication, unsupported progress, absent-correction inference, parent validation, publication-as-communication and hidden reference prose in the independent replay.
- It does not authorize code deployment, production writes, migrations, outbound communications or automation activation.

Compatibility links updated:
- `docs/architecture/FAMILY-JOURNEY-PROJECTION-AND-AWARENESS-CONTRACT-V1.0_2026-12-21.md` now explicitly defers to Unified vNext for shared semantics; commit `d60297fb326503bec3d782c83b051946975a92de`.
- `docs/product/PRIME-LEARNING-OS-PRODUCT-THESIS.md` section 19 points to the frozen unified baseline; commit `3dc1f928ca362911a14743c9ed1121fffedfc036`.

### 5. Frozen decisions

- Portfolio is the complete confirmed lesson archive plus cumulative learning memory; summary exports never replace or truncate it.
- Class Report is a versioned lesson projection; event, interpretation, state decision and authority remain distinct.
- Identity is `Account → authorized relation → studentId → canonical learner records → authorized projection`; email and legacy sources cannot choose another learner downstream.
- Evidence, applicability, teacher review, canonicalization, verification, projection, publication, communication and awareness are separate state families.
- Parent Awareness is not a Validation Gate. Parent silence or acknowledgement never controls pedagogical truth.
- Projection is not communication. Ordinary lessons do not trigger outbound messaging by default; meaningful communication candidates require teacher confirmation.
- Three first-class projections: Teacher Operational, Learner Awareness and Family Journey.
- Family Journey semantic order: WHERE WE'RE GOING → THE JOURNEY SO FAR → WHAT THE EVIDENCE SHOWS → WHAT THE LEARNER CAN NOTICE → WHERE WE WALK NEXT.
- Gustavo is the Golden Witness; independent semantic portability is NOT YET TESTED.
- Generalization to Eduarda or other minors is held until the contract, acceptance suite and Gustavo portability gate pass.

### 6. Status and proof boundary

| Workstream | Checkpoint |
|---|---|
| September audit / source-contract findings | Completed for the audit's stated read-only scope |
| Unified Lesson & Portfolio semantic contract | Written and owner-directed frozen |
| Existing Class Report / Portfolio / dashboard product contracts | Require explicit reconciliation to vNext |
| P0 code remediation | Not certified by this document; each item needs current-main code/test/runtime proof |
| Gustavo five-lesson historical pilot | Reference case identified; source bundle and each claim still require exact reconciliation |
| Independent Golden Witness portability | NOT RUN |
| Parent view / awareness / acknowledgement lifecycle | Specified; runtime implementation NOT PROVEN |
| Production endpoints / deployment READY reported by owner | Not independently reverified in this execution |
| Automation freeze | Unchanged; `PIPELINE_AUTOMATION_FROZEN=true` |

### 7. Single next action

**Active next task: reconcile the audience-specific contracts and acceptance suite against Unified vNext.** Start with Class Report v1.1, complete Portfolio v1.2, Dashboard v1.1, Family Journey v1.0 and the existing PR #62 supervised generator. Produce one traceable compatibility matrix: requirement → current contract/code → conflict/gap → acceptance test. Do not begin broad implementation, generalize to other minors, send family communications, run migrations or unfreeze automation until this reconciliation and the Gustavo source bundle are reviewed.

**No learner data was changed in this checkpoint. No production write, migration, deployment, notification or automation activation was performed.**

---

## 2026-12-21 — CORRECTION: RECOVERED SEPTEMBER vNEXT WORK / PR #42 PROVENANCE

**This section corrects and supersedes the 21 December checkpoint above wherever it describes the December Unified contract as newly originated, the September learner work as still to be created, or the next action as starting that architecture from scratch.** The earlier checkpoint was incomplete because it inspected main without reconciling the historical architecture branch. The December commits remain in Git history; they are not erased or represented as if they never happened.

### 1. Historical source recovered

PR [#42 — Architecture: Unified Lesson & Portfolio vNext + Awareness Layer](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/42):
- branch: architecture/unified-lesson-portfolio-vnext-2026-09-20;
- 23 commits; final branch head: 520e22d836ffe719a413c0a4213efbf6f0f8bff2;
- closed on 25 September 2026, **not merged**;
- PR body explicitly says **DO NOT MERGE**: preserve its durable contract and documentation as architecture provenance; its branch also contains obsolete UI/runtime edits and is non-mergeable against later main.

Therefore: the PR's documentation and validated historical results are real prior work and must be reused. The branch itself must not be merged wholesale. A closed, unmerged PR is not evidence that its work never existed.

### 2. Existing September architecture and evidence recovered

The branch contains, at minimum:
- docs/architecture/UNIFIED-LESSON-PORTFOLIO-CONTRACT-vNEXT.md — dated 20 September 2026; the earlier Unified Lesson & Portfolio contract, including identity/provenance, orthogonal states, archive, evidence semantics, idempotency, teacher authority, publication/communication separation, longitudinal promotion, projection contracts, awareness, diary/planning, 15 Golden-Witness acceptance criteria and release gate; later sections add the projection-language firewall and non-evidence/non-validation/retained-state semantics.
- docs/architecture/HANDOFF-2026-09-20-AWARENESS-GOLDEN-WITNESS.md — frozen invariants, three projection families, awareness lifecycle, projection-vs-communication boundary, Gustavo reference scope and explicit portability/production proof gaps.
- docs/architecture/GUSTAVO-GOLDEN-WITNESS-COMPARISON-2026-09-20.md — blind Manus and Perplexity replay comparison against the five-lesson Golden Witness; comparison complete, full contract certification not claimed.
- docs/architecture/machine-results/GUSTAVO-LATENT-LEARNING-THREAD-RECOVERY-2026-09-21.md — accepted machine capability for evidence-linked latent learning-thread recovery; spelling, should/shouldn't and weekly routine/calendar are candidates for verification, not learner deficits or automatic canonical priorities.
- docs/architecture/machine-results/EDUARDA-EXISTING-SEVEN-LESSON-VALIDATION-2026-09-21.md — Eduarda already had seven documented attended lessons, published Class Reports and an existing longitudinal profile. Decision: reuse, not restart; next work is gap analysis and projection migration, not blind reprocessing from zero.
- docs/architecture/machine-results/LOUISE-NEW-MACHINE-SOURCE-REPLAY-2026-09-21.md — Louise is explicitly a source-level new-machine reprocessing/stress-test case, not a dashboard-normalization exercise. It recovers original sources dated 22 April, 1 June (two PDFs forming one interrupted lesson) and 20 July; the 10 August source was unavailable in that read. Results remain candidate until teacher review; source attribution, ASR and support boundaries are recorded. Do not silently convert candidates into canonical truth.

### 3. Corrected learner work status

- **Gustavo:** September five-lesson Golden Witness, blind cross-executor comparison and latent-thread recovery already exist in the historical branch. The comparison records compatible factual cores with bounded B1 interpretation/state differences and B2 latent-thread divergence. This is a reference/cross-executor result, not production certification or proof of independent Family Journey portability.
- **Eduarda:** the seven-lesson longitudinal case is existing work. Do not recreate the learner, repeat transcript processing, or treat her as an unprocessed second learner. Reuse the profile and validate the known dashboard projection-loss gap.
- **Louise:** the machine source replay is existing work and was deliberately framed as a new-machine stress test. Preserve the recovered source set, the missing 10 August source limitation, candidate status and the need for teacher review. Do not reduce this to normalization of an existing dashboard.

These three cases are distinct. Do not merge their lesson scopes or confuse the September five-lesson Gustavo witness with other Gustavo source/run histories.

### 4. Correction to the December documentation writes

The following December commits were created during the incomplete reconciliation and must remain visible in history:
- d562161139d287562d2d3d4af5cb7e595ce65624 — created UNIFIED-LESSON-AND-PORTFOLIO-CONTRACT-VNEXT_2026-12-21.md;
- d60297fb326503bec3d782c83b051946975a92de — made Family Journey subordinate to that new document;
- 3dc1f928ca362911a14743c9ed1121fffedfc036 — pointed Product Thesis section 19 to it;
- ca3b63bafd72bbc5dc3e254695537f621633298d — recorded the incomplete checkpoint in this return point.

Corrective read-back commits now applied on main:
- 77c3e51d2682e92463bf0669badc621a58acc7ec — labels the December Unified document as a derivative consolidation and records the September PR #42 provenance;
- b2447537b986cfbbf27aa3bfbf51b99c618b9e97 — corrects Family Journey's governing-contract relationship; it no longer silently subordinates the contract to the December derivative;
- 74edac9e11f707659df1f4564ad99ee880594879 — corrects Product Thesis section 19 to identify the September architecture as prior provenance and the December file as derivative.

The December file is retained for reconciliation; it is not deleted, and PR #42 is not merged. No historical commit is rewritten.

### 5. Corrected next execution order

1. Reconcile the September vNext contract and its companion machine results against the December derivative and current main; record semantic additions, duplicates, conflicts and superseded wording without losing provenance.
2. Build the compatibility trace from the existing Class Report v1.1, Portfolio v1.2, Dashboard v1.1, Family Journey v1.0, PR #62 family generator, and the recovered PR #42 architecture. Reuse existing code and tests; do not rebuild completed work.
3. For Gustavo, separate the existing September Golden-Witness replay from the distinct Family Journey portability obligation. Run only the missing portability test from canonical input + contract, with reference prose withheld.
4. For Eduarda, validate/migrate the existing seven-lesson projection and the known evidence→signal→insight→teacher-authorized decision→action lineage.
5. For Louise, resume the source-level stress test from the recovered source manifest; resolve source availability/identity and teacher-review boundaries before any canonicalization.
6. Implement only the specific code/test gaps demonstrated by this reconciliation. Do not treat documentation reconciliation as a substitute for engineering progress.

**Safety boundary unchanged:** do not merge PR #42, rewrite history, deploy, run migrations, write learner data in production, send family communications, or unfreeze PIPELINE_AUTOMATION_FROZEN=true as part of this correction.


---

## 2026-12-21 — AUTHORITATIVE CLARIFICATION: SEPTEMBER PR #42 → DECEMBER MAINLINE FREEZE → CURRENT IMPLEMENTATION GAPS

**This section corrects the interpretation in the immediately preceding PR #42 recovery addendum.** The earlier addendum correctly recovered the September work, but incorrectly characterized the 21 December Unified vNext contract on `main` as merely a derivative document without independent authority. The actual history has two distinct stages, followed by implementation drift/gaps. Do not collapse them into one.

### A. Two real architectural stages — both must remain visible

**Stage 1 — September historical architecture and learner evidence**
- PR #42 (`architecture/unified-lesson-portfolio-vnext-2026-09-20`) was closed, not merged, on 25 September. Its 23-commit branch ends at `520e22d836ffe719a413c0a4213efbf6f0f8bff2`.
- It preserves the 20 September Unified contract, awareness handoff, Gustavo Golden-Witness comparison, and machine-result records for Gustavo, Eduarda and Louise.
- Its documents and learner results are real historical work and remain necessary provenance. The branch must not be merged wholesale because it also contains obsolete UI/runtime changes and the PR explicitly says DO NOT MERGE.

**Stage 2 — independent 21 December mainline semantic freeze**
- `docs/architecture/UNIFIED-LESSON-AND-PORTFOLIO-CONTRACT-VNEXT_2026-12-21.md` exists on `main` and declares `CANONICAL PRODUCT / DOMAIN SEMANTICS` and `OWNER-DIRECTED SEMANTIC FREEZE`.
- Its purpose and section 0 explicitly state that it unifies lesson identity, source authority, evidence, applicability, teacher review, canonical state, Class Reports, Portfolio memory, publication, communication and audience awareness. It says it incorporates September presentation audits, Class Report v1.1 and Portfolio v1.2 requirements, P0 truth/provenance findings, Gustavo's historical reference case and the Family Journey/Awareness requirements discovered on 21 December.
- This is a later, independently established mainline contract. Its authority does **not** depend on merging PR #42. It is not accurate to call it merely a derivative with no independent freeze status.
- The freeze is semantic only. The contract itself explicitly separates semantic authority from implementation, database schema, UI, prompts, integrations, production data and automation. It does not certify that all code paths or projections comply.

**Correct relationship:** September PR #42 is the historical architecture/evidence stage; 21 December `main` is the subsequent owner-directed unified semantic freeze; the current code/dashboard state must then be assessed against that mainline freeze. Preserve both stages. Do not merge PR #42 to make the December contract authoritative; it already is on `main`.

### B. Mainline corrections applied after the provenance mistake

The earlier December correction commits that described the Unified contract as derivative-only were themselves corrected. Read-back confirmed these current `main` updates:
- `b27ba43818f5bb3eb4105487157bc882185f6ecf` — Unified vNext provenance/status now says it is the independently recorded 21 December mainline semantic freeze, while retaining September PR #42 as prior historical provenance.
- `8bdaf92a63ef83ce7212989f846a3dfa3fef32cf` — Family Journey now correctly places itself under the 21 December mainline Unified semantic baseline, while retaining PR #42 as historical provenance.
- `1cb44fd95de70608f74e791064b8f90baf4eaf97` — Product Thesis section 19 now points to the mainline Unified semantic baseline and distinguishes the earlier September work.

These supersede the contrary interpretation in the earlier corrective commits; no commit history was rewritten.

### C. Current dashboard implementation findings confirmed on `main`

A direct read of `components/dashboard/young-learner-journey-dashboard.tsx` confirms that the shared component still contains Gustavo-specific content and assumptions:
- hardcoded check-in route `/journey/gustavo-5-lessons-7q4m9/check-in`;
- fixed Family Journey label for Carol & Guilherme;
- fixed narrative and evidence examples, including “I don't...” → “No, I didn't.”, `went / drank / did / didn't`, and the Science sentence;
- Gustavo-specific heading and call-to-action copy.

This is not a generic shared projection yet. The code is a shared component with learner-specific presentation embedded in it. The correction work from the historical branch is therefore not fully reflected in current `main`; the next implementation must separate learner data/projection from reusable layout and remove hardcoded identity, family, route and evidence examples from the generic component. Preserve the Gustavo-specific experience as data/fixture or a dedicated projection, not as defaults for other learners.

Eduarda is also confirmed on `main` as an existing seven-lesson case, not an unprocessed learner:
- `data/students/eduarda-coelho-gabriel-hotmail-com.firestore.json` has `canonicalProjection.version = student-dashboard-v1.0`;
- `scripts/student-dashboard-contract-self-test.mjs` asserts the canonical portfolio source, `profileCompleteness = canonical_longitudinal_profile`, seven attendance records and seven lesson records.

Therefore, reuse Eduarda's existing seven-lesson profile. The concrete gap is that her current dashboard projection remains v1.0; do not reprocess all seven lessons merely to update the projection. Build/validate the next projection version from existing canonical evidence and preserve regression coverage.

### D. Louise: keep the two tracks separate

- **Existing profile track:** Louise's prior vNext profile was canonicalized after teacher approval. Preserve that approved canonical state and its provenance; do not downgrade it to candidate status or treat it as unapproved.
- **New-machine stress-test track:** the September source-level replay is a separate reprocessing/stress-test lane. It has source availability/identity gaps (including the unavailable 10 August source in the recorded replay) and candidate results requiring the appropriate teacher review before any new canonicalization.

The new stress test does not erase, replace or invalidate the previously approved canonical profile. Resolve source gaps for the new run independently.

### E. Corrected order of execution

1. Treat the 21 December mainline Unified vNext as the current semantic authority; use September PR #42 artifacts as historical architecture, witness and learner-evidence provenance. Reconcile both; do not merge PR #42.
2. Implement the shared dashboard separation: generic component receives learner-neutral projection data; learner/family identity, check-in route, evidence and narrative come from the authorized projection. Add tests proving a second learner cannot render Gustavo/Carol/Guilherme content.
3. Upgrade Eduarda's existing projection from v1.0 through a versioned migration/adapter using her seven already-recorded lessons; add read-back and regression tests. No transcript replay from zero.
4. Preserve Louise's teacher-approved canonical vNext profile while running the new-machine stress-test as a distinct source-reprocessing attempt with explicit source-gap tracking and teacher review.
5. Keep Gustavo's September five-lesson blind replay comparison as a reference witness. Separately test Family Journey portability from authorized canonical input and the 21 December contract, without supplying the reference prose to the executor.
6. Close each code gap with tests and read-back. A semantic freeze is not an implementation pass, a historical branch is not a merge, and a synthetic/reference witness is not production certification.

**Boundaries unchanged:** no wholesale merge of PR #42; no production writes, migrations, deployment, family communication or automation unfreeze without their separate authorization and evidence. `PIPELINE_AUTOMATION_FROZEN=true` remains in force.


---

## 2026-12-22 — EXECUTION SUPERVISOR ROADMAP / MERGE RECONCILIATION

**Verified main HEAD at checkpoint:** `e7bd0732d7ea3110f28933f2a3b9963e0228eb5f`. This is a GitHub `main` commit, not evidence of the Vercel Production served SHA.

### Work completed in this execution

- **PR #106 MERGED** by squash at `e7bd0732d7ea3110f28933f2a3b9963e0228eb5f`. Added weekly Dependabot configuration for npm and GitHub Actions. Exact-head GitHub Actions reported three successful workflows; `.github/dependabot.yml` was read back from `main`. This creates an update channel; it does not remediate existing advisories or prove security-alert settings are enabled.
- Reconciled legacy PR dispositions and overlap findings in Issue #58 comments #7964922451, #7965043346, #7965059914, #7965098754 and #7965103871. Superseded branches are not to be merged wholesale; #53 and #73 are obsolete; #192 is a narrow predecessor to #193; #176/#178/#193 have overlapping freeze/manual-witness concerns; #168/#177/#195 are competing dependency lineages.
- Re-read the canonical return point and found that its older sections still contain stale main/Production snapshots and a legacy PR list. This checkpoint supersedes those historical snapshots only where explicitly stated; it does not erase them.

### Merge decisions from current evidence

- **Merged:** #106 only.
- **Do not merge:** #53 and #73 (obsolete/superseded); #192 separately (its narrow fail-closed change is carried in #193); #42 wholesale (historical architecture/evidence, explicitly non-mergeable).
- **Hold for current-main integration:** #193. Its exact-head CI workflows passed, and its diff carries the canonical Drive-source-only correction plus source-bound one-shot authorization and freeze protections. However, its branch diverges from current `main`: 25 commits ahead / 158 behind, merge base `8139d241c431257611fc17671fe6282e7fa5272b`. It also adds a Production migration that has not been applied, no authorization row/token exists, and no review submissions exist. Do not merge this stale branch wholesale. Re-port/rebase its narrowly required code against current `main`, run fresh checks, and keep migration execution separately gated.
- **Hold:** #198 is documentation-only but remains draft and is based on an earlier baseline; its assertions need refresh against this checkpoint before merge.
- **Hold:** #195 dependency remediation has four reported Actions successes and a stated production audit of 8 moderate / 0 high / 0 critical, but Vercel Preview is rate-limited and the branch is not yet verified as a current-main composition. Do not merge a stale dependency tree without current-main lockfile reconciliation and a fresh deploy/build path.
- **Hold:** #176/#178/#197 dashboard/freeze/runtime changes overlap. Select one current-main composition and preserve current-vs-historical provenance; do not merge overlapping branches as a bundle.
- **No Production, Neon, learner-data, migration, OAuth, source-trigger, Teacher Authority, or automation-unfreeze action was performed.** `PIPELINE_AUTOMATION_FROZEN=true` remains the governing freeze.

### Roadmap — remaining work in execution order

**P0 — Restore a trustworthy current-main baseline (repository integration).**
1. Port #193's fail-closed canonical Drive source requirement and one-shot authorization design onto a fresh branch from current `main`; reconcile the route, schema, migration, tests and docs against current files. The source-bound authorization remains default-off. No migration or token provisioning in this step.
2. Reconcile #176/#178/#197 into one current-main dashboard/freeze/data-provenance change. Keep the automatic ingestion freeze intact and do not mix in the manual one-shot witness unless its tests and migration are independently reviewed.
3. Reconcile #168/#177/#195 into one lockfile lineage. Run `npm ci`, production dependency audit, full required Actions, and obtain a fresh Preview/deployment result. The known #195 report is 8 moderate / 0 high / 0 critical; not zero vulnerabilities.
4. Refresh the canonical return point and audit register after each merge. Close or mark superseded only after exact-main read-back proves the replacement is present.

**P1 — Recover and reconcile operational access/evidence.**
5. Obtain fresh Neon read-only verification through the authorized management path; reconcile the 20/20 migration ledger report, 16/20 source checksum verification, four unresolved historical migration sources, and Prisma/Production schema drift. The prior report is evidence of an earlier inspection, not a fresh read in this checkpoint.
6. Reconcile Issue #112 Gates A/B/C against current evidence and update its stale SHAs/state. Do not infer gate closure from PR CI or deployment status.
7. Verify Vercel Production alias and served SHA through Vercel management/runtime evidence. GitHub Actions or Preview success is not Production proof.

**P2 — Execute one controlled Machine witness only after gates.**
8. Confirm authorized test account, learner, canonical Drive source identity, provider/model availability and deployment SHA. Gustavo's real source remains the first witness target.
9. Only after Gates A/B and separate account-owner authorization, perform the one controlled shared-Machine run. Capture sourceFileId, transcriptId, shared PipelineRun, trigger origin, provider/model attempt provenance, artifacts, deterministic gates and read-back. Stop at the persisted candidate-specific Teacher Authority task; only the teacher decides.
10. Assess automatic Drive/Meet entrance separately after manual proof. Keep `PIPELINE_AUTOMATION_FROZEN=true` until its own Production witness and activation gate. Meet OAuth reauthorization remains a separate owner-authorized dependency.

### Remaining effort — honest scope estimate

- Repository reconciliation: **in progress; not fully inventoried**. #106 is complete; the current-main port/rebase and overlap composition above remain.
- Production/Neon verification: **not complete in this checkpoint**; the earlier read-only snapshot needs fresh confirmation and unresolved source/schema items remain.
- Full Machine E2E witness: **not yet demonstrated by this execution**; no new candidate, ValidationTask or Teacher Authority decision was produced.
- Automatic ingestion/Meet activation: **not authorized and not complete**.

There is no defensible single percentage for completion: code integration, Production evidence, schema reconciliation and pedagogical authority are separate gates. The next measurable milestone is a current-main PR for the fail-closed manual source path, with fresh CI and a reviewable migration plan—not a Production trigger.

**Control rule:** merge only a current-main, non-overlapping, reviewed change with exact-head checks; merging code never authorizes migration, deployment, source execution, learner-state mutation, Teacher Authority, or automation unfreeze.


### 2026-12-22 — narrow current-main code port opened as PR #206

- After rejecting wholesale merge of stale PR #193 (25 commits ahead / 158 behind current main), the narrow source-integrity correction was re-derived from the current `main` baseline and opened as [PR #206](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/206).
- PR #206 changes only `app/api/admin/learning-machine/run/route.ts` and `scripts/shared-learning-machine-behavioral-self-test.mjs`: manual execution now rejects a missing canonical Drive `sourceFileId` and no longer imports/calls `parseTranscriptPayload` as a raw-body fallback.
- PR base: `e160611fe6b453c5386793589d47990fbaf3d28a`; head: `20281bbe3ad022d16bff7ced17d7eed35c433c9c`. The exact diff was read back. Vercel Preview was observed BUILDING at the last read; GitHub Actions had not yet produced workflow runs at that read. PR is OPEN and not merged pending fresh validation.
- This narrow PR deliberately does not include #193's schema/migration or one-shot authorization mechanism. It closes the unsafe raw-transcript fallback only; it does not authorize source execution or prove a Machine witness.

**Latest canonical-document update commit:** this section is appended after the earlier 22-Dec roadmap; update the top-level HEAD again on the next checkpoint. No Production or learner-state operation occurred.


### 2026-12-22 — PR #206 merged and predecessor retired

- **Merged:** [PR #206](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/206), squash commit `047bccae41c6c46ff9380873f42e143e7cc4a942`. It rejects manual Learning Machine requests without a nonblank canonical Drive `sourceFileId` and removes caller-supplied raw transcript parsing.
- Exact head `20281bbe3ad022d16bff7ced17d7eed35c433c9c`: all four GitHub checks completed successfully (Golden Runtime Witness, Coordination Runtime Witness, Student Dashboard Contract, Vercel Preview Comments). This is CI evidence for the tested commit, not a Production witness or a live source execution.
- PR #192 is now superseded by the merged current-main port and must not be merged separately. Its broader successor #193 remains separately gated; no one-shot token/migration was included in #206.
- Current `main` after merge: `97bf07f026f252145a9609bd8613ca4719c0a55f` at the last read. The PR's base moved by one documentation-only commit during validation; GitHub accepted the exact-head squash merge.
- No Production deployment promotion, database write/migration, learner-data change, Google Drive source trigger, Teacher Authority decision, OAuth change, or automation unfreeze occurred. `PIPELINE_AUTOMATION_FROZEN=true` remains unchanged.

**Next integration target:** reconcile the competing Lot H dependency branches (#168/#177/#195) into one current-main lockfile lineage, then reconcile dashboard provenance/Firebase isolation (#169/#170/#176/#178/#197) without weakening the operational freeze. Do not merge either family as overlapping bundles.


### 2026-12-22 — fresh read-only Neon Production reconciliation

**Direct source read:** Neon project `holy-block-04720208` (`neon-sky-forest`), default branch `br-cold-cloud-anwml3lu` (`main`), database `neondb`, PostgreSQL 17. The project and branch are present and the branch reports READY. No database writes were performed.

**Migration ledger vs repository:** Production `_prisma_migrations` contains 20 rows; all 20 have `finished_at`, none has `rolled_back_at`, and every checksum is 64 characters. The current `main` tree contains only 15 directories under `prisma/migrations`. Five migration names are present in Production's ledger but absent from the current repository migration directory:
- `20260817000000_init_schema_baseline`
- `20260817160000_complete_pipeline_contract`
- `20260819070000_reconcile_legacy_schema`
- `20260826090000_adopt_pipeline_schema`
- `20260912031500_add_intelligence_authority_firewall`

This is a source-history/reproducibility gap even though the Production ledger says those migrations completed. Their exact SQL/checksums must be recovered from authoritative history or independently reconciled; do not fabricate replacement SQL or run migrations to make the counts match.

**Live Machine data:** read-only aggregate query returned 24 `pipeline_runs`: 4 `legacy/completed/non_authoritative`, 20 `legacy/failed/non_authoritative`; 0 rows have a final manifest and 0 use `executionMode='shared_machine'`. Ten transcripts exist; 9 have a non-null `sourceFileId`, all 10 have a non-null `pipelineRunId`. `evidence_candidates`, `learning_signal_proposals`, and `teacher_insight_proposals` each contain 0 rows. `validation_tasks` contains 4 rows, all pending (0 decisions recorded). This confirms no Production shared-Machine evidence chain or teacher-authorized completion is currently demonstrated.

**Schema drift signal:** live Production `pipeline_runs.transcriptId` is nullable, while current `prisma/schema.prisma` declares `PipelineRun.transcriptId String` (required). This needs migration/source reconciliation before any schema write. No corrective migration is authorized or performed.

**Current repository HEAD at the time of this append:** `182cf2be418292e8c598a8916866ca5349138208`. Neon branch reports `protected=false`; GitHub main branch protection also previously reported disabled. Treat procedural exact-head checks as the current safeguard; do not assume server-side branch protection.

**Next actions:** recover the five missing applied migration sources and compare their SHA-256 checksums to the Production ledger; explain and reconcile nullable `transcriptId` against Prisma model and migration history; only then propose a reviewed schema plan. Preserve `PIPELINE_AUTOMATION_FROZEN=true`. No Production mutation, migration, source trigger, learner-state mutation, or Teacher Authority decision occurred.


### 2026-12-22 — correction to migration-source inventory and authority counts

- The five Production migration names listed above are absent from the current `main/prisma/migrations` directory, but **one of the five is already recoverable** from historical branch `codex/candidate-review-firewall`: `20260912031500_add_intelligence_authority_firewall`. Its source was read back from that branch in this session. Prior recorded checksum comparison identifies it as matching the Production ledger. Do not describe all five as unrecovered.
- The four still-unrecovered source files are: `20260817000000_init_schema_baseline`, `20260817160000_complete_pipeline_contract`, `20260819070000_reconcile_legacy_schema`, and `20260826090000_adopt_pipeline_schema`. The historical search is not yet exhaustive across every branch, PR, artifact and local file.
- Fresh aggregate counts for the separate authority lifecycle tables: `intelligence_candidate_records=1`, `intelligence_review_transitions=0`, `intelligence_canonicalizations=0`, `intelligence_authorized_projections=0`. The single record is only a candidate; no teacher review, canonicalization or authorized projection is evidenced.
- The separate `evidence_candidates` table remains empty; it must not be conflated with `intelligence_candidate_records`.
- Production `transcripts.pipelineRunId` is non-null for all 10 current transcript rows, but this does not repair the missing `pipeline_runs` execution chain: all 24 runs are legacy, and 20 are failed.

This correction narrows the source-recovery gap from five missing files to four not-yet-recovered files; all five remain absent from current main until intentionally reconciled.


### 2026-12-22 19:56Z — Machine-proof checkpoint after #206 merge

**Repository baseline:** `main` is `182cf2be418292e8c598a8916866ca5349138208` (parent `047bccae41c6c46ff9380873f42e143e7cc4a942`). This is newer than the previously recorded `97bf07f...` checkpoint; the intervening commit updates this canonical record. GitHub reports main branch protection disabled, so exact-head review/check evidence remains procedural rather than server-enforced.

**Manual source entrance:** PR #87 is CLOSED/MERGED at `8eecaaa0cb105e6bb9a6284e31c1e916830046db`; its Oct 1 Vercel Preview was Ready, which is historical Preview evidence only. PR #206 is CLOSED/MERGED at `047bccae41c6c46ff9380873f42e143e7cc4a942`. Current-main `app/api/admin/learning-machine/run/route.ts` was read back: it requires nonblank `sourceFileId`, calls `prepareDriveTranscriptPayload`, then calls `executeSharedLearningMachine` with `triggerOrigin: 'manual'`; caller-supplied raw transcript fallback is absent. The route retains admin/session and cross-origin checks.

**Machine contract inspection:** current-main shared runner normalizes the source input and calls `processLessonTranscript`; the pipeline persists/reuses a Transcript by unique `sourceFileId`, creates/reuses a shared PipelineRun keyed by normalized run identity, preserves trigger origin in PipelineEvents, and has a candidate-specific `ValidationTask` authority boundary. Provider provenance is stored with Prompt 1 artifact/event. This is source-code inspection, not proof that the Production path has executed successfully.

**Critical remaining gates — do not bypass:**
- No current Production deployment/served SHA has been verified in this checkpoint. The latest #206 Vercel bot comment recorded Preview **BUILDING** at 2026-12-22 19:48:35Z; no later Ready/Production read-back is present here. The Oct 1 #87 Ready Preview is not a substitute.
- The latest recorded Neon read-only report (Issue #58 comment #7965531474, 2026-12-22 19:55:59Z) reports 0 shared-machine Production runs, 24 legacy-only runs, 0 final manifests, 0 evidence/signal/insight proposals, 4 pending ValidationTasks, five applied migration names absent from the current migration directory, and live nullable `pipeline_runs.transcriptId` versus required Prisma field. Do not write/migrate until source SQL/checksums and schema drift are reconciled. This run did not independently repeat the Neon query because no Neon connector was exposed in the active tool set; the cited read-only comment is the current evidence record.
- Issue #112 explicitly says not to trigger any path under its current operational acceptance controls; Gate A/B/C and real Production witness remain BLOCKED / NOT VERIFIED. Manual route policy asymmetry relative to `PIPELINE_AUTOMATION_FROZEN=true` is called out in ADR-004 and must be resolved through the authorized release/operational gate before invoking the route.
- Automatic webhook/cron remains frozen. `reconcileDriveTranscripts()` contains a `moveToProcessed()` side effect after ingest acceptance; the archival boundary/policy remains unresolved. Do not activate automatic ingestion or alter the freeze.
- The organizer Meet blocker remains: a real separate organizer OAuth credential with `meetings.space.readonly` and offline refresh token is required; changing `PRIME_MEET_ORGANIZER_EMAIL` alone is insufficient.

**Current CI observation:** the latest `main` push workflow query showed Student Dashboard Contract SUCCESS and Dependency Audit Report CANCELLED for commit `182cf2b...`. PR #206 exact-head Actions passed (the recorded CI evidence); its Vercel Preview was still Building at the last bot read. This is not a current Production deployment proof.

**Decision:** do not trigger Gustavo's source, do not manufacture a ValidationTask/candidate, and do not advance Teacher Authority. The next safe step is a read-only deployment/served-SHA verification and authorized resolution of the manual-trigger policy + schema/migration provenance gates. Only after those are resolved may the genuine Doc `1F3Oe87eEUgTLOO9d7MupI_C5mU-5U-ESUr_gQYC0Gks` be used as the controlled witness. Existing Gustavo/Louise authority records remain historical/backfill, not Machine proof. No Production mutation, migration, source trigger, learner-state mutation, Teacher Authority decision, OAuth change, or automation unfreeze occurred in this checkpoint.


---

## 2026-12-21 — RECUPERAÇÃO DOS OUTPUTS FINAIS PERPLEXITY / PRIME-LM v2.1

Foi recuperado o pacote documental da execução Perplexity em modo `BLIND_TRANSCRIPT_ONLY`, com cinco aulas aprovadas em replay de referência e seis produtos finais. O registro detalhado está em [PRIME_PERPLEXITY_BLIND_REPLAY_RECOVERY_2026-12-21.md](./PRIME_PERPLEXITY_BLIND_REPLAY_RECOVERY_2026-12-21.md).

### Inventário recuperado

- Execução original Perplexity: PDF de 125 páginas, preservado sem edição no pacote de entrega da conversa.
- Consolidado: `PRIME-LM-v2.1_Final-Replay-Outputs.md`.
- Seis produtos: Final Replay Dashboard; Final Replay Portfolio; Final Learning Narrative; Final Progress / State Model; Final Next Lesson Brief; Final Audit Manifest.
- Replay: baseline `NONE`; cinco fontes `ASR_LIMITED` (18/08, 25/08, 01/09, 08/09, 15/09/2026); decisões `APPROVE EXACT PAYLOAD` em Lessons 1–5.

### Ressalvas de certificação

O Golden Witness não foi fornecido **para este replay cego**; sua comparação interna está `NOT EXECUTED`. Isso é distinto da comparação cruzada Manus/Perplexity registrada em separado na trilha histórica do PR #42. Não fundir os dois artefatos.

Nenhuma escrita canônica, atualização de dashboard/Portfolio em Production, publicação, deploy, migração, G3/G4/G5/G6 ou hash de payload aprovado ocorreu nesta execução. O resultado é `REFERENCE CERTIFICATION`, não `PERSISTED RUNTIME EXECUTION`.

### Correção de proveniência

PR #42 permanece fechada e não mergeada, com 23 commits e head `520e22d836ffe719a413c0a4213efbf6f0f8bff2`. O commit `08295335f5eb810698711d17e648dc572880ebf1` altera um único arquivo de comparação Golden Witness; não representa o PR inteiro. Preservar a branch e seus documentos; não fazer merge integral.

Os PDFs individuais disponibilizados na recuperação são novas exportações do Markdown consolidado, não seis anexos originais separados. Esta atualização é documental; `PIPELINE_AUTOMATION_FROZEN=true` permanece preservado e nenhuma operação de Production foi executada.


### 2026-12-22 — ARQUIVAMENTO DOS SEIS OUTPUTS PERPLEXITY EM MAIN

Os seis produtos finais recuperados foram preservados individualmente e em consolidado no repositório. O inventário, proveniência e limites estão em [PRIME_PERPLEXITY_BLIND_REPLAY_RECOVERY_2026-12-21.md](./PRIME_PERPLEXITY_BLIND_REPLAY_RECOVERY_2026-12-21.md). Os seis Markdown individuais estão em `docs/operations/prime-lm-v2.1-replay-outputs-2026-09-20/`, e o consolidado em `docs/operations/PRIME-LM-v2.1_FINAL_REPLAY_OUTPUTS_2026-09-20.md`.

Preservação exclusivamente documental: nenhum PDF binário foi adicionado ao repositório, nenhuma escrita em Production ocorreu e `PIPELINE_AUTOMATION_FROZEN=true` permanece inalterado.

## 2026-12-23 — CORREÇÃO DO DASHBOARD DE JORNADA DO APRENDIZ

**Commit local entregue:** `5dee9e0ad585e676aff2cf01df2027dcfead3483` — `fix: neutralize young learner journey projection`.

A lacuna funcional identificada na recuperação da PR #42 foi corrigida a partir dos arquivos recuperados, sem nova investigação no Drive, sem migration, sem escrita em Production, sem reprocessamento de alunos e sem alteração de `PIPELINE_AUTOMATION_FROZEN=true`.

### Entrega comprovada

- `components/dashboard/young-learner-journey-dashboard.tsx` agora é compartilhado e learner-neutral; não contém mais identidade, rota ou evidências específicas de Gustavo, Carol ou Guilherme.
- Foi criada `JourneyPresentationConfig` para separar layout de projeção/apresentação específica.
- A configuração de Gustavo permanece confinada à rota pública `app/journey/gustavo-5-lessons-7q4m9/page.tsx`.
- O fallback do dashboard privado usa `canonicalProjection`, `progressTracker` e dados do próprio aluno; não aponta para a jornada de outro aluno.
- O self-test `scripts/young-learner-journey-presentation-self-test.mjs` comprova estaticamente a neutralidade do componente e o escopo da configuração de Gustavo.
- A matriz especializada está em `docs/architecture/PR42_RECOVERY_MATRIX_2026-12-23.md`.

### Evidências executadas

- **PASS:** `node scripts/young-learner-journey-presentation-self-test.mjs`.
- **PASS:** `node scripts/student-dashboard-contract-self-test.mjs`.
- **PASS:** `git diff --check`.
- **Não conclusivo por pré-condição do checkout:** `canonical-dashboard-projection-self-test.mjs` não encontrou a dependência `typescript` instalada.
- **Não executado por artifact ausente:** `golden-runtime-witness-redaction-self-test.mjs` não encontrou `artifacts/golden-runtime-witness.json`.
- A checagem TypeScript temporária também não é prova válida neste checkout sem dependências: apresentou falhas amplas de módulos/tipos preexistentes, sem indicação específica contra esta alteração.

### Estado de continuidade

- Branch: `main`, limpa após o commit funcional.
- Push: não realizado.
- Production/deployment: não alterado nem reivindicado.
- Próximo passo: concluir a reconciliação semântica integral da PR #42, incluindo a portabilidade da Family Journey com uma segunda configuração em renderização real e a suíte determinística dos critérios Golden Witness. Não mergear a branch histórica em bloco; preservar e incorporar os requisitos e resultados válidos.


---

## 2026-12-23 — CORREÇÃO CANÔNICA DO HANDOFF PR #42: PUBLICADO EM MAIN

**Esta seção corrige a fotografia anterior deste arquivo que dizia “Commit local” e “Push: não realizado”.** A entrega foi posteriormente publicada em `origin/main`; não interpretar o estado anterior como atual.

### Fonte, local correto e hierarquia documental

- **Único ponto de retorno operacional:** este arquivo, `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`. É atualizado diretamente na `main` após mudanças materiais.
- **Handoff histórico:** `docs/operations/PRIME_AGENT_HANDOFF_2026-11-05.md`. Preserva a transição e suas evidências; não é um segundo ponto de retorno e não deve receber cópia integral do estado corrente.
- **Matriz especializada da entrega:** `docs/architecture/PR42_RECOVERY_MATRIX_2026-12-23.md`. Contém a análise de requisitos, proveniência e lacunas técnicas da PR #42.
- **Reconciliação com Drive:** `docs/architecture/PR42_DRIVE_RECONCILIATION_2026-12-23.md`. É uma investigação separada sobre artefatos relacionados no Drive; não substitui nem altera os seis documentos históricos recuperados do Git.
- **Proveniência histórica:** `docs/architecture/provenance/pr-42-2026-09-20/`. É o arquivo dos seis documentos recuperados diretamente do commit histórico da PR #42; não é handoff operacional.

O resumo de handoff fornecido pelo proprietário em 23/12 é uma síntese correta para esta entrega, mas **não deve ser criado como outro arquivo de retorno**. Seu conteúdo operacional está registrado aqui; os detalhes permanecem nos documentos especializados acima.

### Publicação verificada no GitHub

O commit `50f1ced65ac428538315efeb2de1a1ed2a59fa6b` é o marco de publicação da entrega da PR #42, não o HEAD atual. A `main` avançou desde então; o HEAD consultado durante a consolidação desta checklist é `fb0d9823ea9c3c30d7fcde4d6bb8a1547c31ebaa`.

Os quatro commits da entrega estão presentes:
- `445047380d2b71adf5b0750e592da8625c5ce0f3` — recuperação da proveniência arquitetural;
- `83533be22576df431ee7a2c0f1c00ad8388243e3` — reconciliação documental com o Drive;
- `5dee9e0ad585e676aff2cf01df2027dcfead3483` — neutralização da projeção compartilhada da jornada;
- `50f1ced65ac428538315efeb2de1a1ed2a59fa6b` — registro do handoff e ponto de retorno.

A tag anotada `v1.0.0` existe e aponta diretamente para o commit `50f1ced65ac428538315efeb2de1a1ed2a59fa6b`. A tag está sem assinatura (`verification: unsigned)); registrar a existência e o alvo não equivale a afirmar assinatura verificada.

### Proveniência recuperada

O diretório `docs/architecture/provenance/pr-42-2026-09-20/` foi lido no GitHub. Ele contém os seis documentos de proveniência: três na raiz e três em `machine-results/`. Os seis foram preservados no caminho estável. A busca no Drive é uma frente distinta e não deve ser repetida para substituir esses documentos.

### Estado funcional e validações reportadas

- O componente compartilhado `YoungLearnerJourneyDashboard` foi neutralizado; `JourneyPresentationConfig` separa a apresentação genérica da configuração específica de Gustavo.
- A configuração específica de Gustavo permanece na rota pública `app/journey/gustavo-5-lessons-7q4m9/page.tsx`; o dashboard privado utiliza a projeção/dados do próprio aluno.
- PASS reportado: `young-learner-journey-presentation-self-test.mjs`, `student-dashboard-contract-self-test.mjs` e `git diff --check`.
- Não executado por ausência de dependências: `canonical-dashboard-projection-self-test.mjs`.
- Não executado por ausência de artefato: `golden-runtime-witness-redaction-self-test.mjs`, pois `artifacts/golden-runtime-witness.json` não estava presente.
- TypeScript integral permanece inconclusivo no checkout descrito. Não declarar suíte integral, runtime ou Production certificados.

### Limites e próxima ação

Nenhuma migration, escrita em Production, reprocessamento de aluno ou descongelamento de `PIPELINE_AUTOMATION_FROZEN=true` foi realizado. Não há declaração de deploy nesta entrega.

A recuperação dos seis documentos históricos e a neutralização do componente compartilhado foram publicadas, mas isso NÃO encerra a auditoria da #42. Permanecem obrigatórias a reconciliação semântica dos 23 commits/12 caminhos, a incorporação de requisitos/testes ainda exclusivos e a comparação com #217/#223/#227. Não repetir cópias idênticas nem mergear a branch histórica em bloco.


---

## 2026-12-23 — CONTROLE DE DUPLICIDADE NA PR #221 E NA FAMÍLIA PR #42

A inspeção da PR #221 confirmou que ela é uma branch de reconciliação ampla, não uma fonte já integrada: OPEN / DRAFT / UNMERGED, base registrada `5a2626109c615cb6e5679024e587552345e2662a`, head atual `eef5b9c0c4aa630b2498e4cee7f607dd55bf9a73`. O compare do head atual contra a `main` atual retorna divergência: 104 commits ahead / 8 behind. Não fazer merge em bloco.

### Duplicatas exatas encontradas na branch #221

Seis arquivos adicionados na raiz de `docs/architecture/` e em `docs/architecture/machine-results/` têm **o mesmo blob SHA e conteúdo byte a byte** dos seis arquivos já preservados na `main` em `docs/architecture/provenance/pr-42-2026-09-20/`:

- `GUSTAVO-GOLDEN-WITNESS-COMPARISON-2026-09-20.md`;
- `HANDOFF-2026-09-20-AWARENESS-GOLDEN-WITNESS.md`;
- `UNIFIED-LESSON-PORTFOLIO-CONTRACT-vNEXT.md`;
- `machine-results/EDUARDA-EXISTING-SEVEN-LESSON-VALIDATION-2026-09-21.md`;
- `machine-results/GUSTAVO-LATENT-LEARNING-THREAD-RECOVERY-2026-09-21.md`;
- `machine-results/LOUISE-NEW-MACHINE-SOURCE-REPLAY-2026-09-21.md`.

**Conclusão:** os seis caminhos adicionais da branch #221 são duplicatas exatas de proveniência já publicada na `main`; não devem ser incorporados novamente nos caminhos antigos. O caminho `provenance/pr-42-2026-09-20/` permanece o local estável.

### Documentos analíticos sobrepostos na #221

A branch contém dois artefatos com sobreposição substancial:
- `docs/architecture/PR42_RECOVERY_MATRIX_2026-12-23.md` — matriz de recuperação com 17 blocos, 15 critérios Golden Witness, 12 arquivos e atualização da #227;
- `docs/operations/PRIME_PR42_REQUIREMENT_RECONCILIATION_2026-12-23.md` — repete a matriz de 17 blocos, os 15 critérios, lacunas de #30/#46 e a sequência de reparo.

O arquivo da matriz na branch tem conteúdo diferente e mais extenso que a matriz especializada já existente na `main`; o documento de requirement reconciliation repete grande parte de sua análise. Tratar como **sobreposição documental a consolidar**, não como dois novos registros canônicos. Antes de aproveitar qualquer delta, comparar seção por seção com a matriz da `main` e preservar apenas evidência ou análise exclusiva e atual. Corrigir todas as referências de baseline antigo `main@5a262...` e afirmações de que os seis arquivos ainda não estão na `main`.

### Documentos de retorno e handoff na branch

A #221 também modifica cópias do ponto único e do handoff histórico. Essas alterações não substituem os arquivos canônicos atualizados diretamente na `main`. O ponto único vigente é o arquivo em `main`; o handoff de 05/11 permanece histórico. As duas notas incorretas adicionadas nesta sessão à cópia da branch foram removidas e verificadas. Não usar a cópia da branch como fonte operacional.

### Decisão de integração

- Não mergear a PR #221 como um pacote.
- Preservar a checklist de PRs e os artefatos de reconciliação que possam conter análise exclusiva, mas submetê-los a comparação semântica e atualização contra a `main` atual.
- Não reintroduzir os seis arquivos de proveniência nos caminhos antigos.
- Consolidar a análise #42 em um único registro especializado na `main`; o ponto único apenas resume o estado e aponta para ele.
- Não apagar, mover ou renomear arquivos sem inventário completo e autorização explícita.


---

## 2026-12-23 — INVESTIGAÇÃO INDIVIDUAL DAS 77 PRs NÃO MERGEADAS

**Checklist canônica:** `docs/operations/PRIME_77_UNMERGED_PR_REVIEW_CHECKLIST_2026-12-23.md` (publicada diretamente em `main` no commit `fb0d9823ea9c3c30d7fcde4d6bb8a1547c31ebaa`). A cópia na branch da PR #221 é histórica/espelho; a versão em `main` é a referência operacional.

### Progresso confirmado nesta rodada
- Snapshot: 77 PRs não mergeadas no índice de 23/12 (62 autorais + 15 Dependabot).
- 44 PRs com auditoria técnica profunda e decisão individual registrada: #1, #18, #19, #20, #30, #35, #36, #37, #39, #40, #46, #49, #52, #53, #55, #59, #60, #61, #64, #66, #67, #68, #73, #75, #77, #88, #92, #96, #100, #104, #107, #108, #109, #110, #111, #168, #169, #170, #171, #175, #176, #177, #178 e #192.
- #42: closed/unmerged no GitHub, mas não dispensada pelo proprietário. Revisão profunda ainda pendente; preservar e incorporar seletivamente o trabalho válido.
- **58/77 com decisão técnica final registrada; 19/77 aguardam revisão profunda.** Contagem por 77 IDs únicos da checklist: 45 decisões finais e 32 pendências.
- #59, #60 e #61 foram fechadas individualmente sem merge próprio e tiveram seus conteúdos integrados pela PR #65, que está MERGED no commit `57e2d633f0f6b1a87a3f13fa1baec1783e47f877`. A main atual contém os módulos e migrations correspondentes.
- A PR #65 registrou prova integrada pré-Production no SHA `1f704ab97ac858fbad54a01126f12293e6f39358`: Student Dashboard Contract, Agent Coordination Bus, Golden Runtime Witness e Coordination Runtime Witness SUCCESS; Vercel deployment SUCCESS; rehearsal de migrations em Postgres descartável SUCCESS. Isso não significa migration nem ativação em Production.
- Próxima PR para auditoria individual: **#169**. Depois seguir a ordem da checklist, sem saltos, incluindo PRs fechadas e Dependabot.

### Limites
Nenhuma PR adicional foi mergeada ou fechada nesta rodada. Nenhum deploy, migration, Production write, Pipedream/wake activation, retry, ingestão, provisionamento ou alteração de dados foi executado. `PIPELINE_AUTOMATION_FROZEN=true` permanece. Não declarar concluídas as 77 auditorias até cada linha receber evidência e decisão própria.

### Decisão individual adicional — PR #64
A #64 foi fechada sem merge próprio e absorvida pela #65 merged. Implementa claim/lease, dispatcher e wake HTTPS do Coordination Bus Phase 2. Workflow exato #64 SUCCESS; witness runtime isolado posterior #68 SUCCESS, com persistência, claim, wake, ACK e retry read-back; Production não tocada. Código e migration Phase 2 existem na main atual. Não reabrir nem reaplicar migration isolada. A evidência não autoriza wake/Pipedream ou migration em Production.

### Decisão individual adicional — PR #66
A #66 foi fechada sem merge próprio; seu Golden Runtime Witness foi portado e rerun na integração #65. O workflow exato #66 passou e registrou read-back de ponta a ponta em Postgres descartável; a #65 também registrou witness integrado e rehearsal combinado de migrations SUCCESS. A main atual contém o harness/workflow em versão sanitizada, usando learner sintético e redaction self-test. O head histórico da #66 continha identificador/e-mail de learner realista; não reintroduzir esses valores. Nenhuma Production foi tocada. Não reaplicar migration nem executar witness em Production.

### Decisão individual adicional — PR #67
A #67 foi fechada sem merge separado; o witness de Coordination Bus foi portado e rerun na #65 integrada. Dois workflows no SHA exato #67 passaram. O harness provou, em Postgres descartável e HTTPS local, persistência/deduplicação, claim/lease, wake com segredo, ACK e retry após falha 503. A main contém workflow/harness; artifact JSON fica no Actions artifact, não no repositório. Não houve ativação externa nem Production touch.

### Decisão individual adicional — PR #68
A #68 é duplicata exata da #67: mesmo head `5cb5048efc4f848bc2348ded3a43ed7b83102a99`, mesma branch, mesmos dois arquivos e mesmos dois workflows SUCCESS. O comentário de encerramento da própria #68 confirma a duplicação e o fechamento como evidência superseded. Não contar como segundo witness nem reabrir.

### Decisão individual adicional — PR #73
A #73 não deve ser mergeada: era ajuste de footprint e cor do botão Portal do aluno, mas a main atual tem header redesenhado com botão navy/branco e ícone UserRound. O patch antigo regressaria o estilo atual; os workflows associados não eram testes específicos do botão. Nenhuma alteração de código foi feita.

### Decisões individuais adicionais — PRs #75 e #77
Ambas foram fechadas sem merge próprio e absorvidas pela #79 merged (`880d4869e1f339e8ee7267a06015646dfc59a538`). #75 contém a limpeza de falhas técnicas sem output pedagógico; #77 inclui essa limpeza e acrescenta navegação de learner submissions para Review, cockpit alias e contraste de aviso. Main read-back confirma filtros, preservação em Audit, links/âncoras, alias, disclosure de auditoria e self-test. Os workflows exatos das #75 e #77 e os da #79 passaram. Não reabrir branches antigas nem reintroduzir conteúdo separado.

### Decisão individual adicional — PR #88
A #88 foi fechada sem merge separado e absorvida pela #91 merged (`9f16732633db71894cc8fe4fde423454c8f9b2f2`). A regra de lineage está presente na main atual: Machine-linked somente com PipelineRun + transcript; sem esses vínculos, histórico/backfill continua teacher-authorized, mas não é prova de produção end-to-end pela Machine. Self-test e os três workflows exatos passaram. Não reabrir a branch antiga.

### Decisão individual adicional — PR #92
A #92 foi superseded pela #93 merged (`5aa12d28a2783c76483918cc10a7b569a1380b92`). As rotas de cron e Drive webhook chamam o worker comum, mas mantêm o guard `PIPELINE_AUTOMATION_FROZEN`; o valor atual segue `true`. Workflows exatos da #92 e #93 passaram. Isso não ativa cron/webhook/ingestão e não comprova execução real do Drive.

### Decisão individual adicional — PR #96
A #96 não deve ser mergeada: seu documento foi portado pela #101 merged e atualizado na main. A cópia antiga de 10/10 tinha diagnóstico de acesso Neon superseded pelo checkpoint de 21/12; main atual mantém o princípio de não pedir ao proprietário dados de infraestrutura que já existem e o estado Neon corrigido. Os workflows associados à #96 não são validação documental específica. Próxima PR: #100.

### Decisão individual adicional — PR #100
A #100 não deve ser mergeada como está; seus critérios exclusivos de escopo/aceitação devem ser preservados na consolidação da lane única de privacidade (#196). #107 tem os scripts npm; #196 tem o gate de CI; #100 tem documentação mais detalhada. Os prazos de retenção seguem propostas sem aprovação. O Golden Runtime Witness do head #100 falhou porque o redaction self-test não existia na branch antiga; o run imprimiu PII de learner em log/artifact. A main atual usa fixture sintética, mas o log/artifact histórico não foi removido nesta auditoria. Não reproduzir os valores nem repetir o witness antigo. Próxima PR: #104.

### Decisão individual adicional — PR #104
A #104 foi superseded e absorvida pela #105 merged (`c7b63aad7f16b506d5856791dd2a83ce840ece46`). A #105 corrigiu a regex de self-test, a identidade derivada do Transcript persistido, a assertion obsoleta e o formato de execução do retry witness; adicionou fallback de fontes locais e passou os workflows/witnesses exatos. Main read-back confirma os módulos e testes. Nenhuma Production ou learner real foi tocado. Próxima PR: #107.

### Decisão individual adicional — PR #107
A #107 não deve ser mergeada separadamente: seus scripts npm são exclusivos úteis a preservar na #196. Os workflows exatos passaram, mas o Student Dashboard Contract da #107 não incluiu o privacy self-test. #196 adiciona esse gate, mas precisa receber os scripts npm e o conteúdo detalhado de escopo/aceitação da #100 antes do merge. Política ainda proposta, sem execução de retenção. Próxima PR: #108.

### Decisões individuais adicionais — PRs #108–#111
#108: não mergear o umbrella de 37 arquivos; preservar separadamente guard G6 da rota Gustavo e generic provider-health endpoint, ambos ausentes da main, e rejeitar documentação Item 8 que conflita com Issue #112. #109/#111: não mergear em paralelo; preservar seus witnesses/specs na consolidação com #110; ambos tiveram audit failure com 27 advisories de produção no snapshot de 06/11. #110: implementação central candidata, mas não mergear enquanto persistirem três findings P2 (recovery pós-G5, JSON newline do G6 artifact, status 500 para conflito de identity), sem escopo teacher→learner demonstrado e com dependency report-only que mostrou 3 critical/13 high. As quatro branches estão 253 commits atrás da main; #108 não tem workflow no head atual. Próxima PR: #168.

### Decisão individual adicional — PR #168
A #168 é duplicata exata da #177 (mesmos blobs em package.json, lockfile e registro Lot H) e não deve ser mergeada. A #195 reaplica a remediação sobre base de 21/12, com versões mais recentes e quatro workflows SUCCESS, mas segue Draft, Preview rate-limited e 8 moderate em produção; será auditada individualmente depois. Não alterar dependências nesta etapa. Próxima PR: #169.

### Decisões individuais adicionais — PRs #169–#178
#169/#170: não mergear; branches antigas, a #170 ainda classificava status failed/processing como current; #178 corrige com published-only/mixed. #169 altera dependency gate para delta, o que enfraquece bloqueio high/critical preexistente; não adotar sem política. #171: pacote documental de 11/11–16/11 é stale e já foi superseded por docs de 21/12; não reaplicar snapshots. #175: MERGE CANDIDATE após rebase; diagrama único e correto, afirma E2E pendente. #176: freeze duplicado pela #222/#178; não mergear separadamente. #177: duplicata exata da #168; não mergear. #178: não mergear em bloco; preservar mixed data status/admin labels, mas remover payload fallback e ponto de retorno duplicado; freeze usar #222 e runtime isolation comparar com #197. Main ainda contém Firebase Admin runtime e writer legado. Próxima PR: #192.

### Decisão individual adicional — PR #192
A #192 foi absorvida pela #206 merged (`047bccae41c6c46ff9380873f42e143e7cc4a942`). A rota manual agora exige sourceFileId canônico, retorna 400 se ausente e não aceita parseTranscriptPayload; self-test cobre ambos. Nenhuma execução foi acionada e o freeze permanece. Próxima PR: #193.


## 2026-12-23 — correção obrigatória do status da PR #42 e fila de 77 PRs

A anotação anterior de que a PR #42 estaria encerrada por orientação do proprietário estava errada. **Alexandre não pediu para descartar nem deixar de investigar a #42.** O que existe no GitHub é uma PR `closed/unmerged` desde 25/09/2026, cujo corpo diz que a branch de implementação daquele checkpoint não deve ser mergeada em bloco porque está obsoleta em relação à main. Isso não autoriza perder o trabalho: os contratos, resultados, evidências, código e dados da #42 devem ser reconciliados com a main e incorporados seletivamente onde ainda agregarem valor.

Estado verificável desta retomada: head histórico `520e22d836ffe719a413c0a4213efbf6f0f8bff2`; 23 commits; 12 caminhos alterados. Os seis documentos históricos estão arquivados em `docs/architecture/provenance/pr-42-2026-09-20/`; a matriz especializada é `docs/architecture/PR42_RECOVERY_MATRIX_2026-12-23.md`. O inventário dos 23 commits e 12 caminhos está iniciado, mas a análise semântica completa e a reconciliação commit-a-commit ainda não estão concluídas. Não declarar #42 auditada nem encerrada.

A checklist de 77 PRs foi recalculada por linhas únicas: 45/77 têm `REVIEWED_FINAL_DISPOSITION`; 32/77 ainda aguardam revisão profunda. A #42 tem destino técnico final, com follow-ups de produto registrados. Próxima pendência da fila: #193. Não sair da tarefa das 77 PRs até as 77 terem decisão individual documentada.

**Regra:** closed no GitHub não significa trabalho descartado; DO NOT MERGE da branch histórica não significa DO NOT PRESERVE/INCORPORATE. Nenhum merge, deploy, migration, Production write, ingestão, replay de aluno ou unfreeze foi executado por esta correção documental.


### 2026-12-23 — achados concretos da reconciliação semântica da PR #42
O inventário dos 23 commits e 12 caminhos foi recuperado. A main já contém o componente compartilhado neutralizado via JourneyPresentationConfig, com configuração de Gustavo isolada na rota pública; o componente antigo da #42, com lógica/rota fixa de Gustavo, não deve ser cherry-picked. #217/#227 continuam sem merge e exigem reconciliação com esse contrato atual. Na comparação dos JSONs, Eduarda mantém 7 attendances/7 reports e o mesmo studentId, mas os trackers concept-vs-language e try-first e dashboardExperience da branch não aparecem como registros separados na main; preservar até mapear equivalência. Louise mantém B1/B2 e quatro lesson IDs; a main tem quatro reports publicados e sourceDocumentIds/sourceHashes nos lessonRecords atuais, e representa os dois gaps históricos por legacySourceGaps, mas os trackers/objetivos ainda precisam de mapeamento. Nenhum dado foi alterado. A #42 permanece em revisão profunda; não contar como decisão final.

### Complemento de mapeamento #42

- Refinamento #42: Eduarda dashboardExperience foi substituído por experienceMode; concept-vs-language está no objetivo/foco/Geography; try-first está no nextAction e independent-task-performance. Louise: trackers fluency/professional-english/precision/lexical-retrieval têm correspondências prováveis em meaningful-fluency/professional-communication/precision/lexical-retrieval; structured-opinion foi movido para prioridade. historicalMemory foi convertido em legacySourceGaps. Ainda falta validar conteúdo/evidência por lessonId; nenhum JSON deve ser sobrescrito.
### Auditoria das PRs #59–#61 — decisões finais
#59 e #60 não devem ser mergeadas separadamente: shared runner + canonical dashboard bridge foram integrados pela #65, merged em `57e2d633f0f6b1a87a3f13fa1baec1783e47f877`. #61 Phase 1 e #64 Phase 2 também estão incorporadas pela #65; main contém APIs, store, dispatcher, migrations e self-tests. Exact-head CI/Preview dos três candidatos históricos foi positivo. Isso não comprova migration Production, Pipedream/Neon real ou wake automático. Nenhuma escrita/ativação Production foi feita. Contagem: 45/77 decisões finais; 32 pendentes. Próxima PR na fila: #193.

- Novo achado de UI #42: EvidenceStatus na main só renderiza not-available; para teacher-validated/portfolio-confirmed retorna null e CurrentStateCard usa borda neutra. O firewall removeu labels técnicos, mas o sinal visual azul de confirmação docente precisa ser preservado em linguagem learner-friendly. Lacuna registrada na matriz; sem alteração de UI nesta rodada.

### Decisão final da PR #42
Destino: não mergear a branch histórica inteira; preservar e incorporar seletivamente. Os seis documentos históricos estão arquivados; os 17 blocos contratuais e 15 critérios estão mapeados; a neutralização do componente está na main; os dados de Eduarda/Louise foram comparados sem sobrescrita. Permanecem follow-ups explícitos para o sinal visual azul de confirmação docente, testes Golden Witness, Awareness persistida e portabilidade Family Journey. #42 foi tecnicamente revisada; isso não declara o produto completo. Contagem: 45/77 decisões finais, 32 pendentes.

### PR #193 — decisão técnica final
Não mergear como está. Preservar a autorização one-shot (hash SHA-256, source-bound, consumo atômico e expiry) e consolidar com o freeze das rotas ordinárias da #222. Bloqueios: ausência de revogação/audit trail, authorized_by não comparado com requestedBy, migration sem CHECK constraints apesar da documentação afirmar que o banco rejeita valores inválidos; consumo antes do fetch que queima o token em falha. Quatro workflows exact-head SUCCESS; Golden Runtime Witness em Postgres descartável; Vercel bot reportou READY sem vínculo explícito ao SHA atual. Nada provisionado/executado. Contagem: 46/77 decisões finais, 31 pendentes. Próxima PR: #194.

### PR #194 — decisão técnica final
O relatório Neon detalhado foi preservado integralmente na main em `docs/operations/NEON_PRODUCTION_RECONCILIATION_2026-12-21.md` (commit `7e1e84963c8f551cfc9df01daacb7e5d1753a391`). A branch #194 não precisa ser mergeada: está 300 commits atrás e seu único arquivo já foi incorporado seletivamente. O relatório é snapshot read-only de 21/12, não nova consulta de 23/12. Mantém 4 hashes históricos sem fonte, contraction da migration legacy e nullability drift como abertos; nenhum write/DDL/migration Production ocorreu. Contagem: 47/77 decisões finais, 30 pendentes. Próxima PR: #195.

### PR #195 — decisão técnica final
A remediação Lot H continua necessária: main ainda usa OIDC 3.8.4/PostCSS antigo e não tem os overrides. Não mergear o head atual (5 ahead/185 behind); rebasear e revalidar. Quatro workflows exact-head passaram, npm ci passou. O artifact audit foi inspecionado: 8 moderate, 0 high, 0 critical (firebase-admin/Google Cloud/gaxios chain); o install log mostrou 19 moderate no tree completo, distinto do audit production-only. Vercel Preview rate-limited. #197 ainda mantém firebase-admin no script legado; não declarar zero vulnerabilidades. Nenhuma dependência foi alterada nesta revisão. Contagem: 48/77 decisões finais, 29 pendentes. Próxima PR: #196.

### PR #196 — decisão técnica final
Não mergear o head atual (8 ahead/189 behind). O inventário limitado e o self-test são úteis; 3 workflows exact-head SUCCESS. Porém, #196 e main não têm os scripts npm `privacy:inventory`/`privacy:inventory:self-test` existentes em #100/#107, e a consolidação deve preservar o critério de aceite e escopo detalhado de #100. A política de retenção permanece proposta, sem execução ou aprovação. Rebase, restauração dos scripts e revalidação necessários. Contagem: 49/77 decisões finais, 28 pendentes. Próxima PR: #197.

### PR #197 — decisão técnica final
É a sucessora funcional estreita de #169 para remover Firestore do dashboard runtime e distinguir current/historical/unavailable. Não mergear o head atual (17 ahead/193 behind); rebasear e revalidar. Três workflows exact-head SUCCESS; Preview rate-limited. Preservar snapshots históricos e o script separado `scripts/upsert-student-firestore.mjs` (ele ainda faz upsert Firestore), mantendo `firebase-admin` enquanto esse script existir. O predecessor #169 é amplo demais e não deve ser integrado em pacote. Nenhuma escrita foi feita. Contagem: 50/77 decisões finais, 27 pendentes. Próxima PR: #198.

### PR #198 — decisão técnica final
Não mergear: checkpoint documental baseado em main@e14517, 162 commits atrás e redundante com o ponto único/audit register já atualizados na main. Três workflows exact-head SUCCESS e Preview READY reportado, mas a afirmação central de que o manual route aceita transcript sem sourceFileId está obsoleta: main exige sourceFileId e não contém parseTranscriptPayload. Não criar ponto concorrente nem substituir o atual por snapshot antigo. Contagem: 51/77 decisões finais, 26 pendentes. Próxima PR: #199.

### PR #199 — decisão técnica final
Não mergear o apêndice no handoff histórico de 21/09. A informação útil foi confirmada na main: webhook e cron chamam reconcileDriveTranscripts quando o freeze está false; no estado atual o webhook apenas reconhece/ignora durante freeze e cron responde 503. Isso é code-path, não prova de execução Production. A afirmação da PR de que o manual route aceita transcript fallback está obsoleta: main exige sourceFileId e não contém parseTranscriptPayload. Três workflows SUCCESS e Preview READY reportado não tornam o apêndice atual. O fato foi incorporado neste ponto único; a handoff histórica permanece histórica. Contagem: 52/77 decisões finais, 25 pendentes. Próxima PR: #200.

### PR #200 — decisão técnica final
Candidata a merge após rebase/sync e nova execução dos quatro workflows. Atualiza apenas upload-artifact v4→v7 em três workflows; quatro checks exact-head SUCCESS e Preview READY reportado. Os jobs usam ubuntu-latest e mantêm archive default, portanto o glob múltiplo do Golden não é incompatível. Por consistência de supply chain, fixar os dois `@v7` em SHA completo é recomendável; não é blocker funcional comprovado. Nenhum merge executado. Contagem: 53/77 decisões finais, 24 pendentes. Próxima PR: #201.

### PR #201 — decisão técnica final
Não mergear até resolver o drift do Family Portfolio. A atualização checkout v4→v7 passou em cinco workflows; o sexto falhou no Generated Portfolio Drift gate, não no checkout: o generator altera o Family Edition de Gustavo, com diferenças de narrativa/estados. O self-test passou. Não regenerar/alterar esse conteúdo automaticamente como parte de bump de action; revisão própria primeiro, depois rebase e rerun dos seis workflows. Preview READY reportado. Contagem: 54/77 decisões finais, 23 pendentes. Próxima PR: #202.

### PR #202 — decisão técnica final
Candidata a merge após rebase, mas consolidada com #200/#201 porque os três PRs alteram o workflow dependency-audit-auto. Download-artifact v8 usa digest mismatch fail-closed por padrão; workflow padrão ZIP compatível, runner ubuntu-latest/Node24; quatro workflows exact-head SUCCESS e Preview READY reportado. #201 ainda tem Family Portfolio drift failure, que precisa ser resolvido separadamente. Consolidar checkout v7 + upload v7 + download v8 numa só revisão. Contagem: 55/77 decisões finais, 22 pendentes. Próxima PR: #203.

### PR #203 — decisão técnica final
Não mergear até resolver o Family Portfolio drift e consolidar com #200–#202. Setup-node v7 ESM/Node24 passa em cinco workflows; falha do sexto é o mesmo Generated Portfolio Drift de Gustavo, não o action upgrade. O input continua instalando Node22 para o projeto. Os quatro Dependabot PRs alteram workflows sobrepostos; integrar em um lote após rebase e resolver o conteúdo familiar separadamente. Contagem: 56/77 decisões finais, 21 pendentes. Próxima PR: #204.

### PR #204 — decisão técnica final
Candidata após rebase e consolidação com #200–#203. Atualiza github-script 7.1→9.0 com SHA pin; quatro workflows SUCCESS, Preview READY reportado. O script atual usa require de node:fs/crypto e APIs injetadas github/context; não usa require('@actions/github') nem declara getOctokit, portanto não aciona a breaking change identificada. Node24 do action é suportado por ubuntu-latest. Consolidar com os demais bumps e resolver Family Portfolio drift antes do gate final. Contagem: 57/77 decisões finais, 20 pendentes. Próxima PR: #205.

### PR #205 — decisão técnica final
Não mergear. Os bumps sharp/autoprefixer/PostCSS são úteis, mas o lockfile remove o Prisma CLI local: os runtime witnesses baixaram prisma@8.0.0-rc.46 e falharam em `prisma db push`; #195 deve fornecer CLI 5.22.0. Student Dashboard TypeScript também falhou com múltiplos TS7006/TS2339. Artifact audit exato: 25 vulneráveis (2 critical, 10 high, 12 moderate, 1 low); Vercel ERROR. Recriar lockfile junto com #195, manter PostCSS 8.5.35 e rerodar tudo até high/critical zero. Contagem atualizada: 58/80 decisões finais, 22 pendentes. A #206 já está CLOSED/MERGED em `047bccae41c6c46ff9380873f42e143e7cc4a942`; próxima PR não auditada: #207.


## 2026-12-23 — sincronização do inventário e dos registros de continuidade

- **HEAD de entrada desta sincronização:** `6e3529ecc556c73b82e11091cd3f9fce675645e6` — `docs: record PR 205 disposition`, datado de `2026-12-23T06:19:10Z`. É o HEAD do repositório antes deste commit documental, não um SHA de Production.
- **Inventário vivo confirmado pela API do GitHub:** 80 PRs não mergeadas: 65 autorais + 15 Dependabot; 49 abertas (34 autorais + 15 Dependabot) e 31 fechadas sem merge.
- A checklist original de 77 itens foi atualizada com as três PRs posteriores #227–#229. As três permanecem OPEN/PENDING; não foram auditadas nesta sincronização e não receberam decisão presumida.
- **Progresso:** 58/80 PRs têm decisão técnica final registrada; 22/80 permanecem pendentes. A decisão da #205 é não mergear o head atual; preservar os bumps úteis e reconstruir o lockfile em conjunto com #195, com Prisma CLI 5.22.0 e nova validação.
- **Correção da fila:** #206 está CLOSED/MERGED no commit `047bccae41c6c46ff9380873f42e143e7cc4a942`; portanto, a próxima PR não auditada é #207 (head `4a973bf7a4d1c4f67c2a6a9bc3057d006c4f4a6f`).
- #221 permanece OPEN/DRAFT/UNMERGED. Seus documentos de branch não substituem os canônicos; esta atualização é publicada diretamente em `main`.
- A sequência da investigação permanece: revisar cada PR individualmente, comparar diff/ancestry/main/sucessoras, examinar checks no SHA exato e registrar destino fundamentado. Não declarar conclusão até todas as 80 decisões estarem documentadas.
- **Limites preservados:** `PIPELINE_AUTOMATION_FROZEN=true`; nenhuma alteração de código, merge, deploy, migration, Production/Neon write, ingestão, retry, provisionamento ou alteração de dados de aluno foi executada.
- Registros sincronizados neste commit: ponto único, checklist das PRs, Closure Ledger e handoff histórico. O Audit Register D0–D3 permanece em sua trilha própria e não foi alterado por esta atualização.


## 2026-12-23 — análise consolidada da fila e correção do estado de recuperação

### Inventário GitHub e fila atual
- Snapshot de entrada: main em acc5799ad9676ca42fd0fd92477e9b3be1258a94, antes desta atualização documental.
- GitHub retorna 81 PRs não mergeadas (66 autorais + 15 Dependabot): 26 abertas e 55 fechadas sem merge.
- Das 22 pendências da checklist anterior, 13 já têm decisão final documentada e foram fechadas sem merge (#207–#215 e #217–#220). A PR #230 foi aberta depois; portanto restam 10 PRs abertas a resolver: #221–#230.
- Progresso documental: 71/81 decisões finais; 10/81 pendentes. Fechamento sem merge não significa perda de conteúdo; os deltas úteis permanecem mapeados para rework seletivo.

### O que foi recuperado da PR #42 — sem exagerar a conclusão
- Os seis documentos históricos originais estão na main em docs/architecture/provenance/pr-42-2026-09-20/. A comparação por blob SHA com a branch #223 confirmou conteúdo idêntico para os seis arquivos. Não é necessário copiá-los novamente dos caminhos antigos da #221.
- A recuperação funcional NÃO está completa. O componente atual da main (components/dashboard/young-learner-journey-dashboard.tsx, blob 387481e47632439c4af9b815c514b501d29f39ff) ainda contém a barra fixa w-[58%] e a seção NOW IT’S YOUR TURN. A rota familiar atual (app/journey/gustavo-5-lessons-7q4m9/page.tsx, blob 130e4d0199a495adcf3f5d09f88c53cb2b78d721) carrega perfil/configuração estáticos e exige apenas sessão autenticada. A afirmação anterior de que a jornada compartilhada estava integralmente neutralizada na main estava incorreta.
- #217 foi fechada sem merge: remove 58% e CTA, mas ainda deixa o prompt de autoavaliação visível na família. #218 foi fechada sem merge: contém resolveJourneyAccess baseado em relação persistida, mas usa perfil estático e não tem testes dinâmicos de rota/sessão. #227 traz componente data-driven/familyMode, mas usa getStudentDashboardState(session.user), que resolve perfil por email/Firestore/repository e não comprova a relação persistida. A solução correta combina os deltas e retorna projeção autorizada por studentId, ocultando conteúdo learner-only em familyMode.
- #223 contém código de recuperação ainda ausente da main (CEFR formal-assessment, ObservationDebt, self-correction e partes do pipeline não-lossy), além de artefatos de corpus Cláudio. A branch tem 43 commits ahead / 175 behind; quatro workflows passaram no head, mas o audit registra 38 findings (15 high, 2 critical, 20 moderate, 1 low) e o Preview não foi validado. Não mergear o head antigo em bloco.
- Os artefatos Cláudio na #223 representam recuperação parcial: fonte bruta de 17/08 recuperada/reprocessada como candidate; conteúdo bruto de 02/03 não recuperado e conteúdo bruto de 13/07 não recuperado. A projeção segue PENDING_TEACHER_AUTHORITY; não promover nem alterar estado canônico.
- Eduarda e Louise não tiveram JSON sobrescrito. Preservar sete attendances/seven reports de Eduarda, o B1/B2 e os quatro lesson IDs de Louise; a equivalência de trackers/objetivos por lessonId ainda precisa de prova. Os 15 critérios Golden Witness não estão todos cobertos; #229 é apenas a primeira fatia de segurança.

### Prioridade e limites
- #222: rebase e revalidar o freeze das rotas manuais antes de qualquer execução.
- #230: 3/3 workflows SUCCESS no head 3105b341688821e014526b21be19afeb7708aa43; Vercel Preview rate-limited. A PR remove Firebase Admin/Firestore do dashboard runtime e preserva o script de manutenção e a dependência; ainda precisa de integração com relação persistida nas rotas familiares.
- #221 e #228 são documentais e devem ser portadas seletivamente. #221 está 175 ahead / 175 behind e contém duplicatas dos documentos de proveniência já na main.
- #224–#226 devem ser consolidadas com #223: #225 tem três arquivos G2 com blobs idênticos; #226 compartilha dois módulos de domínio, mas seu self-test não contém as três assertions CEFR adicionais da #223; #224 compartilha o Teacher Intelligence self-test, mas seus prompts diferem.
- #229 está 13 ahead / 45 behind e não tem Actions no SHA atual; Codex review sem findings e self-test local não equivalem a runtime proof.
- As 33 branches sem PR correspondente ainda não foram comparadas semanticamente contra main/entre si. A cobertura 77/77 de manifestos é apenas inventário de caminhos, não auditoria semântica de 77 patches. As 18 frentes históricas continuam em reconciliação.
- Nenhuma alteração de código, merge, deploy, migration, Production/Neon write, learner-data write, retry, ingestão ou mudança do freeze foi feita nesta análise. PIPELINE_AUTOMATION_FROZEN=true permanece.


### Correção de contagem e estados — read-back GitHub is:pr — 2026-12-23
- Filtro de Pull Requests (excluindo Issues) confirma 26 OPEN e 55 CLOSED/UNMERGED = 81 PRs não mergeadas.
- Os 81 números de PR da lista nominal coincidem exatamente com o conjunto retornado pelo GitHub; nenhum ID ausente ou extra.
- Onze estados da checklist foram corrigidos para CLOSED: #193, #194 e #197–#205. As decisões técnicas desses itens já estavam registradas; apenas o estado GitHub estava desatualizado.
- A fila de disposição ainda pendente permanece #221–#230 (10 PRs); 71/81 têm decisão final.
- A #230 foi validada 3/3 no head 3105b341688821e014526b21be19afeb7708aa43. Depois da sincronização documental da main, a branch ficou 15 ahead / 2 behind; precisa sincronizar e repetir os checks no head final antes de qualquer merge.


## Atualização de retomada — 26/12/2026 — PR #42

A recuperação seletiva da apresentação compartilhada foi aberta como PR draft [#231](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/231), branch `recovery/pr42-journey-presentation-neutrality-2026-12-26`, derivada da `main`. Corrige a saudação para usar `JourneyPresentationConfig.learnerName`, remove a barra fixa de 58% sem base canônica e amplia o self-test. A PR histórica #42 continua fechada, sem merge; nenhum conteúdo antigo foi reintegrado em bloco.

Read-back dos dois arquivos no branch: PASS. Execução de Node self-test, TypeScript, build, segunda configuração de renderização e auditoria de autorização familiar: PENDENTE. #231 permanece draft; não mergear antes dessas verificações. Sem alterações em dados de alunos, migrations, Production, deploy ou freeze operacional. Detalhes e evidências: `docs/architecture/PR42_RECOVERY_MATRIX_2026-12-23.md`, seção 8.


---

## 2026-12-26 — PONTO ÚNICO ATUALIZADO / RECUPERAÇÃO SEM PERDA DAS 82 PRs

**Esta é a atualização operacional vigente e prevalece sobre fotografias de inventário anteriores.** As seções datadas anteriores permanecem preservadas como histórico; não reescrever contagens antigas.

### Estado vivo confirmado no GitHub
- `main` consultada nesta atualização: `dd6f47761cef904dd4c804a4f3327f4b4881e837` (baseline antes dos commits documentais desta entrega).
- GitHub PR API: 155 PRs totais; 73 merged; **82 sem merge = 24 OPEN + 58 CLOSED/UNMERGED**.
- A lista nominal de todas as 82 PRs e o destino de preservação/ação de cada uma estão em `docs/operations/PRIME_PR_RECOVERY_EXECUTION_CHECKLIST_2026-12-26.md`.
- As PRs #231, #232 e #233 estão incluídas na fila viva; #175, #206 e #222 aparecem como merged e não contam mais como não mergeadas.
- O caminho histórico `PRIME_77_UNMERGED_PR_REVIEW_CHECKLIST_2026-12-23.md` permanece preservado com seus dados de 23/12. Seu apêndice 26/12 aponta para o checklist vivo, sem reescrever a fotografia anterior.

### Baseline de segurança — read-back de código, sem execução
Na main SHA `dd6f47761cef904dd4c804a4f3327f4b4881e837` foi confirmado:
- `lib/pipeline-freeze.ts`: `PIPELINE_AUTOMATION_FROZEN = true`.
- Admin Machine POST, retry POST, Server Action manual e admin process-drive verificam o freeze antes da execução/aquisição de fonte e ficam bloqueados.
- Drive webhook: ACK autenticado 204 enquanto frozen, sem executar reconciliação ou criar evento durável.
- Drive cron: HTTP 503 enquanto frozen.
- Pipeline ingest: HTTP 503 antes de parse/runner.
- `vercel.json`: cron agendado para Meet attendance; não agenda Drive transcript reconciliation.

**Natureza desta prova:** leitura direta do código e configuração no SHA indicado. Nenhuma rota foi invocada, nenhuma fonte foi adquirida/processada e nenhum runtime witness foi executado. Isto não fecha Gates A/B/C nem autoriza qualquer trigger.

### Nova matriz única de execução
- Criado `docs/operations/PRIME_PR_RECOVERY_EXECUTION_CHECKLIST_2026-12-26.md` com 82 PRs individualmente mapeadas, 11 lanes REC-00–REC-11, crosswalk das 18 frentes históricas, no-loss invariants, protocolo por delta, dependências, validação e critério de encerramento.
- A matriz preserva explicitamente os deltas de #176 não absorvidos pelo freeze #222; #193 one-shot; #195 toolchain; #196 privacy; #200–#204 workflow batch; #223–#226 recovery pedagógica; #230 dashboard availability; #231 presentation neutrality; #232 source archival protection; #233 freeze correction.
- Nenhuma PR fechada foi tratada como conteúdo descartável. `PRESERVED_NOT_INTEGRATED` significa preservado e ainda pendente, não concluído.
- A primeira ação de execução após esta entrega é REC-01: isolar a correção da contagem de Class Reports published derivada da #176, sem reaplicar os guards da #222.

### Controle e precedência documental sincronizados
- Checklist de execução: `PRIME_PR_RECOVERY_EXECUTION_CHECKLIST_2026-12-26.md`.
- Closure Ledger: novo controle `REC-82-2026-12-26`, com baseline, estados de cada lane, blockers e critérios de fechamento.
- Audit Register: crosswalk das 18 frentes históricas para REC-00–REC-11; D1–D3 não foram declaradas concluídas.
- Documentation Index: checklist nova registrada; ordem de precedência preservada.
- Checklist histórica 77/81: apêndice de contagem e link para a fila viva; histórico não foi reescrito.
- Handoff de 05/11: relido como documento histórico; não alterado e não convertido em ponto de retorno concorrente.
- Este ponto único foi atualizado por último, mantendo-se como única porta de entrada.

### Estado real da entrega e limites
- [x] Inventário GitHub 155/73/82 e estados 24/58 reconciliados.
- [x] 82 IDs associados a destino/ação no checklist.
- [x] Baseline read-only de freeze e rotas principais verificado na main.
- [x] Checklist nova, Index, Audit Register, Closure Ledger e checklist histórica atualizados.
- [ ] REC-01 a REC-11 implementados — ainda não iniciados.
- [ ] CI/Preview no SHA final de cada recuperação — não executados nesta entrega.
- [ ] Production, Neon, Drive, ingestão, retry ou runtime witness — não executados.
- [ ] Merges/deploys/migrations/Production writes/learner-data writes — não executados.

**Guardrails:** `PIPELINE_AUTOMATION_FROZEN=true` permanece. Não abrir PR nova durante a fase de reconciliação das 82 sem aprovação específica. Não executar migration/DDL/SQL write, OAuth change, data mutation, real learner source processing, archival, Teacher Authority, deployment, merge ou unfreeze por inferência. Issue #112 e Gates A/B/C continuam como gate operacional independente.

**Próxima ação:** REC-01 no checklist mestre.  
**Registro de closure:** `PRIME_EXECUTION_CLOSURE_LEDGER.md`.  
**Fila documental:** `PRIME_DOCUMENTATION_AUDIT_REGISTER_2026-12-21.md`.  
**Status atual deve ser recuperado deste ponto único e do checklist mestre, não do handoff histórico ou de snapshots de 23/12.**


---

## 2026-12-26 — COMPLEMENTO DE EVIDÊNCIA / CHECKS #231–#233 E REC-00B

Este complemento é posterior à atualização REC-82 acima e prevalece apenas sobre os campos de evidência que atualiza.

### PRs #231–#233 — checks exatos atuais
Read-back dos `check-runs` vinculados aos HEADs atuais consultados:
- **#231** — `117c8359d5e32c86c0b5e199dd523231cef68e1e`: 4/4 SUCCESS (Golden Runtime Witness, Coordination Runtime Witness, Student Dashboard Contract, Vercel Preview Comments). Ainda sem review humano; não comprova autorização dinâmica de guardião/aluno por relação persistida nem renderização/teste com segunda configuração.
- **#232** — `e3448c065cb9cf5387826f8b7ef915b7688bb49c`: 4/4 SUCCESS (Coordination Runtime Witness, Student Dashboard Contract, Golden Runtime Witness, Vercel Preview Comments). Sem review humano e sem teste focado de regressão para a condição 2xx sem Transcript/PipelineRun durável. Não é prova de execução Production.
- **#233** — `c544adb4535b300b882e38c718fd5112bb0c42cc`: 4/4 SUCCESS (Student Dashboard Contract, Coordination Runtime Witness, Golden Runtime Witness, Vercel Preview Comments). Sem review humano; é mudança documental. Checks anteriores QUEUED/PENDING para esse SHA foram supersedidos pelos resultados SUCCESS acima.
- As três PRs permanecem OPEN/DRAFT/UNMERGED. A mudança de HEAD exige novo conjunto de checks no novo SHA; não reutilizar sucesso de SHA anterior.

### Issue #112 e autorização operacional
- Issue #112 foi relida em 26/12 e continua **OPEN**.
- Gates A/B/C permanecem **BLOCKED / NOT STARTED**.
- Production deployment/alias/runtime e Neon private project/schema read permanecem **NOT VERIFIED** no checkpoint de acesso atual.
- Não há autorização para Production trigger, migration, DB/learner/attendance write, OAuth reauthorization, deployment, merge/release ou unfreeze sem autorização explícita específica e gates/evidências.

### REC-00B — proteção de branch
- Checkpoint de segurança na Issue #112: repository rulesets GET retornou `[]`; branch protection GET retornou HTTP 403 para a integração. Logo, o estado de proteção efetiva da `main` é **NOT VERIFIED**.
- Ação requerida do proprietário no GitHub: PR-only/direct push block, pelo menos uma aprovação, dismiss de stale approvals, resolução obrigatória de conversas, bloqueio de force-push e branch deletion, aplicado também a administradores; sem bypass não autorizado.
- Depois da configuração, reler rulesets e branch protection com acesso autorizado e testar que direct update é rejeitado. Não escolher required-check contexts sem antes reler os nomes exatos dos checks.
- Esta ação externa não foi executada. Não declarar branch protection ativa.

### Sequência a partir deste complemento
1. O proprietário fecha REC-00B (proteção branch) e mantém Issue #112 como gate, sem executar Machine.
2. REC-01: isolar a correção de contagem publicada da #176, sem reaplicar os guards da #222.
3. Prosseguir REC-02–REC-11 na ordem do checklist mestre, registrando destino e prova por delta.
4. Não criar PR nova enquanto a fase de reconciliação das 82 PRs estiver em curso, salvo aprovação explícita posterior.

**Main imediatamente antes deste último commit documental do ponto único:** `91352c165f5ede50a1c1bd643922e94163f3a943`. O SHA final da `main` é confirmado pelo read-back GitHub posterior a este commit. A comparação do intervalo desde o baseline `dd6f477...` mostrou somente seis arquivos de documentação alterados; nenhum código de aplicação, PR merge, deploy ou Production proof foi incluído.


---

## 2026-12-26 — REC-01 executada / PR #234 em validação

Este checkpoint posterior ao REC-82 registra a execução real da primeira lane. Ele não reescreve os snapshots históricos nem altera a interpretação dos registros anteriores.

### Read-back live
- `main` live: `f2c27914483a24a5f797162be5b602b3832a48a1` (`docs(ops): clarify final REC-82 main readback reference`). O baseline histórico `dd6f477...` permanece somente nas seções datadas que o registraram.
- REC-00: baseline de freeze confirmado anteriormente em modo read-only; `PIPELINE_AUTOMATION_FROZEN=true` permanece. Nenhuma rota, fonte real, banco, Neon, Production ou trigger foi invocado.
- REC-01: origem #176; guards da #222 não foram reaplicados.

### Execução e destino
- Branch: `recovery/rec-01-published-count-f2c2791`.
- Commit: `69c672b5de0c135ec1323ccf588899cd3a2d9d99`.
- PR: [#234](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/234), OPEN / DRAFT / UNMERGED, base `main`.
- Código: `lib/admin-dashboard.ts` calcula o valor publicado somente a partir de `ClassReportProjection` com `documentStatus: 'published'`; o snapshot `canonicalReportCount` não pode inflar o resultado; erro de banco retorna `publishedReportCount: undefined`.
- Teste: `scripts/admin-dashboard-published-count-self-test.mjs`; self-test focado e `npm run admin-dashboard:published-count:self-test` PASS; `git diff --check` PASS.

### Limites de prova e decisão
- TypeScript e build locais: PENDENTES por ausência de `node_modules`.
- Checks remotos da #234: inicialmente QUEUED/PENDING para coordination-runtime-witness, read-only production dependency audit, golden-runtime-witness e Student Dashboard Contract; Vercel Preview Comments SUCCESS. Reconsulta exata ainda obrigatória.
- Revisão humana e read-back do dashboard/admin: PENDENTES.
- **Estado oficial:** `REC-01 = IMPLEMENTED / CI_PENDING`; não `CLOSED`, não `MERGED`, não `CI_VERIFIED` e não `RUNTIME_VERIFIED`.

### Registro operacional único
- Closure Ledger atualizado com a origem, base, destino, evidências, blockers e próxima ação.
- Checklist canônica atualizada para REC-00 read-back executado e REC-01 `IMPLEMENTED / CI_PENDING`.
- `PRIME_AGENT_HANDOFF_2026-11-05.md` permanece preservado como handoff histórico e não é alterado, para não criar uma segunda autoridade corrente; esta decisão está registrada aqui e no Ledger.

**Próxima ação única:** reler os checks exatos da PR #234; somente após validação suficiente, registrar a decisão de avançar ou o bloqueio explícito antes de REC-02. Não fazer merge automático.


### 2026-12-26 — read-back exato pós-sincronização da PR #234

- HEAD atual da PR #234: `83a9689acc0d4a598c239499990dcc9d724b4f52` (commit `docs(ops): record REC-01 execution checkpoint`), branch `recovery/rec-01-published-count-f2c2791`.
- Estado GitHub: OPEN / DRAFT / UNMERGED; base `main`.
- Checks no SHA exato: `coordination-runtime-witness` QUEUED; `Read-only production dependency audit` QUEUED; `golden-runtime-witness` QUEUED; `Student Dashboard Contract` QUEUED; `Vercel Preview Comments` SUCCESS; `Vercel` PENDING (`Vercel is deploying your app`).
- Decisão: REC-01 permanece `IMPLEMENTED / CI_PENDING`. O único SUCCESS não é suficiente para declarar CI, Preview, runtime ou fechamento; não iniciar REC-02 e não fazer merge.


### 2026-12-26 — validação local da REC-01 após reprodução do lockfile

- `npm ci --ignore-scripts`: concluído; 591 pacotes adicionados. O audit local reportou 38 vulnerabilidades (1 low, 20 moderate, 15 high, 2 critical); esse resultado é evidência local e não substitui o artifact do workflow remoto.
- `npm run admin-dashboard:published-count:self-test`: PASS (`admin dashboard published-count contract: PASS`).
- `npx tsc --noEmit`: FAIL por drift de toolchain/base, incluindo `@prisma/client` sem export de `Prisma`/`PrismaClient` no estado gerado e múltiplos `implicit any`; `lib/admin-dashboard.ts` aparece entre os diagnósticos por tipos derivados indisponíveis, não por falha do assertion focado da REC-01.
- `npx next build`: FAIL na checagem de tipos após compilação inicial; primeiro erro reportado em `app/dashboard/admin/intelligence/actions/page.tsx:14` (`item` implicitamente `any`). O wrapper `npm run build` não foi executado porque regeneraria artefatos além do escopo desta lane.
- Nenhuma alteração versionada foi produzida pela validação; o artefato temporário `tsconfig.tsbuildinfo` foi removido.
- Decisão: REC-01 permanece `IMPLEMENTED / CI_PENDING`; o drift de Prisma/TypeScript é blocker de validação e deve ser tratado ordenadamente em REC-02, não por correção oportunista dentro da lane de contagem.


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
- **Decisão operacional:** [SUPERSEDED BY 2026-12-26 RECONCILIATION] Este status é histórico e não representa o estado corrente. A PR #234 foi merged; REC-01 está CLOSED. REC-02 pode prosseguir conforme checklist.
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
- **PR #236:** [fix(deps): recover Lot H and Firebase Admin security remediation for REC-02](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/236), MERGED em 26/12/2026 às 20:19:30Z; merge commit `938fb17ec2be25fc769d9dcf206670abb4df7f90`.
- **REC-02:** `MERGED / CI_VERIFIED`; integração confirmada na `main`. Não confundir merge com deploy Production ou runtime verification.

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
- O merge da PR #236 ocorreu. Nenhum deploy Production, Production write, Neon write, migration de Production, alteração de dados de aluno, trigger, retry, ingestão ou alteração de `PIPELINE_AUTOMATION_FROZEN` foi executado.
- As migrations citadas pertencem exclusivamente ao Golden Runtime Witness em banco descartável; não houve ação no banco de produção.
- **Próximo passo (snapshot histórico superado):** REC-03 foi concluída — decisão pedagógica explícita concedida, regeneração mergeada na PR #238 e REC-03 `CLOSED` (ver seção final). A remoção Firebase é trilha arquitetural separada.

## 2026-12-26 — REC-03 EXECUTADA / REGENERAÇÃO FAMILY EDITION (PR #238)

- **Decisão aplicada:** regeneração executada sob a decisão pedagógica explícita do proprietário registrada acima ("DECISÃO PEDAGÓGICA EXPLÍCITA DO PROPRIETÁRIO / REC-03 LIBERADA PARA REGENERAÇÃO"). Sem aguardar família; sem sobrescrever fonte de aluno.
- **Comando:** `node scripts/generate-family-portfolios.mjs` → "Generated 9 supervised family portfolio editions." Apenas 1 arquivo alterado: `docs/student-portfolios/family-edition/gustavo-drummond-de-andrade-salgado-family-edition.md` (22 insertions, 23 deletions). Fonte: `data/students/carolvdrummond-gmail-com.firestore.json` (6 class reports teacher-validated, 18 Aug–29 Sep). Conteúdo atualizado: resumo, strengths, learning patterns, prioridades, progress tracker, teacher insight da Aula 6 e next action "School-English Revision + One New Past Story".
- **PR:** [#238](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/238) — `content(family-edition): REC-03 regeneration under explicit pedagogical approval`; branch `recovery/rec-03-family-edition-regeneration-2026-12-26`; head `10f770bfa0d29bd69cf09a63c21f28555789ddd4`; OPEN / MERGEABLE **neste snapshot**; **merge executado posteriormente** (PR #238 merged, ver seção REC-03 CLOSED).
- **Gates locais no head exato:** supervision self-test PASS; `student-dashboard:self-test` PASS; `canonical:validate:strict` PASS (0 errors, 2 warnings pré-existentes de Rafael, sem relação com esta lane).
- **CI no SHA exato `10f770b`:** Student Family Portfolio Supervision PASS (inclui drift gate `git diff --exit-code` sobre a saída regenerada e commitada); Student Dashboard Contract PASS; coordination-runtime-witness PASS; golden-runtime-witness PASS. `Vercel` FAIL apenas por rate-limit de plataforma ("Deployment rate limited — retry in 24 hours"); nenhum Preview validado, sem falha de código.
- **Estado correto neste snapshot:** REC-03 `REGENERATED / CI_VERIFIED / MERGE_PENDING` — **superado** pela seção REC-03 CLOSED (merge + read-back na main concluídos).
- **Limites preservados:** nenhuma escrita em Production/Neon, migration, trigger, retry, ingestão, alteração de fonte de aluno ou de `PIPELINE_AUTOMATION_FROZEN=true`. Drift gate não foi suprimido nem alterado.
- **Próxima ação neste snapshot:** merge da PR #238 após decisão explícita — **concluída** (ver seção REC-03 CLOSED).


## 2026-12-26 — REC-03 MERGED / POST-MERGE READ-BACK (20:53:37Z)

- GitHub API confirmou PR #238: state=closed, merged=true, merged_at=2026-12-26T20:53:37Z; merge commit 3d80298114da9bfde06616ae1fd839d49bd51634.
- HEAD da main lido após o merge: 3d80298114da9bfde06616ae1fd839d49bd51634. Compare da base 5986d635d970f633a6265c6240033816ca5d637b até o merge: 9 commits; arquivos alterados incluem os três registros canônicos e somente a Family Edition de Gustavo.
- Read-back da Family Edition: arquivo na main tem o mesmo blob SHA 90e46412ad4b18c91e68c376593fea303fb413a5 que o arquivo no head da PR #238; conteúdo idêntico confirmado.
- CI no head exato da PR #238 (10f770bfa0d29bd69cf09a63c21f28555789ddd4): Student Dashboard Contract, Golden Runtime Witness, Coordination Runtime Witness e Student Family Portfolio Supervision = SUCCESS.
- Workflows no merge commit / push: Dependency Audit Report = SUCCESS; Student Family Portfolio Supervision = SUCCESS; Student Dashboard Contract ainda IN_PROGRESS na consulta. Não declarar o último como sucesso até novo read-back. — **superado** pela seção REC-03 CLOSED abaixo (Student Dashboard Contract no push = SUCCESS, re-verificado via API em 26/12/2026).
- Vercel: o check da PR registrou rate-limit de plataforma; nenhum Preview foi validado nesta verificação.
- Estado REC-03: MERGED / CI_VERIFIED quanto à integração e aos quatro workflows do head da PR. A verificação pós-merge do Student Dashboard Contract permanece pendente até o run de push concluir. — **superado** pela seção REC-03 CLOSED abaixo. Nenhuma alteração em fonte de aluno, Production/Neon, migration, trigger, retry, ingestão ou PIPELINE_AUTOMATION_FROZEN=true.
- FB-01 / PR #230: continua OPEN / DRAFT / UNMERGED; head d813f502e5a45e5578fee08051a5059d7016126c, base registrada 5986d635d970f633a6265c6240033816ca5d637b, GitHub mergeable=false. A main avançou com REC-03; a comparação confirma que a diferença em relação ao head #230 está restrita aos 9 arquivos de código da #230 (sem alteração concorrente nesses caminhos), mas a branch precisa ser sincronizada com a nova base antes de qualquer merge. Preservar a PR existente; não criar outra.
- Proteção da main: leitura atual do endpoint de branch retornou protected=false e protection.enabled=false. Isso é evidência atual de ausência de branch protection no endpoint consultado; não alterar configuração administrativa sem autorização.
- Próxima execução: (1) confirmar conclusão do Student Dashboard Contract no push 52007182190; (2) retomar FB-01, sincronizando a branch #230 com main e reexecutando os três gates no novo SHA; (3) Preview/revisão funcional ainda depende de acesso Vercel. Não mergear #230 sem decisão explícita.

## 2026-12-26 — REC-03 CLOSED / PR #238 MERGED + READ-BACK NA MAIN

- **Merge:** PR #238 merged em 26/12/2026 às 20:53:37Z (decisão explícita do proprietário nesta sessão); merge commit `3d80298114da9bfde06616ae1fd839d49bd51634` na `main`. Head validado `10f770bfa0d29bd69cf09a63c21f28555789ddd4` é ancestral da `main`.
- **Read-back na `main`:** blob de `docs/student-portfolios/family-edition/gustavo-drummond-de-andrade-salgado-family-edition.md` idêntico ao da PR (`90e46412ad4b18c91e68c376593fea303fb413a5`); conteúdo regenerado presente (next action "School-English Revision + One New Past Story"); regeneração local sobre a `main` com `git diff --exit-code` = **drift zero**; supervision self-test PASS.
- **Workflows de push no merge commit:** Student Dashboard Contract, Dependency Audit Report e pages build SUCCESS. `Vercel` permanece FAIL apenas por rate-limit de plataforma ("Deployment rate limited — retry in 24 hours"); nenhum Preview/Production deployment é declarado por esta entrega.
- **Estado:** REC-03 `CLOSED` quanto à regeneração da Family Edition (aprovação pedagógica explícita + regeneração + CI no SHA exato + merge + read-back/drift zero na main). As atualizações GitHub Actions #200–#204 permanecem trilha separada, não executada por esta entrega.
- **Limites preservados:** nenhuma escrita em Production/Neon, migration, trigger, retry, ingestão, alteração de fonte de aluno ou de `PIPELINE_AUTOMATION_FROZEN=true`. Drift gate preservado.


## 2026-12-26 — FB-01 / PR #230 FINAL BASE SYNC APÓS REC-03

- PR #230 foi mantida na branch existente, sem PR duplicada. Head anterior d813f502e5a45e5578fee08051a5059d7016126c preservado em archive/pr-230-pre-rec03-main-sync-2026-12-26.
- Base usada: main@306a1e19e676aeb5ce69ab700c374ac9cee56963, já contendo o merge #238 e a documentação pós-merge. Novo head: a114fdb8107302bd229b3b081a415965ea6dcf62.
- Compare base→head: 9 commits e exatamente 9 arquivos funcionais da FB-01; nenhum arquivo adicional. Read-back dos 9 caminhos confirmou conteúdo idêntico ao candidato aplicado; lib/firebase-admin.ts ausente no novo head. O dashboard mantém snapshots estáticos versionados e usa Prisma/Neon para projeção; não há import/runtime Firestore no caminho de leitura.
- PR #230: OPEN / DRAFT / UNMERGED; GitHub mergeable=true. Checks no SHA exato a114fdb: Coordination Runtime Witness SUCCESS, Golden Runtime Witness SUCCESS e Student Dashboard Contract SUCCESS (runs 52007605364, 52007605322, 52007605298).
- PR body atualizado com base/head, arquivos preservados, escopo, checks e limites de segurança.
- Vercel Preview continua UNVERIFIED: deployment lookup retornou 403 no escopo contato-6706. Novo link de consentimento foi emitido; aguarda aprovação do proprietário. Não há Preview nem Production deployment reivindicado.
- Proteção da main: endpoint atual retornou protected=false / protection.enabled=false. Nenhuma alteração administrativa foi feita.
- Próxima ação: proprietário aprovar o consentimento Vercel; depois consultar Preview, revisar comportamento funcional de status/identidade e decidir separadamente sobre merge. PR #230 permanece draft. Não remover firebase-admin@14.7.0 nem scripts/upsert-student-firestore.mjs; aposentadoria integral segue lane separada.
- Segurança: nenhum merge, deploy, Production/Neon write, migration, alteração de dados de aluno, credenciais Firebase, trigger, retry, ingestão ou unfreeze. PIPELINE_AUTOMATION_FROZEN=true permanece.

## 2026-12-26 — ENTREGA DESTA SESSÃO (MANUS) / DECISÃO PEDAGÓGICA + REC-03 + LIMPEZA + VARREDURA

Registro formal da entrega executada por esta sessão de agente, conforme a regra do ponto único (toda entrega é registrada aqui). Nenhum item abaixo altera código de produto, fonte de aluno, banco ou automação; `PIPELINE_AUTOMATION_FROZEN=true` permanece intacto em todos os passos.

1. **Decisão pedagógica explícita registrada** — decisão do proprietário em 26/12/2026 ("Está aprovada… já está aqui aprovada. Registra.") registrada na seção "DECISÃO PEDAGÓGICA EXPLÍCITA DO PROPRIETÁRIO / REC-03 LIBERADA PARA REGENERAÇÃO" (commits `a6f0d58`, `efd4437`, `3e2aac2`). Efeito: `FAMILY_EDITION_REVIEW_REQUIRED` superado; regeneração autorizada sem aguardar família.
2. **REC-03 regenerada e mergeada** — `node scripts/generate-family-portfolios.mjs` (9 edições; 1 arquivo alterado: Gustavo, 22+/23-); PR #238 merged em 26/12/2026 às 20:53:37Z, merge commit `3d80298114da9bfde06616ae1fd839d49bd51634`; CI verde no SHA `10f770b` (4 workflows, drift gate incluído); read-back na `main` com blob idêntico (`90e46412...`), drift zero e supervision PASS; workflows de push no merge commit SUCCESS. REC-03 `CLOSED` (ver seções REC-03 EXECUTADA / MERGED / CLOSED acima). Vercel FAIL apenas por rate-limit de plataforma, sem Preview/Production declarado.
3. **Limpeza do snapshot do topo** — removida a frase residual "merge pendente de decisão explícita" do bullet REC-03 (commit `95c1e5d`); bullet coerente com `CLOSED`; linha 12 (Node/Vercel UNVERIFIED) intacta.
4. **Varredura completa REC-03** — grep recursivo em todo o repositório: 37 menções em 4 arquivos + estados derivados. Correções aplicadas **somente em posições de estado corrente** (snapshot do topo, bullet de próxima ação, cabeçalho do checklist, itens abertos do checklist e linha de resumo do ledger); históricos datados preservados com marcador "snapshot histórico superado". Commit `056a3a8`; recontagem remota: `REGENERATION_PENDING` = 0 no checklist e `merge pendente` = 0 no snapshot (linhas 1–15).
5. **FB-01 / PR #230** — rebase/reconciliação e remoção do runtime Firebase do dashboard já haviam sido executados por sessão paralela/anterior (ver seção FB-01 FINAL BASE SYNC acima); esta sessão verificou o estado (gates verdes no SHA exato, Preview Vercel bloqueado por 403/rate-limit) e **não duplicou** a implementação nem mergeou a PR.
6. **Limites respeitados:** nenhum Production/Neon write, migration, trigger, retry, ingestão, alteração de fonte de aluno, supressão do drift gate ou unfreeze. Actions #200–#204 permanecem trilha separada não executada; aposentadoria integral do SDK Firebase segue lane separada.
7. **Incerteza declarada:** a varredura cobriu o conteúdo versionado da `main` no HEAD `056a3a8`; branches não mergeadas, issues e comentários do GitHub ficaram fora do escopo.

## 2026-12-26 — VERIFICAÇÃO DE INTEGRIDADE REC-03 (MANUS)

- **Método:** grep recursivo em todo o repositório (HEAD `dc59aea`) por `REC-03` (47 menções em 4 arquivos), estados derivados (`FAMILY_EDITION_REVIEW_REQUIRED`, `REGENERATION_PENDING`, `MERGE_PENDING`, `PEDAGOGICAL_APPROVAL_GRANTED`), frases de pendência e itens abertos `[ ]` de REC-03/PR #238; classificação ocorrência a ocorrência entre posição corrente e snapshot histórico datado.
- **Resíduos em posição corrente encontrados e corrigidos:** seção REC-03 do checklist (estado/dependências, decisão aplicada, execução restante e critério de saída, que ainda exigiam decisão humana e aprovação antes de regenerar), item aberto "Merge da PR #238" no checklist e itens pós-merge do Student Dashboard Contract/atualização documental; marcadores "superado" acrescentados a snapshots datados do ponto único e do ledger que ainda liam IN_PROGRESS/pendente sem remissão.
- **Confirmado sem resíduo após a correção:** `REGENERATION_PENDING` = 0 como estado (ocorrências restantes apenas autorreferentes, nas próprias afirmações de contagem); `FAMILY_EDITION_REVIEW_REQUIRED` somente em contextos "superado"; itens abertos de REC-03/PR #238 = 0; `MERGE_PENDING` remanescente refere-se à REC-01 ou a snapshots marcados como superados. Históricos datados preservados (não reescritos como se correntes fossem).
- **Evidência externa re-verificada:** PR #238 `merged=true` em 2026-12-26T20:53:37Z, merge commit `3d80298...`; check-runs do merge commit incluem Student Dashboard Contract, Student Family Portfolio Supervision e Dependency Audit `completed/success`.
- **Limites:** nenhuma escrita Production/Neon, migration, trigger, retry, ingestão, alteração de fonte de aluno ou unfreeze; `PIPELINE_AUTOMATION_FROZEN=true` intacto; linha 12 (Node/Vercel UNVERIFIED) intacta. Actions #200–#204 e FB-01/PR #230 inalteradas por esta verificação.
- **Incerteza declarada:** escopo = conteúdo versionado da `main` no HEAD `dc59aea`; branches não mergeadas, issues e comentários do GitHub fora do escopo.

## 2026-12-26 — FB-01 / PR #230 SYNC DE BASE PÓS-REC-03 (EXECUÇÃO MANUS, PASSOS 1–3)

- **Passo 1 — re-leitura:** PR #230 `OPEN / DRAFT / UNMERGED`; head anterior `a114fdb8107302bd229b3b081a415965ea6dcf62` sobre base `306a1e19e676aeb5ce69ab700c374ac9cee56963`, `mergeable=true`, 7 commits atrás da `main`, todos documentais e sem sobreposição com os 9 arquivos FB-01. Checks no head anterior: 3/3 SUCCESS.
- **Passo 2 — sync de base:** head anterior preservado em `archive/pr-230-pre-integrity-sync-2026-12-26`; os 9 arquivos foram reaplicados sobre a `main` atual `88110870abc1acace5168817ef879bc2b649b679` com read-back byte a byte (8 blobs idênticos; `lib/firebase-admin.ts` removido). Novo head: `42136364467b2d9b0320d5677a51e712302e0716`, aplicado à branch existente via force-with-lease, sem PR duplicada. `firebase-admin@14.7.0` e `scripts/upsert-student-firestore.mjs` preservados.
- **Passo 3 — gates no SHA exato:** Student Dashboard Contract, Coordination Runtime Witness e Golden Runtime Witness = SUCCESS no head `4213636`; Vercel Preview Comments SUCCESS (comentário de preview, sem deployment validado). PR: `mergeable=true` / `clean`, `changed_files=9`; compare `main...head` = ahead 1, behind 0, exatamente os 9 arquivos FB-01.
- **Não executado:** merge (aguarda Preview/revisão funcional e decisão explícita separada do proprietário); nenhum deploy, Production/Neon write, migration, trigger, retry, ingestão ou unfreeze. `PIPELINE_AUTOMATION_FROZEN=true` intacto. Preview Vercel segue UNVERIFIED (403/rate-limit no escopo `contato-6706`; consentimento aguarda aprovação).
- **Incerteza declarada:** estado lido via API em 26/12/2026; se a `main` avançar, re-confirmar mergeability e, se o head mudar, reexecutar os gates no novo SHA.

## 2026-12-26 — FB-01 / PR #230 MERGEADA / PREVIEW + REVISÃO FUNCIONAL + READ-BACK (PASSOS 4–5)

- **Passo 4 — Preview e revisão funcional:** deployment Vercel `8872812782` (environment `Preview`, SHA `42136364467b2d9b0320d5677a51e712302e0716`, criado em 2026-12-27T01:43:18Z) com status `success` ("Deployment has completed"); URL de preview protegida por SSO da Vercel (302 para `vercel.com/sso-api`), sem acesso anônimo — a inspeção visual autenticada não foi executada. Revisão funcional do conteúdo no head exato: `lib/student-data.ts` sem imports Firebase/Firestore (usa snapshots do repositório + Prisma/Neon e `buildLearningDataStatus`); `lib/student-data-status.ts` distingue `current`/`historical`/`unavailable` com motivos explícitos; `DataAvailabilityNotice` avisa o aluno quando o dado não é corrente; rota legada retorna HTTP 410 `FIRESTORE_RUNTIME_FROZEN`; self-test de disponibilidade cobre os 4 cenários. Gates no SHA exato: Student Dashboard Contract, Coordination Runtime Witness e Golden Runtime Witness SUCCESS.
- **Passo 5 — merge:** decisão explícita do proprietário confirmada nesta sessão ("passo 4 execute passo 5 execute", com confirmação após alerta de segurança sobre conteúdo externo). PR marcada ready-for-review e mergeada em 2026-12-27T02:00:38Z; merge commit `2814c9eb959ff440be0240d73af55b7622f5ee35` é o HEAD da `main`.
- **Read-back pós-merge:** os 9 arquivos na `main` são byte-idênticos ao head `4213636` (8 blobs conferidos + remoção de `lib/firebase-admin.ts`); `firebase-admin@14.7.0` permanece no `package.json` e `scripts/upsert-student-firestore.mjs` preservado. Workflows de push no merge commit SUCCESS: Student Dashboard Contract, Dependency Audit Report e pages build/deploy.
- **Limites:** nenhuma escrita manual em Production/Neon, migration, trigger, retry, ingestão, alteração de fonte de aluno ou unfreeze; `PIPELINE_AUTOMATION_FROZEN=true` intacto. O merge na `main` pode ter disparado o deployment automático da Vercel pela configuração da plataforma — nenhum Production deployment é declarado por esta entrega sem read-back próprio do ambiente de produção.
- **Incerteza declarada:** Preview protegido por SSO (revisão visual autenticada pendente de acesso do proprietário); estado de runtime de produção permanece UNVERIFIED.

## 2026-12-26 — REC-04 INVENTÁRIO DE PRIVACIDADE/RETENÇÃO (EXECUÇÃO MANUS, SOMENTE-LEITURA/DOCUMENTAL)

- **Ordem confirmada:** avançar pela REC-04 em modo somente-leitura/documental — inventário limitado de privacidade/retenção, sem destravar `PIPELINE_AUTOMATION_FROZEN=true`, sem ingerir o ZIP anexado da Eduarda e sem exclusão/anonimização/TTL. A REC-04 não é a lane de ingestão e não destrava o pipeline por si só.
- **Comparação semântica #100 × #107/#196:** scanner de #107 e #196 é idêntico e supera #100, que retinha listas de caminhos por categoria (`matches`) — removido em #107/#196 (somente contagens/categorias, sem caminhos nem valores). Self-test difere de #100 apenas na mensagem final. Política de #107/#196 é evolução editorial de #100, com escopo/limitações explícitos e aceite condicionado à aprovação do owner. As PRs históricas #100/#107/#196 permanecem OPEN não mergeadas (heads `097c61d`/`bff5899`/`387b874`); esta entrega as substitui funcionalmente na `main` somente quando a PR #239 for mergeada.
- **Restauração sobre a `main` `ef03aff` (branch `recovery/rec-04-privacy-inventory-2026-12-26`, PR #239 OPEN/DRAFT, head `5b04b3a35add09776420743e8106b17e9aca5470`, 5 arquivos, +173/-1):** `scripts/privacy-inventory.mjs` + `scripts/privacy-inventory-self-test.mjs` (de #107/#196); wrappers `privacy:inventory`/`privacy:inventory:self-test` no `package.json` (de #107); step Bounded privacy inventory self-test no workflow Student Dashboard Contract (de #196); `docs/governance/PRIME_DATA_RETENTION_POLICY.md` como **proposta** (de #107/#196) acrescida de mapa de classes (finalidade, owner proposto a confirmar, base/retenção proposta, dependências, risco) — nenhum prazo aprovado, nenhum owner confirmado.
- **Evidência:** local — `npm run privacy:inventory` sobre 472 arquivos rastreados (student_snapshots=13, student_portfolios=14, forensic_snapshots=3, audio_or_media=2, exports_or_fixtures=3; contentCandidateFileCount=81 pelos 2 padrões limitados — não comprova PII real nem ausência dela); self-test PASS; YAML validado. CI no SHA exato `5b04b3a`: Student Dashboard Contract, Coordination Runtime Witness, Golden Runtime Witness, Dependency Audit e Vercel Preview SUCCESS (exit 0 em `gh pr checks --watch`); PR `MERGEABLE`. Draft mantido: merge aguarda decisão explícita separada do proprietário.
- **Não coberto pelo inventário:** banco de dados, storage remoto/blobs, áudio, imagens, PDFs, arquivos não rastreados, histórico Git, transcripts externos e contas de terceiros. Resultado negativo significa apenas que os 2 padrões implementados não foram encontrados nos arquivos legíveis dentro do escopo rastreado.
- **Não executado:** merge da PR #239, exclusão, anonimização, TTL, migração, escrita em banco/Production/Neon, ingestão do ZIP da Eduarda (permanece fora do repositório, em `/tmp/lesson-eduarda` apenas para inspeção), trigger/retry/process-drive, deploy declarado e qualquer alteração do freeze (`PIPELINE_AUTOMATION_FROZEN=true` intacto, `lib/pipeline-freeze.ts:1`).
- **Estado REC-04 após esta entrega:** inventário reproduzível e limitado restaurado em PR draft com self-test/CI verdes no SHA de código; política segue `POLICY_REVIEW_REQUIRED` — pendentes revisão de privacidade/jurídica e decisão do proprietário sobre prazos/owners antes de qualquer política operacional ou operação de retenção. Destravar o pipeline continua dependendo dos Gates A/B/C da Issue #112, da REC-00B e de autorização específica separada (ambiente, ator, learner/source, rota, mutações, rollback, stop conditions).
- **Incerteza declarada:** contagens referem-se ao checkout `ef03aff` (472 arquivos); se a `main` avançar antes do merge, reexecutar scanner/self-test e revalidar os gates no novo SHA. Revisão visual do Preview Vercel da PR #239 não executada (deployment concluído; acesso autenticado pendente do proprietário).

## 2026-12-26 — LIMPEZA SEGURA ETAPA 1 / EQUIVALÊNCIA LOT H (PRs #168, #177, #195, #237)

- **Ordem confirmada:** executar a Etapa 1 da limpeza segura para #168/#177/#195/#237 e aguardar o merge da #239 para a Etapa 2 (#100/#107/#196). Nenhum merge de código autorizado nesta etapa; apenas registro formal e fechamento como superseded.
- **Evidência de equivalência funcional (comparação de dependências, não blob idêntico):** a `main` atual já contém, via REC-02/PR #236 mergeada (`938fb17`), Prisma CLI `5.22.0`, `@vercel/oidc` `4.0.8`, PostCSS `8.5.23`, `firebase-admin` `^14.7.0` e os overrides Lot H (`@fastify/busboy` 3.2.2, `@grpc/grpc-js` 1.14.5, `fast-xml-builder` 1.3.2, `form-data` 2.5.6, `node-forge` 1.4.2, `protobufjs` 7.6.6, `nanoid` 3.3.18, `source-map-js` 1.2.2, `cross-spawn` 7.1.2, `websocket-driver` 0.8.3, `fast-xml-parser` 5.12.1, `semver@^7` 7.8.6). Divergências residuais vs. `main`: #168/#177/#195 apenas em `firebase-admin` `^13.8.0` (versão anterior à da `main`); #237 em `@vercel/oidc` `3.8.4`, `firebase-admin` `^13.8.0`, `prisma` `^5.8.0` e `postcss` `^8.4.32` — todas anteriores às versões já integradas. Nenhuma dependência exclusiva das quatro PRs ficou fora da `main`.
- **Conteúdo único preservado antes do fechamento:** `docs/audits/LOT-H-EXECUTION-2026-11-10.md` (de #168/#177, byte-idêntico entre elas, ausente na `main`) restaurado na branch `recovery/rec-04-privacy-inventory-2026-12-26`. Os patches documentais de #237 (ponto único +175/-1, ledger +54, checklist +52/-1) são snapshots históricos de 26/12 já superados pelos registros correntes (REC-02 mergeada, REC-03 CLOSED, FB-01 mergeada, REC-04 em PR #239) e não contêm destino novo a preservar.
- **Disposição:** #168, #177, #195 e #237 fechadas como **superseded pela REC-02/PR #236**, com comentário de evidência em cada PR. Heads preservados: `52a792169`, `7ec40a595`, `ef474e3d1`, `b13b26dd8`.
- **Não executado:** merge de código qualquer; merge da PR #239 (segue OPEN/DRAFT); fechamento de #100/#107/#196 (Etapa 2, somente após o merge da #239); qualquer escrita em Production/Neon, ingestão ou alteração do freeze (`PIPELINE_AUTOMATION_FROZEN=true` intacto).
- **Incerteza declarada:** equivalência comprovada em nível de dependências/overrides e destino dos arquivos documentais; os blobs de `package-lock.json` divergem por resolução/versões anteriores já substituídas na `main` — não se afirma identidade byte a byte dos lockfiles.

## 2026-12-26 — REC-04 / PR #239 MERGEADA + LIMPEZA SEGURA ETAPA 2 (EXECUÇÃO MANUS)

- **Ordem confirmada:** "mergeie a #239" (decisão explícita do proprietário, 26/12/2026), após a Etapa 1 da limpeza segura. Escopo autorizado: merge da PR #239, read-back na `main`, Etapa 2 (fechar #100/#107/#196 como superseded) e registro. Nenhuma exclusão/anomização/TTL, ingestão ou alteração do freeze estava autorizada.
- **Merge:** PR #239 marcada ready-for-review e mergeada em 2026-12-27T02:43:40Z; merge commit `6708618f8d8a226691d2cd2376a55c3f644066ac` sobre a base `ef03aff`; head mergeado `a8ee56a102d7fbf37415bae6c9ab4a1511da9763` (9 arquivos, +295/-9), com checks SUCCESS no SHA exato (Student Dashboard Contract, Coordination/Golden Runtime Witness, Dependency Audit, Vercel Preview).
- **Read-back pós-merge:** os 9 arquivos na `main` são byte-idênticos ao head `a8ee56a` (scanner, self-test, política, doc Lot H, `package.json`, workflow e os três documentos operacionais). Workflows de push no merge commit SUCCESS: Student Dashboard Contract, Read-only production dependency audit, pages build/deploy (Upsert high/critical SKIPPED sem achados). `PIPELINE_AUTOMATION_FROZEN=true` intacto na `main` (`lib/pipeline-freeze.ts:1`).
- **Etapa 2 executada:** #100 (`097c61db5`), #107 (`bff589956`) e #196 (`387b87403`) fechadas como **superseded pela PR #239**, com comentário de evidência em cada PR; heads preservados para auditoria. Backlog de PRs abertas: 26 → 22 (Etapa 1) → **18** (Etapa 2).
- **Estado REC-04 após o merge:** inventário limitado integrado à `main` com self-test/CI; política segue `POLICY_REVIEW_REQUIRED` — pendentes revisão de privacidade/jurídica e decisão do proprietário sobre prazos/owners antes de qualquer política operacional ou operação de retenção. O merge **não** destrava o pipeline: permanecem exigidos Gates A/B/C da Issue #112, REC-00B e autorização específica separada.
- **Não executado:** exclusão, anonimização, TTL, migração, escrita em banco/Production/Neon, ingestão do ZIP da Eduarda, trigger/retry/process-drive e qualquer alteração do freeze.
- **Incerteza declarada:** contagens do inventário referem-se ao checkout `ef03aff` (472 arquivos); nenhum Production deployment é declarado por esta entrega sem read-back próprio do ambiente de produção.

## 2026-12-27 — REC-00B / PROTEÇÃO DA BRANCH MAIN APLICADA (OPÇÃO A) (EXECUÇÃO MANUS)

- **Ordem confirmada:** "Confirmo — aplicar Opção A", após a pergunta "QUAL VC RECOMENDA" e a recomendação da Opção A. Escopo autorizado: ruleset ativo na `main`, PR obrigatória, 1 aprovação, dismiss de stale approvals, resolução obrigatória de conversas, bloqueio de deleção e force-push, sem required status checks nesta fase e bypass restrito ao proprietário/admin. Nenhum merge adicional, remoção de bypass ou teste destrutivo na `main` estava autorizado.
- **Diagnóstico prévio (autenticado):** Settings → Branches sem regras clássicas; Settings → Rulesets sem rulesets; `GET /branches/main/protection` retornou 404 "Branch not protected" e `GET /rulesets` retornou `[]` — a `main` estava efetivamente **desprotegida**, superando o estado NOT VERIFIED registrado a partir da leitura da integração na Issue #112.
- **Aplicação:** o navegador local perdeu conexão repetidamente durante a criação; após a confirmação explícita do proprietário, a mesma Opção A foi aplicada via API e confirmada por releitura completa. Ruleset ID `30600903`, nome `Protect main (REC-00B)`, `target=branch`, `enforcement=active`, include `refs/heads/main`; bypass `RepositoryRole` actor_id 5, `bypass_mode=always`; regras `deletion`, `non_fast_forward` e `pull_request` (1 aprovação obrigatória, dismiss de stale reviews, resolução obrigatória de conversas, métodos merge/squash/rebase permitidos). Sem `required_status_checks` nesta fase. A proteção clássica permanece 404 por desenho com ruleset ativo.
- **Efeito observado:** a PR #240 passou a `mergeStateStatus=BLOCKED` aguardando 1 aprovação, confirmando a aplicação da exigência de PR/aprovação para não-admins. Nenhuma aprovação foi contornada e nenhum merge adicional foi executado.
- **Verificação parcial declarada:** o teste de rejeição de push direto com ator não-admin **não foi comprovado** — o admin possui bypass por desenho da Opção A e a tentativa com o mesmo SHA retornou "Everything up-to-date", inconclusiva e sem escrita na `main`. Não declarar verificação completa até esse teste ser executado com ator sem bypass.
- **Racional registrado:** a Opção B (sem bypass, aplicada também a administradores) travaria o fluxo single-owner, pois o GitHub não permite aprovar a própria PR; a Opção C (proteção clássica) é legada e sem bypass granular. Migrar para a Opção B quando existir segundo aprovador.
- **Não executado:** merge adicional, remoção ou alteração do bypass, teste destrutivo na `main`, ingestão de dados de alunos, escrita em Production/Neon, migration, exclusão, anonimização ou TTL. `PIPELINE_AUTOMATION_FROZEN=true` permanece intacto e a Issue #112/Gates A/B/C seguem como gate operacional separado, não fechados pela REC-00B.

## 2026-12-27 — ATUALIZAÇÃO DE ENTREGA / PR #240 CHECKS VERDES, ROTEIRO REC-00B PREPARADO E GATES REVISADOS (EXECUÇÃO MANUS)

- **Ordem confirmada:** "ATUALIZE SUAS ENTREGAS", após a ordem de verificar os checks no SHA `696f890`, preparar o comando do teste de rejeição não-admin da REC-00B e revisar a Issue #112/Gates A/B/C. Escopo desta atualização: registro documental somente-leitura nos documentos operacionais, commit na branch da PR #240 e publicação. Nenhum merge, aprovação contornada, remoção de bypass, teste destrutivo, ingestão ou alteração do freeze estava autorizado.
- **PR #240 — checks concluídos no SHA exato `696f8909566527ae945b62cabe37b0ba422b25c3`:** 5/5 SUCCESS (0 pending, 0 failing) — Student Dashboard Contract, Coordination Runtime Witness, Golden Runtime Witness, Vercel e Vercel Preview Comments, conforme `gh pr checks 240` em 27/12/2026. A PR permanece `OPEN`, não-draft, `MERGEABLE`, porém `mergeStateStatus=BLOCKED`: o bloqueio residual é exclusivamente a exigência de 1 aprovação do ruleset `30600903`; checks verdes não liberam o merge e nenhuma aprovação foi contornada. `main` permanece `6708618f8d8a226691d2cd2376a55c3f644066ac`.
- **Commit documental REC-00B publicado:** `696f8909566527ae945b62cabe37b0ba422b25c3` ("docs(ops): record REC-00B main protection (Option A) — ruleset 30600903") sobre `ba12719`, 3 arquivos, push confirmado na branch `docs/rec-04-merge-record-2026-12-26`; árvore local limpa após o push. Comentário da REC-00B publicado na Issue #112: `https://github.com/alexmelloenglish-gif/prime-hub-portal/issues/112#issuecomment-8110404659`.
- **Teste de rejeição não-admin da REC-00B — roteiro preparado, NÃO executado:** script operacional local `/home/ubuntu/prime-hub-portal-REC00B-test-command.sh` (fora do repositório, sem segredos). Desenho: pré-condições somente-leitura (ruleset ativo, `main=6708618` antes/depois); credencial não-admin **com escrita mas sem admin/bypass** (conta secundária Write não-Admin ou GitHub App `Contents:write` sem papel admin) — token somente-leitura provaria apenas falta de permissão, não a atuação do ruleset; clone temporário, commit vazio local e tentativa de push direto, com resultado esperado de rejeição pelo ruleset e pós-condição de `main` inalterada. **Bloqueio:** neste ambiente existe apenas a credencial admin, que tem bypass por desenho da Opção A; o teste segue `PENDING` até haver credencial Write não-admin e autorização explícita. Verificação da REC-00B permanece **parcial**.
- **Issue #112 revisada — OPEN, Gates A/B/C `BLOCKED / NOT STARTED`, nenhum item de gate concluído:** Gate A (acesso autenticado/isolamento) sem ambiente/contas/learner de teste provisionados nem evidência positivo/negativa; Gate B (Meet/organizer OAuth/cron) sem organizador aprovado, sem reautorização do escopo `meetings.space.readonly` e sem cron observado — sinal histórico `MEET_SCOPE_REAUTH_REQUIRED` mantido, runtime de Production não relido; Gate C (testemunha real source-to-dashboard) sem evento autorizado/correlation ID, rastreio ponta a ponta ou checkpoint humano executados; GL-003 real e linhagem histórica Gustavo 2026-09-29 seguem `OPEN / NOT VERIFIED`. Release controls permanecem abertos; a REC-00B atende parcialmente a salvaguarda de branch sem required status checks nesta fase e não fecha nenhum gate. Production deployment/alias/runtime e Neon privado seguem `NOT VERIFIED`.
- **Não executado:** merge da PR #240, uso de bypass para aprovar/mergear, remoção/alteração do bypass, teste de push não-admin, ingestão do ZIP da Eduarda ou de qualquer dado de aluno, escrita em Production/Neon, migration, exclusão, anonimização, TTL, trigger/retry e qualquer alteração de `PIPELINE_AUTOMATION_FROZEN=true` (intacto em `lib/pipeline-freeze.ts:1`).

## 2026-12-27 — FECHAMENTO / PR #240 MERGEADA COM BYPASS DE ADMIN (CAMINHO B) (EXECUÇÃO MANUS)

- **Ordem confirmada:** "Mergeie a #240 com bypass conforme o Caminho B", após a explicação de que a PR é do próprio proprietário (`alexmelloenglish-gif`), sem reviews, e de que o GitHub não permite autoaprovação. Escopo autorizado: merge da PR #240 dispensando a 1 aprovação via bypass `RepositoryRole` do ruleset `30600903`, com read-back na `main`. Nenhuma remoção/alteração do ruleset ou do bypass, nenhum teste destrutivo e nenhuma alteração do freeze estava autorizada.
- **Pré-checagem:** PR #240 `OPEN`/`MERGEABLE`/`BLOCKED`, head `341a426ab442a143b64570e57ebed58ddd89365e`, base `main=6708618f8d8a226691d2cd2376a55c3f644066ac`; checks do SHA mergeado 5/5 verdes antes do merge (Student Dashboard Contract, Coordination Runtime Witness, Golden Runtime Witness, Vercel, Vercel Preview Comments). Os checks foram informativos: o ruleset não tem required status checks nesta fase.
- **Merge:** `gh pr merge 240 --merge --admin` concluído com exit 0; merge commit `7eb1e725e8135f6196a1e34762ffa46a96d07cc4`, mergeado em `2026-12-27T03:28:30Z`; PR #240 `state=MERGED`. O bypass dispensou deliberadamente a aprovação exigida — não houve autoaprovação nem aprovação registrada em nome de terceiro.
- **Read-back pós-merge:** os 3 arquivos operacionais na `main` são byte-idênticos ao head `341a426` (ponto único, ledger e checklist). Workflows de push no merge commit concluídos: Student Dashboard Contract, Read-only production dependency audit, build, deploy e report-build-status SUCCESS; Upsert high/critical dependency issues SKIPPED sem achados. Ruleset `30600903` confirmado `active` após o merge, com bypass inalterado. `PIPELINE_AUTOMATION_FROZEN=true` intacto na `main`. Backlog de PRs abertas após o merge: 18.
- **Não executado:** aprovação formal de segundo revisor, remoção/alteração do bypass ou do ruleset, teste de rejeição com ator não-admin (segue `PENDING` com roteiro preparado, verificação da REC-00B **parcial**), ingestão de dados de alunos, escrita em Production/Neon, migration, exclusão, anonimização, TTL, trigger/retry e qualquer alteração do freeze. A Issue #112/Gates A/B/C permanecem `BLOCKED / NOT STARTED`, não fechados por esta entrega.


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


## 2027-01-01 — MANUAL LEARNING MACHINE PREVIEW — GOOGLE OAUTH LOGIN CONFIRMED BY USER

- **User witness:** after the two Preview callback URIs were confirmed as registered by the OAuth administrator, the user retried Google sign-in through the stable Preview `/login` page and reported: “Entrei, está resolvido.” Record this as a successful user-observed authentication; it is not an independent Google Cloud or browser trace.
- **Vercel independent read-back:** deployment `dpl_28MP27fGaYt6P9pS8hMiKVExz81N` is READY, target `null`, branch `feat/manual-learning-machine-dashboard-button`, SHA `55ba4d519803a8cee5d854421f9912bf61c5a580`, stable alias `prime-hub-portal-git-feat-man-59c4e7-prime-digital-hun-dasboard.vercel.app`. Deployment `dpl_DqtzLqkz9o9mk8f3mgfvPZFLkpfc` is also READY, target `null`, same branch/SHA, deployment URL `prime-hub-portal-cdhpyw3dl-prime-digital-hun-dasboard.vercel.app`.
- **OAuth administrator report:** the deployment-specific `cdhpyw3dl` callback and stable alias callback were added to the Google OAuth client “Prime Digital Hub Web” in project `prime-digital-hub`; this remains administrator/user-provided evidence, not a Google-side API read-back.
- **Gate update:** G1 Preview deployment/branch/target PASS (Vercel API); G5 Google sign-in PASS by user-observed login report. The precise final landing hostname was not separately captured in a browser trace. G2 Neon Preview isolation, G3 Preview auth environment, and G4 Preview-only admin restriction retain their prior reported PASS status and have not been re-executed in this checkpoint. G6 Process click and G7 Neon Preview persistence remain NOT EXECUTED.
- **Safety / next gate:** do not infer a successful Machine run from successful login. No Process click, source ingestion, Neon write, Production change, migration, or automation unfreeze occurred. `PIPELINE_AUTOMATION_FROZEN=true` remains in force. The next authorized step is to re-evaluate the remaining G1–G4 evidence and explicit Process/Preview-persistence gate before any click.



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




### PR #170 — final per-file recovery decision
- The original closed/unmerged PR has now received a 22/22 changed-path disposition in the Closure Ledger and the active Recovery Checklist. The whole historical PR remains DO NOT INTEGRATE; the dashboard-runtime removal was absorbed by #230, the newer mixed-status contract supersedes its UI/state/test code, README and WIF scope corrections were selectively recovered in this docs branch, and manual Firestore/GCloud writer scripts remain preserved. No Firebase external resource was changed.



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


## 2027-01-01 — MANUAL LEARNING MACHINE / REPOSITORY RECONCILIATION (CHAT + LIVE READ-BACK)

**Documentation-only consolidation branch:** `docs/manual-learning-machine-consolidation-2027-01-01`  
**Branch base:** `dc456cea4406748bc894d91d251b727fc76f2e00` (GitHub compare read-back: current `main` at time of consolidation).  
**No PR created. No code, workflow, schema, secret, Production, learner-data or runtime mutation performed.**

### Corrected live repository facts

- Current main read-back from GitHub compare: `dc456cea4406748bc894d91d251b727fc76f2e00`. The older first-line snapshot in this document says `0229da14dba9764a6bc1edd7224ef2e9b16157b6`; that embedded value is stale and must not be used as the current main SHA.
- Existing candidate branch: `feat/manual-learning-machine-dashboard-button`.
- Current compare `main...`candidate: **DIVERGED, 51 commits ahead / 26 behind**, merge base `00bbd10e412ad43c088464f906092231f5dae1b7`.
- The earlier 28/12 record (#8160007567) said 9 ahead / 10 behind. That comparison is superseded by this live compare.
- The old candidate SHA `bbf44a6448b5d855334f43d61943dbfdcb8b5cdd` is historical evidence only. The current branch HEAD SHA was not returned by the branch comparison; do not call bbf44a6 the current HEAD or transfer old checks to the current branch.
- Current branch comparison reports 20 changed paths: `.github/workflows/golden-runtime-witness.yml`; `app/api/admin/learning-machine/run/route.ts`; `app/dashboard/admin/intelligence/machine/actions.ts`; `app/dashboard/admin/intelligence/machine/page.tsx`; `data/test-fixtures/synthetic-student-fixture.json`; `docs/operations/PRIME_AGENT_HANDOFF_2026-12-28.md`; `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`; `docs/operations/PRIME_EXECUTION_CLOSURE_LEDGER.md`; `em01-process-checkpoint.md`; `fixtures/synthetic/em01-synthetic-transcript.txt`; `lib/drive-reconciliation.ts`; `lib/pipeline-freeze.ts`; `lib/pipeline/prompts.ts`; `lib/pipeline/retry-eligibility.ts`; `lib/pipeline/run.ts`; `lib/synthetic-fixture.ts`; `package.json`; `scripts/shared-learning-machine-behavioral-self-test.mjs`; `scripts/synthetic-fixture-em01-self-test.mjs`; `scripts/teacher-intelligence-self-test.mjs`.
- This is not a narrow six-file dashboard-only delta. The prompt/run/retry/source-adapter/package/fixture/workflow changes require independent semantic review and explicit destinations. Do not rebase or merge the entire branch blindly.

### Manual Learning Machine: code read-back on current main

- Main `app/dashboard/admin/intelligence/machine/page.tsx` hides Process/Retry controls while `PIPELINE_AUTOMATION_FROZEN=true`.
- Main `app/dashboard/admin/intelligence/machine/actions.ts` rejects manual execution when the global freeze is true.
- Main `app/api/admin/learning-machine/run/route.ts` checks origin, authenticated admin session and then returns HTTP 503 on the global freeze before reading `sourceFileId`, preparing the Drive source or invoking the runner.
- Main `lib/pipeline-freeze.ts` sets `PIPELINE_AUTOMATION_FROZEN = true`.
- Main `app/api/pipeline/ingest/route.ts` independently preserves the freeze check and calls the shared runner with `triggerOrigin: 'automatic'`.
- Therefore **main does not currently deliver a working manual Process button** while the freeze is active.

### Manual candidate: current branch read-back

- Candidate manual API and server action use admin authentication, same-origin protection on the API route, canonical `sourceFileId`, `prepareDriveTranscriptPayload(... ingestionMode: 'manual-drive-source-v1')`, and `executeSharedLearningMachine(... triggerOrigin: 'manual')`.
- Candidate automatic `/api/pipeline/ingest` continues to check `PIPELINE_AUTOMATION_FROZEN` and uses `triggerOrigin: 'automatic'`; the global freeze remains true.
- Candidate `lib/pipeline-freeze.ts` adds `isManualLearningMachineAllowedInCurrentEnvironment()`, which returns true only for `VERCEL_ENV === 'preview'`. The candidate UI explicitly says manual execution is Preview-only and disables it elsewhere.
- This is **not** the requested Production manual contract and is not equivalent to “manual bypasses only the automatic-ingestion freeze.” It introduces a separate Preview-only environment gate. The candidate must not be described as Production-ready.
- The candidate server action redirects to the returned ValidationTask when available, otherwise to the PipelineRun detail. This is the intended dashboard surfacing path, but no real persisted run or candidate-specific Teacher Authority task has been witnessed.
- The source preparation and shared runner are reused; no second runner/provider/source adapter is evidenced in the inspected paths.
- PR #193 is CLOSED. Its one-shot authorization proposal was not copied. Do not add a separate token/queue/runner merely to revive that stale proposal.

### Validation and runtime evidence

- Historical SHA `bbf44a6448b5d855334f43d61943dbfdcb8b5cdd`: prior workflow lookup returned no exact-head push or pull_request runs. This is NOT a passing CI result.
- Current candidate branch HEAD was not established by this read-back; focused self-test, TypeScript and build on the current exact candidate HEAD are therefore **NOT VERIFIED**.
- No current Preview/Production deployment, served SHA, live Drive read, transcript ID, pipelineRunId, provider attempt, stage artifact, deterministic gate result, persisted ValidationTask or Teacher Authority dashboard witness is established by this consolidation.
- No Production deployment, migration, secret/token provisioning, learner-data write, live Machine trigger, retry, or global unfreeze occurred.

### PR / incorporation ledger correction

- The original 10-PR recovery mission is documented as 5 merged (#169, #111, #256, #110, #108) and 5 closed unmerged/deferred (#244, #246, #247, #250, #253). This is only that named 10-PR set, not a repository-wide open-PR count.
- #244 is not safe to reintroduce as a whole lockfile candidate because its rebase removed the Golden DB-guard script. #246 Google Auth, #247 Recharts, #250 Lucide and #253 Vercel OIDC are major-version migrations deferred for dedicated compatibility work. Preserve their source branches/commits as provenance; do not equate closure with integration.
- The repository-wide PR queue and historical 58 closed-without-merge recovery remain separate work. Do not infer their completion from the 10-PR disposition.
- The existing candidate branch is preserved and remains unmerged. No duplicate branch for the feature and no new PR were created. The documentation consolidation itself is isolated on this documentation branch pending normal review/integration.
- Issue #112 remains the operational acceptance authority. Gates A/B/C and real authenticated operational acceptance remain separate from synthetic CI. Its release controls do not authorize Production data mutation, migration, credential provisioning, deployment, merge or live source trigger by this record.

### Single next action

Perform a **20-path, file-by-file semantic reconciliation** of `feat/manual-learning-machine-dashboard-button` against current main, beginning with the manual route/action/page/freeze and then the shared runner/source-adapter/prompt/retry/test/workflow deltas. Preserve each unique change and assign it an evidence-backed destination before synchronization. Only then obtain the exact current branch HEAD and run focused teacher-intelligence/manual-trigger self-test, TypeScript and build on that exact SHA. Keep automation frozen and do not open a PR while the existing queue rule applies.


## 2027-01-01 — Five deferred Dependabot deltas: implementation disposition

Audited closed-unmerged PRs #244, #246, #247, #250 and #253 against the current main dependency manifest. All five PRs are closed and unmerged. **No dependency delta is integrated by this entry**; the exact lockfile regeneration and compatibility test environment are not available through the current GitHub connector workflow, so applying stale PR lockfiles would be unsafe.

- **#244 (sharp 0.35.5→0.35.6; autoprefixer ^10.4.16→^10.7.1):** patch/minor candidate. Potentially lowest-risk delta, but still requires lockfile regeneration from current main and Golden DB-guard preservation check. Do not copy its historical lockfile wholesale.
- **#246 (google-auth-library 10.6.2→11.4.1):** major. Requires audit of direct/transitive API use, Node 22 compatibility, auth/Drive/Firestore integration tests, then regenerated lockfile.
- **#247 (recharts ^2.10.3→^3.11.3):** major. Requires chart API and rendering migration audit, TypeScript/build, dashboard visual/regression checks.
- **#250 (lucide-react ^0.344.0→^1.96.0):** major. Requires import/export and icon-name API audit, TypeScript/build and dashboard rendering checks.
- **#253 (@vercel/oidc 4.0.8→6.0.8):** major. Requires auditing every OIDC import/call site. PR release notes explicitly move `verifyVercelOidcToken` out of `@vercel/oidc` into `@vercel/oidc-verify`; Node >=22 requirement is compatible with the repo engine but does not establish API compatibility. Do not bump without adapting and testing consumers.

Current main manifest remains at the prior versions: sharp 0.35.5, autoprefixer ^10.4.16, google-auth-library 10.6.2, recharts ^2.10.3, lucide-react ^0.344.0, @vercel/oidc 4.0.8. The PRs' historical lockfiles are based on older main SHAs and include unrelated transitive graph changes. No merge, cherry-pick, package edit, lockfile edit or deployment was performed.

**Next execution:** process one dependency family per isolated branch from current main; start with #244 only after generating a fresh lockfile and verifying the Golden DB guard, then handle each major separately with call-site migration and targeted tests. Do not batch all five upgrades.
