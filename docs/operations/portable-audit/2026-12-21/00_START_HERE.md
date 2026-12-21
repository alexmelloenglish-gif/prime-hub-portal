# 00 — START HERE

## Escopo
O caso reúne duas trilhas que não podem ser confundidas:

- **A. Certificação pedagógica de referência:** processamento source-only/cego dos cinco transcripts de Gustavo, análise de estados pedagógicos, gates e comparação entre replays.
- **B. Aceitação operacional:** autoridade docente persistida, canonicalização, read-back, projeções, isolamento e publicação em Production.

## Conclusão segura no estado atual
Há documentação de duas execuções longitudinais de referência (RUN-A e RUN-B), com cinco decisões `APPROVE EXACT PAYLOAD` declaradas em cada trilha. Os replays preservam várias incertezas pedagógicas, mas divergem em classificações de estado. A comparação com Golden Witness não foi executada. Não há, neste conjunto, prova de que as aprovações tenham sido persistidas no runtime, nem de canonical writes ou publicação em Production.

O blind run isolado v1.5 de 15/09/2026 é distinto do replay longitudinal: `CANDIDATE_SPECIFICATION`, `runtimeStatus: NOT_PROVEN`, `COMPLETE_TO_TEACHER_VALIDATION_GATE`, `teacherDecision: NOT_CREATED`, `candidateAuthority: NONE`, `canonicalAuthority: NONE`, `not_persisted: true`.

A auditoria operacional de 20/08/2026 é histórica e read-only. Não comprova o estado atual do ambiente.

## O que outro agente deve fazer
- Tratar o pacote como um conjunto de evidências com níveis de proveniência diferentes.
- Não inferir que `APPROVE EXACT PAYLOAD` significa aprovação persistida em Production.
- Não chamar o blind witness de Golden Witness aprovado.
- Não declarar certificação operacional.
- Comparar RUN-A e RUN-B por claim, fonte, evidência, estado e regra do contrato.
- Marcar como `NOT_VERIFIABLE_FROM_THIS_PACK` tudo que dependa de artefato primário ausente.
- Produzir uma lista de divergências sem resolver por preferência ou riqueza narrativa.
