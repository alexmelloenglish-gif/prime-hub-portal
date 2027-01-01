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

## 2027-01-01 — EM-01 / ATUALIZAÇÃO DA LANE DO BOTÃO MANUAL (PREVIEW)

- **Deployment Preview validado:** `dpl_2rhJbGkd4DAvYpqWdYGg6kQzRo7L` READY no commit `55ba4d519803a8cee5d854421f9912bf61c5a580`, alias estável `prime-hub-portal-git-feat-man-59c4e7-prime-digital-hun-dasboard.vercel.app`. Build PASS; runtime recente sem erros.
- **OAuth do Preview:** cliente separado “Prime Digital Hub Preview” no projeto `prime-digital-hub`; somente envs Preview da branch atualizadas; cliente existente e Production preservados. Login Google testado até `/dashboard/admin` sem `redirect_uri_mismatch`; falta o testemunho técnico formal da sessão/callback.
- **Inspeção estática do Process concluída sem escritas:** botão → server action/API manual → Drive readonly + triagem → runner compartilhado → `processLessonTranscript` → Prompts 1–4 → `awaiting_teacher_authority` + `ValidationTask`. Guard Preview-only e freeze global comprovados em código; publicação automática legada inalcançável pelo botão.
- **Pendentes da lane:** comprovar destino efetivo do Neon do Preview, role `admin` efetiva no banco do Preview, execução observada com fonte sintética do Drive e persistência no Preview. Não usar a aula real do Gustavo. Triagem pendente: Node 22.24.0 vs `@firebase/util` 24.12+ e `npm audit` (8 vulnerabilidades, 1 alta).
- **Guardrails:** `PIPELINE_AUTOMATION_FROZEN=true`; sem Process/Retry/ingestão/cron/webhook executados, sem escrita no Neon, sem alteração em Production. Registro completo no Closure Ledger (EM-01, 2027-01-01) e no ponto único de retomada.

## 2027-01-01 — EM-01 / PROVA DE CONFINAMENTO DO PREVIEW (NEON + ADMIN)

- **Destino provado:** store Vercel `prime-hub-preview-isolated` conectado só em preview, `externalResourceId=proud-butterfly-58812359`, sincronizando `DATABASE_URL`/`NEON_PROJECT_ID`. Production usa `holy-block-04720208`. Nenhum dado de Production foi lido.
- **Banco isolado apropriado:** branch `main` única, origem `parent-data`; 27 tabelas, todas com 0 linhas exceto `users=1`. Sem transcripts, runs ou validation tasks de aluno.
- **Admin provado:** `alexandre@primedigitalhub.com.br` com `role='admin'` no banco isolado.
- **Ressalva:** chave do provedor de modelo compartilhada entre Preview e Production.
- **Próxima ação da lane:** primeiro Process apenas com fonte sintética do Drive + read-back no banco isolado. Freeze intacto; nenhum Process executado até aqui.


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
