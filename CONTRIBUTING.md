# Contribuindo com o PRIME Hub Portal

Antes de abrir uma PR, editar contratos ou executar comandos, leia:

1. [Instruções de agentes](AGENTS.md).
2. [Ponto único de retomada](docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md).
3. [Política de execução e preservação](docs/operations/PRIME_AGENT_EXECUTION_AND_PRESERVATION_POLICY.md).
4. [Índice documental](docs/operations/PRIME_DOCUMENTATION_INDEX.md) e [Closure Ledger](docs/operations/PRIME_EXECUTION_CLOSURE_LEDGER.md).

## Regras mínimas para contribuições

- Trabalhe em branch isolada a partir da main live confirmada.
- Leia a implementação atual e o histórico relacionado antes de alterar; preserve a proveniência e todos os deltas úteis.
- Não descarte PRs fechadas, commits, testes ou arquivos sem registrar destino/justificativa.
- Mantenha cada PR limitada ao escopo declarado; separe mudanças independentes.
- Vincule resultados de teste e CI ao SHA exato. Commits adicionais exigem novo read-back dos checks.
- Não faça merge automático. Confirme aprovação humana e autorização específica de merge.
- Não execute comandos antigos de bootstrap, Prisma, Firebase, seed ou Production apenas porque aparecem neste README ou em documentação histórica. Confirme a validade no ponto único, na política e nos gates atuais.
- Não altere dados de alunos, banco, Neon, migrations, triggers, automações ou PIPELINE_AUTOMATION_FROZEN sem autorização específica.
- Atualize ponto único, Closure Ledger e checklist aplicáveis; faça read-back dos arquivos após publicar.

A fonte normativa de preservação e coordenação é docs/operations/PRIME_AGENT_EXECUTION_AND_PRESERVATION_POLICY.md. Este arquivo resume os requisitos para contribuidores humanos e não substitui a política.
