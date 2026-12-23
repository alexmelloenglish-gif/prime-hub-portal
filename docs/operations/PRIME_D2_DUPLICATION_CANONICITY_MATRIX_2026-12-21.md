# PRIME — D2 Duplication and Canonicity Matrix

**Date:** 2026-12-21  
**Status:** IN PROGRESS — first semantic pass  
**Corpus:** 100 general Markdown/MDX documents under `README.md` and `docs/**`; the 12 individual learner artifacts remain excluded from semantic review.  
**Tree snapshot reviewed:** `7114c8c18617f5161320a6ebf394166a50cc5370`

## 1. Purpose and non-destructive boundary

This register identifies document families, explicit version succession, authority conflicts and likely overlap. It does not authorize deletion, movement, renaming, rewriting of historical records, or changes to student-specific artifacts. A higher version is not treated as adopted merely because its file exists on `main`.

The 12 individual learner artifacts under `docs/student-portfolios/**` were excluded from semantic comparison. Their separate navigation-only audit is recorded in D1.

## 2. Confirmed authority and version findings

| Family | Artifacts | Finding | Current treatment |
|---|---|---|---|
| System governance vs pedagogical constitution | `governance/PRIME_SYSTEM_GOVERNANCE_CANON_v1.md`; `governance/PRIME-SYSTEM-GOVERNANCE-CANON.md` | Similar names, different scope. The underscore/v1 file is **ADOPTED** system-wide orchestration governance (product, architecture, automation, AI, data, UX, deployment and audit). The hyphenated file is a pedagogical constitution for Learning Journey meaning and is **PROPOSED / pending review and merge**. | Not duplicates. Keep both; index must name their distinct roles to prevent authority confusion. |
| Class Report | `architecture/CLASS-REPORT-PRESENTATION-CONTRACT-V1_2026-09-18.md`; `...V1.1_2026-09-19.md` | v1.1 explicitly supersedes affected v1.0 presentation rules **upon adoption**. v1.1 states adoption is proposed/pending review and merge. | v1.0 remains the adopted baseline until a recorded adoption; v1.1 remains a proposed successor. Do not silently treat the proposal as active runtime contract. |
| Portfolio presentation | `architecture/STUDENT-LEARNING-PORTFOLIO-PRESENTATION-CONTRACT-V1_2026-09-18.md`; `...V1.1_2026-09-18.md`; `...V1.2_2026-09-19.md` | v1.1 supersedes v1.0 only where it conflicts with the official template. v1.2 supersedes v1.1 and explicitly adopts Template v1.1 / Class Report v1.1. v1.2 itself is **PROPOSED; pending review and merge**. | Treat v1.1/v1.2 as a proposed amendment chain, not as adopted production authority. Do not adopt v1.2 in isolation from its dependent template and Class Report contracts. |
| Portfolio outer template | `student-learning-portfolio-template-v1.0.md`; `student-learning-portfolio-template-v1.1.md` | v1.0 declares itself FROZEN and the official canonical outer template. v1.1 is a proposed semantic amendment, retaining the 19-section structure while changing semantic requirements; it points to Portfolio v1.2. | v1.0 remains the active canonical template pending explicit adoption of v1.1. Preserve both versions. |
| Student Dashboard presentation | `student-dashboard-presentation-contract-v1.md`; `student-dashboard-presentation-contract-v1.1.md` | v1.0 calls itself the canonical presentation contract. v1.1 is explicitly **PROPOSED; pending review and merge**, and supersedes selected interpretations only upon adoption. | v1.0 remains the adopted baseline; v1.1 is a proposed successor. |
| Dashboard implementation and UI layers | `PRIME_STUDENT_DASHBOARD_V1_LOCKED_CANONICAL_CONTRACT.md`; `student-dashboard-system-standard.md`; `PRIME_STUDENT_DASHBOARD_DISPLAY_BUDGET_V1.md`; `PRIME_PROGRESS_TRACKER_FROZEN_STANDARD.md`; `PRIME_STATUS_COLOR_CONTRACT_V1.md` | These documents govern different layers: truth/projection, shared system/product behavior, display budget, progress-state semantics and status-color semantics. They are overlapping in vocabulary but not demonstrated duplicates. | Retain as complementary contracts. A single explicit precedence map between these layers is not yet demonstrated; this remains a D2 follow-up. |
| Governance amendment registry | `governance/LEARNING-JOURNEY-AMENDMENT-2026-09-19.md` and linked v1.1/v1.2 artifacts | Registry status is **PROPOSED / review branch; adoption requires merge**. It expressly says legacy contracts remain unchanged as versioned evidence and that adoption is pending. | Treat as the controlling proposal-status record, not proof of adoption. Verify merge/adoption before changing canonical precedence. |

