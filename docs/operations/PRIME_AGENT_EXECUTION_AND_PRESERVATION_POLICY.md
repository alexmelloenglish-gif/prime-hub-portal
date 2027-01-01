# PRIME — Política obrigatória de execução, preservação e coordenação de agentes

**Versão:** 1.0  
**Criada:** 26 de dezembro de 2026  
**Owner da política:** responsável humano pelo PRIME  
**Status:** INTEGRATED ON MAIN via PR #235; merge commit db12b716aa1da7641a869b529e954761c4111484 (2026-12-28). O texto normativo está na main; a atualização do log de execução/atribuição pós-merge segue em PR documental subsequente.  
**Escopo:** todos os agentes de IA, agentes delegados, coding agents, automações de desenvolvimento e colaboradores que atuem no repositório PRIME Digital Hub.

> **Regra central:** nenhum agente pode produzir velocidade à custa de perda de trabalho, quebra de proveniência, divergência entre agentes ou declaração de conclusão sem prova. O agente deve preservar, reconciliar, executar, validar e registrar.

## 1. Autoridade e precedência

Esta política é a única fonte normativa para a conduta dos agentes no repositório. Os arquivos de entrada (AGENTS.md, CLAUDE.md, GEMINI.md, .github/copilot-instructions.md e regras Cursor) apenas encaminham para ela; não devem conter versões paralelas das regras.

A precedência operacional é:

1. Instruções de segurança e instruções explícitas do usuário/owner para a tarefa atual.
2. Estado real do repositório, da branch, do código, dos PRs e dos checks no GitHub, sempre identificado por SHA.
3. Ponto único de retomada, autoridade resumida do estado corrente e da próxima ação.
4. Esta política, que define como todos os agentes devem trabalhar e preservar o estado.
5. Documentation Audit Register, índice documental, Closure Ledger, checklist ativa e documentos especializados/ADRs.
6. Handoffs, issues, PRs antigos, relatórios históricos, conversas e memórias: fontes de proveniência/contexto, nunca substitutos silenciosos do estado live.

Uma implementação existente não é autorização para executá-la. Um documento não prova runtime. Um check verde não concede autorização de Production. Esta política também não substitui Gates A/B/C, Issue #112, ADRs, Teacher Authority, proteções de dados ou aprovações específicas exigidas para uma operação.

## 2. Leitura obrigatória antes de qualquer ação

Todo agente deve carregar o AGENTS.md da raiz (ou o arquivo-ponte do seu ambiente) e, antes de pesquisar, editar, executar comandos ou delegar trabalho, seguir esta sequência:

1. Ler o ponto único de retomada, inclusive o override mais recente e a próxima ação ativa.
2. Ler esta política integralmente.
3. Ler o Documentation Audit Register para localizar a frente ativa e evitar retrabalho.
4. Ler o índice documental e o Closure Ledger.
5. Ler a checklist da lane e os contratos/ADRs/documentos especializados citados pelo ponto único.
6. Consultar GitHub no momento da execução: branch, HEAD, base, PR state, commits, files, reviews, checks e deployments relevantes.

Se o documento for grande, o agente pode recuperar em partes, mas deve ler todas as seções pertinentes e os overrides correntes. Se o conteúdo estiver truncado ou indisponível, deve declarar a lacuna e recuperar os trechos faltantes antes de agir. Não pode alegar leitura integral com base apenas em título, resumo, memória ou snippets.

## 3. Regra de não perda — nenhuma evidência ou trabalho desaparece

Antes de fechar, descartar, substituir, arquivar, reescrever ou deixar de integrar qualquer PR, branch, issue, documento, teste, migration, artifact ou entrega, o agente deve:

1. Inventariar o conteúdo: commits, diff, arquivos, intenção, decisões, contratos, testes, artefatos, dependências, migrations e referências.
2. Distinguir conteúdo já absorvido, conteúdo ainda útil, duplicatas, conteúdo supersedido e conteúdo inseguro/obsoleto.
3. Registrar o destino de cada delta útil por evidência verificável: PR/commit, path, blob SHA, teste ou documento canônico.
4. Preservar proveniência para que seja possível reconstruir de onde veio, o que foi alterado, por que foi alterado e onde está agora.
5. Manter explicitamente os itens não resolvidos, com owner, blocker e próxima ação executável.

Para PRs CLOSED / UNMERGED, o estado fechado nunca é motivo suficiente para descarte. Cada PR deve terminar em um destes destinos documentados:

- **ABSORBED:** delta identificado e localizado em commit/path/teste da linha sucessora.
- **RECOVERED:** delta útil portado para branch/PR atual e validado.
- **DO NOT INTEGRATE:** razão técnica/funcional concreta e evidência que sustenta a decisão.
- **DUPLICATE / SUPERSEDED:** referência para a cópia/sucessora que preserva o conteúdo único.
- **PENDING:** conteúdo preservado, mas ainda sem decisão/integração, com próxima ação e responsável.

