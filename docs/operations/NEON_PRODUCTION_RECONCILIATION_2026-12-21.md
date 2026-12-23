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

## 7. Architectural reconciliation — ADR-004

This record is subordinate to the accepted architecture and proof boundaries in:

- `docs/architecture/ADR-004-AUTOMATION-LEARNING-MACHINE-INTEGRATION_2026-11-09.md`
- `docs/architecture/ADR-004-AUTOMATION-LEARNING-MACHINE-TRACEABILITY_2026-11-09.md`
- Active Issue #112 — operational acceptance and release gates
- `docs/operations/PRIME_EXECUTION_CLOSURE_LEDGER.md`

### 7.1 Authority and lifecycle implications

ADR-004 establishes Neon/PostgreSQL through Prisma as the operational persistence authority for transcript/run lineage and PRIME records. The four physical authority tables and their installed constraints/functions/triggers are therefore part of the observed persistence contract and must be preserved while reconciling Prisma. Their existence and enabled protection mechanisms establish structural evidence only; they do **not** prove a real authorized teacher decision or a complete source-to-dashboard witness.

Keep source lifecycle, processing-run lifecycle, provider-attempt lifecycle, human-review lifecycle and projection lifecycle distinct. In particular:
- a persisted source is not proof of successful pedagogical processing;
- a completed technical run is not teacher approval;
- a provider failure does not invalidate source existence;
- a projection is not verified until the required read-back is obtained.

### 7.2 Traceability classification of this inspection

Use the narrowest evidence level in the ADR-004 matrix:

| Claim in this reconciliation | Evidence level | Boundary |
|---|---|---|
| 20 migration ledger rows are finished | PERSIST | Read-only ledger inspection; does not prove source files/checksums are all recoverable. |
| 16/20 migration hashes match | PERSIST + repository artifact comparison | 16 source files/checksums compared; four remain unresolved. |
| Production schema, indexes, constraints, functions and triggers observed | PERSIST | Structural database read-back only. |
| Four authority models found in historical branch | IMPL / repository artifact | Historical schema source; not yet reconciled into current `main`. |
| Current Prisma drift | PERSIST + IMPL comparison | Schema comparison only; no patch applied. |
| Real Machine execution, provider provenance, teacher review, canonical projection and authenticated dashboard read-back | NOT ESTABLISHED | No E2E claim is made by this document. |

### 7.3 Specific architectural cautions

1. Do not assume `transcripts.pipelineRunId` is semantically identical to the `pipelineRunId` used by the Canonical Learning Record or the shared-runner lineage. Trace its introduction, foreign-key/index semantics, consumers and historical migration before deciding how to model it.
2. Preserve the four authority tables and their historical provenance. Any Prisma reconciliation must be additive and reviewed against the current `main` schema; do not replace the current schema wholesale with the historical branch snapshot.
3. The two nullability mismatches remain structural drift even though the sampled aggregate found zero null values. Do not tighten or relax constraints based solely on current row counts.
4. The manual admin route is a documented exception to the global automation freeze in ADR-004. The freeze must not be treated as sufficient protection against manual execution; no manual route, retry, resume, webhook, cron or ingest may be triggered as part of this reconciliation.
5. The active Issue #112 release controls remain authoritative. Its Gates A/B/C and real-source witness requirements are not closed by this schema inspection, by this document, by a successful CI run, or by PR #194.

### 7.4 Closure boundary

This work item is a **PERSIST/schema reconciliation investigation**, not a runtime acceptance witness. It may advance only when the four missing migration sources/checksums are recovered and the schema differences are explained with source-backed evidence. It cannot authorize migration, DDL, data mutation, deployment, OAuth changes, automation activation or teacher-authority execution.

The closure invariant remains:

```text
SCHEMA OBSERVED ≠ SCHEMA RECONCILED
MIGRATIONS FINISHED ≠ ALL SOURCE HASHES VERIFIED
AUTHORITY TABLES PRESENT ≠ TEACHER DECISION VERIFIED
CI SUCCESS ≠ PRODUCTION RUNTIME / E2E
PR MERGED ≠ DEPLOYED ≠ READ-BACK VERIFIED
```