## 3. Complementary records — not duplicates

| Pair / family | Distinct responsibility | Treatment |
|---|---|---|
| `ADR-004-AUTOMATION-LEARNING-MACHINE-INTEGRATION` and `ADR-004-AUTOMATION-LEARNING-MACHINE-TRACEABILITY` | ADR defines the integration decision and boundaries; traceability matrix maps PRs, code, evidence and known documentation drift. The matrix explicitly requests append-only correction of stale records. | Complementary. Do not merge or collapse. Use the matrix as a source for targeted, evidence-backed documentation reconciliation. |
| `PRIME_SYSTEM_GOVERNANCE_CANON_v1.md` and `PRIME-SYSTEM-GOVERNANCE-CANON.md` | Adopted system-level orchestration governance vs proposed pedagogical constitution. | Distinct scope despite similar names; clarify labels in index, do not rename without review. |
| `PRIME_PROGRESS_TRACKER_FROZEN_STANDARD.md` and `PRIME_STATUS_COLOR_CONTRACT_V1.md` | Progress classification semantics vs broader pedagogical/technical authority status colors. | Complementary; preserve separate contracts. |
| `PRIME_RUNTIME_VERIFICATION_REGISTER.md`, `PROOF_REGISTER_2026-09-15.md`, `MASTER_PROOF_STATUS_2026-09-15.md`, dated audit reports | Runtime proof ladder, evidence catalog, executive proof summary and focused investigations. | Different evidence functions and dates. Historical status claims must not be promoted to current state. |

## 4. Historical snapshots and current operational authority

The repository index and the documents themselves establish a clear current-state boundary:

- `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md` is the sole current-state entry point.
- `docs/PRIME_CANONICAL_CURRENT_STATE.md` is a dated 2026-09-11 snapshot and explicitly points to the current return point as its successor.
- `docs/PRIME_CANONICAL_MIGRATION_ARCHITECTURE_CHECKPOINT_2026-09-11.md` is a historical architecture/migration checkpoint, not a current operational authorization.
- `docs/PRIME_PRODUCTION_OPERATIONS_RUNBOOK.md` identifies itself as a 2026-08-17 historical baseline and not the current execution authority.
- `docs/PRIME_RUNTIME_VERIFICATION_REGISTER.md` says it preserves historical runtime evidence and is not the freshest project snapshot.
- `docs/DO_NOT_REINVESTIGATE.md`, the canonical project registry, dated executive status reports and forensic snapshots remain contextual/guardrail evidence; they do not supersede the current return point.

**Decision:** retain these dated records. Resolve stale instructions through dated append-only corrections and explicit index pointers; do not rewrite history.

## 5. Candidate overlap requiring the next D2 pass

The following families were identified by inventory/title/heading review but have not yet received a full semantic precedence verdict:

1. Recovery and operations: `access-recovery.md`, `operations/INFRA_ACCESS_RECOVERY.md`, `operations/NEON_ACCESS_RECOVERY_2026-12-21.md`, and the historical Production Operations Runbook. Likely distinct scopes with overlapping access/recovery instructions; compare procedural steps and current authorization boundaries before recommending consolidation.
2. Product narrative: `PRIME_DIGITAL_HUB_PORTFOLIO.md` and `product/PRIME-LEARNING-OS-PRODUCT-THESIS.md`. Determine whether one is external-facing product narrative and the other internal product thesis, or whether any claims conflict.
3. Pipeline/trigger documentation: `continuous-pipeline-architecture.md`, `drive-event-trigger.md`, `google-drive-transcript-automation.md`, `google-meet-pipeline-validator.md`, `PRIME_GL003_EXECUTION_PROTOCOL.md`, and `EXECUTION_ORDER_GEMINI_E2E.md`. These appear to address architecture, trigger setup, automation, validation and execution gates respectively; verify their supersession/freeze boundaries and remove no historical evidence.
4. Dashboard contract crosswalk: map the locked dashboard truth/projection contract, presentation contract, system standard, display budget, tracker freeze and color contract into one explicit authority table.
5. Evidence and operational handoffs: compare the current return point, closure ledger, audit register, canonical TODO/handoff, executive status and proof registers for duplicated *current-state claims* while preserving their distinct evidence roles.

## 6. First-pass conclusion