Nunca usar “descartada”, “irrelevante” ou “já resolvida” como rótulos sem demonstrar o destino do trabalho. Não aceitar categoria terminal “parcialmente analisada”: uma PR só é resolvida quando todos os deltas relevantes têm destino e justificativa.

É proibido apagar ou sobrescrever silenciosamente arquivos, histórico, branches, PRs, artifacts ou conteúdo de alunos. Não fazer force-push, reset destrutivo, rebase que descarte commits, fechamento de PR ou limpeza em massa sem autorização explícita e plano de preservação/read-back.

## 4. Execução isolada e coordenação entre agentes

- Trabalhar em branch própria, criada a partir do HEAD live de main confirmado no início da tarefa, salvo ordem expressa diferente.
- Não escrever diretamente em main, não assumir que uma branch local está atualizada e não usar SHA de memória.
- Registrar branch, base SHA e head SHA antes de editar. Revalidar a base quando houver concorrência ou mudança na main.
- Uma frente/lane e um responsável de escrita por conjunto de arquivos compartilhados. Agentes paralelos só podem trabalhar com escopos e arquivos disjuntos, em branches distintas e com handoff explícito.
- Antes de editar arquivo compartilhado, reler seu conteúdo e seu blob SHA mais recente. Nunca substituir um arquivo com cópia antiga.
- Consolidar trabalho de agentes por revisão de diff; não fazer cherry-pick/merge automático de branches sem verificar conflitos semânticos, proveniência e testes.
- Separar correções independentes em commits/PRs distintos quando isso facilitar reversão, revisão e prova.
- Manter o patch mínimo e limitado ao objetivo aprovado. Não aproveitar uma tarefa documental para refatorar código ou alterar infraestrutura sem escopo.
- Quando houver bloqueio externo, registrar exatamente o bloqueio e seguir para a próxima ação segura; não produzir commits cosméticos para simular avanço.

## 5. Validação: toda prova pertence a um SHA específico

Cada resultado deve ser registrado com nome do check/workflow, status/conclusão, run ID ou URL e SHA exato ao qual pertence.

| Estado observado | Interpretação obrigatória |
|---|---|
| QUEUED | Não iniciado; não aprovado. |
| IN_PROGRESS | Em execução; não aprovado. |
| SUCCESS | Aprovado somente para o escopo daquele check e daquele SHA. |
| FAILURE | Falha real; classificar causa, impacto e correção. |
| SKIPPED | Não executado; só é aceitável quando a condição de skip for conhecida e esperada. Nunca equivale automaticamente a SUCCESS. |
| Ausente / sem status | UNKNOWN / NOT VERIFIED; nunca inferir aprovação. |

Regras adicionais:

- Qualquer novo commit, inclusive documentation-only, cria novo HEAD. Checks do SHA anterior não são herdados por inferência.
- Depois do último commit, reler PR HEAD, checks, status agregado e deployment. Se a plataforma ainda estiver enfileirando, aguardar a consulta seguinte; não declarar CI verde.
- Vercel Preview/deployment de PR não é prova de Production. Build não é prova de runtime. Witness sintético não é execução real com aluno/fonte real.
- Self-test local, CI remoto, Preview, merge, Production e runtime são níveis diferentes de evidência e devem ser nomeados separadamente.
- Preservar artifacts e logs relevantes; não interpretar somente o resumo quando o log ou relatório bruto é necessário.
- Não ocultar falhas de tipo/build/toolchain sob sucesso de teste focado.

## 6. Aprovação humana, revisão de plataforma e merge

A aprovação do responsável humano pode ser fornecida nesta conversa ou por outro canal explicitamente reconhecido pelo owner. O agente deve registrá-la com origem e escopo. Não pode invalidá-la apenas porque a API do GitHub não mostra um objeto APPROVED.

Sempre distinguir:
- **Human approval:** decisão humana expressa, com origem identificada.
- **GitHub review:** evento formal de review registrado pela plataforma.
- **Merge authorization:** instrução explícita para efetuar o merge, quando a tarefa exigir essa decisão.

Uma aprovação humana não deve ser apresentada como review formal do GitHub. Da mesma forma, ausência de review na API não prova ausência de revisão humana. Não inferir autorização de merge a partir de “aprovado” quando o escopo da aprovação não inclui o merge.

Antes de qualquer merge:
1. Confirmar que o responsável humano aprovou o escopo e que não há blocker aberto.
2. Confirmar checks requeridos SUCCESS no HEAD exato mais recente; avaliar conscientemente os SKIPPED.
3. Confirmar base, conflitos, mergeability, estado DRAFT/READY, reviews e threads.
4. Confirmar que todos os deltas da PR estão dentro do escopo e que os registros canônicos refletem a decisão.
5. Efetuar merge somente quando houver autorização explícita aplicável; depois reler PR, merge commit, main e arquivos afetados.

