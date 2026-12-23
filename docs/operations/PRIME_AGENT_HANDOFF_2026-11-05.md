# PRIME Agent Handoff — correções imediatas de segurança

**Data:** 2026-11-05 22:11 (America/Sao_Paulo)

**Repositório:** `alexmelloenglish-gif/prime-hub-portal`

**Base auditada:** `7ebb32dfeee55a5a0aad4414f9f6ac6d5d725a8e`

**Estado deste handoff:** correções publicadas em produção no commit `b6c6ed1`; smoke tests públicos passaram em 2026-11-05 22:32. O segundo lote de hardening foi aplicado em 2026-11-05 22:20.

## Objetivo

Reduzir imediatamente as exposições críticas identificadas na auditoria, reutilizando a autenticação Google/NextAuth já existente. Não foi criada autenticação paralela. Não foram criados novos secrets. Nenhum valor de credencial foi alterado, exposto ou reproduzido.

A autenticação usada nas correções é `getServerSession(authOptions)`, com `authOptions` em `lib/auth.ts`. O acesso do proprietário continua usando a autenticação existente. O bloqueio aplicado a usuários não autenticados não altera credenciais nem exige um novo mecanismo de login.

## Alterações aplicadas

### 1. Endpoint de seed administrativo desativado

**Arquivo:** `app/api/seed/route.ts`

- O `GET` não executa mais `prisma.user.upsert()`.
- A rota retorna `410` e informa que o seed deve usar procedimento offline protegido.
- Nenhuma conta administrativa é criada ou promovida por uma requisição HTTP anônima.

**Classificação:** mitigação aplicada para o achado crítico C-01.

### 2. Ingestão fail-closed

**Arquivo:** `app/api/pipeline/ingest/route.ts`

- A ausência de `PRIME_PIPELINE_INGEST_SECRET` agora sempre resulta em não autorização.
- O comportamento permissivo em ambientes diferentes de production foi removido.
- A rota continua bloqueada pelo `PIPELINE_AUTOMATION_FROZEN` existente.

**Classificação:** mitigação aplicada para o achado H-04. Não é uma ativação do pipeline.

### 3. Jornadas com dados reais deixaram de ser públicas

**Arquivos:**

- `app/journey/claudio-bittencourt/page.tsx`
- `app/journey/gustavo-5-lessons-7q4m9/page.tsx`

Ambas as páginas agora exigem sessão NextAuth e redirecionam visitantes para `/login` com callback para a jornada. O conteúdo e os snapshots não foram apagados nesta etapa; o bloqueio de acesso público foi priorizado para não destruir histórico antes de decisão de retenção/anonimização.

**Classificação:** mitigação imediata para o achado crítico C-02. Ainda é necessário validar autorização por relação learner específica; sessão autenticada, isoladamente, não prova que qualquer usuário autenticado deve acessar qualquer jornada.

### 4. Check-in protegido pela autenticação existente

**Arquivo:** `app/api/journey/gustavo/check-in/route.ts`

- Requisições sem sessão autenticada retornam `401 authentication_required`.
- Payloads com `Content-Length` acima de 32.000 bytes retornam `413`.
- O e-mail da sessão é registrado como `submittedBy` no payload do evento.

**Classificação:** mitigação parcial para C-03. Ainda falta ligar o check-in ao vínculo G6 conta→learner e adicionar proteção de replay/idempotency key.

### 5. CTA manual do Drive alinhado ao freeze

**Arquivo:** `app/dashboard/admin/process-drive-button.tsx`

- O botão “PROCESSAR AGORA” foi removido.
- A UI informa que o processamento está congelado.
- Nenhuma chamada manual ao endpoint Drive é feita pela UI.

**Classificação:** mitigação para a divergência entre UI e `lib/pipeline-freeze.ts`.

### 6. Hardening de mutações autenticadas

**Arquivo novo:** `lib/request-security.ts`

Foi criado um guard same-origin que aceita apenas `Origin`/`Referer` compatível com o host da requisição ou `NEXTAUTH_URL`.

Aplicado em:

- `app/api/dashboard/action/audio/route.ts`
- `app/api/student/vocabulary-reuse/route.ts`
- `app/api/journey/gustavo/check-in/route.ts`
- `app/api/pipeline/review/route.ts`
- `app/api/admin/learning-machine/run/route.ts`
- `app/api/admin/pipeline/retry/route.ts`
- `app/api/admin/process-drive/route.ts`

Também foram adicionados limites de payload no áudio e no vocabulário. As respostas de erro de review, retry e learning machine agora usam códigos estáveis e deixam detalhes internos apenas no log protegido.

### 7. Preview não administrativo corrigido

**Arquivo:** `lib/student-data.ts`

O bypass que permitia escolher outro estudante em `development` foi removido. Preview de outro learner exige `isAdminUser()` em qualquer ambiente. Usuários comuns continuam usando o e-mail autenticado pelo Google para carregar seu próprio dashboard, preservando o modelo de produto atual.

### 8. Headers HTTP reforçados

**Arquivo:** `next.config.js`

Foram adicionados HSTS, COOP e CORP aos headers existentes. Não foi adicionada CSP automática para evitar quebrar o fluxo Google sem uma matriz de recursos validada.

### 9. Áudio cifrado em repouso

**Arquivos:** `lib/private-audio.ts`, `app/api/dashboard/action/audio/route.ts`, `app/api/dashboard/action/audio/[id]/route.ts`

O áudio novo é cifrado com AES-256-GCM usando o `NEXTAUTH_SECRET` já existente, com IV e auth tag separados no payload. A leitura continua restrita a administradores e decifra somente depois da autorização. Se não houver secret existente, o upload é recusado; nenhum secret novo é criado. Eventos antigos em Base64 não são reexpostos pela rota de leitura.

### 10. Atalhos públicos indiretos protegidos

**Arquivos:** `app/portfolio/gustavo-7q4m9/page.tsx`, `app/journey/gustavo-5-lessons-7q4m9/check-in/page.tsx`

O atalho do portfolio agora exige sessão antes de redirecionar para o documento externo. A tela de check-in também exige sessão, além do endpoint protegido.

## Fotografia histórica pré-publicação — supersedida pela evidência posterior

