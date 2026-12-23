# PRIME Digital Hub — ponto único de retomada

**Documento-base:** 15 de novembro de 2026  
**Última atualização operacional:** 21 de dezembro de 2026
**Projeto:** `alexmelloenglish-gif/prime-hub-portal`
**Branch de referência:** `main`
**HEAD da `main` verificado no início da retomada de 21/12/2026 (baseline de entrada; não é SHA de Production):** `af99e65d29a072fd63a4ce1852c799cf9eec4c86`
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

## Produção atual

- **Deployment mais recente observado:** `dpl_CxijiWjnj5R8RhCV7L3eNLgN6YeL`.
- **Commit servido:** `fa2e0282af9d358a8580f5316e619023977de772`.
- **Estado:** `READY` / Production.
- **Domínios:** `www.primedigitalhub.com.br` e `primedigitalhub.com.br`.
- **Projeto Vercel:** `prj_97TXOV8QcAMgFZUbbZ0MaSNjvSXX`.
- **Observação operacional:** o projeto Vercel informa Node `20.x`, enquanto `package.json` declara `node: 22.x`. Tratar como divergência de ambiente a verificar, não como motivo para alterar imediatamente.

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

Executar **um único witness controlado**, com fonte real autorizada e identidade aprovada, usando o protocolo GL-003. Antes disso:

1. obter autorização para a conta de teste e para o learner escolhido;
2. confirmar o provider e o modelo disponíveis;
3. confirmar o deployment e o commit que serão testemunhados;
4. preparar o registro de IDs de fonte, transcript, run, artefatos, decisão docente e read-back;
5. executar sem descongelar a automação global;
6. registrar o primeiro ponto de falha, se houver;
7. somente com trace completo decidir separadamente sobre a ativação automática e sua idempotência.

Se não houver acessos ou autorização, o próximo passo correto é **recuperar o acesso**, não criar um novo pipeline.

## PRs abertos relevantes

