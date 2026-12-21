# PRIME — registro único de auditoria documental e anti-retrabalho

**Data de abertura:** 21/12/2026  
**Repositório:** `alexmelloenglish-gif/prime-hub-portal`  
**Branch de referência:** `main`  
**Autoridade de retomada:** `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`

## Propósito

Este é o registro único de trabalho para auditoria documental, reconciliação e prevenção de retrabalho. Não substitui o ponto único de retomada, o Closure Ledger, Issue #112 ou ADR-004. Não criar outro backlog/handoff concorrente.

## Regras

- Começar sempre pelo ponto único de retomada.
- Manter somente um item documental ativo por vez.
- Não repetir investigação sem mudança de estado ou lacuna de cobertura explicitada.
- Toda conclusão precisa de fonte, data, escopo, evidência, nível de prova e read-back.
- Status: NOT STARTED, IN PROGRESS, BLOCKED, VERIFIED, SUPERSEDED.
- VERIFIED requer resultado reproduzível e referência/commit/blob quando houver alteração.
- SUPERSEDED requer apontar o documento/registro substituto.
- Preservar histórico; não apagar, mover, renomear ou consolidar arquivos sem inventário e autorização.
- Não tocar em artefatos de alunos.
- Atualizar o ponto único após cada mudança material.

## Diagnóstico-raiz

| Falha observada | Efeito | Controle preventivo |
|---|---|---|
| Múltiplos documentos chamados current/canonical/handoff | Agentes iniciam por fontes diferentes | Um único ponto de retomada; os demais têm função subordinada explícita |
| Snapshots datados sem override atual | Estado de novembro reaparece como se fosse atual | Todo status tem data, fonte e escopo; apêndices de supersession |
| Backlogs paralelos e issues antigas | Tarefas repetidas ou reabertas sem motivo | Esta fila é a única fila documental |
| Commit sem read-back | Atualização declarada sem prova de incorporação | Confirmar branch, commit SHA, blob SHA e read-back |
| CI/Preview/READY confundido com runtime | Falsa conclusão de E2E | Aplicar matriz ADR-004 e Closure Ledger |
| Busca parcial descrita como exaustiva | Lacunas ocultas | Declarar cobertura, limites e itens não examinados |

## Fila única

| ID | Frente | Estado | Escopo / evidência requerida | Próxima ação | Regra de fechamento |
|---|---|---|---|---|---|
| D0 | Controle documental e precedência | IN PROGRESS | Ponto único, índice, ledger, este registro, Issue #112 e PR #194 | Fazer read-back pós-commit e alinhar referências | Todos concordam sobre hierarquia, estado e próxima ação |
| D1 | Links internos e referências cruzadas | NOT STARTED | Inventário de links Markdown relativos, destinos existentes e âncoras; classificar quebrados, ambíguos e válidos | Extrair links de todos os arquivos documentais não sensíveis; gerar mapa link→destino | Relatório com contagens, arquivos afetados, correções comprovadas e read-back |
| D2 | Duplicidade e canonicidade | NOT STARTED | Títulos, conteúdo/escopo sobreposto, documentos autodenominados canonical/current/handoff | Cruzar inventário da árvore com D1 e índice | Matriz por arquivo: função, autoridade, duplicidade, precedência e ação não destrutiva |
| D3 | Governança e arquitetura | NOT STARTED | Leitura integral dos contratos não revisados; comparação com ADR-004, Issue #112 e Closure Ledger | Priorizar contratos normativos e gates ativos | Lista de conflitos concretos com fonte/linha, decisão e correção |
| T1 | Quatro migrations históricas não recuperadas | BLOCKED | Fontes/arquivos e SHA-256 das quatro migrations | Continuar busca em fontes não cobertas, PRs, branches, artifacts e arquivos locais | 20/20 hashes comprovados; sem alegar exaustividade sem evidência |
| T2 | Drift Prisma/Neon | BLOCKED | Origem/consumidores de `transcripts.pipelineRunId`; quatro modelos de autoridade; nulabilidade | Rastrear commits e migrations; preparar diff aditivo não aplicado | Diferenças explicadas e plano revisável; sem escrita Production |
| T3 | Witness runtime real | BLOCKED | Autorizações, fonte/identidade aprovadas, migrations/schema reconciliados, gates | Não executar até bloqueios fechados e aprovação explícita | Trace real completo com read-back e prova de autoridade humana |