- No exact duplicate has been proven from title/path alone.
- Explicit succession exists in the Class Report, Portfolio and Dashboard presentation version families; proposed successors remain pending adoption.
- The most important canonicity risk is not file duplication but **status/authority ambiguity**: a proposed v1.1/v1.2 document can look canonical while its own adoption field says pending.
- Similar governance filenames refer to distinct scopes and should be clearly distinguished in the index.
- No source document was moved, deleted, renamed or rewritten in this pass. No student-specific portfolio content was included in semantic review.
- D2 remains **IN PROGRESS**. Next work is the five candidate-overlap reviews above, followed by a full 100-file role/authority matrix and explicit owner decision for any proposed canonicalization.

## 7. Safety and evidence boundary

This is a documentation analysis, not a production or implementation acceptance. It does not authorize merge, deployment, Neon/Production writes, migrations, OAuth changes, pipeline execution, or automation unfreeze. `PIPELINE_AUTOMATION_FROZEN=true` remains in force.


## 8. Second overlap pass — reviewed 2026-12-21

### Recovery and operations documents — complementary scopes, not duplicates

- `docs/access-recovery.md` is a broad durable-access/recovery runbook covering the human administrator, Google Cloud/Firebase/Firestore, Vercel and Meet/Drive pipeline recovery. It contains baseline account-hardening and recovery guidance.
- `docs/operations/INFRA_ACCESS_RECOVERY.md` is the canonical current infrastructure-access note. It points to the exact Neon checkpoint and distinguishes owner Console visibility from management-connector access.
- `docs/operations/NEON_ACCESS_RECOVERY_2026-12-21.md` is the dated, detailed Neon-specific checkpoint for management/API access, project identifiers, migration provenance and safe recovery order.
- `docs/PRIME_PRODUCTION_OPERATIONS_RUNBOOK.md` is explicitly a 2026-08-17 historical operational baseline, not current execution authority.

**Finding:** these are not duplicates; scope hierarchy is broad access recovery → current infrastructure recovery → detailed Neon recovery. The broad access runbook should be labeled historical/general guidance if it is not refreshed, but no rewrite is authorized in this pass. Current return point and current Issue #112 govern actual operations.

### Product narrative documents — different audience and maturity

- `docs/PRIME_DIGITAL_HUB_PORTFOLIO.md` is the broad product narrative describing the problem, product, value and market proposition.
- `docs/product/PRIME-LEARNING-OS-PRODUCT-THESIS.md` identifies itself as Version 0.1 / Discovery and preserves product invariants separately from hypotheses and exploration backlog.

**Finding:** related subject matter, distinct jobs (product narrative vs discovery thesis). No exact duplication proven. Keep both; a future index label should distinguish external/product narrative from internal discovery baseline.

### Pipeline / trigger / validation / execution documents — distinct responsibilities with a shared freeze boundary

- `continuous-pipeline-architecture.md`: proposed architecture, explicitly not current implementation authority.
- `drive-event-trigger.md`: event trigger configuration and webhook/cron architecture; its 2026-12-21 override explicitly says trigger setup and historical activation statements are not current authorization.
- `google-drive-transcript-automation.md`: scanner behavior and historical integration instructions; its 2026-12-21 override prohibits submit/ingest/retry based on the document alone.
- `google-meet-pipeline-validator.md`: technical validation/provenance tool; its 2026-12-21 boundary prohibits Production submission or real-learner processing while frozen.
- `PRIME_GL003_EXECUTION_PROTOCOL.md`: historical GL-003 protocol; its 2026-12-21 authorization supersession explicitly withdraws earlier manual/automatic Production trigger permission.
- `EXECUTION_ORDER_GEMINI_E2E.md`: historical execution task specification; its 2026-12-21 freeze notice prohibits initiating the E2E steps while the current blockers remain.

**Finding:** these documents are complementary (architecture, trigger, scanner, validator, runtime proof protocol, execution checklist), not duplicates. Their shared operational rule is unambiguous: `PIPELINE_AUTOMATION_FROZEN=true`; no trigger, ingestion, retry/resume or real-learner processing is authorized by the historical instructions.

### Remaining D2 work

1. Complete the Dashboard precedence crosswalk among the locked truth/projection contract, v1/v1.1 presentation contracts, system standard, display budget, tracker freeze and color contract.
2. Compare current return point, closure ledger, audit register, canonical TODO/handoff, executive status and proof registers for duplicated current-state claims; preserve their distinct evidence functions.
3. Complete the 100-file role/authority matrix and resolve any remaining candidate overlaps, including the remaining product, audit and reconnection document families.