- [#171 — reconciliação do estado atual](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/171)
- [#113 — ADR de automação × Learning Machine](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/113)
- [#108 — fechamento operacional da PRIME Engine](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/108)
- [#109 — witnesses e ledger de fechamento](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/109)
- [#110 — checklist de fechamento](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/110)
- [#100 — fundação de privacidade e retenção](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/100)
- [#107 — delimitação do inventário de privacidade](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/107)
- [#168 — lote adicional de remediação de dependências](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/168)
- [#169 — isolamento do runtime histórico Firebase](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/169)
- [#170 — isolamento de snapshots históricos](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/170)

PR aberto não é implementação concluída. Antes de escolher uma frente, verificar se ela ainda é necessária contra o `main` atual.

## Regras de continuidade

- Alexandre não deve ser usado como memória ou sincronizador entre agentes.
- Não solicitar secrets já registrados nas plataformas.
- Nunca colocar secrets em GitHub, issues, PRs, chat ou documentos.
- Não executar SQL de escrita, migrations, movimentos no Drive ou processamento de learner sem autorização explícita.
- Não chamar um problema de resolvido sem commit, deployment e evidência runtime/read-back compatíveis com o tipo de tarefa.

**Ponto de retorno:** este arquivo. **Registro detalhado:** `PRIME_AGENT_HANDOFF_2026-11-05.md`. **Critério de fechamento:** `PRIME_EXECUTION_CLOSURE_LEDGER.md`.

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


---

## 2026-12-23 — INVENTÁRIO INTEGRAL DE OMISSÕES: ESCOPO, ESTADO E REGRA DE CONTINUIDADE

**Diretriz do proprietário:** não avançar para descobertas novas nem para funcionalidades novas enquanto o trabalho histórico já identificado não estiver integralmente inventariado, reconciliado e resolvido. A PR #42 é apenas uma das fontes; não representa o universo da omissão.

### Contagem viva do repositório (GitHub, 23/12/2026)

- 146 PRs no repositório: 131 autorais + 15 Dependabot.
- PRs autorais: 71 merged, 29 abertas e 31 fechadas sem merge.
- PRs não mergeadas: 60 autorais + 15 Dependabot = 75 registros.
- As 75 PRs não equivalem a 75 entregas independentes: existem duplicatas, sucessoras, branches obsoletas, ports seletivos e trabalho já presente na main.
- Esta contagem inclui as novas PRs #223 e #224. O inventário quantitativo anterior de 144 PRs / 129 autorais / 27 abertas foi supersedido.
- A lista integral de PRs foi paginada na API do GitHub (146 registros, páginas 1 e 2). As 33 branches órfãs sem PR autoral, já listadas na seção 5 deste inventário, ainda precisam de read-back atualizado; não declarar essa contagem como atualizada em 23/12.

### Frentes históricas que entram no inventário de omissão

1. **Portfolio vNext / Awareness / memória longitudinal:** #42; contrato unificado, Lesson Archive + Cumulative Learning Memory, separação Projection ≠ Communication, NOW/RECENT/MEMORY, evidências históricas e artefatos de Gustavo, Eduarda e Louise. Parte documental foi recuperada em #221/#223; falta reconciliação de requisito→implementação→teste→runtime.
2. **Guardrails pedagógicos:** #46; autoridade formal para CEFR, self-correction longitudinal e ObservationDebt. Código/self-test recuperados na #223; persistência e integração ao shared runner ainda não comprovadas.
3. **Extração pedagógica não-lossy:** #30; campos de learner production, successful production, errors/instability, support/scaffolding, uptake, corrections, boundaries e next verification; ausência de mudança canônica não pode apagar informação pedagógica. Contrato/prompt recuperados na #223 e ampliação/testes em #224; há sobreposição direta entre as duas PRs e não se deve contar como duas entregas.
4. **Corpus e proveniência Cláudio:** #49/#52; inventário de fontes, replay, auditoria de pasta compartilhada, registro histórico e projeção candidata. Artefatos recuperados na #223; PENDING_TEACHER_AUTHORITY permanece e nenhum estado canônico é autorizado.
5. **Candidate / Review / Publication Firewall:** #18/#19; captura Meet/Gemini isolada, CandidateRecord, revisão append-only, autoridade docente e firewall de publicação. A migration histórica foi aplicada em Production; quatro tabelas antigas e candidato Preview foram observados. Falta reconciliar lifecycle e schema atuais sem reviver a stack obsoleta.
6. **G6 / identidade / autorização:** #35/#36/#37 e sucessoras; relação conta→aluno, vínculo docente/responsável, isolamento A→A/A→B, preflight e prova de runtime. #217/#218 fazem parte da sequência atual, mas CI estrutural não equivale a E2E autenticado.
7. **Governança e constituição da jornada:** #39/#40; canon de governança, master auditor, contextualização da aprendizagem, finalidade da tarefa, linguagem como meio de expressão e versões de Class Report/Portfolio/Dashboard. Requer matriz de adoção e gaps de runtime/renderização.
8. **Auditoria de evidência piloto:** #20 e documentos associados; claims, fontes primárias, limites e proveniência. Preservar como evidência histórica; não promover resumo/claim sem fonte.
9. **Learning Machine / runner / retry / coordenação:** #59, #61/#64/#67/#68, #87/#89/#91/#93, #104/#105, #108–#111 e #206. Distinguir código integrado, sucessões, witnesses sintéticos, triggers conectados e execução real; preservar o shared runner existente, sem reconstrução.
10. **Issue #58 / encerramento operacional:** #108–#111 e Issue #58; retry, autoridade, isolamento, provider resilience, CI, closure ledger e gates A/B/C. As branches antigas não devem ser mescladas em bloco; #220 já porta parte de Teacher Authority.
11. **Autorização one-shot do witness manual:** #193; ciclo completo de emissão, validade, consumo, revogação e auditoria ainda incompleto. Não aplicar migration nem provisionar token.
12. **Neon / Prisma / migrations:** #194/#219 e fontes históricas; 20/20 migrations finalizadas no ledger, apenas 16/20 hashes historicamente comprovados; quatro arquivos-fonte/hash pendentes, quatro tabelas de autoridade fora do schema Prisma principal no snapshot anterior, `transcripts.pipelineRunId` e duas diferenças de nulabilidade. Revalidar estado atual antes de qualquer alteração.
13. **Privacidade / retenção:** #100/#107/#196; inventário limitado, política, TTL, retenção, exclusão/anonymização e áudio. Proposta não é política aprovada nem execução.
14. **Firebase / snapshots / freeze / disponibilidade:** #169/#170/#176/#178/#197; remover dependências de runtime histórico, distinguir dados Neon atuais de snapshots e preservar freeze/proveniência. Comparar sucessoras sem mesclar branches amplas.
15. **Segurança e dependências:** #168/#177/#195 e 15 PRs Dependabot abertas; classificar por dependência, severidade, sobreposição e compatibilidade. Não tratar PR aberta como vulnerabilidade resolvida.
16. **Produto, dashboard e jornadas:** #1, #53–#57, #60/#62/#63/#74–#86, #95–#97 e #175; transcript draft, UI, journeys, family editions, missão, navegação e comunicação. Separar requisitos já incorporados de deltas ainda exclusivos.
17. **Governança documental e anti-retrabalho:** D0–D3, T1–T3, Issue #112, Closure Ledger, índice e ponto único; D2/D3 continuam incompletos, quatro migrations seguem bloqueadas e o witness real não está provado.
18. **Branches órfãs sem PR autoral:** 33 identificadas no inventário anterior, incluindo branches de auditoria/corpus, teacher-review UI/API, dossiês, handoffs incompletos, analytics, candidate de Eduarda, Railway e reconexão. Cada branch deve ser classificada por delta exclusivo e destino; aliases com zero commits ahead não são trabalho novo.

### Recuperação já executada nesta sessão — 23/12

- PR #223, branch `restore/pedagogical-guardrails-2026-12-23`, head `4ce0c0a3c737ad344e212253fb3721750dc04401`: recuperação seletiva de código/self-test #46, contrato/prompt #30, seis documentos históricos #42 e cinco artefatos de corpus/proveniência #52. PR Draft, não merged; CI ainda não foi confirmado como concluído. ObservationDebt persistente/shared-runner permanece pendente.
- PR #224, branch `repair/non-lossy-pedagogical-extraction-2026-12-23`, head `b8db933bf9f869b9da58e788573973521485ca40`: amplia contrato/prompt #30 e acrescenta assertions ao Teacher Intelligence self-test. Draft, não merged; CI exato ainda pendente. Sobrepõe `lib/pipeline/contracts.ts` e `lib/pipeline/prompts.ts` da #223; consolidar em uma única linha antes de qualquer merge.
- PR #221 já contém inventário anterior de PRs/branches, matriz de requisitos #42, registro D0–D3/T1–T3 e arquivos históricos. Seu inventário quantitativo anterior foi atualizado aqui; sua reconciliação semântica ainda não está concluída.
- Nenhuma destas PRs foi mergeada nesta sessão. Nenhuma alteração foi feita em main, Production, Neon, dados de alunos ou freeze.

### Roadmap e cronograma de execução (estimativas de planejamento, não promessas de data)

| Fase | Escopo de saída | Estimativa de esforço | Critério de passagem |
|---|---|---:|---|
| 0 — Congelar o inventário | Fechar contagem PR/branches/commits; reconciliar as 75 PRs não mergeadas, 33 branches órfãs e os artefatos documentais sem criar backlog paralelo | 1–2 dias | Cada registro classificado e ligado a requisitos/deltas; duplicatas e sucessoras identificadas |
| 1 — Requisitos históricos | Matriz completa #42/#46/#30/#49/#52/#18/#19/#20/#35–#40; requisito→main→teste→runtime | 2–4 dias | Nenhum requisito sem estado, fonte e destino |
| 2 — Recuperação de implementação | Consolidar #223/#224; ObservationDebt/runner; candidate-review; G6; governança/narrativa; ports seletivos | 3–7 dias | PRs focadas, testes de domínio e sem atalhos candidate→canonical |
| 3 — Infra/schema e segurança | Quatro migrations/hashes; drift Prisma/Neon; lifecycle #193; privacidade/retenção; Firebase/snapshots; dependências | 3–6 dias | Diff aditivo revisável, checksums e schema explicados; nenhuma escrita Production não autorizada |
| 4 — Regressão e encerramento | Reconciliar #108–#111/Issue #58, CI exact-SHA, isolamento autenticado, Teacher Authority e gates | 2–5 dias | Testes reproduzíveis e cada gate A/B/C com prova própria |
| 5 — Witness real controlado | Uma execução ponta a ponta autorizada, sem descongelar automação global; read-back de fonte até Portfolio/Dashboard | 1–3 dias após bloqueios | Trace real persistido, identidade e autoridade humana comprovadas |
| 6 — Fechamento e handoff | Atualizar ponto único, handoff, register, Closure Ledger, Issue #112 e matriz de evidências; fechar/superar PRs/branches | 1–2 dias | Read-back dos documentos e nenhuma divergência de status |

**Estimativa agregada inicial:** 13–29 dias úteis de trabalho efetivo, com dependências externas e gates de autorização podendo ampliar o calendário. A estimativa só pode ser refinada depois da Fase 0 e da matriz da Fase 1. Não há promessa de data final antes de medir o delta real.

### Regra de parada e prioridade

A sequência acima é uma fila de recuperação, não autorização para novas funcionalidades. A Fase 0 e a Fase 1 têm prioridade exclusiva até o inventário fechar. Não abrir frentes novas, não reprocessar alunos, não aplicar migrations, não fazer merge/deploy/Production writes e não remover `PIPELINE_AUTOMATION_FROZEN=true` sem autorização explícita. O trabalho só conta como recuperado quando o estado correspondente for comprovado; documentação, branch, CI sintético e PR aberta não equivalem a runtime concluído.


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


## 2026-12-23 — retomada PR #42 / execução funcional controlada

- Matriz específica arquivada em `docs/architecture/PR42_RECOVERY_MATRIX_2026-12-23.md`. Ela mantém os 17 blocos contratuais, 15 critérios Golden Witness e 12 caminhos históricos, corrigindo a localização dos documentos: os seis documentos estão na branch de recuperação da PR #223, não na `main`.
- PR #223: branch `restore/pedagogical-guardrails-2026-12-23`, head `1aa37e682c89df677125242aa4bbc49f16cfad61`. Os seis documentos foram movidos para `docs/architecture/provenance/pr-42-2026-09-20/`; README e read-back confirmam SHA histórico e limites de prova. PR permanece Draft/Unmerged.
- PR #227: branch `fix/pr42-learner-journey-data-driven-2026-12-23`, head `189c35c98be1423d2dd0cd8f5eef836411246c22`. Remove dados específicos de Gustavo do layout compartilhado, protege a rota familiar via `getStudentDashboardState` e adiciona testes de regressão e replay puro da projeção.
- O teste de idempotência cobre somente reconciliação determinística/read-only da projeção e deduplicação por `lessonId`; não certifica ingestão, persistência, retry ou replay end-to-end.
- No head `189c35c98be1423d2dd0cd8f5eef836411246c22`, os três workflows GitHub aplicáveis passaram: Student Dashboard Contract (TypeScript, self-tests, canonical strict, G6, Shared Learning Machine e Next build), Golden Runtime Witness e Coordination Runtime Witness. Vercel falhou por rate limit de deploy; Preview exato NÃO VERIFICADO. O primeiro head falhou por `familyMode` ausente e por alteração scripts-only no `package.json`; ambas foram corrigidas. O manifesto foi restaurado byte a byte ao conteúdo de main.
- Sem merge, deploy, Production write, Neon/migration, ingestão, retry, alteração de dados de aluno ou mudança do freeze. `PIPELINE_AUTOMATION_FROZEN=true` permanece.
- Próximo passo: fechar CI do head atual #227; depois continuar os critérios Golden Witness pendentes e a portabilidade independente da Family Journey. Fase 0/Fase 1 do inventário geral permanecem abertas.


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


## 2026-12-23 — assertions exclusivas identificadas em #223 vs #226

Leitura do self-test `scripts/pedagogical-guardrails-self-test.mjs` confirmou que a versão #223 tem três assertions de CEFR ausentes na versão #226: (1) `lesson_accumulation` não autoriza transição mesmo com assessmentReference, autorização pedagógica e update explícito; (2) `lesson_replay` sem avaliação formal deve retornar erro de formal assessment; (3) somente o caso `formal_assessment` com processo identificado, autorização pedagógica e update explícito passa. As demais seções de ObservationDebt/self-correction foram observadas em ambas; os dois módulos de domínio têm blobs idênticos. Portanto, o self-test #226 é um subconjunto do #223 no recorte verificado, e essas três assertions adicionais da #223 devem ser preservadas. Isso fecha a dúvida sobre esse delta específico, não prova persistência/shared-runner nem encerra a auditoria total.


## 2026-12-23 — retomada da auditoria individual das 77 PRs: PR #207

- A checklist individual foi avançada com a auditoria profunda da PR #207. A decisão registrada é **NÃO MERGEAR COMO ESTÁ**: a atualização de Lucide está misturada a uma alteração destrutiva/incompatível do lockfile que remove Prisma CLI 5.22.0, necessário pelos scripts `prisma generate` e pelos workflows `npx prisma db push`.
- PR #207: head `4a973bf7a4d1c4f67c2a6a9bc3057d006c4f4a6f`; comparação com a main consultada (`6e3529ecc556c73b82e11091cd3f9fce675645e6`) = 1 ahead / 193 behind. Student Dashboard Contract falhou no TypeScript com tipos Prisma ausentes; Golden Runtime e Coordination Runtime falharam porque `npx` baixou Prisma `8.0.0-rc.46`, que não oferece `prisma db push`; Dependency Audit falhou por achados high/critical; Vercel reportou ERROR. Nenhum Preview válido.
- Correção exigida antes de reconsiderar: rebase sobre main atual, declarar versão estável e alinhada do Prisma CLI no manifest, regenerar lockfile consistente, preservar os comandos atuais e repetir todos os gates no mesmo SHA. O relatório detalhado e a decisão estão na checklist, seção “Fechamento da auditoria profunda — PR #207”.
- **Próxima PR na fila nominal: #208.** Prosseguir com diff, ancestry, main atual, sucessoras/sobreposições, comentários/reviews, workflows exact-head e destino individual. Não tratar os manifests 77/77 como revisão semântica completa.
- Estado de segurança inalterado: nenhuma PR mergeada/fechada por esta auditoria; nenhuma alteração em Production, Neon, banco, migrations, secrets, dados de alunos ou `PIPELINE_AUTOMATION_FROZEN`.
- Esta atualização foi gravada no branch documental `docs/prime-repository-reconciliation-2026-12-22` da PR #221 e submetida a read-back; não foi mergeada na main.


## 2026-12-23 — auditoria individual das PRs #207 e #208

- Checklist avançada com decisões profundas para #207 e #208; ambas permanecem abertas e **não devem ser mergeadas como estão**.
- #207 (Lucide 0.344.0 → 1.94.0): além do bump, o lockfile remove Prisma CLI 5.22.0. Os workflows exact-head falharam: TypeScript sem tipos Prisma gerados; Golden/Coordination tentaram baixar Prisma 8.0.0-rc.46, incompatível com o comando `prisma db push`; audit high/critical; Vercel ERROR. Head `4a973bf7...`, 1 ahead / 193 behind da main consultada.
- #208 (Firebase Admin 13.8.0 → 14.7.0): repete a remoção do Prisma CLI e as mesmas falhas de TypeScript/witnesses; adicionalmente, a resolução trouxe `@firebase/util@1.15.4` exigindo Node >=24.12.0 enquanto o projeto/runner usa Node 22.24.0 (EBADENGINE). Audit high/critical; Vercel ERROR. Head `ae22da13...`, 1 ahead / 193 behind.
- Correção transversal antes de reconsiderar qualquer uma: declarar Prisma CLI estável e alinhado com `@prisma/client` no manifest, regenerar lockfile consistente, preservar os comandos existentes e validar engines transitivas; rebasear e repetir todos os gates no mesmo SHA. Não elevar Node nem mudar para Prisma 8 como correção ad hoc.
- **Próxima PR da fila: #209.**
- Registros detalhados, com logs exact-head e destinos, estão na checklist individual. Escritas documentais realizadas somente no branch da PR #221; read-back confirmou os blobs. Main e Production não foram alteradas; nenhum merge, deploy, migration, write de banco, learner state ou freeze foi executado.


## 2026-12-23 — encerramento da PR #208
- PR #208 foi fechada sem merge após revisão individual completa. GitHub read-back confirmou `closed`, `merged=false`, head `ae22da13bc0bbf7d7cb40b200225155c2965497e`.
- Fundamentação: lockfile remove Prisma CLI necessário; exact-head falha nos quatro workflows; Prisma 8 RC baixado implicitamente não aceita `prisma db push`; árvore inclui `@firebase/util@1.15.4` exigindo Node >=24.12 enquanto projeto declara Node 22.x; Vercel ERROR; PR divergida 1 ahead/194 behind e sem review aprovada. Comentário detalhado publicado na PR.
- Esta decisão rejeita a implementação da PR, não a atualização futura do Firebase Admin. Uma nova PR deverá corrigir Prisma/lockfile, resolver compatibilidade de engines e passar os gates no mesmo SHA.
- Checklist e ponto de retorno atualizados neste branch documental; próximo item nominal #209.


## 2026-12-23 — encerramento da PR #209
- PR #209 fechada sem merge; read-back GitHub confirmou `closed`, `merged=false`, head `896c4dc07084a625bb52870630566a18de97c4b6`. Comentário com a decisão foi publicado.
- O bump @vercel/oidc 3.8.4→6.0.5 remove Prisma CLI 5.22.0 do lockfile; Student Dashboard Contract, Golden Runtime Witness, Coordination Runtime Witness e Dependency Audit falharam no exact-head; Vercel reportou FAILURE. A dependência exige Node >=22, alinhado ao projeto. O uso de `getVercelOidcToken` exige teste de compatibilidade API em nova PR, sem presumir quebra.
- Nenhum merge, Production deploy, banco, migration, secret ou dado de aluno alterado. Próxima PR nominal: #210.


## 2026-12-23 — encerramento da PR #210
- PR #210 fechada sem merge; GitHub read-back confirmou `closed`, `merged=false`, head `982ac623e57e9bc546c56e355c42e56d8a31f051`; comentário com a decisão publicado.
- Bump TypeScript 7.1.2 rejeitado como mudança isolada: lockfile remove Prisma CLI; exact-head falha nos Student Dashboard Contract, Golden Runtime, Coordination Runtime e Dependency Audit; Vercel FAILURE; `@typescript-eslint/parser@8.76.0` declara peer TypeScript <6.1.0. Nova tentativa exige migração coordenada da toolchain, Prisma CLI explícito e todos os gates verdes no mesmo SHA.
- Próxima PR nominal: #211. Nenhuma alteração em Production, banco, migrations, secrets ou dados de alunos.


## 2026-12-23 — encerramento da PR #211
- PR #211 fechada sem merge; GitHub read-back confirmou closed/merged=false, head e53e2bab97a7bf70e64c9576bc11b6b6fe495ed6. Comentário de decisão publicado.
- Prisma Client 7.10.1 isolado não é migração Prisma 7: o lockfile perde Prisma CLI; não há prisma.config.ts; schema mantém url/directUrl no datasource; build/scripts exigem prisma generate, db push, migrate e studio. Os quatro gates exact-head falham e Vercel reporta FAILURE. Node 22 atende ao engine do Client 7; não foi a causa.
- O drift de Prisma CLI na main é preexistente e deve ser corrigido por migração coordenada, sem tocar no banco Production. Próxima PR nominal: #212.


## 2026-12-23 — encerramento da PR #212
- PR #212 fechada sem merge; GitHub read-back confirmou closed/merged=false, head 02445a168a0f65621bb3d88c1105f274cb18127a. Comentário de decisão publicado.
- Next 16.5.3 é atualização major com avisos de segurança relevantes no release body, mas PR não coordena React 18, eslint-config-next 15 e migração de aplicação; remove Prisma CLI do lockfile; quatro gates exact-head e Vercel falham. Exige nova migração coordenada com Prisma CLI e runtime gates verdes.
- Próxima PR nominal: #213. Nenhuma alteração em Production, banco, migrations, secrets ou dados de alunos.


## 2026-12-23 — encerramento da PR #207
- PR #207 fechada sem merge; read-back confirmou closed/merged=false, head 4a973bf7a4d1c4f67c2a6a9bc3057d006c4f4a6f; comentário de auditoria publicado.
- Motivo: lockfile remove Prisma CLI requerido pelos scripts e workflows; Student Dashboard Contract, Golden Runtime, Coordination Runtime e Dependency Audit falham; Vercel ERROR. Rejeitada esta implementação do bump Lucide, não o upgrade isolado após correção do contrato Prisma. Main tem drift preexistente: CLI ausente no package.json, presente no lockfile antigo.


## 2026-12-23 — encerramento da PR #213
- PR #213 fechada sem merge; GitHub read-back confirmou closed/merged=false, head 294ef4fb6b5d1ac64706f79c55281c0646495280. Comentário de decisão publicado.
- @types/node 26 não acompanha runtime Node 22.x; além disso o lockfile remove Prisma CLI e os quatro gates exact-head falham; Vercel FAILURE. Recriar com tipos Node 22, Prisma CLI explícito e gates verdes no mesmo SHA.
- Próxima PR nominal: #214. Nenhuma alteração em Production, banco, migrations, secrets ou dados de alunos.


## 2026-12-23 — encerramento da PR #214
- PR #214 fechada sem merge; read-back confirmou closed/merged=false, head 77a7dfc22ddffee9dd34a99e1a46bdf8a0ba7fd9. Comentário publicado.
- ReactDOM 19 e tipos DOM19 não podem entrar com React 18 e @types/react 18: peer ranges incompatíveis; lockfile remove Prisma CLI; quatro gates exact-head falham e Vercel não passou. Nova tentativa exige atualização coordenada dos quatro pacotes React e compatibilidade Next/NextAuth, além de Prisma CLI explícito.
- Próxima PR nominal: #215.


## 2026-12-23 — encerramento da PR #215
- PR #215 fechada sem merge; read-back confirmou closed/merged=false, head 0802035e99c452d7b44f624373f08089d860a0be; comentário publicado.
- tailwind-merge 3.7.3 é para Tailwind 4; repositório mantém Tailwind 3.4.17, cujo README do pacote indica permanecer em tailwind-merge 2.6.0. Lockfile também remove Prisma CLI; quatro gates exact-head e Vercel falham. Próxima PR nominal: #216.


## 2026-12-23 — encerramento da PR #205
- PR #205 fechada sem merge; GitHub read-back confirmou closed/merged=false, head 1165a1c6c3cc322c910249c5a6bc005dd60c5df4; comentário publicado.
- sharp 0.35.6, autoprefixer 10.7.1 e postcss 8.5.35 são updates razoáveis em si, mas esta branch também remove Prisma CLI e o lockfile; os quatro gates exact-head e Vercel falham; base 194 commits atrás. Recriar os updates na main atual, sem remover dependência alheia ao escopo, e validar no mesmo SHA.
- #216 não aparece na checklist de 77 PRs e GitHub retorna 404; próximo item listado é #217.


## 2026-12-23 — encerramento da PR #217
- PR #217 fechada sem merge separado; read-back confirmou closed/merged=false, head 1dfd8c93d6569fe01ff788602e76aa480ab1be60. Comentário de decisão publicado.
- Preservar seletivamente UI learner-neutral, evidência somente de Class Reports publicados e remoção de progresso fixo na lane #218. Antes de integração, ocultar também a seção NOW IT’S YOUR TURN em publicMode e manter guard de relação persistida; #217 e #218 alteram a mesma rota. Três checks passaram e Preview foi publicado, mas sem teste de autorização dinâmica; branch draft e 175 commits behind.
- Próxima PR nominal: #218.


## 2026-12-23 — encerramento da PR #218
- PR #218 fechada sem merge; read-back confirmou closed/merged=false, head 4ecb8a50da430441381c81abd5250b27c8f49397; comentário publicado.
- Preservar resolver persistido e G6 witness. Golden, Coordination e Student Dashboard SUCCESS; G6 synthetic witness PASS; Preview Ready. auth.ts mapeia email→User.id→session.user.id quando DATABASE_URL existe; Neon Production read-only confirmou relações ativas e tipos esperados para as duas contas Gustavo. Ainda faltam testes dinâmicos de sessão/rota. PR draft e 175 commits behind.
- Dependency Audit exact-head: 38 vulnerabilidades (2 critical, 15 high, 20 moderate, 1 low), diferente da contagem 2 critical/12 high no body. Recriar após rebase e baseline de dependências remediada; sem writes em Production. Próxima PR #219.


## 2026-12-23 — encerramento da PR #219
- PR #219 fechada sem merge; read-back confirmou closed/merged=false, head 89a6cf29eda1d3fa34521641f6ba871dc93f2ad5. Comentário de auditoria publicado.
- Neon Production consultado somente leitura: migration `20260912031500_add_intelligence_authority_firewall` aplicada e checksum exato `3ef0165f...`; contagens das quatro tabelas 1/0/0/0; único candidate continua candidate/review-required. Self-test de checksum/modelos @@ignore passou; quatro workflows funcionais SUCCESS e Preview DEPLOYED.
- Não integrar este head: draft e 175 commits behind; Dependency Audit exact-head FAILURE com 2 critical/15 high (38 totais). Preservar a fonte SQL exata e modelos ignored para nova PR após rebase e gate de segurança verde; nenhuma escrita Production.
- Próxima PR nominal: #220.


## 2026-12-23 — encerramento da PR #220
- PR #220 fechada sem merge; read-back confirmou closed/merged=false, head c07fb887393ab12aaa6cdaa9e6a5fd8d8247b8ec; comentário publicado.
- CAS/transação e hash são boa direção; três workflows e Preview passaram, mas o teste novo é estrutural e o G2 runtime proof não executa o serviço de decisão. Faltam testes reais de concorrência, replay, payload alterado, evento persistido e escopo de teacher por aluno. Draft e 175 commits behind.
- Reapresentar após rebase e testes de integração em banco descartável; nenhuma ValidationTask ou decisão docente foi alterada.


## 2026-12-23 — encerramento da PR #193
- PR #193 fechada sem merge; read-back confirmou closed/merged=false, head 72974f525d5cccc9a5fbd30d53ef37c78d9b3388. Comentário de decisão publicado.
- O witness one-shot em Postgres descartável passou (concorrência, replay, source exato/incorreto, expiração, janela >15 min, nenhum token bruto); quatro workflows SUCCESS, Preview DEPLOYED. Neon Production read-only confirmou tabela ausente.
- Não integrar head: 352 commits behind/draft; migration sem CHECKs e documentação incorreta sobre DB rejeitar inserts; falta teste HTTP end-to-end. Preservar serviço/witness para PR nova rebaseada e alinhada a #206/#222. Nenhum token, migration, source, dado de aluno ou alteração de freeze.


## 2026-12-23 — encerramento da PR #194
- PR #194 fechada sem merge; read-back confirmou closed/merged=false, head bfa437fa359feae811037ab9f17e10d89575106e; comentário publicado.
- O único arquivo da PR já está integralmente na main, com provenance addendum explícito; não há delta exclusivo. Fechada como superseded, sem reaplicar. O relatório de 21/12 permanece snapshot histórico, não revalidação completa.


## 2026-12-23 — auditoria individual da PR #195
- Destino: manter aberta/draft como única candidata de remediação Lot H; não mergear head atual. Head `ef474e3d1c54413afd3b20e5a6c79147e0b8a8ff`, 5 ahead/230 behind, sem review. Comentário publicado.
- Diff só package manifests/lock. `npm ci` e quatro workflows exact-head SUCCESS. Artifact `17416261376` confirma audit de produção com 8 moderate, 0 high, 0 critical; npm ci reportou 19 moderate na árvore completa. Declara Prisma CLI 5.22.0 explicitamente, OIDC 4.0.8 e PostCSS 8.5.23, com overrides Lot H.
- Vercel Preview bloqueado por rate limit da conta (>100 deployments/day), não por erro de build; Preview permanece não validado. Rebase/regen lockfile sobre main atual, repetir quatro workflows, obter Preview e review antes de merge. Não promover 0 vulnerability: permanecem 8 moderate.


## 2026-12-23 — auditoria individual da PR #196
- Destino: manter aberta/draft como candidata a merge após rebase e review; não operacionalizar a política. Head `387b874030bf9a9a2c419f8e104270b862aaf76f`, 8 ahead/230 behind. Comentário publicado.
- Inventário limitado a git ls-files, padrões de e-mail/Google Docs e output só agregado; explicitamente não é DLP abrangente. Três workflows SUCCESS e Vercel Preview READY. Workflow da main preservado com um step novo.
- Retenção 12/24 meses, 90 dias áudio, 180 dias eventos é PROPOSTA NÃO APROVADA; nenhum TTL, deletion, anonymization, migration, job ou write. Rebase/review e gates no mesmo SHA antes do merge.


## 2026-12-23 — encerramento da PR #197
- PR #197 fechada sem merge; read-back confirmou closed/merged=false, head 2c43edc9c7b360c816e01e9580abce8915407a74. Comentário publicado.
- A remoção Firebase Admin/Firestore é válida, mas a branch está 230 commits behind e foi substituída pela #230 sobre main atual. #230 ainda herda bloqueios de provenance: PortfolioProjection sem vínculo a Class Report publicado, mistura de itens Neon/snapshot sem origem por item, ausência de estado mixed e tratamento incorreto de falha parcial de consulta. Corrigir e validar na #230; não usar #197 isoladamente.
- Preservar script de manutenção Firestore e dependência; nenhuma credencial, Firestore, Neon, Production ou freeze foi alterado.


## 2026-12-23 — encerramento da PR #198
- PR #198 fechada sem merge; read-back confirmou closed/merged=false, head 032d208f596c68eeadabeb2f27971e8e9fa2780f. Comentário publicado.
- Checkpoint documental de 21/12 substituído pelo ponto único/audit register atual da main. A afirmação de transcript fallback na rota manual é falsa no código atual: main exige sourceFileId. Fechada como superseded; não reaplicar snapshot.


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


## 2026-12-23 — encerramento da PR #199
- PR #199 fechada sem merge; read-back confirmou closed/merged=false, head 3f07b7a88af9c0b3ae1ad2ffe1f5375a51c03c99. Comentário publicado.
- Apêndice de handoff histórico foi rejeitado por afirmar fallback de transcript inexistente na main e estado incorreto da #192. O code path webhook/cron quando freeze false é verdadeiro, mas não prova execução Production; freeze permanece true. Não copiar o apêndice; ponto único atual permanece autoridade.


## 2026-12-23 — encerramento da PR #200
- PR #200 fechada sem merge próprio; read-back confirmou closed/merged=false, head 25f8a71712ca8c09ecc7792b45398f39bd1614b8. Comentário publicado.
- Upload-artifact v7 compatível com uso atual (archive default ZIP; glob múltiplo no Golden); quatro workflows SUCCESS e Preview READY. Consolidar com #201–#204 em um lote, pinando todos os actions por SHA completo e reexecutando os gates no mesmo SHA.


## 2026-12-23 — encerramento da PR #201
- PR #201 fechada sem merge; read-back confirmou closed/merged=false, head 5b94fe6c0b61b721990a87bf0b347472f5ca2a63; comentário publicado.
- Cinco workflows SUCCESS e Preview READY; o sexto falhou no Generated Portfolio Drift gate. O generator alterou material pedagógico do Family Edition de Gustavo; requer revisão de evidência/owner, não pode ser absorvido automaticamente num bump de checkout. Preservar checkout v7 no lote #200/#202/#203/#204 e resolver portfólio separadamente.


## 2026-12-23 — read-back final desta rodada: #230 CI e estado real da PR #221

- PR #230, SHA exato 3105b341688821e014526b21be19afeb7708aa43: **3/3 workflows GitHub Actions SUCCESS** — Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness. Isto fecha a validação GitHub desta fatia; não prova Preview nem Production.
- A tentativa de verificar deployment/Preview #230 via Vercel não foi autorizada pelo escopo da equipe prime-digital-hun-dasboard (403). Portanto Preview permanece **NÃO VERIFICADO**; não houve criação de deployment, reautorização ou alteração de projeto.
- PR #229 SHA 6f7ba2c6f553c3a9ceba991a964b34db8af981c3: nenhuma workflow run foi retornada na consulta exact-head mais recente; CI integrado continua NÃO VERIFICADO. O guard isolado permanece PASS.
- Após as atualizações documentais, a própria PR #221 avançou para head eb82fff779f15084f1695d18980154f026487e88. Compare contra main acc5799ad9676ca42fd0fd92477e9b3be1258a94: diverged, **200 commits ahead / 175 behind**, merge base 5a2626109c615cb6e5679024e587552345e2662a. Não mergear esta branch como está; manter o registro de auditoria e exigir port/rebase documental controlado.
- Contagem viva permanece 152 totais: 71 merged + 81 não mergeadas (66 autorais + 15 Dependabot), 34 abertas e 47 fechadas sem merge.
- Nenhum merge, deployment, Production/Neon write, migration, learner-data mutation, retry, ingestion, Teacher Authority action ou unfreeze ocorreu. Fase 0 e Fase 1 continuam abertas.


## 2026-12-23 — encerramento da PR #202
- PR #202 fechada sem merge próprio; read-back confirmou closed/merged=false, head 9b24701ca7a992445b5fc8e7ed8d10f3fa30a4bb. Comentário publicado.
- download-artifact v8.0.2 por SHA completo compatível com caller name/path; quatro workflows SUCCESS e Preview READY. Preservar no lote consolidado #200/#203/#204; rebase, pin SHA completo e revalidar no mesmo SHA.


## 2026-12-23 — encerramento da PR #203
- PR #203 fechada sem merge próprio; read-back confirmou closed/merged=false, head 308d3bbab198a646625ef5152df00420dcd4c99b. Comentário publicado.
- setup-node v7 mantém Node22 para o projeto; cinco workflows SUCCESS, mas Family Portfolio drift falha no conteúdo de Gustavo; Preview READY. Preservar no lote consolidado #200/#202/#204, resolver o portfólio separadamente e revalidar todos os workflows.


## 2026-12-23 — encerramento da PR #204
- PR #204 fechada sem merge próprio; read-back confirmou closed/merged=false, head aeee62b91cf800af3a410e1da67f7edbfb790ae2. Comentário publicado.
- github-script v9 compatível com script atual (require só para node:fs/node:crypto; github/context/core injetados; sem require('@actions/github')/getOctokit); quatro workflows SUCCESS e Preview READY. Preservar no lote #200/#202/#203 com pin SHA completo; #201 é bloqueio de conteúdo separado.


## 2026-12-23 — revalidação final das PRs #59, #60 e #61
- #59/#60/#61 foram absorvidas pela #65, merged em `57e2d633f0f6b1a87a3f13fa1baec1783e47f877`; PRs originais permanecem closed/unmerged. Comentários de disposição publicados.
- Neon Production read-only: migration do shared-runner aplicada em 30/09; `pipeline_runs` 24 total, 0 `shared_machine`, 0 normalizedRunIdentity. Portanto schema presente/aplicado, sem prova de Machine run em Production.
- Bridge canônica presente na main. Coordination Phase 1/2 migrations aplicadas; 1 evento `VALIDATION_REQUESTED` ACKNOWLEDGED, dispatchAttempts=1, claimedBy=null. Isso prova persistência/ACK, não Pipedream delivery/wake externo.
- Nenhuma escrita, migration, source trigger, dispatch, retry, Production mutation ou alteração do freeze ocorreu.


## 2026-12-23 — auditoria individual da PR #222
- Destino: manter aberta/draft como candidata de segurança; não mergear o head atual. Head `b23794dbfa2b70600fab22cea01004470150663e`, 6 ahead/175 behind, sem review. Comentário publicado.
- A main tem freeze true, mas manual API, retry, Server Action e inbox ainda permitiam bypass. #222 adiciona 503/redirect/hide button sem mudar o freeze e preserva sourceFileId obrigatório. Três workflows SUCCESS; Vercel CANCELED. Falta teste dinâmico que prove 503/redirect e zero side effect. Rebase, testar, Preview e review antes de merge.
- Nenhuma execução/retry/ingestão, migration, Production write ou alteração de learner data ocorreu.


## 2026-12-23 — auditoria individual da PR #223
- Destino: manter aberta/draft como candidata única de recuperação #30/#42/#46/#52; não mergear head `1aa37e682c89df677125242aa4bbc49f16cfad61` (43 ahead/175 behind, sem review). Comentário publicado.
- Quatro workflows exact-head SUCCESS; Preview não verificado no SHA atual por rate limit.
- Neon read-only confirmou transcript Cláudio de 93.426 chars e identity/sourceFileId; pipeline run 403. Não confirmou `effectiveAt`, data pedagógica ou attendance; sem AttendanceRecord 17/08. O candidate diz replay included, mas safeNextStep diz replay pendente. Rebaixar data/presença e corrigir nome/estado de replay.
- G2 guard compara CEFR strings literalmente: canonical A1 vs package `A1 — progressing toward A2` com no_change dispara formal assessment requirement; G2 runtime não testa essa regra. Helper/teste diverge do enforcement. Reviewer role não prova assignment scope. ObservationDebt fecha TESTED_PARTIAL sem successor e aceita evidenceRefs vazia; helper não é persistência. Non-lossy prompt precisa fixture runtime.
- Dependency Audit ainda reporta 2 critical/15 high; scripts-only detector não é remediação. Corrigir, rebase, repetir 4 workflows + Preview + review. Nenhuma replay/canonicalization/CEFR/Production write.


## 2026-12-23 — encerramento da PR #224
- PR #224 fechada sem merge próprio; read-back confirmou closed/merged=false, head 7630199a4f73dfd3c225df75f25997b6aaf1d539. Comentário publicado.
- Diff real é Prompt1/2 + contratos, não novo teacher-review gate. Prompt2 AI Draft mantém `draft`/`non_authoritative`/`not_proven`; quatro workflows e Preview passam, mas self-test não cobre nova regra. Portar seletivamente para #223 e testar draft não exposto ao learner antes de published. Sobreposição direta, branch draft e 175 behind.


## 2026-12-23 — encerramento da PR #225
- PR #225 fechada sem merge; read-back confirmou closed/merged=false, head 340a8953742b3b996d7a679bce7dea8242f46c6e; comentário publicado.
- Contrato/canonicalization/G2 self-test são blobs idênticos à #223; workflow #225 remove três gates de #223 e reduz cobertura. Fechada como duplicada. O guard CEFR compartilhado compara strings literais e bloqueia `A1`→`A1 — progressing toward A2` mesmo com `no_change`; falta runtime witness. Corrigir na #223, não reaplicar #225.


## 2026-12-23 — encerramento da PR #226
- PR #226 fechada sem merge; read-back confirmou closed/merged=false, head 17de07fe5c1e24ddc9261813a26f532c68be7635; comentário publicado.
- Helpers de ObservationDebt/self-correction são idênticos à #223; #223 tem gates mais completos. #226 falha Dependency Audit e não tem Preview; helpers não persistem. Corrigir em #223 refs vazias, TESTED_PARTIAL sem successor e existência de evidenceId; manter event-only sem estágio de proficiência.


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
- #221: manter OPEN/DRAFT apenas como workspace documental, não integrar como monólito. Head atual 2f68c9612cf99bbf1c0194336fb2a75a543a3cec, 227 ahead/177 behind, mergeable=false; precisa de port/rebase em PR documental limpa após corrigir registros stale.

### Sucessora #230 e limites
- #230, sucessora limpa da #197, tem 3/3 workflows exact-head SUCCESS; Preview não verificado (Vercel 403). O código ainda precisa filtrar PortfolioProjection por Class Report publicado, marcar proveniência item a item, representar mixed e tratar falha parcial de query. Não aprovar até corrigir.
- Nenhuma PR foi merged por esta rodada. Nenhum deploy Production, Neon write, migration, retry, ingestão, Teacher Authority, learner-data mutation, source replay, OAuth action ou unfreeze foi executado. PIPELINE_AUTOMATION_FROZEN=true permanece.

**Interpretação:** 77/77 significa que cada PR tem decisão e destino documentados; não significa que todas as entregas estejam implementadas ou que os candidatos abertos tenham autorização de merge. Os cinco open_draft acima permanecem condicionados aos critérios explicitados.
