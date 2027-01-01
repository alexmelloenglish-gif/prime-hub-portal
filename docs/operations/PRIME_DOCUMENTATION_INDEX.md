# PRIME — Índice documental e regras de precedência

**Criado:** 2026-12-21  
**Status:** ÍNDICE OPERACIONAL / primeira reconciliação  
**Repositório:** `alexmelloenglish-gif/prime-hub-portal`

> **Regra absoluta:** todo agente carrega `AGENTS.md`, lê o ponto único `PRIME_CURRENT_RETURN_POINT_2026-11-15.md` e a política normativa `PRIME_AGENT_EXECUTION_AND_PRESERVATION_POLICY.md`. Este índice organiza a navegação; não substitui o ponto único nem a política.

## 1. Ordem obrigatória de leitura

1. `AGENTS.md` — entrada obrigatória para todos os agentes; os arquivos-ponte específicos apontam para ele.
2. [Ponto único de retomada](PRIME_CURRENT_RETURN_POINT_2026-11-15.md) — única porta de entrada e fonte resumida do estado corrente, bloqueios e próxima ação.
3. [Política obrigatória de execução, preservação e coordenação](PRIME_AGENT_EXECUTION_AND_PRESERVATION_POLICY.md) — fonte normativa única para todos os agentes.
4. [Documentation Audit Register](PRIME_DOCUMENTATION_AUDIT_REGISTER_2026-12-21.md) — fila documental única, cobertura D1–D3 e controle anti-retrabalho.
5. Este índice — localização, função e precedência dos documentos; não substitui o ponto único nem a fila.
6. [Execution Closure Ledger](PRIME_EXECUTION_CLOSURE_LEDGER.md) — critérios de prova, evidências e encerramento.
7. [Issue #112](https://github.com/alexmelloenglish-gif/prime-hub-portal/issues/112) — aceitação operacional e Gates A/B/C; OPEN, sem autorização implícita.
8. ADR-004 e demais ADRs aplicáveis — contratos arquiteturais, autoridade e limites de integração.
9. Documento especializado da frente — Neon, infraestrutura, runtime, produto, governança etc.
10. Handoff histórico somente para contexto e proveniência; nunca como ponto de retomada concorrente.
## 2. Documentos de coordenação e operações

| Documento | Papel / regra |
|---|---|
| `PRIME_CURRENT_RETURN_POINT_2026-11-15.md` | **Ponto único.** Atualizar após toda mudança material. |
| `PRIME_AGENT_HANDOFF_2026-11-05.md` | Histórico de transição; não é fonte corrente concorrente. |
| `PRIME_EXECUTION_CLOSURE_LEDGER.md` | Critérios de prova/encerramento; manter sincronizado quando o estado de closure mudar. |
| `NEON_ACCESS_RECOVERY_2026-12-21.md` | Identificadores e recuperação de acesso; management API/CLI não presumidos recuperados. |
| `NEON_PRODUCTION_RECONCILIATION_2026-12-21.md` | Relatório detalhado na PR #194; OPEN/DRAFT/UNMERGED, não incorporado à main. |
| `INFRA_ACCESS_RECOVERY.md` | Índice de recuperação de acesso; apêndice 21/12 corrige a prova read-only desta sessão. |
| `PRIME_TODO_AND_HANDOFF_2026-09-21.md` | Backlog histórico; checkboxes e instruções não são atribuições atuais. |
| `AGENT_COORDINATION_BUS_PHASE1.md`, `AGENT_COORDINATION_BUS_PHASE2_ACTIVE.md` | Contratos de coordenação; não conferem autoridade para merge, release, Teacher Authority ou mutação Production. |
| `DO_NOT_REINVESTIGATE.md` | Guardrail anti-retrabalho histórico; não é ponto de retomada. |

## 3. Arquitetura, contratos e gates

- `architecture/ADR-001` a `ADR-004`: decisões arquiteturais; verificar status/escopo e não confundir decisão com implementação.
- `architecture/IMPLEMENTATION-GATE-G1` a `G6`: contratos e critérios por gate; não assumir aprovação atual apenas por status em documentos de setembro.
- `architecture/G6-*`: identidade, relação conta-aluno, refinamentos e reconciliação de implementação.
- `architecture/CLASS-REPORT-*`, `STUDENT-LEARNING-PORTFOLIO-*`, `LEARNING-NARRATIVE-MACHINE-*`: contratos de apresentação e narrativa.
- `architecture/PRODUCTION-CHECKPOINT-TEACHING-ACTIONS-RESOLUTION-G3-HANDOFF_2026-09-18.md`: handoff histórico G2/G3; não substitui a prova corrente.
- `PRIME_GL003_EXECUTION_PROTOCOL.md`, `PRIME_RUNTIME_VERIFICATION_REGISTER.md`, `EXECUTION_ORDER_GEMINI_E2E.md`: registros de runtime e protocolo. Autorizações históricas de trigger/execução estão supersedidas pelo ponto único e Issue #112; não executar com base nesses documentos isoladamente.

## 4. Governança

- `governance/PRIME-GOVERNANCE-CONTROL-CENTER_v1.md`: mapa de governança, com override de leitura 21/12.
- `governance/PRIME_MASTER_GOVERNANCE_AUDITOR_PROMPT_v1.md`: instrução para agentes, com override de entrada 21/12.
- `governance/PRIME-SYSTEM-GOVERNANCE-CANON.md`, `PRIME-LEARNING-MACHINE-CANON.md`, `PRIME_SYSTEM_GOVERNANCE_CANON_v1.md`: princípios e contratos propostos/adotados conforme o status interno de cada arquivo. Não equivalem a enforcement runtime.
- `governance/SOURCE_BOUND_PROOF_CHECKLIST_v1.md`: checklist de prova.
- `governance/LEARNING-JOURNEY-AMENDMENT-2026-09-19.md`: amendment e compatibilidade; ler junto da auditoria correspondente.

## 5. Produto, auditoria e evidências históricas

- `audits/*`, `audit/*`, `implementation/*`: auditorias e evidências datadas; cada relatório prova apenas seu escopo e data.
- `product/*`, `PRIME_DIGITAL_HUB_PORTFOLIO.md`, `PRIME_STUDENT_*`, `student-dashboard-*`, `student-learning-portfolio-*`: contratos, tese de produto, apresentação e padrões. Preservar contratos congelados; mudanças exigem decisão de produto e validação.
- `reconnection/*` e `strategy/RECONNECTION-NETWORK-OPERATING-CHARTER.md`: continuidade e estratégia de relacionamento; não são autoridade de execução técnica.
- `student-portfolios/*`: artefatos de alunos. Não mover, editar, expor ou usar como fixture sem autorização e necessidade legítima.
- `PRIME_MODE_POLICY_2026-09-25.md`: política do agente local/Command Center, não estado do backend.
- `PRIME_PRODUCTION_OPERATIONS_RUNBOOK.md`: baseline de 17/08; comandos e instruções antigos estão sujeitos ao override de 21/12.

## 6. Arquivos legados que exigem cautela

- Raiz `README.md`: descrição antiga de bootstrap; comandos `prisma db push`, Firebase/Firestore e seed não são instruções atuais de Production.
- `PRIME_CANONICAL_CURRENT_STATE.md`: checkpoint de 11/09; explicitamente supersedido pelo ponto único.
- `PRIME_TODO_AND_HANDOFF_2026-09-21.md`: backlog histórico, não executar checkboxes sem reconciliação.
- `PRIME_PRODUCTION_OPERATIONS_RUNBOOK.md`: procedimentos datados, não executar sem validação e autorização atuais.
- `PRIME_GL003_EXECUTION_PROTOCOL.md` e `EXECUTION_ORDER_GEMINI_E2E.md`: permissões antigas de trigger/execução não estão vigentes.
- `PRIME_RUNTIME_VERIFICATION_REGISTER.md`: prova ladder e runtime histórico; não confundir deployment READY com E2E atual.

## 7. Regras de manutenção documental

1. Toda mudança material: atualizar o documento especializado e **sempre** este ponto único na `main`.
2. Atualizar o Closure Ledger e Issue #112 quando houver impacto em gates, aceitação ou encerramento.
3. Handoff histórico só recebe correções de proveniência/contexto; nunca vira segundo ponto de retomada.
4. Preservar snapshots datados por apêndices de supersession; não reescrever a história silenciosamente.
5. Antes de editar ou arquivar documentos, verificar referências cruzadas, links, owners, status e se o arquivo contém dados/artefatos de alunos.
6. Nunca excluir, mover, renomear ou arquivar em massa sem inventário e autorização explícita.
7. Toda alteração deve ser confirmada por commit, blob SHA e read-back.
8. Documentação não prova código, deploy, runtime, persistência ou autoridade pedagógica.

## 8. Limite desta primeira reconciliação

O inventário da árvore `docs/` foi enumerado recursivamente na `main` em 21/12/2026. Foram identificadas e corrigidas contradições de alto risco em README, runbook, GL-003, execução Gemini E2E, governance control center, auditor prompt, canonical current state, backlog histórico e Neon recovery. **Nem todos os arquivos de produto, auditoria, governança e contratos foram revisados linha a linha.** Eles foram classificados por função; a auditoria de conteúdo e de links permanece uma próxima etapa. Não declarar o repositório inteiro documentalmente perfeito.


## 9. Segunda passada de conflitos operacionais — 2026-12-21

Busca textual no repositório encontrou instruções antigas com potencial de conflitar com o freeze e com o estado atual. Foram acrescentados overrides datados, sem remover os procedimentos históricos:

- `docs/PRIME_CANONICAL_PROJECT_REGISTRY.md` — identidade/estado de 31/08 é histórico; não autoriza provisionamento/cleanup. Commit `a0d1541fd45a57fc8af1777b42f34da90dec661a`.
- `docs/PRIME_CANONICAL_MIGRATION_ARCHITECTURE_CHECKPOINT_2026-09-11.md` — gates antigos e permissão para automação não autorizam os gates/execução atuais. Commit `589ec9990debe1cb4cee0c46619990f14cedadee`.
- `docs/PRIME_RUNTIME_VERIFICATION_REGISTER.md` — status GL-003/READY histórico, sem autorização atual. Commit `479e808d3827691da951d53d9bd101fba9f57e48`.
- `docs/drive-event-trigger.md` — configuração/witness de trigger e cron não autorizam ativação. Commit `6669c47e01ec0d83636d29e7c98b47cc4a9e55a8`.
- `docs/google-drive-transcript-automation.md` — `--submit` e ingestão real congelados. Commit `a295392286edc5fd28e4ddef24d9d413049e35fd`.
- `docs/google-meet-pipeline-validator.md` — recomendação de trigger Meet não autoriza teste/ingestão Production. Commit `ecaeaa9d180fab1b7c5c5225b2ee261fb49d5838`.
- `docs/continuous-pipeline-architecture.md` — baseline Firestore/stack antiga explicitamente classificada como proposta histórica. Commit `bf588c48daa1480f08bee61950ac851207124886`.

Esta passada foi baseada em leitura dos cabeçalhos/trechos operacionais e buscas textuais dirigidas; não equivale a revisão integral de todos os 90+ arquivos de documentação. Permanecem fora de escopo nesta etapa a validação de todos os links e a leitura linha a linha de todos os contratos, auditorias, documentos de produto e artefatos de alunos.

## 10. Controle único de auditoria e anti-retrabalho — 2026-12-21

- `operations/PRIME_DOCUMENTATION_AUDIT_REGISTER_2026-12-21.md` é a fila única para auditoria documental, links, duplicidade/canonicidade e revisão dos contratos ainda não lidos integralmente.
- Começar sempre por `operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`; não iniciar pelo handoff histórico, issues antigas ou PR isolada.
- O Audit Register não substitui o ponto único, o Closure Ledger, Issue #112 ou ADR-004.
- Uma única frente documental ativa por vez; status e evidências devem ser atualizados no registro e no ponto único.
- Duplicatas não serão removidas/movidas/renomeadas sem inventário e autorização explícita. Artefatos de alunos permanecem fora de qualquer limpeza.
- A auditoria de links e a leitura integral dos documentos ainda não estão concluídas; não declarar o repositório documentalmente limpo antes do read-back e relatório D1–D3.


## 11. D2 — duplicidade e canonicidade (primeira passada, 2026-12-21)

- Matriz de análise: [PRIME D2 Duplication and Canonicity Matrix](PRIME_D2_DUPLICATION_CANONICITY_MATRIX_2026-12-21.md). D2 permanece em andamento; não autoriza mover, apagar ou renomear documentos.
- Distinção de governança: `PRIME_SYSTEM_GOVERNANCE_CANON_v1.md` é a camada sistêmica **ADOPTED**; `PRIME-SYSTEM-GOVERNANCE-CANON.md` é a constituição pedagógica **PROPOSED / pending review and merge**. Não são duplicatas.
- As famílias Class Report v1.1, Portfolio v1.1/v1.2 + Template v1.1 e Dashboard Presentation v1.1 permanecem propostas enquanto os próprios artefatos/registro de adoção indicarem pending review and merge. Não promovê-las a contratos efetivos sem prova de adoção.
- O Dashboard tem contratos em camadas (truth/projection, presentation, system standard, display budget, tracker e cores). A precedência completa ainda precisa ser explicitada na matriz D2.


## 12. PR recovery execution and no-loss control — 2026-12-26

- `PRIME_PR_RECOVERY_EXECUTION_CHECKLIST_2026-12-26.md` — matriz operacional com 82 PRs não mergeadas no read-back de 26/12 (24 open, 58 closed/unmerged), 11 lanes REC-00–REC-11, crosswalk das 18 frentes históricas, regras de preservação, provas e critérios de encerramento.
- Ler depois do ponto único, Audit Register, índice e Closure Ledger; usar como checklist executável para a fila de PRs. Não substitui esses controles e não autoriza merge/deploy/Production/Neon writes, migrations, triggers, retries ou unfreeze.
- `PRIME_77_UNMERGED_PR_REVIEW_CHECKLIST_2026-12-23.md` permanece como snapshot/predecessor histórico. O novo checklist é a fotografia viva e a fila de execução atual; não renomear nem apagar o documento histórico.
- Cada PR/delta só pode avançar quando o destino do seu conteúdo estiver explicitado por PR/commit/path/blob/teste. CLOSED/UNMERGED nunca é motivo suficiente para descartar o patch.




## 2027-01-01 — live PR recovery execution references
- Current Return Point, Closure Ledger, Agent Handoff and Recovery Checklist contain the 2027-01-01 execution checkpoint.
- Original 17-PR queue: 10 merged, 3 closed/unmerged with no-whole-PR integration dispositions, 4 open, based on individual live GitHub reads.
- The checkpoint records #232 exact-blob absorption, #169 selective rebase and exact-head CI-in-progress state, plus the first batch of unreferenced branch dispositions.
- This does not close documentation audit D1–D3 and does not replace the specialized PR42 matrix or Audit Register.




## 2027-01-01 — Issue 58 branch synchronization
- #108, #110 and #111 have been selectively rebased onto current main with original heads archived. Their exact new SHAs, changed-file counts and exact-head CI-in-progress state are recorded in the Return Point, Closure Ledger, Handoff and Recovery Checklist.
- Rebase is not integration. All three PRs remain open/unmerged pending exact-head CI, artifact review and human approval.




## 2027-01-01 — PR #170 delta map
- See the 22-path itemized disposition appended to `PRIME_EXECUTION_CLOSURE_LEDGER.md` and mirrored in `PRIME_PR_RECOVERY_EXECUTION_CHECKLIST_2026-12-26.md`.
- Whole PR #170 remains DO NOT INTEGRATE. Dashboard runtime removal is already in #230; mixed availability semantics supersede its UI changes; its README/WIF scope clarifications are selectively recovered in #256; manual writers and current dependencies remain preserved.


## 2027-01-01 — 10-open-PR recovery mission closure
- The active Return Point, Closure Ledger, Agent Handoff and Recovery Checklist now hold the final ten-PR disposition, exact heads, CI evidence, review blockers and safety boundaries.
- Mission-entry 10 open PRs: 5 closed/deferred without merge (#244, #246, #247, #250, #253); 5 remain open (#169, #108, #110, #111, #256).
- #170's 22 changed paths have a complete per-file map in the Closure Ledger and active checklist.
- #111's production-only audit recorded zero advisories on the tested code; the newest ledger-only head needs fresh checks.
- The work does not grant merge/bypass authority, prove Vercel deployment/runtime, or close the broader D1–D3 documentation audit.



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