D2 remains **IN PROGRESS**. No document was moved, deleted or renamed; no student-specific artifact was included in semantic review.


## 9. Dashboard precedence and operational-record crosswalk — reviewed 2026-12-21

### Dashboard contract layers

| Artifact | Declared role/status | D2 interpretation |
|---|---|---|
| `PRIME_STUDENT_DASHBOARD_V1_LOCKED_CANONICAL_CONTRACT.md` | Locked, authorized for implementation; truth/projection, semantics, provenance, review and certification. | Core implementation/authority contract for the dashboard projection. |
| `student-dashboard-presentation-contract-v1.md` | Canonical presentation contract; NOW → RECENT → MEMORY; learner-facing explanation. | Learner-facing presentation semantics, distinct from persistence/projection authority. |
| `student-dashboard-system-standard.md` | Canonical product standard for all dashboards and shared visual/product behavior. | Shared system/product layer; not a replacement for the truth/projection contract. |
| `PRIME_STUDENT_DASHBOARD_DISPLAY_BUDGET_V1.md` | Locked canonical addendum to Dashboard v1.0. | Narrow display-density constraint. |
| `PRIME_PROGRESS_TRACKER_FROZEN_STANDARD.md` | Frozen/canonical Progress Tracker states, labels and meanings. | Narrow progress classification contract. |
| `PRIME_STATUS_COLOR_CONTRACT_V1.md` | Canonical UI governance for pedagogical authority, technical status and learner progress colors. | Narrow status/color semantics; complements the Progress Tracker contract. |
| `student-dashboard-presentation-contract-v1.1.md` | Canonical-core compatibility revision, **proposed; pending review and merge**. | Proposed semantic successor only; not active until adoption is recorded. |

**Working crosswalk:** system governance controls authority and change process; the locked truth/projection contract controls what the dashboard may project and how it is certified; the v1.0 presentation contract controls learner-facing temporal/story presentation; the system standard governs shared product/UI behavior; display budget, tracker and color documents are bounded addenda. The v1.1 presentation revision remains a proposal. This separates responsibilities but does not yet prove that every edge-case conflict between the v1.0 contracts has an explicit precedence clause.

**Remaining gap:** add a formally owner-approved precedence table or explicit cross-references where two v1.0 dashboard artifacts prescribe different behavior. Do not edit the source contracts or promote v1.1 during this audit.

### Current-state, audit, closure and proof records

| Artifact | Primary job | Authority boundary |
|---|---|---|
| `PRIME_CURRENT_RETURN_POINT_2026-11-15.md` | Sole current-state entry point and next-action checkpoint. | Current operational state; start here. |
| `PRIME_DOCUMENTATION_AUDIT_REGISTER_2026-12-21.md` | Documentation audit queue, scope, findings and D1/D2/D3 status. | Audit control; not runtime proof. |
| `PRIME_EXECUTION_CLOSURE_LEDGER.md` | Chronological evidence of completed execution/closure and read-backs. | Closure evidence; not a replacement for the current return point. |
| `PRIME_DOCUMENTATION_INDEX.md` | Reading order, document roles and precedence pointers. | Navigation/governance map; not an independent source of runtime truth. |
| `README.md` | Repository entrypoint and high-level project overview. | Helpful summary; not the canonical operational checkpoint. |
| `DO_NOT_REINVESTIGATE.md` | Anti-rework guardrail and supersession notices. | Guardrail/context; current state still comes from the return point. |
| `PRIME_TODO_AND_HANDOFF_2026-09-21.md` | Dated backlog/handoff with historical implementation lanes. | Historical work context; reconcile against the current return point before acting. |
| `PRIME_EXECUTIVE_STATUS_2026-11-15.md` | Dated executive summary. | Snapshot as of its date, not current operational authority. |
| `MASTER_PROOF_STATUS_2026-09-15.md`, `PROOF_REGISTER_2026-09-15.md`, `PRIME_RUNTIME_VERIFICATION_REGISTER.md` | Executive proof summary, detailed evidence catalog and runtime-specific evidence register. | Distinct evidence functions; dated proof is not a current authorization or current state source. |
| `PRIME_CANONICAL_CURRENT_STATE.md`, `PRIME_CANONICAL_PROJECT_REGISTRY.md` | Earlier canonical state/infrastructure snapshots. | Historical/superseded for current operations; retain as evidence. |