Esta seção registra o estado do checkout antes da publicação do lote de hardening. As frases abaixo — inclusive “não houve commit, push, pull request ou deploy” — são históricas e não descrevem o estado final posterior.

- Não foram alterados `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXTAUTH_SECRET`, `DATABASE_URL`, `CRON_SECRET`, `PRIME_PIPELINE_INGEST_SECRET` ou qualquer outro secret.
- Não foram alterados usuários, relações G6, banco, migrations, Vercel, Google Cloud, Drive, Meet, DNS ou Firebase.
- Não houve commit, push, pull request ou deploy.
- O pipeline Drive/ingest continua congelado. Nenhuma automação foi reativada.
- O fluxo principal do dashboard permanece email-first por decisão de produto: usuários comuns carregam o dashboard pelo e-mail autenticado no Google; administradores podem usar preview controlado. G6 permanece como evolução para relações mais complexas, não como requisito para o acesso atual.

## Estado de validação

### Validar nesta execução

- TypeScript/build da aplicação.
- Ausência de imports quebrados após converter páginas para server components assíncronos.
- Lint/testes disponíveis no `package.json`.
- Diff e status do repositório.

### Evidência obtida nesta execução

- `git diff --check`: passou.
- `npx prisma generate`: passou localmente; não conectou a banco.
- `tsc --noEmit`: passou após a geração local do Prisma Client.
- `npm run lint`: passou com warnings preexistentes de `<img>` e variáveis não usadas; sem erro de lint.
- `npm run g6:account-learner:self-test`: passou.
- `npm run young-learner-access:self-test`: passou.
- `npm run canonical:validate:strict`: passou com 0 erros e 2 warnings históricos sobre Rafael Copolillo (`PRESENT_LESSON_WITHOUT_REPORT` e `ATTENDANCE_REPORT_COUNT_DIFFERENCE`).
- `npm run build`: passou completamente; TypeScript, lint, coleta de páginas, geração estática e otimização Next.js concluídos. Permanecem apenas warnings preexistentes de `<img>`, variável não usada e Browserslist.
- `npm ci --ignore-scripts`: instalou o lockfile; `npm audit` reportou vulnerabilidades da árvore de dependências, não corrigidas neste lote para evitar alterações não relacionadas.
- O diff contém as correções de segurança, os helpers de hardening, a cifragem de áudio, os atalhos protegidos e este arquivo de handoff.

### Evidência de publicação

- Commit publicado: `b6c6ed19ff3649ef10d35b6ef97452e5b8c21c4c` em `origin/main`.
- Deployment Vercel: `dpl_DTM4AxVP4bLda7pMAvKnttxgTRzK`.
- Target: `production`.
- Estado Vercel: `READY`.
- URL de deployment: `prime-hub-portal-r2qyvpomh-prime-digital-hun-dasboard.vercel.app`.
- Domínio oficial testado: `https://www.primedigitalhub.com.br`.

Smoke tests sem credenciais no domínio oficial:

- `/`: `200`.
- `/api/seed`: `410`, com seed HTTP desativado.
- `/journey/claudio-bittencourt`: `307` para login.
- `/journey/gustavo-5-lessons-7q4m9`: `307` para login.
- `/journey/gustavo-5-lessons-7q4m9/check-in`: `307` para login.
- `/portfolio/gustavo-7q4m9`: `307` para login.
- `/dashboard`: redireciona para login.
- `POST /api/pipeline/ingest` sem secret: `401`.
- Headers de segurança observados: HSTS, COOP, CORP, Referrer-Policy, nosniff, X-Frame-Options e Permissions-Policy.

O deployment associado ao commit foi confirmado como `READY`. Não foi executado nem comprovado login manual com a conta do proprietário em Production. Os testes descritos acima são smoke tests sem sessão. Não havia credencial de responsável disponível; acesso de responsável está fora do escopo deste release e não bloqueia sua conclusão.

### Ainda não comprovado

- Login Google real.
- Acesso do proprietário em produção.
- Comportamento das jornadas atrás do login no domínio público.
- Estado do banco e das variáveis no Vercel/Neon.
- Estado de triggers externos Google Drive/Meet.
- Autorização G6 específica de cada jornada.

## Estado atualizado após o segundo lote

- O acesso de aluno/pai por e-mail autenticado foi preservado.
- Preview arbitrário de usuário comum foi removido.
- Mutadores autenticados relevantes têm guard same-origin.
- Erros internos não são mais devolvidos nas rotas administrativas alteradas.
- Limites de payload foram adicionados em áudio, vocabulário e check-in.
- Áudio novo deixou de ser armazenado como Base64 legível e passou a ser cifrado em repouso.
- Atalho de portfolio e tela de check-in também passaram a exigir sessão.
- Pipeline Drive continua congelado, sem reativação.

## Verificação a executar após o segundo lote

1. `npx prisma generate`.
2. `tsc --noEmit`.
3. `npm run lint`.
4. Self-tests G6, young learner e canonical consistency.
5. Teste manual autenticado do login Google, dashboard de aluno/pai e rotas de áudio/vocabulário.

## Encerramento do release atual

Estado dos itens desta entrega:

- Correções de segurança do código: **CONCLUÍDO**.
- Build local e self-tests: **CONCLUÍDO**.
- Commit e push para `main`: **CONCLUÍDO**.
- Deployment Vercel do código: **CONCLUÍDO — READY**.
- Smoke tests públicos no domínio oficial: **CONCLUÍDO**.
- Proteção das jornadas e portfolio sem login: **CONCLUÍDO**.
- Bloqueio de seed HTTP e ingestão sem secret: **CONCLUÍDO**.
- Login Google / navegação autenticada Owner/Admin em Production: **NOT VERIFIED**. Guards e redirecionamentos de visitantes não equivalem a sessão autenticada.
- Acesso de responsável: **FORA DO ESCOPO DESTE RELEASE — sem credencial disponível; não é bloqueador**.
- Reativação de Drive/Meet: **NÃO FAZ PARTE DESTE RELEASE**; o freeze permanece intencional.

O deployment do hardening está READY e os smoke tests públicos foram realizados; a aceitação autenticada permanece OPEN/NOT VERIFIED. Portanto, não declarar este fluxo funcional globalmente encerrado. A ausência de teste de responsável não deve ser interpretada como falha do release nem como confirmação de que esse fluxo foi validado; significa apenas que essa modalidade ainda não está sendo aceita como critério desta entrega.