## 8. Read-only recheck — authority schema and lifecycle state

**Additional inspection:** 2026-12-21, after the initial reconciliation snapshot.  
**Target:** the same Neon Production project/branch/database identified in section 1.  
**Scope:** physical schema descriptions, row counts, and enabled user-defined triggers only. No row payloads, student identifiers, or secret values were retrieved.

### 8.1 Physical schema compared with the recovered historical Prisma models

The four physical tables were independently described again through Neon. Their column names, PostgreSQL types, nullability, defaults, primary keys, unique constraints, secondary indexes, check constraints and foreign keys match the four model definitions recovered from the historical branch `codex/candidate-review-firewall` and migration `20260912031500_add_intelligence_authority_firewall`.

The recheck confirms the earlier structural finding: Production contains the four authority tables, while the current `main` Prisma schema does not model them. The historical schema is a source for these four models only; it must not replace the current `main` schema.

### 8.2 Row-count snapshot

| Physical table / measure | Rows |
|---|---:|
| `intelligence_candidate_records` | 1 |
| `intelligence_review_transitions` | 0 |
| `intelligence_canonicalizations` | 0 |
| `intelligence_authorized_projections` | 0 |
| `transcripts.pipelineRunId IS NOT NULL` | 10 |
| `transcripts.pipelineRunId IS NULL` | 0 |

The single candidate is in the aggregate state `authorityStatus=candidate`, `requiresReview=true`, `generatedBy=ai`. No review transition, canonicalization or authorized projection row exists in this snapshot. This is a persisted candidate, **not** evidence of teacher review, canonicalization, publication or a completed Learning Machine lifecycle.

### 8.3 Trigger enforcement re-read

Five non-internal triggers were returned for the four authority tables; all were enabled (`tgenabled = O`):

| Table | Trigger | Function |
|---|---|---|
| `intelligence_candidate_records` | `intelligence_candidate_immutable` | `prevent_intelligence_authority_history_mutation` |
| `intelligence_review_transitions` | `intelligence_review_transition_immutable` | `prevent_intelligence_authority_history_mutation` |
| `intelligence_canonicalizations` | `intelligence_canonicalization_authority_guard` | `enforce_intelligence_canonicalization_authority` |
| `intelligence_canonicalizations` | `intelligence_canonicalization_immutable` | `prevent_intelligence_authority_history_mutation` |
| `intelligence_authorized_projections` | `intelligence_projection_authority_guard` | `enforce_intelligence_projection_authority` |

The read-back confirms that the physical authority guards are installed and enabled. It does not test their behavior by attempting writes, and no such test was performed against Production.

### 8.4 Consequence for reconciliation

1. The historical authority migration is present in the Production ledger with checksum `3ef0165f49dc48806f5375b731853b8ed4ba2d84bcba06ac637a11526477822e`; its source remains recoverable from the historical branch.
2. The four authority tables are not merely empty schema remnants: one candidate record is persisted, while the downstream teacher-review and projection lifecycle has no rows in this snapshot.
3. The Prisma reconciliation must preserve the candidate-only, teacher-review, canonicalization and projection boundaries encoded by the physical checks, foreign keys and triggers.
4. No schema write, data mutation, manual review, retry, ingest, or pipeline execution is authorized by this recheck.

**Evidence boundary:** this is a bounded read-only Production snapshot. It strengthens the PERSIST/schema evidence; it does not close T2, prove a real teacher-authorized lifecycle, or satisfy Issue #112 runtime/source-to-dashboard gates.

## 9. Trace of the legacy transcripts.pipelineRunId column

**Source-backed finding:** the current `main` migration `prisma/migrations/20260828111500_add_pipeline_run_attempts/migration.sql` explicitly labels `transcripts.pipelineRunId` as a legacy column retained during an online expand phase. Its final comments state that the Prisma model no longer reads or writes it and that the legacy column/index/FK are retained until a later contract migration can remove them after Production verification.

