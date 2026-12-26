# PRIME — Índice documental e regras de precedência

**Criado:** 2026-12-21  
**Status:** ÍNDICE OPERACIONAL / primeira reconciliação  
**Repositório:** `alexmelloenglish-gif/prime-hub-portal`

> **Regra absoluta:** todo agente carrega `AGENTS.md`, começa operacionalmente por `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md` e lê em seguida `PRIME_AGENT_EXECUTION_AND_PRESERVATION_POLICY.md`. Este índice organiza a navegação; não substitui o ponto único nem a política normativa.

## 1. Ordem obrigatória de leitura

1. AGENTS.md (raiz) — entrada obrigatória carregada por agentes compatíveis; os arquivos-ponte de Claude, Gemini, Cursor e Copilot apontam para ele.
2. [Ponto único de retomada](PRIME_CURRENT_RETURN_POINT_2026-11-15.md) — primeira leitura operacional e fonte resumida do estado corrente, bloqueios e próxima ação.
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
| `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `.cursor/rules/prime-agent-execution.mdc` | Entradas obrigatórias/ponteiros de agentes; encaminham para a mesma política normativa. |
| `PRIME_AGENT_EXECUTION_AND_PRESERVATION_POLICY.md` | **Política normativa única** de execução, não perda, coordenação, validação por SHA, aprovação humana e segurança. |
| `CONTRIBUTING.md` | Entrada de leitura e regras mínimas para contribuidores humanos. |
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


## 13. Política normativa de agentes e preservação — 2026-12-26

- A fonte normativa única é operations/PRIME_AGENT_EXECUTION_AND_PRESERVATION_POLICY.md.
- A raiz AGENTS.md é a entrada comum. CLAUDE.md, GEMINI.md, .github/copilot-instructions.md e .cursor/rules/prime-agent-execution.mdc são apenas ponteiros de compatibilidade, não políticas independentes.
- CONTRIBUTING.md e README tornam a mesma regra visível a colaboradores humanos.
- A política foi implementada em branch isolada docs/agent-execution-preservation-policy-2026-12-26, baseada em main@bb809a2650f2f39f364058b2fc8cbb751d6eb2f1; PR #235 está OPEN / READY FOR REVIEW / UNMERGED. Adoção global na main depende do merge desta PR.
- Após o merge, toda alteração material exige preservação de deltas/proveniência, validação por SHA exato, atualização dos documentos canônicos aplicáveis, commit/blob SHA e read-back.