**Finding:** these records intentionally overlap in subject matter but are not interchangeable duplicates. The single-current-state rule is coherent when each record is kept within its role. The principal residual risk is stale statements copied across snapshots; corrections should be append-only and point back to the current return point.

## 10. D2 status after three review passes

Resolved in this audit pass: (1) version/adoption boundaries for Class Report, Portfolio/Template and Dashboard presentation; (2) system governance vs pedagogical constitution naming collision; (3) recovery/runbook scope separation; (4) product narrative vs discovery thesis; (5) pipeline/trigger/validation/GL-003/Gemini E2E role separation and common freeze boundary; (6) dashboard contract-layer crosswalk; (7) current-state/audit/closure/proof record responsibilities.

Still open: complete the full role/authority matrix for every one of the 100 general documents; inspect remaining audit/reconnection/implementation document families for substantive duplication; obtain owner decision for any proposed canonicalization or wording/metadata changes. **D2 remains IN PROGRESS.**


---

## 12. D2 — classificação documental específica da entrega PR #42 (2026-12-23)

A família documental da recuperação #42 foi conferida na `main`. Os documentos têm assuntos relacionados, mas funções diferentes; **não são duplicatas intercambiáveis**:

| Documento/local | Papel | Decisão de canonicidade |
|---|---|---|
| `operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md` | Estado corrente e próxima ação | Único ponto de retorno operacional |
| `operations/PRIME_AGENT_HANDOFF_2026-11-05.md` | Histórico de transição | Preservar; não duplicar o ponto único |
| `architecture/PR42_RECOVERY_MATRIX_2026-12-23.md` | Análise de requisitos, recuperação e lacunas | Registro técnico especializado |
| `architecture/PR42_DRIVE_RECONCILIATION_2026-12-23.md` | Investigação 1:1 dos artefatos do Drive | Registro de investigação externa; não substitui Git |
| `architecture/provenance/pr-42-2026-09-20/` | Seis documentos recuperados do commit histórico | Arquivo de proveniência; não é handoff |
| Resumo de handoff fornecido em 23/12 | Síntese da entrega e do próximo passo | Conteúdo absorvido pelo ponto único; não criar novo arquivo concorrente |

**Correção operacional:** a nota anterior no ponto único e no handoff dizia “commit local / push não realizado”. O estado atual foi verificado na `main`: HEAD `50f1ced65ac428538315efeb2de1a1ed2a59fa6b`; tag anotada `v1.0.0` aponta para esse SHA, sem assinatura. O texto antigo deve ser lido apenas como fotografia anterior à publicação.

D2 permanece IN PROGRESS globalmente. Esta classificação resolve a função e a precedência da família PR #42, mas não declara a auditoria de todos os documentos concluída. Não mover, apagar ou renomear nenhum dos arquivos.


---

## 13. D2 — sobreposição concreta encontrada na PR #221 (2026-12-23)

A PR #221 (OPEN / DRAFT / UNMERGED; head `eef5b9c0c4aa630b2498e4cee7f607dd55bf9a73`, base antiga `5a262...`, 104 commits ahead / 8 behind da `main` atual) contém duplicação comprovada e sobreposição analítica:

1. **Seis duplicatas exatas de proveniência:** os arquivos históricos adicionados em caminhos antigos na branch possuem os mesmos blob SHAs/conteúdo que os seis arquivos já presentes em `docs/architecture/provenance/pr-42-2026-09-20/` na `main`. Não são novas versões; não reincorporar.
2. **Dois documentos de análise PR #42:** `PR42_RECOVERY_MATRIX_2026-12-23.md` e `PRIME_PR42_REQUIREMENT_RECONCILIATION_2026-12-23.md` repetem os mesmos 17 blocos, 15 critérios Golden Witness, lacunas de #30/#46 e ações. A matriz da branch contém seções extras sobre #227 e detalhes por arquivo; a análise separada repete grande parte da matriz. Consolidar por delta exclusivo numa única matriz especializada.
3. **Ponto de retorno/handoff na branch:** alterações da #221 nesses arquivos não são a autoridade atual. A versão canônica está em `main`; o handoff é histórico, não um segundo ponto de retorno.
4. **Baselines obsoletos:** os documentos da branch ainda declaram `main@5a262...` e, em alguns trechos, dizem que a recuperação de seis arquivos ainda está apenas na branch. Isso já é falso após publicação em `main`.

A PR #221 não deve ser mergeada em lote. A análise exclusiva pode ser aproveitada depois de atualização de baseline, comparação com os documentos atuais e read-back. Não apagar/mover/renomear os duplicados sem autorização.