The migration's data transition is explicit:
- It adds `pipeline_runs.transcriptId` and `pipeline_runs.attemptNumber`.
- It adds `evidence_candidates.pipelineRunId`.
- It drops NOT NULL from legacy `transcripts.pipelineRunId` for compatibility with the deployed pre-migration application.
- It backfills `pipeline_runs.transcriptId` from `transcripts.pipelineRunId` and backfills `evidence_candidates.pipelineRunId` from the same legacy association.
- It aborts if either new lineage field remains NULL at migration time.
- It adds the new run/transcript and evidence/run foreign keys and the unique `(transcriptId, attemptNumber)` index.
- It intentionally leaves the old `transcripts.pipelineRunId` unique index/FK in place during the expand phase; it does not drop the legacy column or its constraint.

Current `main` `prisma/schema.prisma` confirms the `Transcript` model omits `pipelineRunId` and instead exposes `pipelineRuns PipelineRun[]`; `PipelineRun.transcriptId` and `EvidenceCandidate.pipelineRunId` are represented as required Prisma fields. This aligns the application model with the new run-attempt lineage, while the physical Production database retains the nullable legacy field for compatibility.

The Production table re-read confirms `transcripts.pipelineRunId` is nullable and still has unique index `transcripts_pipelineRunId_key` and FK `transcripts_pipelineRunId_fkey` to `pipeline_runs(id)` with ON DELETE CASCADE. The current snapshot has 10 non-null and 0 null values in that legacy column.

### 9.1 Reconciliation interpretation

- The existence of `transcripts.pipelineRunId` in Production is **not an unexplained active Prisma omission**. It is documented legacy expand-phase residue, intentionally not modeled by current Prisma.
- Its semantic role was the former 1:1 transcript-to-run association. The new canonical processing-attempt lineage is `pipeline_runs.transcriptId` plus `attemptNumber`; evidence lineage is `evidence_candidates.pipelineRunId`.
- The remaining task is not to add the legacy column back to Prisma. It is to locate the later contract/contraction migration or confirm that no such migration was committed, then verify consumers and Production compatibility before proposing any cleanup.
- The migration adds the new columns as nullable, backfills and checks for NULL, but does not issue `ALTER COLUMN ... SET NOT NULL`. Therefore the two physical nullability mismatches remain real database-vs-Prisma drift even though the migration guarded its initial backfill and the current counts show no NULLs. Do not infer a database NOT NULL guarantee from the migration's DO block.
- No later migration in the current `main` migration directory was found that sets these two columns NOT NULL or drops the legacy transcript column/index/FK. The four missing historical migration sources remain a separate unresolved T1 issue and could affect the full chronology.

**T2 status:** this resolves the semantic classification of `transcripts.pipelineRunId` as a legacy expand-phase field and narrows the remaining investigation to the absent contraction step, full historical migration provenance, and the two nullable-physical/required-Prisma constraints. T2 remains OPEN; no schema or data change is authorized.


---

## Proveniência e limite de uso — incorporação seletiva em 2026-12-23

Este relatório foi preservado integralmente da PR #194 (head `bfa437fa359feae811037ab9f17e10d89575106e`; blob original `aa93771a448f2a91f83eb9152219d04ea56a68f1`). A cópia na main é uma incorporação documental do snapshot read-only de 21/12/2026; não significa que a PR #194 tenha sido mergeada nem que a leitura do Neon tenha sido repetida em 23/12.

Tratar todos os números, contagens e estados deste documento como fotografia histórica datada de 21/12/2026. Antes de qualquer decisão posterior de schema, migration ou Production, obter nova leitura read-only e reconciliar o ledger e o Prisma contra a main corrente. Os quatro hashes históricos sem fonte, o lifecycle real de autoridade, as divergências de nulabilidade e a migration de contraction continuam como itens abertos conforme descrito acima.

A incorporação não executou SQL, DDL, migration, retry, ingestão, OAuth, alteração de dados, deploy ou mudança no freeze. `PIPELINE_AUTOMATION_FROZEN=true` permanece.
