# Neon Production — reconciliação de migrations e schema

**Data da verificação:** 21/12/2026  
**Ambiente:** Neon Production — projeto `holy-block-04720208`, branch `main`, database `neondb`  
**Repositório de referência:** `alexmelloenglish-gif/prime-hub-portal`  
**Status:** **ABERTA — NÃO AUTORIZA ESCRITAS EM PRODUCTION**

## 1. Escopo e segurança

Foram realizadas consultas read-only ao banco Production e inspeções read-only do repositório/histórico disponível. Nenhuma operação de escrita, DDL, migration, ingestão, retry ou alteração de configuração foi executada nesta verificação.

Manter `PIPELINE_AUTOMATION_FROZEN=true`. Não executar `prisma migrate deploy`, `prisma db push`, `migrate resolve`, DDL ou qualquer alteração em Production até o fechamento dos bloqueios abaixo e aprovação explícita.

## 2. Ledger de migrations e hashes

- O ledger `public._prisma_migrations` contém **20 migrations**.
- **20/20** possuem `finished_at` preenchido.
- **0** registros com rollback e **0** migrations unresolved.
- A migration mais recente concluída no ledger é de **2026-09-30 00:43:49.234**.
- Foram comprovados **16/20 hashes**: 15 arquivos presentes na `main` e uma migration recuperada de branch histórica.
- Migration histórica adicional recuperada: `20260912031500_add_intelligence_authority_firewall`, branch `codex/candidate-review-firewall`. SHA-256 calculado: `3ef0165f49dc48806f5375b731853b8ed4ba2d84bcba06ac637a11526477822e`; corresponde ao checksum registrado em Production.

### Migrations ainda sem arquivo-fonte recuperado

1. `20260817000000_init_schema_baseline`
2. `20260817160000_complete_pipeline_contract`
3. `20260819070000_reconcile_legacy_schema`
4. `20260826090000_adopt_pipeline_schema`

Os quatro arquivos e seus hashes ainda precisam ser recuperados e comparados. A busca histórica realizada não cobriu exaustivamente todos os ~144 branches; portanto, não se conclui que os arquivos não existam em qualquer branch, PR, artifact ou arquivo local.

## 3. Schema Production versus Prisma da main

- Banco: **31 tabelas da aplicação** (32 contando `_prisma_migrations`), com **424 colunas de aplicação**.
- Prisma da `main`: **27 modelos** e **373 campos escalares** identificados.
- Quatro tabelas físicas não possuem modelo correspondente na versão atual da `main`:
  - `intelligence_candidate_records`
  - `intelligence_review_transitions`
  - `intelligence_canonicalizations`
  - `intelligence_authorized_projections`
- Essas quatro tabelas somam **50 colunas**. A versão histórica de `prisma/schema.prisma` encontrada em `codex/candidate-review-firewall` contém os quatro modelos; os 50 campos comparados correspondem às tabelas físicas. Essa versão histórica é fonte de recuperação dos modelos, não substituta integral do schema atual da `main`.
- Divergência adicional: `transcripts.pipelineRunId` existe no banco e não está declarado no Prisma da `main`; há índice único associado.
- Divergências de nulabilidade:
  - `pipeline_runs.transcriptId`: nullable no banco, required no Prisma.
  - `evidence_candidates.pipelineRunId`: nullable no banco, required no Prisma.
- A consulta agregada encontrou zero valores nulos nas duas colunas acima e em `transcripts.pipelineRunId` (10 registros verificados). Isso não elimina a divergência estrutural.

## 4. Índices, constraints e autoridade

- **98/98** índices esperados pelo Prisma da `main` estão presentes.
- Foram observados **117 índices físicos**, incluindo **19 adicionais**: 17 nas quatro tabelas de autoridade e dois adicionais relacionados a `evidence_candidates` e `transcripts`.
- As quatro tabelas de autoridade possuem constraints e foreign keys instaladas e validadas.
- Três funções de proteção de autoridade estão presentes:
  - `enforce_intelligence_canonicalization_authority`
  - `enforce_intelligence_projection_authority`
  - `prevent_intelligence_authority_history_mutation`
- Foram identificados cinco triggers físicos de autoridade, todos habilitados. A visão de triggers pode apresentar múltiplas linhas por trigger quando ele cobre mais de um evento.

## 5. Bloqueios e próximos passos

1. Recuperar os quatro arquivos de migration faltantes em fontes históricas adicionais (branches ainda não examinadas, PRs, artifacts e arquivos locais) e comprovar os quatro hashes.
2. Preparar uma reconciliação aditiva do Prisma: preservar os 27 modelos atuais da `main` e integrar, após revisão, os quatro modelos de autoridade recuperados.
3. Determinar a origem e a semântica de `transcripts.pipelineRunId`, inclusive seu índice único.
4. Resolver documentalmente as duas divergências de nulabilidade, sem alterar o banco durante a investigação.
5. Produzir um plano de mudança separado, com diff revisável e validações, antes de qualquer proposta de escrita.

## 6. Decisão operacional

**Reconciliação não fechada. Production permanece em modo de preservação/read-only para este trabalho.** Os resultados acima registram o estado observado em 21/12/2026; não representam aprovação para aplicar migrations, alterar schema ou reativar automações.