## Próximos itens de operação externa

1. Publicação do hardening já confirmada em Production; pendem os testes autenticados e os demais itens operacionais listados no checkpoint de 2026-11-06.
2. Testar o login Google e o acesso real de alunos/pais.
3. Confirmar headers no domínio público.
4. Configurar rate limiting distribuído de acordo com a infraestrutura de produção.
5. Migrar áudio Base64 para storage privado com TTL e ACL quando o storage de produção for definido.
6. Remover ou anonimizar snapshots reais do histórico/repositório após decisão de retenção.
7. Executar witness controlado antes de qualquer decisão de descongelar automações.

## Regra para o próximo agente

Não declarar essas correções como “em produção” sem evidência de deploy e teste no ambiente real. Não reativar o pipeline Drive/Meet. Não introduzir secrets novos. Não substituir a autenticação NextAuth existente por credenciais locais, tokens embutidos ou allowlists hardcoded.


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

## 2026-11-15 — atualização documental e ponto de retomada

Esta seção é a reconciliação documental mais recente deste handoff. Os checkpoints anteriores permanecem preservados como histórico; quando houver divergência, esta seção deve ser comparada com o `main` e com a evidência de produção indicada abaixo.

### Baseline verificado

- `main` atual: `fa2e0282af9d358a8580f5316e619023977de772`.
- Deployment Production mais recente observado: `dpl_CxijiWjnj5R8RhCV7L3eNLgN6YeL`, estado `READY`, associado ao mesmo SHA.
- Domínio oficial: `https://www.primedigitalhub.com.br`.
- Projeto Vercel: `prj_97TXOV8QcAMgFZUbbZ0MaSNjvSXX`.
- Node no projeto Vercel: `20.x`; engine declarada no repositório: `22.x`. Divergência registrada para decisão/validação, sem alteração nesta atualização.

### Mudanças mescladas desde o checkpoint anterior

- PR #101 e PR #102 reconciliaram o handoff/Issue #58 e portaram a recuperação de infraestrutura sem secrets.
- PR #103 alinhou o healthcheck Gemini à precedência de modelo usada pela produção.
- PR #105 corrigiu o tratamento de transcript órfão/retry e redigiu witness sintético.
- PR #115 adicionou auditoria de dependências somente leitura; PR #147 corrigiu a consulta de issues contra rate limit.
- PR #165 atualizou Next/Sharp para remediação crítica; PR #166 atualizou `next-auth`; PR #167 atualizou `websocket-driver`.
- O `main` também recebeu o workflow de auditoria contínua de dependências e stacks de fontes offline.

Essas mudanças comprovam evolução de código, testes e governança. Não comprovam, sozinhas, uma execução pedagógica real em produção.

### Smoke tests públicos em 15/11

- `/` respondeu `200`.
- `/api/seed` respondeu `410`.
- `/dashboard`, as jornadas de Gustavo e Cláudio e o portfolio de Gustavo responderam `307` para autenticação.
- Headers observados: HSTS, COOP, CORP, Referrer-Policy, nosniff, X-Frame-Options e Permissions-Policy.

Esses testes foram realizados sem credenciais e comprovam apenas o comportamento para visitantes não autenticados.

### Estado que permanece aberto ou não verificado

- Login Google/Owner/Admin em produção.
- Isolamento aluno A→A e tentativa negativa A→B.
- Autorização de responsável/guardian.
- Witness real `source → transcript → PipelineRun → provider provenance → Evidence → Signal → Insight → Teacher Authority → CLR → dashboard/Portfolio read-back`.
- Reautorização OAuth e read-back idempotente do Meet attendance cron.
- Retenção/anonimização/exclusão e migração de áudio para storage privado.
- Estado final do inventário de advisories e decisão Node 20/22.
- Visibilidade administrativa do projeto Neon pelo conector de gestão.

`PIPELINE_AUTOMATION_FROZEN = true` permanece intocado. Não executar retry de learner real, não aplicar Teacher Authority, não mover ou apagar arquivos do Drive e não alterar secrets/banco sem autorização e protocolo específicos.

### PRs abertas relevantes em 15/11

PRs abertas não são conclusão: #171 (reconciliação de estado), #113 (ADR automação × Learning Machine), #108/#109/#110/#111 (fechamento e witnesses da Engine), #100/#107 (privacidade), #168 (dependências), #169 (isolamento Firebase histórico) e #170 (snapshots históricos). Ver o ponto único de retomada para os links e a ordem recomendada.

### Ponto único de retomada

O documento simplificado e atual para Alexandre ou para outro executor é:

`docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`

Ele deve ser lido antes de criar branch, reimplementar componente, pedir credencial ou reabrir uma investigação. O relatório executivo correspondente está em:

`docs/executive/PRIME_EXECUTIVE_STATUS_2026-11-15.md`

### Próxima ação autorizável

Preparar, sem executar ainda, um único witness GL-003 com fonte real autorizada. A execução só deve ocorrer depois de confirmar identidade de teste, provider/modelo, deployment, IDs de rastreabilidade e autorização docente. O objetivo é obter a primeira evidência operacional completa ou localizar o primeiro breakpoint; não é descongelar a automação global.


---

## 2026-12-21 — CLASSIFICAÇÃO E REGRA DE CONTINUIDADE DESTE HANDOFF

> **ATENÇÃO: ESTE HANDOFF NÃO É O PONTO ÚNICO DE RETOMADA.** É um registro histórico detalhado dos trabalhos e decisões iniciados em 05/11, com checkpoints históricos até 15/11. Não iniciar trabalho usando seus estados, PRs, SHAs, deployments ou “próximas ações” sem validar contra a fotografia atual.
>
> **Fonte operacional obrigatória:** [PRIME_CURRENT_RETURN_POINT_2026-11-15.md](./PRIME_CURRENT_RETURN_POINT_2026-11-15.md). Leia esse ponto único primeiro. Ele contém o estado mais recente conhecido em 21/12/2026 e aponta para os registros especializados e controles normativos.

### Função de cada documento — sem duplicidade

