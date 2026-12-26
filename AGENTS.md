# PRIME — instruções obrigatórias para agentes

Este arquivo é a porta de entrada para qualquer agente que trabalhe neste repositório. Suas regras são obrigatórias e valem para agentes principais, delegados, coding agents e automações.

## Antes de qualquer ação

1. Leia integralmente ou recupere por partes o ponto único de retomada em docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md. Ele é a única fonte resumida de estado corrente e próxima ação.
2. Leia a Política obrigatória de execução, preservação e coordenação em docs/operations/PRIME_AGENT_EXECUTION_AND_PRESERVATION_POLICY.md.
3. Leia o Documentation Audit Register em docs/operations/PRIME_DOCUMENTATION_AUDIT_REGISTER_2026-12-21.md, o índice documental e o Closure Ledger.
4. Leia a checklist e os documentos especializados/ADRs da lane ativa.
5. Consulte no GitHub o branch, HEAD, base, PR, commits, files, checks, reviews e deployment atuais. Registre SHA exato.

## Regras que não podem ser ignoradas

- **Não perda:** nenhuma PR, branch, commit, alteração, teste, artefato ou documento pode ser descartado sem inventário, decisão e destino verificável.
- **Sem análise parcial terminal:** cada PR/delta deve ser resolvido como ABSORBED, RECOVERED, DO NOT INTEGRATE, DUPLICATE/SUPERSEDED ou PENDING com justificativa e proveniência.
- **Branch isolada:** trabalhe em branch própria a partir da main live confirmada; nunca edite main diretamente.
- **Um ponto de retomada:** atualize sempre o ponto único; ledger e checklist acompanham mudanças de estado; índice acompanha novas autoridades/documentos.
- **Checks por SHA:** QUEUED/IN_PROGRESS não são sucesso; check ausente é UNKNOWN; SKIPPED só é aceitável quando esperado e documentado. Qualquer commit novo exige read-back novo.
- **Aprovação humana:** registre decisões expressas do responsável mesmo quando não houver review formal na API do GitHub; diferencie Human approval, GitHub review e autorização de merge.
- **Sem merge automático:** CI verde ou aprovação humana não se convertem, por inferência, em autorização de merge.
- **Production protegida:** preservar PIPELINE_AUTOMATION_FROZEN=true; não executar trigger, ingestão, retry, migration, escrita em banco/Neon/Firestore ou ação em dados de aluno sem autorização específica e gates requeridos.
- **Prova real:** documentação, build, Preview, deployment e witness sintético não provam, isoladamente, runtime/Production.
- **Read-back obrigatório:** após commit/publicação, reler os arquivos e confirmar commit SHA e blob SHAs. Não declarar concluído sem essa leitura.

## Fonte normativa única

Toda regra detalhada está em docs/operations/PRIME_AGENT_EXECUTION_AND_PRESERVATION_POLICY.md. Este arquivo e os arquivos-ponte específicos de ferramentas não devem criar políticas paralelas. Em conflito com orientação histórica de outros documentos, siga o ponto único e a política atual, respeitando as instruções explícitas do owner e as regras superiores de segurança.
