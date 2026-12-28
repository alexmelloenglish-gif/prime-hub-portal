# PRIME — Matriz de Reconciliação: estrutura e critérios

Esta matriz define unidade de auditoria como requisito/entrega histórica, não apenas PR. O CSV de PRs é o índice de origem; cada PR poderá originar várias linhas de requisitos quando o diff contiver entregas independentes.

## Estados permitidos
- ARTIFACT_RESTORED: artefato voltou a existir em branch/PR, sem afirmar integração.
- INTEGRATED: alteração está na main atual, com commit identificável.
- BEHAVIOR_PROVEN: teste/witness específico passou no ambiente indicado.
- PARTIAL: apenas parte do requisito está implementada.
- SUPERSEDED: requisito atendido por implementação sucessora comprovada.
- ABSENT: requisito não está na main nem em sucessora válida.
- UNRECONCILED: evidência insuficiente para decidir.

## Campos obrigatórios
source_id, historical_front, original_requirement, historical_evidence, current_main_path, current_main_commit, status, test_path, test_result_exact_sha, runtime_evidence, dependencies, action, closure_criterion.

## Regra de pontuação
Não atribuir percentual até que todas as unidades de requisito estejam enumeradas e cada uma tenha estado e evidência. PR, arquivo, commit, documentação ou CI isoladamente não equivalem a comportamento comprovado.