| Documento | Função | Como manter |
|---|---|---|
| `PRIME_CURRENT_RETURN_POINT_2026-11-15.md` | **Único ponto de retomada operacional**: estado atual, decisões vigentes, bloqueios e próxima ação | Atualizar diretamente na `main` após toda mudança material; verificar read-back. |
| Este `PRIME_AGENT_HANDOFF_2026-11-05.md` | Histórico detalhado e trilha de decisões/evidências de novembro | Preservar checkpoints antigos. Acrescentar apenas correções históricas ou notas de supersessão que ajudem a interpretar o registro; não copiar o estado corrente inteiro para cá. |
| `PRIME_EXECUTION_CLOSURE_LEDGER.md` | Controle de encerramento e critérios de prova por entrega/gate | Atualizar quando a mudança afetar status de conclusão, evidência ou bloqueios de fechamento. |
| ADRs, reconciliações e documentos de cada frente | Fonte técnica especializada | Atualizar no documento da frente quando seus fatos, decisões ou evidências mudarem. O ponto único deve apontar para eles. |

### Estado atual que substitui a leitura operacional deste handoff

- A reconciliação Neon de 21/12 está **OPEN / READ-ONLY**; não há autorização para DDL, migrations, `db push`, `migrate deploy/resolve`, escrita de dados, ingestão, retry/resume, cron/webhook, execução manual/admin ou Teacher Authority.
- A PR #194 permanece **OPEN / DRAFT / UNMERGED**, head `202ea8da5682020bc785a6aec7131714fcc9ae53`. Não tratar preview READY como Production ou E2E.
- A PR #113 foi incorporada por merge `ece0911eb1b85f49b4adcd30affbfa843c5812a8`; ADR-004 é a referência arquitetural vigente para separar Automation/Source Orchestration de Learning Machine e preservar autoridade humana.
- Issue #112 e Closure Ledger continuam sendo controles normativos; não declarar Gates A/B/C fechados sem reconciliação e evidência apropriada.
- `PIPELINE_AUTOMATION_FROZEN=true` permanece inalterado.
- Os quatro arquivos de migrations ainda não recuperados, o drift Prisma/Production e a origem/consumidores de `transcripts.pipelineRunId` permanecem bloqueios abertos, conforme detalhado no ponto único e no relatório Neon.

Este resumo não substitui a leitura do ponto único; em caso de divergência, prevalece o estado atual comprovado no ponto único e nas fontes especializadas referenciadas por ele. Estados de novembro neste handoff permanecem como histórico, não como instruções de execução atuais.

### Regra obrigatória para todos os agentes

Após qualquer mudança material no projeto:
1. atualizar o documento especializado correspondente;
2. atualizar **sempre** o ponto único de retomada na `main`;
3. atualizar o Closure Ledger e/ou Issue #112 quando a mudança afetar aceitação, gates ou encerramento;
4. fazer read-back dos arquivos alterados e registrar commit, SHA e estado real;
5. nunca pedir ao proprietário que sincronize agentes ou escolha qual documento está atualizado.

Não atualizar este handoff como se fosse um segundo ponto único. Não permitir que ele concorra com o ponto único.


---

## 2026-12-23 — RETOMADA OBRIGATÓRIA: INVENTÁRIO INTEGRAL DAS OMISSÕES

Este handoff permanece histórico e subordinado ao ponto único de retomada. A diretriz do proprietário é explícita: **não avançar para novas descobertas ou funcionalidades enquanto o trabalho histórico já identificado não estiver integralmente inventariado, reconciliado e resolvido.** A PR #42 é somente uma das fontes.

- Ponto único atualizado na mesma linha documental: `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`.
- Registro único atualizado: `docs/operations/PRIME_DOCUMENTATION_AUDIT_REGISTER_2026-12-21.md`.
- Inventário consolidado: `docs/operations/PRIME_REPOSITORY_RECONCILIATION_2026-12-22.md`.
- Reconciliação de requisitos #42: `docs/operations/PRIME_PR42_REQUIREMENT_RECONCILIATION_2026-12-23.md`.
- Contagem viva lida no GitHub em 23/12: 146 PRs = 131 autorais (71 merged, 29 abertas, 31 fechadas sem merge) + 15 Dependabot. São 75 PRs não mergeadas, mas não 75 entregas independentes. As 33 branches órfãs do inventário anterior ainda precisam de atualização/read-back.
- PR #223: recuperação seletiva de #42/#46/#30/#52, head `4ce0c0a3c737ad344e212253fb3721750dc04401`, Draft, sem merge. ObservationDebt persistente/shared runner continua pendente.
- PR #224: extensão de #30 e assertions de teste, head `b8db933bf9f869b9da58e788573973521485ca40`, Draft, sem merge. Sobrepõe arquivos da #223; consolidar antes de merge.
- Próximo passo obrigatório: fechar a Fase 0 (inventário de todas as PRs, branches, commits, documentos e requisitos históricos) e a Fase 1 (matriz requisito→main→teste→runtime). Não iniciar features novas.
- Estimativa preliminar de recuperação integral: 13–29 dias úteis, sujeita à revisão após Fase 0/1; não é promessa de data.
- Segurança: main/Production/Neon/dados de alunos/freeze não foram alterados nesta sessão. Nenhum merge, migration, retry, ingestão, publicação ou execução real foi autorizado.



---

## 2026-12-23 — CORREÇÃO DO SNAPSHOT E RESULTADO DA EXTRAÇÃO INDEPENDENTE