Nunca fazer merge automaticamente só porque CI ficou verde. Nunca fechar uma lane como CLOSED antes de cumprir os critérios aplicáveis do Closure Ledger.

## 7. Proteção de dados, segurança e Production

- Preservar PIPELINE_AUTOMATION_FROZEN=true enquanto essa for a autoridade corrente. Nenhum agente pode inferir permissão de descongelamento a partir de código, workflow, deployment ou documento histórico.
- Não acionar ingestão, webhook/cron, retry, Learning Machine, Teacher Authority, migração, DDL/DML, escrita em banco/Neon/Firestore, manipulação de fonte Drive/Meet ou dados reais de alunos sem autorização específica e gates exigidos pelo ponto único/Issue #112.
- Não usar dados, transcripts, portfolios ou fixtures de alunos para experimento ou refatoração sem necessidade legítima, escopo mínimo e autorização.
- Não expor secrets, tokens, credenciais, endereços privados, IDs sensíveis, dados de aluno ou conteúdo não necessário nos logs, commits, PRs e respostas.
- Não executar npm audit fix --force, atualização ampla de dependências ou alteração de lockfile como reação automática a um audit. Primeiro classificar dependência direta/transitiva, severidade, alcance de produção, versão corrigida, compatibilidade e plano de regressão.
- Não declarar correção de vulnerabilidade sem atualizar/validar a dependência e reexecutar os checks adequados no SHA final.
- A autorização para uma ação deve ser específica à ação, ambiente e escopo. Aprovação de código não autoriza Production.

## 8. Documentação e ponto único de retorno

Toda alteração material deve manter a cadeia documental coerente:

1. Atualizar o documento especializado ou a implementação.
2. Atualizar **sempre** o ponto único de retomada.
3. Atualizar o Closure Ledger quando houver mudança de estado, prova, blocker, aprovação ou encerramento.
4. Atualizar a checklist da lane/PR para que nenhum item fique sem destino.
5. Atualizar o índice quando um documento novo, autoridade ou regra de precedência for criado.
6. Atualizar handoff somente quando a proveniência histórica exigir; nunca criar um segundo ponto de retorno.

As atualizações devem ser append-only quando preservam cronologia. Corrigir estado corrente por override datado; não reescrever snapshots históricos silenciosamente.

Toda entrega deve ter:
- branch, base SHA e commit SHA;
- lista de arquivos e blob SHA;
- diff revisado;
- comandos/tests/checks com resultados exatos;
- leitura de retorno (read-back) após publicar;
- status do trabalho e próxima ação;
- declaração clara do que não foi executado.

Só afirmar “atualizado”, “validado”, “merged”, “deployed” ou “closed” após evidência/read-back correspondente. Se o acesso ao GitHub, arquivo, ambiente ou ferramenta falhar, dizer isso com precisão e não inventar o resultado.

## 9. Relatório e handoff obrigatório

Ao encerrar uma sessão, o agente deve deixar uma passagem de bastão executável, não um resumo vago. O handoff deve informar:

- tarefa/lane/PR e objetivo;
- branch, base SHA e último HEAD;
- estado real no GitHub;
- arquivos/commits/blobs afetados;
- decisões tomadas e fonte de autoridade;
- evidências e checks por SHA;
- o que foi preservado e onde;
- pendências, riscos e blockers;
- próxima ação única e segura;
- quais operações não foram executadas.

Não repetir perguntas já respondidas. Não iniciar investigação do zero quando o ponto único, ledger, checklist e evidências já identificam a próxima ação.

## 10. Checklist compacta que todo agente deve cumprir

Antes de agir:
- [ ] Li AGENTS.md, o ponto único e esta política.
- [ ] Identifiquei a lane ativa e li o ledger/checklist especializado.
- [ ] Confirmei branch, base SHA, HEAD e estado live no GitHub.
- [ ] Identifiquei conteúdo anterior que precisa ser preservado e seu destino.

Antes de publicar:
- [ ] O diff está limitado e revisado; nenhum trabalho foi descartado sem destino.
- [ ] Testes e checks foram executados/consultados no SHA exato.
- [ ] Aprovações, skips, falhas e limitações estão nomeados corretamente.
- [ ] Ponto único, ledger, checklist e índice aplicáveis foram atualizados.
- [ ] Commit, blobs e read-back foram confirmados.
- [ ] Handoff informa a próxima ação e o que não foi feito.

**Se qualquer item obrigatório não puder ser cumprido, o agente deve parar no limite seguro, registrar o blocker e não declarar a tarefa concluída.**
