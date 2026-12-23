# PRIME — Auditoria das PRs não mergeadas (snapshot 2026-12-23)

## Contagem verificada
- PRs no repositório: 148
- PRs autorais (alexmelloenglish-gif): 133
- Autorais merged: 71
- Autorais abertas: 31
- Autorais fechadas sem merge: 31
- PRs não mergeadas no total: 77
- Branches remotas: 180
- Branches sem PR head correspondente: 33

## Interpretação
A contagem de PRs não mergeadas inclui PRs autorais e Dependabot. Não é contagem de entregas perdidas. Cada linha precisa de comparação de commits e arquivos contra main, sucessoras e outras branches. Nenhuma PR deve ser mesclada ou descartada com base apenas no estado open/closed.

## Estado da auditoria
O CSV anexo registra as 77 PRs não mergeadas e seus metadados oficiais. A auditoria de conteúdo ainda está pendente para cada linha: diff completo, arquivos alterados, commits exclusivos, sobreposição, sucessora, presença em main, testes e evidência runtime. Até completar esses campos, disposição = UNDECIDED.

## Regra
Não executar merges, migrations, deploys, produção, retries, ingestão ou mudanças no freeze. A auditoria é read-only.