O snapshot anterior de 146 PRs ficou desatualizado durante a própria auditoria: novas PRs foram abertas (#225 e #226) e a PR #223 recebeu novos commits. A leitura paginada mais recente do GitHub retornou:

- **148 PRs totais**.
- **133 PRs autorais**: 71 merged, 31 abertas e 31 fechadas sem merge.
- **77 PRs não mergeadas no total**, incluindo 62 autorais e 15 Dependabot.
- **180 branches remotas**.
- **33 branches sem correspondência exata com o campo head.ref de qualquer PR**. Isto confirma a contagem anterior de 33, mas a composição nominal foi atualizada no novo relatório.

Os registros detalhados foram criados nesta branch:
- `PRIME_UNMERGED_PR_AUDIT_2026-12-23.md`
- `PRIME_UNMERGED_PR_INDEX_2026-12-23.csv` (77 PRs)
- `PRIME_ORPHAN_BRANCH_AUDIT_2026-12-23.md` (33 branches)
- `PRIME_RECONCILIATION_MATRIX_SPEC_2026-12-23.md`

**Importante:** o CSV é um índice verificável de 77 PRs com metadados oficiais, não uma auditoria semântica concluída. Os campos de conteúdo, sucessora, commits exclusivos, presença na main, testes e destino permanecem pendentes até a leitura dos diffs e comparações. Não contar 77 PRs como 77 entregas perdidas.

### Sobreposição objetiva identificada: PRs #223–#226

A leitura dos endpoints de arquivos/diffs mostrou:
- #223 contém, além da recuperação documental/corpus e extração pedagógica, mudanças de guardrail CEFR em `lib/canonical-learning-record-contract.ts`, `lib/canonicalization.ts` e `scripts/canonicalization-g2-self-test.mjs`. A #225 contém as mesmas quatro áreas/alterações como PR separada. Classificação inicial: **sobreposição de implementação; #225 parece subconjunto da #223**, pendente de comparação integral de commits e conteúdo.
- #223 contém `lib/narrative/observation-debt.ts`, `lib/narrative/self-correction.ts`, workflow, `package.json` e teste de guardrails. A #226 contém novamente esses dois módulos e parte da mesma integração de workflow/package/teste. Classificação inicial: **sobreposição substancial; #226 parece subconjunto da #223**, mas o self-test tem conteúdo diferente e precisa ser reconciliado por assertions.
- #224 contém ampliação separada dos contratos/prompts não-lossy e do self-test Teacher Intelligence. #223 também toca os mesmos arquivos `lib/pipeline/contracts.ts`, `lib/pipeline/prompts.ts` e `scripts/teacher-intelligence-self-test.mjs`. A #224 não deve ser descartada: seu delta exclusivo precisa ser preservado e consolidado.
- Nenhuma dessas quatro PRs foi mesclada. Não fechar ou mesclar automaticamente; primeiro consolidar o delta semântico e as assertions sem duplicação.

A extração também confirmou que a #223 atualizada passou a conter alterações que antes estavam descritas como frentes separadas. Portanto, o registro anterior que tratava #223/#224 como as únicas linhas de recuperação estava incompleto: #225/#226 agora precisam constar do grafo de sucessoras/duplicatas.

### Correção de prioridade

A Fase 0 permanece aberta. O próximo trabalho deve completar a auditoria de conteúdo das 77 PRs e comparar as 33 branches sem PR correspondente com main e entre si. Só depois a matriz de requisitos poderá receber estado final. A Fase 1 não pode ser considerada concluída com base apenas no inventário de metadados.


## 2026-12-23 — execução da matriz e manifesto das PRs

A auditoria independente executou leitura read-only dos manifestos de arquivos das **77 PRs não mergeadas (77/77)**, incluindo 62 PRs autorais e 15 Dependabot. Isso significa que os caminhos alterados e estatísticas por arquivo foram consultados para todas as 77; **não** significa que os 77 diffs foram semanticamente reconciliados ou que os commits exclusivos foram comparados à main.

Arquivos de trabalho adicionados:
- `PRIME_UNMERGED_PR_FILE_MANIFEST_COVERAGE_2026-12-23.md`: cobertura dos 77 manifestos e agrupamento por domínio.
- `PRIME_RECONCILIATION_MATRIX_SEED_2026-12-23.csv`: primeira matriz por requisito, explicitamente parcial.
- `PRIME_223_226_CONSOLIDATION_2026-12-23.md`: sobreposição e plano de consolidação.
- `PRIME_UNMERGED_PR_AUDIT_2026-12-23.md` e `PRIME_UNMERGED_PR_INDEX_2026-12-23.csv`: índice das 77 PRs.
- `PRIME_ORPHAN_BRANCH_AUDIT_2026-12-23.md`: nomes/SHAs das 33 branches sem PR head correspondente.

Snapshot corrigido: 148 PRs totais; 133 autorais (71 merged, 31 abertas, 31 fechadas sem merge); 77 não mergeadas no total; 180 branches remotas; 33 branches sem PR head correspondente.

A Fase 0 ainda não está fechada: falta ler e comparar semanticamente todos os patches, mapear commits exclusivos/ancestry/sucessoras, comparar as 33 branches órfãs com main e entre si, e ampliar a matriz para cada requisito independente. A Fase 1 ainda não está fechada: main/test/runtime não estão mapeados para todos os requisitos.

Sobre #223–#226: #223 tem sobreposição de conteúdo com #224, #225 e #226; #225 repete o guardrail CEFR da #223; #226 repete módulos de ObservationDebt/self-correction e parte dos gates; #224 contém delta não-lossy que precisa ser preservado. Não mesclar nem fechar antes da consolidação e checks no SHA final.


## 2026-12-23 — handoff específico PR #42

- Ler `docs/architecture/PR42_RECOVERY_MATRIX_2026-12-23.md` antes de retomar a PR #42.
- Os seis documentos históricos estão arquivados somente na branch #223, head `1aa37e682c89df677125242aa4bbc49f16cfad61`; ainda não estão na main.
- PR #227, head `189c35c98be1423d2dd0cd8f5eef836411246c22`, inicia a separação do layout e protege a rota familiar por relação de acesso canônica. CI do head `189c35c98be1423d2dd0cd8f5eef836411246c22` confirmado: três checks GitHub PASS (Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness). Vercel continua FAILURE por rate limit; Preview não verificado.
- Idempotência adicionada até aqui é somente de reconciliação pura da projeção; não é prova de ingestão/retry/persistência.
- Não mesclar #223/#227, não implantar, não escrever em Production/Neon, não reprocessar alunos e não alterar `PIPELINE_AUTOMATION_FROZEN=true` sem nova autorização e provas exigidas.


## 2026-12-23 — retomada executada: correção de estado e próximo ciclo F0/F1

Esta nota prevalece sobre qualquer snapshot anterior conflitante nos cinco documentos de continuidade.

### Estado confirmado nesta retomada
- Inventário GitHub de referência consultado anteriormente nesta mesma auditoria: 148 PRs totais; 133 autorais (71 merged, 31 abertas, 31 fechadas sem merge) e 15 Dependabot; 77 PRs não mergeadas no total. 180 branches remotas; 33 sem correspondência exata com `head.ref` de PR. Os 77 manifestos de arquivos foram consultados, mas isso não equivale à leitura semântica dos 77 patches.
- PR #223: head validado `4d449527dcde60c202b3da8b90977a30956fb12c`; quatro workflows GitHub no SHA exato concluídos com SUCCESS (Student Dashboard Contract, Golden Runtime Witness, Coordination Runtime Witness e Dependency Audit Report). O relatório de auditoria ainda registra baseline de 38 findings (15 high, 2 critical, 20 moderate, 1 low); sucesso do workflow não significa remediação. Preview Vercel desse SHA: NOT VERIFIED / rate limited. PR permanece OPEN/DRAFT/UNMERGED.
- PR #227: head `189c35c98be1423d2dd0cd8f5eef836411246c22`; três workflows GitHub no SHA exato concluídos com SUCCESS (Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness). Preview Vercel: NOT VERIFIED / rate limited. PR permanece OPEN/DRAFT/UNMERGED.
- Na rota familiar da #227, a evidência é o resolver existente `getStudentDashboardState(session.user)`, com verificação do `studentId` esperado e falha fechada. Não descrever isso como prova de uma relação canônica formal aluno-conta, nem como certificação completa de autorização de responsável.
- A PR #223 atual avançou além do snapshot antigo de `1aa37e6...` para `4d44952...`. O arquivo de proveniência #42 permanece na branch da #223, não em `main`; o SHA `1aa37e6...` é histórico, não o head atual.
- #224–#226 continuam sobrepostas à #223; #224 contém delta/assertions que precisam ser comparados e preservados. Nenhuma deve ser mergeada ou fechada por inferência.

### Correção obrigatória de leitura
- A nota anterior que indicava como próxima ação “fechar CI” da #227 está superada: os três workflows exatos acima já passaram. O bloqueio remanescente dessa fatia é Preview não verificado por rate limit e revisão humana; não se deve repetir CI como tarefa pendente.
- Qualquer contagem anterior de 146 PRs / 75 não mergeadas está superada pelo snapshot de 148 / 77 descrito acima.
- Qualquer uso da expressão “canonical learner-access resolver” deve ser corrigido para “resolver existente de conta autenticada para perfil, com verificação do studentId”, sem elevar o alcance da evidência.

### Próximas execuções obrigatórias — sem desvio de escopo
1. Fase 0: ler semanticamente cada patch das 77 PRs não mergeadas; comparar commits/ancestry e deltas exclusivos com `main`; registrar sucessoras, duplicatas, ports seletivos, obsoletas e evidência histórica preservada.
2. Fase 0: comparar as 33 branches sem PR head correspondente com `main` e entre si; classificar commits exclusivos, branches vazias/ancestrais, aliases e destino recomendado.
3. Fase 1: expandir a matriz parcial para unidades de requisito atômicas e mapear cada uma para fonte histórica, estado em `main`, teste, evidência runtime e lacuna; não usar presença documental como prova de comportamento.
4. Consolidar #223–#226 por delta semântico e assertions, sem merge. Manter #227 separada como correção funcional ainda sem Preview validado.
5. Atualizar este ponto, Audit Register, Repository Reconciliation, Handoff e Closure Ledger após cada lote material, com commit SHA e read-back efetivo.

### Limites preservados
Nenhum merge, deploy, Production/Neon write, migration, learner data write, ingestion, retry, execução manual, alteração de autorização ou mudança em `PIPELINE_AUTOMATION_FROZEN=true`. CI sintético não equivale a Preview, runtime autenticado ou E2E real. Fase 0 e Fase 1 permanecem ABERTAS.


## 2026-12-23 — F0: primeira comparação semântica #223–#226

A comparação `main...branch` confirmou branches divergentes: #223 43 commits ahead / 167 behind; #224 4/167; #225 6/167; #226 10/167. Os manifestos de arquivos da comparação registraram respectivamente 26, 4, 4 e 5 caminhos alterados.

Read-back por blob SHA confirmou: (a) #223=#225 nos três arquivos de guardrail G2/canonicalization; (b) #223=#226 nos dois módulos ObservationDebt/self-correction; (c) #223=#224 no Teacher Intelligence self-test. Não confirmou igualdade global das PRs: os prompts e contratos #223/#224 têm blobs diferentes; o self-test pedagógico #223/#226 é distinto (195 vs 164 linhas) e integração de workflow/package também difere. Portanto, #225 tem sobreposição exata nos três arquivos testados; #226 tem sobreposição exata nos dois módulos, mas delta de assertions/gates pendente; #224 ainda requer adjudicação semântica dos contratos/prompts. Nenhuma PR foi fechada ou mergeada.

Esta é uma primeira fatia de F0, não auditoria completa das 77 PRs. F0/F1 continuam ABERTAS. A execução seguinte é enumerar assertions exclusivas #226, resolver diferenças de prompt/contract #224 e avançar no restante das PRs e nas 33 branches sem PR correspondente.


## 2026-12-23 — retomada executada: inventário vivo e auditoria individual #217–#230

### Snapshot de PRs revalidado no GitHub
- Consulta is:pr is:unmerged: **81 PRs não mergeadas** — 66 autorais e 15 Dependabot. Consulta is:pr is:merged: **71 merged**. Total verificado por essas duas consultas: **152 PRs**.
- Das 81 não mergeadas, **34 estão abertas** (29 autorais e 5 Dependabot) e **47 fechadas sem merge** (37 autorais e 10 Dependabot). PR fechada sem merge continua na contagem de não mergeadas.
- As contagens anteriores de 148/77 estão superadas. O último inventário completo de branches disponível continua sendo 181 branches/33 sem PR head correspondente; essa contagem não foi renovada nesta rodada e não deve ser apresentada como snapshot contemporâneo.
- main atual confirmado pelo endpoint de comparação: SHA acc5799ad9676ca42fd0fd92477e9b3be1258a94.

### Disposição técnica registrada — #217 a #220 (fechadas sem merge)
- **#217:** não mergear este head. Remoção de conteúdo hardcoded e neutralização da Journey são válidas como deltas seletivos, mas a proposta isolada não resolveu a autorização relacional do responsável. A UI deve ser reconciliada com #227; a rota precisa ser avaliada com a lane de autorização.
- **#218:** não mergear este head antigo. Preservar resolveAuthorizedLearnerRelation e o modelo AccountLearnerRelation; antes de reapresentar, exigir testes dinâmicos de aluno, responsável, conta não relacionada, relação ausente/expirada, fonte indisponível e identidade da sessão. O estado de Cláudio sem relação ativa permanece bloqueado; nenhuma relação deve ser criada nesta auditoria.
- **#219:** não mergear este head. A migration 20260912031500_add_intelligence_authority_firewall tem checksum confirmado em Production e os quatro modelos @@ignore foram representados pelo self-test; o candidate existente continua candidate. O Dependency Audit exact-head falhou com 38 findings (2 critical, 15 high, 20 moderate, 1 low), contra 3 workflows funcionais bem-sucedidos. Preservar migration/modelos para reapresentação sobre main atual após #195 e revisão dos gates; nenhuma escrita/migration foi feita.
- **#220:** não mergear este head. CI estrutural verde não executa recordTeacherAuthorityDecision em Postgres. Falta witness para concorrência, replay, payload/hash alterado, rollback e read-back do evento; falta definir/validar escopo professor→aluno/tarefa, pois a role persistida teacher/admin isolada não comprova atribuição. Preservar serviço/CAS para rework e integração; nenhuma decisão docente foi aplicada.

### Consolidação semântica #223–#226 — revisão de deltas concluída neste recorte
- #223 atual: 1aa37e682c89df677125242aa4bbc49f16cfad61; 4 workflows exact-head SUCCESS. #224 7630199a4f73dfd3c225df75f25997b6aaf1d539: 3/3 SUCCESS. #225 340a8953742b3b996d7a679bce7dea8242f46c6e: 3/3 SUCCESS. #226 17de07fe5c1e24ddc9261813a26f532c68be7635: Student Dashboard, Golden e Coordination SUCCESS; Dependency Audit FAILURE. Nenhuma PR foi mergeada.
- **#224:** não foi encontrado delta funcional/teste exclusivo após a comparação completa do contrato, prompt e self-test. Os campos do contrato são equivalentes; Teacher Intelligence self-test tem blob idêntico; as instruções de extração não-lossy de #224 estão contempladas na #223, cuja política de Class Report e coaching é mais extensa. Classificação: conteúdo subsumido pela #223, sujeito a review; não fechar a PR automaticamente.
- **#225:** blobs idênticos em contrato CEFR, canonicalization e G2 self-test; o gate G2 correspondente está incluído no workflow mais abrangente da #223. Classificação: conteúdo duplicado/subsumido pela #223, sujeito a review; não fechar automaticamente.
- **#226:** módulos ObservationDebt/self-correction têm blobs idênticos; package.json é semanticamente idêntico (diferença apenas de blob/serialização); o self-test da #223 contém três assertions G2 adicionais (lesson accumulation não autoriza nível, lesson replay exige avaliação formal, formal_assessment autorizado pode passar); o workflow #223 também executa gates mais amplos. Classificação: conteúdo subsumido pela #223; persistência no shared runner continua ausente. Não fechar automaticamente.
- Comparação atual contra main: #223 43 ahead/175 behind; #224 4/175; #225 6/175; #226 10/175. #223 continua candidata consolidada, mas 175 commits atrás e Preview exato não verificado. Manter todas em Draft/abertas até rebase/review e decisão explícita.

### #227 e o limite de autorização da Journey
- #227 189c35c98be1423d2dd0cd8f5eef836411246c22: 3/3 workflows GitHub SUCCESS; Preview exato não verificado por rate limit. Layout learner-data-driven e testes de replay/deduplicação são uma fatia válida.
- A rota chama getStudentDashboardState(session.user). Read-back de lib/student-data.ts mostrou que esse resolver parte do e-mail de sessão e usa allowlist/snapshot de repositório e consultas do dashboard; **não** chama resolveAuthorizedLearnerRelation nem valida AccountLearnerRelation.relationType, validade ou fonte. Portanto, #227 não prova autorização relacional formal de responsável. #218 fechado sem merge contém o resolver relacional, mas precisa ser reapresentado com os testes dinâmicos pendentes.

### #228–#230: sucessoras recentes
- **#228** 8d2bcfe3a650c01face470411776d7bbb1efffed: auditoria documental #169 e seleção de #197 como sucessora funcional mais estreita; 3 workflows exatos SUCCESS. Base 03fdf290..., 102 commits atrás da main atual; não mergear stale branch. A tentativa SQL do checkpoint #228 retornou 401; nenhuma SQL foi executada.
- **#229** 6f7ba2c6f553c3a9ceba991a964b34db8af981c3: 13 commits ahead/45 behind da main atual. O guard de banco witness foi testado localmente com URLs sintéticas; workflow configura o PostgreSQL service exato prime_runtime_witness@localhost:5432 e invoca o guard antes de Prisma/migrations descartáveis. Não foi encontrado workflow run associado ao SHA exato nesta consulta; CI integrado permanece NÃO VERIFICADO. A matriz #42 continua indicando RT-02/03/04/05/06/08/09/10 e outros cenários sem prova.
- **#230** 3105b341688821e014526b21be19afeb7708aa43: branch nova baseada exatamente na main acc5799..., 15 commits ahead/0 behind, 12 caminhos alterados. Reaplica a remoção de Firebase Admin/Firestore do runtime do dashboard identificada em #197; remove lib/firebase-admin.ts, deixa a rota diagnóstica em HTTP 410, acrescenta status current/historical/unavailable e self-test, preservando firebase-admin e scripts/upsert-student-firestore.mjs para manutenção. No último read-back, Coordination Runtime Witness SUCCESS; Student Dashboard Contract e Golden Runtime Witness IN_PROGRESS. Preview não comprovado. PR permanece Draft; não mergear enquanto CI exato não terminar e o comportamento de disponibilidade não for revisto.

### PR #221 — limitação da própria linha documental
- #221 continua OPEN/DRAFT/UNMERGED, head fa60dc10347761859420cf777cef54cb5e02a1b9, base antiga 5a2626109c615cb6e5679024e587552345e2662a. Compare com main atual: diverged, 175 ahead/175 behind, merge base 5a262.... Não integrar esta branch como está; rebase/port documental revisável é necessário. A atualização do índice e das notas preserva o registro histórico, não equivale a incorporação na main.

### Limites e próxima ordem de execução
Nenhum merge, deploy, Production/Neon write, migration, alteração de learner data, retry, ingestão, Teacher Authority ou mudança de PIPELINE_AUTOMATION_FROZEN=true. Próxima ordem: receber/verificar CI exact-head #229 e #230; revalidar #230 diff de status de dados; preparar rebase documental de #221 para main sem copiar arquivos obsoletos; continuar os patches individuais restantes e as branches sem PR correspondente. Fase 0 e Fase 1 permanecem ABERTAS.


## 2026-12-23 — read-back final desta rodada: #230 CI e estado real da PR #221

- PR #230, SHA exato 3105b341688821e014526b21be19afeb7708aa43: **3/3 workflows GitHub Actions SUCCESS** — Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness. Isto fecha a validação GitHub desta fatia; não prova Preview nem Production.
- A tentativa de verificar deployment/Preview #230 via Vercel não foi autorizada pelo escopo da equipe prime-digital-hun-dasboard (403). Portanto Preview permanece **NÃO VERIFICADO**; não houve criação de deployment, reautorização ou alteração de projeto.
- PR #229 SHA 6f7ba2c6f553c3a9ceba991a964b34db8af981c3: nenhuma workflow run foi retornada na consulta exact-head mais recente; CI integrado continua NÃO VERIFICADO. O guard isolado permanece PASS.
- Após as atualizações documentais, a própria PR #221 avançou para head eb82fff779f15084f1695d18980154f026487e88. Compare contra main acc5799ad9676ca42fd0fd92477e9b3be1258a94: diverged, **200 commits ahead / 175 behind**, merge base 5a2626109c615cb6e5679024e587552345e2662a. Não mergear esta branch como está; manter o registro de auditoria e exigir port/rebase documental controlado.
- Contagem viva permanece 152 totais: 71 merged + 81 não mergeadas (66 autorais + 15 Dependabot), 34 abertas e 47 fechadas sem merge.
- Nenhum merge, deployment, Production/Neon write, migration, learner-data mutation, retry, ingestion, Teacher Authority action ou unfreeze ocorreu. Fase 0 e Fase 1 continuam abertas.


## 2026-12-23 — fechamento da rodada de auditoria individual das 77 PRs

### Contagem viva e cobertura
- Snapshot GitHub read-back: **152 PRs totais = 71 merged + 81 não mergeadas**. As 81 não mergeadas são 66 autorais + 15 Dependabot; estado vivo: **23 abertas (todas autorais) + 58 fechadas sem merge (43 autorais + 15 Dependabot)**.
- A checklist nominal original contém **77 PRs únicas**, com **77/77 disposições finais registradas e zero PENDING**. Distribuição de estado na checklist: 31 closed, 27 closed_unmerged, 14 open e 5 open_draft. O índice CSV contém 81 linhas porque acrescenta quatro follow-ups #227–#230; esses quatro não alteram o escopo histórico das 77.
- O CSV PRIME_UNMERGED_PR_INDEX_2026-12-23.csv foi sincronizado com estado, estado de auditoria e disposição das 77 linhas da checklist. Read-back confirmou as atualizações.

### Decisões materiais desta rodada
- #59/#60/#61: absorvidas pela #65 merged. Neon Production read-only confirma migrations do shared runner e Coordination Bus aplicadas; 24 PipelineRuns, zero shared_machine, zero normalizedRunIdentity. Existe um evento VALIDATION_REQUESTED ACKNOWLEDGED, mas isso não prova wake externo/Pipedream ou execução real da Machine.
- #193/#194 e #197–#205; #207–#215; #217–#220; #224–#226: disposições individuais registradas em comentários e na checklist. As PRs fechadas foram encerradas sem merge próprio ou como superseded/duplicadas; os deltas úteis e requisitos de rework foram preservados no registro. #201 foi bloqueada por drift pedagógico real no Family Edition de Gustavo; #200/#202/#203/#204 foram fechadas para consolidação de actions, sem merge individual.
- #195: manter aberta como única candidata Lot H. Artifact audit produção: 8 moderate, zero high/critical; branch 230 behind, Preview rate-limited, exige rebase/lockfile, Preview e review.
- #196: manter aberta como candidata de privacidade; scanner bounded, não DLP abrangente; retenção permanece PROPOSTA NÃO APROVADA, sem TTL/deletion/anonymization.
- #222: manter aberta como candidata de segurança para aplicar PIPELINE_AUTOMATION_FROZEN=true às rotas manuais; falta teste de rota provando 503/redirect e zero side effects, rebase, Preview e review.
- #223: manter aberta como única candidata de recuperação #30/#42/#46/#52; blockers registrados: data/attendance Cláudio não confirmadas no Neon, replay não executado, mismatch CEFR textual Gustavo, ausência de G2 runtime witness, scope teacher→learner, ObservationDebt blank refs/partial sem successor e ausência de fixture runtime non-lossy.
- #224/#225/#226: fechadas sem merge próprio; Prompt2 AI Draft, guard G2 e ObservationDebt foram adjudicados contra #223. #225 reduz gates; #226 tem helpers idênticos e testes incompletos.
- #221: manter OPEN/DRAFT apenas como workspace documental, não integrar como monólito. Head atual dbdff5c826433e84a0422a3a92dbc668cb0300ff, 239 ahead/177 behind, mergeable=false; precisa de port/rebase em PR documental limpa após corrigir registros stale.

### Sucessora #230 e limites
- #230, sucessora limpa da #197, tem 3/3 workflows exact-head SUCCESS; Preview não verificado (Vercel 403). O código ainda precisa filtrar PortfolioProjection por Class Report publicado, marcar proveniência item a item, representar mixed e tratar falha parcial de query. Não aprovar até corrigir.
- Nenhuma PR foi merged por esta rodada. Nenhum deploy Production, Neon write, migration, retry, ingestão, Teacher Authority, learner-data mutation, source replay, OAuth action ou unfreeze foi executado. PIPELINE_AUTOMATION_FROZEN=true permanece.

**Interpretação:** 77/77 significa que cada PR tem decisão e destino documentados; não significa que todas as entregas estejam implementadas ou que os candidatos abertos tenham autorização de merge. Os cinco open_draft acima permanecem condicionados aos critérios explicitados.