## Registro de evidências já disponíveis

- Ponto único anterior à atualização: blob `3c052b24b4fd0fd5b083aa940cf45f75ca57eba6`.
- Índice documental lido na main: blob `b6685a884f6b7a8ad07e0048de5f6f2512e4f3a0`.
- Closure Ledger lido na main: blob `358c87d7b9bf3186b28df92d667c7d9070b6698c`.
- Últimos commits observados na main em 21/12: `1c5da38910dabb63013df7a4e97c2da7c0af0413` e `ca631ed99c63c44df69c20289c6c1ba1b68b972e`.
- Issue #112 relida: OPEN; Gates A/B/C não foram fechados por esta auditoria.
- PR #194 relida: OPEN / DRAFT / UNMERGED; head `202ea8da5682020bc785a6aec7131714fcc9ae53`; documento Neon ainda não incorporado à main.
- Neon Production read-only 21/12: 20/20 ledger migrations finished, 16/20 hashes comprovados; quatro fontes ausentes; quatro tabelas físicas de autoridade sem modelos na Prisma main; coluna `transcripts.pipelineRunId` ausente do Prisma main; duas diferenças de nulabilidade; sem escrita.

## Registro de execução

### 2026-12-21 — abertura e normalização da fila

- Diagnóstico-raiz formalizado.
- IDs estáveis D0–D3 e T1–T3 atribuídos.
- D0 é o único item ativo. D1 é o próximo item, mas só começa após read-back desta atualização.
- Nenhum arquivo foi excluído/movido/renomeado; nenhum código ou dado de aluno foi alterado.
- Freeze mantido; sem execução Production.

## Encerramento de sessão obrigatório

Ao pausar, atualizar a tabela de fila e registrar:
1. ID ativo e status;
2. fontes realmente lidas;
3. resultado e cobertura;
4. alterações feitas e commit/blob SHA;
5. bloqueios e motivo;
6. uma próxima ação executável.

Não encerrar com “continuar auditoria” genérico.

### 2026-12-21 — D0 read-back concluído; D1 amostra prioritária

**D0 — VERIFIED (escopo: sincronização dos quatro controles).** Read-back na `main` confirmou:
- Ponto único blob `f34fdb8c5f98e19b565ea4c9983196ef8f01e4b0` antes da nota de confirmação final.
- Índice blob `62993c41e9dfb060f9c2bd4f678201de1055fb5f`.
- Este Audit Register blob `03ecbdba79979b2f2ae4cf781635e555fe67b0b9`.
- Closure Ledger blob `c9b17643220f94b6b4efa59b54375ef2d8775f4f`.
- Tree SHA antes da última atualização do ponto único: `43d164984e1b7ad969e742b41be6807b4d5d752c`. A árvore foi relida depois e retornou `e9eb7bfafbb857a09b8f0a99da72aa4c4993d209`.

**D1 — IN PROGRESS.** A árvore recursiva da `main` contém 586 entradas e 112 arquivos Markdown/MDX entre README e docs (12 arquivos de `docs/student-portfolios/` foram excluídos desta amostra inicial para preservar os artefatos de alunos). Foram lidos e inspecionados 16 arquivos prioritários: README, ponto único, índice, Audit Register, Closure Ledger, handoff, dois documentos de acesso Neon/infra, dois ADR-004, dois documentos de governança e quatro documentos operacionais GL-003/Gemini/runtime/runbook.

Resultado da validação de links Markdown relativos nos 16 arquivos: **0 destinos internos não resolvidos** na árvore observada. Blobs de origem foram registrados no read-back da sessão; a lista de 16 paths está no ponto único/relatório da sessão. A verificação ignorou links externos, âncoras sem caminho, conteúdo dentro de blocos de código e não cobriu HTML puro, links de referência Markdown nem os 96 arquivos restantes. Portanto, isto é uma amostra prioritária sem quebras detectadas, não uma auditoria completa nem prova de que todos os links do repositório funcionam.

**Próxima ação D1:** continuar em lotes menores nos demais documentos não pertencentes a artefatos de alunos; depois fazer revisão separada e autorizada dos links de navegação em student-portfolios sem ler/alterar o conteúdo pedagógico. Manter a distinção entre link não resolvido na árvore e URL/âncora que falha no navegador.
