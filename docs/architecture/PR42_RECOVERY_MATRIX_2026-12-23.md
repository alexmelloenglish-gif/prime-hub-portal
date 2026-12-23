# Matriz de recuperação da PR #42

**Data da reconciliação:** 23/12/2026
**Repositório:** `alexmelloenglish-gif/prime-hub-portal`
**Base comparada:** `main` em `5a2626109c615cb6e5679024e587552345e2662a`
**Origem histórica:** PR #42, branch `architecture/unified-lesson-portfolio-vnext-2026-09-20`, head `520e22d836ffe719a413c0a4213efbf6f0f8bff2`
**Estado:** PR fechada em 25/09/2026, sem merge, 23 commits, 12 arquivos, 1.483 adições e 200 remoções.
**Inventário relacionado:** [PR #221 — reconciliação do repositório](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/221), especialmente `PRIME_REPOSITORY_RECONCILIATION_2026-12-22.md` na branch `docs/prime-repository-reconciliation-2026-12-22`. Esta matriz fecha o item #42 que o inventário deixou como próxima etapa; ela não declara o inventário inteiro concluído.

## Decisão de recuperação

A PR #42 foi preservada como proveniência arquitetural. Os seis documentos históricos foram movidos, sem alteração de conteúdo, para [`docs/architecture/provenance/pr-42-2026-09-20/`](provenance/pr-42-2026-09-20/) **na branch `restore/pedagogical-guardrails-2026-12-23` da PR #223**. A pasta ainda não está na `main`, pois a PR #223 permanece aberta, Draft e sem merge. A UI/runtime histórica e os dois JSONs individuais não foram copiados.

A `main` possui um contrato posterior, [`UNIFIED-LESSON-AND-PORTFOLIO-CONTRACT-VNEXT_2026-12-21.md`](UNIFIED-LESSON-AND-PORTFOLIO-CONTRACT-VNEXT_2026-12-21.md), que é a referência semântica atual. A presença de um conceito nesse contrato não prova que seu runtime esteja implementado. A classificação abaixo separa contrato, documentação, código e prova de execução.

**Estados usados:**

- **Presente na main:** correspondência documental ou estrutural explícita.

- **Parcial:** parte do requisito está documentada ou implementada, mas falta cobertura, generalização ou teste.

- **Histórico preservado:** existe na PR #42 e foi arquivado, sem equivalência atual afirmada.

- **Sem correspondência verificável:** esta leitura não encontrou implementação ou teste que satisfaça o requisito.

- **Superado:** a regra foi substituída por decisão posterior identificável.

## 1. Os 17 blocos contratuais

| # | Bloco da PR #42 | Correspondência na main | Estado | Evidência e lacuna delimitada |
| --- | --- | --- | --- | --- |
| 1 | Escopo: representação compartilhada para Class Report, Portfolio, Teacher, Learner, Family e next lesson | Contrato vNext de 21/12 e tese de produto, seções 16–18 | Presente na main | O contrato atual incorpora o domínio compartilhado. A equivalência de runtime entre todas as projeções ainda não foi certificada. |
| 2 | Identidade e proveniência | ADR-001, ADR-002, contratos G6 e contrato vNext atual | Presente na main | A autoridade de conta→aprendiz e a proveniência estão documentadas. A reconciliação de schema/Neon permanece em T1/T2 do Audit Register. |
| 3 | Estados ortogonais de revisão, aplicabilidade, evidência, dados e publicação | Contrato vNext atual e governança da Learning Machine | Presente na main | As famílias semânticas estão documentadas. Não há evidência nesta matriz de uma suíte executável que cubra todas as combinações. |
| 4 | Arquivo de aulas e versionamento | Portfolio v1.2, contratos de Class Report e contrato atual | Presente na main | O arquivo histórico e a memória longitudinal estão preservados como conceito. O fluxo end-to-end de correção confirmada exige teste dedicado. |
| 5 | Semântica de evidência | Contrato atual, Learning Machine Canon e Product Thesis | Presente na main | A distinção entre ocorrência, suporte, produção independente e estado está registrada. |
| 6 | Idempotência e cronologia | Contratos de Learning Machine e critérios Golden Witness | Parcial | A regra está especificada; o critério de reprocessamento sem duplicação continua na suíte pendente. |
| 7 | Autoridade de aprovação docente | Governance Canon, ADR-004 e contratos de review/canonicalização | Parcial | O fluxo de autoridade está documentado. A cadeia completa candidate→review→decision→canonicalization precisa de matriz própria e prova executável. |
| 8 | Confirmação, publicação e comunicação separadas | Contrato atual e Family Journey/Awareness Contract | Presente na main | A separação está explicitamente registrada. A implementação de eventos de awareness não foi provada. |
| 9 | Promoção longitudinal | Product Thesis, Learning Narrative Machine e contrato atual | Presente na main | As regras contra mastery por contagem e contra regressão inferida estão documentadas. |
| 10 | Portfolio como arquivo + memória cumulativa | Portfolio v1.2 e contrato atual | Presente na main | A definição foi preservada e reafirmada no contrato de 21/12. |
| 11 | Projeções por audiência | Class Report, Portfolio, Dashboard e Family Journey contracts | Parcial | As três audiências estão definidas. O componente compartilhado ainda contém conteúdo específico de Gustavo, segundo o ponto de retorno. |
| 12 | Awareness Layer | Family Journey/Awareness Contract e Product Thesis, seção 18 | Parcial | O ciclo AVAILABLE→DELIVERED→VIEWED→ACKNOWLEDGED está especificado. A store/eventos de view e acknowledgement não foram comprovados. |
| 13 | Diário e próxima aula | Contrato atual, Learning Narrative Machine e handoff histórico | Parcial | Tipos OBSERVED/HYPOTHESIS/PLANNED estão preservados no contrato. A promoção de atividade planejada para histórico requer teste. |
| 14 | Golden Witness de Gustavo | Comparação histórica arquivada e referências na main | Histórico preservado | A comparação semântica de cinco aulas está preservada. Ela não certifica portabilidade independente nem runtime atual. |
| 15 | Release gate | Contrato atual, Closure Ledger e freeze operacional | Presente na main | O gate proíbe generalização por cópia da UI. A suíte completa continua aberta. |
| 16 | Projection-language firewall | Contrato atual e Product Thesis | Presente na main | A distinção entre vocabulário interno e narrativa familiar/learner está explícita. |
| 17 | Estados sem evidência, não validação e estado retido | Contrato atual e governança | Presente na main | `NO_EVIDENCE_RECORDED`, `NOT_OBSERVED`, `INSUFFICIENT_FOR_CLAIM`, `PENDING_TEACHER_AUTHORITY` e `STATE_RETAINED` estão documentados. |

## 2. Os 15 critérios de aceitação do Golden Witness

| # | Critério | Evidência atual | Estado |
| --- | --- | --- | --- |
| 1 | Reprocessar a mesma aula não cria duplicatas | Regra no contrato e nos documentos de governança | Parcial — falta teste executável read-back |
| 2 | Fonte sem correção não inventa dificuldade | Comparação Golden Witness e semântica de evidência | Presente como regra; execução histórica não é runtime atual |
| 3 | Palavra falada apenas pelo professor não vira recuperação independente | Comparação Golden Witness | Presente como regra semântica |
| 4 | Interpretação rejeitada sai das propostas dependentes | Fluxo de autoridade documentado | Parcial — falta teste de propagação |
| 5 | Relatório corrigido cria versão e atualiza derivados | Versionamento no contrato | Parcial — falta cenário executável |
| 6 | Aula antiga chegada depois mantém cronologia | Regra de chronology/idempotency | Parcial — falta cenário executável |
| 7 | Falha de publicação permite retry sem nova aprovação | Separação confirmação/publicação | Parcial — falta cenário executável |
| 8 | Proposta com memória obsoleta é reconciliada | Regra de stale proposal no contrato | Parcial — falta cenário executável |
| 9 | Identidade de falante incerta não atribui fala automaticamente | Identity/provenance e Golden Witness | Presente como regra |
| 10 | Atividade planejada não vira atividade realizada sem evidência | Diary/Next Lesson e contrato atual | Parcial — falta teste de promoção |
| 11 | Melhoria do processador não é narrada como progresso do aluno | Contrato atual e Product Thesis | Presente como regra |
| 12 | Autoavaliação é percepção, não proficiência | Handoff histórico e Family Journey Contract | Presente como regra |
| 13 | Projeções Teacher/Learner/Family usam uma história de evidência compatível | Contratos por audiência | Parcial — portabilidade independente ainda não executada |
| 14 | Publicado, mas não visto, permanece não reconhecido | Awareness Contract | Parcial — sem prova de lifecycle persistido |
| 15 | Comunicação não altera estado pedagógico canônico | Awareness/Communication separation | Presente como regra; falta teste de isolamento |

A comparação histórica registra que o replay cego não executou os critérios 1, 4, 5, 6, 7, 8, 12, 13, 14 e 15 como uma suíte completa. Portanto, “presente” acima significa regra preservada, não certificação total.

## 3. Os 12 arquivos modificados pela PR #42

| Arquivo histórico | Destino na main | Estado | Decisão |
| --- | --- | --- | --- |
| `app/dashboard/page.tsx` | `app/dashboard/page.tsx` | Parcial | Código atual existe, mas não foi tratado como merge da branch histórica; comparar comportamento antes de qualquer alteração. |
| `components/dashboard/progress-state-badge.tsx` | Mesmo caminho | Parcial | Componente atual existe; equivalência semântica com a versão histórica não foi afirmada. |
| `components/dashboard/student-dashboard-primitives.tsx` | Mesmo caminho | Parcial | Primitivas atuais existem; requer teste de neutralidade de learner. |
| `components/dashboard/young-learner-journey-dashboard.tsx` | Mesmo caminho | Parcial | O ponto de retorno registra conteúdo e rota hardcoded de Gustavo; falta separar dados/projeção do layout. |
| `data/students/eduarda-coelho-gabriel-hotmail-com.firestore.json` | Mesmo caminho | Presente na main | O perfil de sete aulas já existe. Reutilizar; não reprocessar do zero. |
| `data/students/louise-d-silva-nogueira.firestore.json` | Mesmo caminho | Presente na main | Preservar o estado aprovado e separar do stress test de novas fontes. |
| `docs/architecture/GUSTAVO-GOLDEN-WITNESS-COMPARISON-2026-09-20.md` | `docs/architecture/provenance/pr-42-2026-09-20/` na branch #223 | Arquivado na PR #223; não está na main | Blob preservado sem alteração; prova continua histórica. |
| `docs/architecture/HANDOFF-2026-09-20-AWARENESS-GOLDEN-WITNESS.md` | `docs/architecture/provenance/pr-42-2026-09-20/` na branch #223 | Arquivado na PR #223; não está na main | Blob preservado sem alteração; não é ponto de retomada atual. |
| `docs/architecture/UNIFIED-LESSON-PORTFOLIO-CONTRACT-vNEXT.md` | `docs/architecture/provenance/pr-42-2026-09-20/` na branch #223 | Arquivado na PR #223; não está na main | O contrato de 20/09 fica claramente histórico; o contrato de 21/12 na main continua sendo a referência semântica atual. |
| `docs/architecture/machine-results/EDUARDA-EXISTING-SEVEN-LESSON-VALIDATION-2026-09-21.md` | `docs/architecture/provenance/pr-42-2026-09-20/machine-results/` na branch #223 | Arquivado na PR #223; não está na main | Reutilização de perfil existente, não novo processamento. |
| `docs/architecture/machine-results/GUSTAVO-LATENT-LEARNING-THREAD-RECOVERY-2026-09-21.md` | `docs/architecture/provenance/pr-42-2026-09-20/machine-results/` na branch #223 | Arquivado na PR #223; não está na main | Latent Learning Thread permanece resultado histórico e candidato a comparação semântica. |
| `docs/architecture/machine-results/LOUISE-NEW-MACHINE-SOURCE-REPLAY-2026-09-21.md` | `docs/architecture/provenance/pr-42-2026-09-20/machine-results/` na branch #223 | Arquivado na PR #223; não está na main | Resultados permanecem candidatos até autoridade docente e não são promovidos automaticamente. |

Os seis documentos históricos foram arquivados na branch de recuperação da PR #223 e tiveram seus blobs comparados com as fontes, sem alteração de conteúdo. Eles ainda não estão na main. Os seis caminhos de código/dados já existentes foram apenas classificados nesta primeira matriz; nenhuma implementação ou dado de aluno foi reescrito por essa recuperação documental.

## 4. Os seis documentos preservados

| Documento | Proveniência | Uso atual |
| --- | --- | --- |
| Contrato Unified Lesson & Portfolio vNext de 20/09 | Head `520e22d...` da PR #42 | Comparar semântica histórica com o contrato canônico de 21/12 |
| Handoff Awareness/Golden Witness de 20/09 | Mesmo head | Preservar decisões e limites do checkpoint |
| Gustavo Golden-Witness Comparison | Mesmo head | Preservar comparação Manus/Perplexity e seus limites |
| Eduarda Existing Seven Lesson Validation | Mesmo head | Preservar o caso longitudinal já existente |
| Gustavo Latent Learning Thread Recovery | Mesmo head | Preservar recuperação de capacidade/linha latente como evidência histórica |
| Louise New Machine Source Replay | Mesmo head | Preservar stress test de fontes e estado candidato |

## 5. Síntese de requisitos contra a main

A main incorporou a maior parte da semântica do contrato histórico em documentos posteriores, incluindo proveniência, estados ortogonais, separação de confirmação/publicação/comunicação, projeções por audiência, awareness e estados sem evidência. A diferença principal é de nível de prova: a documentação canônica atual não certifica que o runtime execute todo o contrato.

As lacunas de implementação delimitadas nesta leitura são:

1. uma suíte executável para os 15 critérios do Golden Witness;

1. a separação entre layout compartilhado e dados/projeção específicos de Gustavo;

1. a prova de portabilidade da Family Journey a partir de entrada canônica sem a prosa de referência;

1. o lifecycle persistido de view/acknowledgement de awareness;

1. a matriz completa de candidate→review→teacher decision→canonicalization→projection;

1. a reconciliação de schema/migrations mantida no Audit Register como T1/T2 bloqueada.

## 6. Escopo executado e próximo passo

Executado nesta recuperação:

- comparação read-only da PR #42 e da PR #221;

- movimentação dos seis documentos históricos para o arquivo de proveniência na branch da PR #223, com read-back e igualdade de blob SHA;

- inventário dos 17 blocos, 15 critérios e 12 arquivos;

- classificação inicial contra a `main` atual;

- preservação do freeze `PIPELINE_AUTOMATION_FROZEN=true`;

- nenhuma migration, escrita em Production, ingestão ou reprocessamento de aluno.

Próximo passo delimitado: converter os critérios 1, 4–8, 10, 13–15 em fixtures/testes determinísticos sobre os contratos e modelos que já existem, começando pela idempotência e pela separação da projeção de Gustavo. Essa próxima etapa deve atualizar o registro único e o Closure Ledger com commit, teste e read-back.

## 7. Atualização de execução — 23/12/2026

### Arquivo histórico

- PR #223 permanece OPEN / DRAFT / UNMERGED.
- Os seis documentos da PR #42 estão agora em `docs/architecture/provenance/pr-42-2026-09-20/` e `machine-results/` **na branch #223**, acompanhados de README que registra o SHA histórico, os seis arquivos e seus limites de prova.
- Os seis blobs de destino foram lidos de volta e mantêm exatamente os mesmos blob SHAs das seis fontes. Os caminhos anteriores foram removidos somente da branch de recuperação.
- Nenhum dos seis documentos foi incorporado à main. A documentação canônica de 21/12 continua sendo a referência atual.

### Primeira correção funcional em andamento — PR #227

- PR #227: https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/227
- Branch: `fix/pr42-learner-journey-data-driven-2026-12-23`
- Base: `5a2626109c615cb6e5679024e587552345e2662a`
- Head registrado neste adendo: `189c35c98be1423d2dd0cd8f5eef836411246c22`
- Estado: OPEN / DRAFT / UNMERGED.
- A tela Young Learner passou a consumir os campos do learner recebido, sem nomes de familiares, rota de check-in, exemplos de fala ou percentual de progresso específicos de Gustavo codificados no layout.
- A rota familiar deixou de carregar diretamente o JSON de Gustavo. Agora resolve a conta autenticada por `getStudentDashboardState(session.user)`, falha fechada sem acesso e confere o `studentId` canônico esperado.
- A tela mantém modo familiar explícito, mas isso **não** certifica a existência de uma Family Journey independente de cinco seções nem seu lifecycle de awareness.

### Idempotência — escopo exato do teste adicionado

- O self-test de projeção verifica replay determinístico e sem mutação da reconciliação de attendance e Class Reports.
- Verifica deduplicação por `lessonId` estável mesmo quando os IDs de apresentação/relatório diferem.
- Isso cobre a fronteira pura de reconciliação da projeção. **Não** comprova idempotência de ingestão, escrita no banco, reprocessamento end-to-end, retries ou read-back de Production.
- Os demais critérios Golden Witness continuam pendentes de fixtures e cenários específicos.

### CI e limites de prova

- O primeiro head de #227 falhou no TypeScript porque o componente não preservava a prop usada pela rota familiar. A prop foi restaurada como `familyMode`.
- O primeiro head também acionou o gate de dependências ao alterar apenas scripts no `package.json`; o `package.json` foi restaurado byte a byte ao conteúdo de main e o self-test foi conectado diretamente ao workflow de Student Dashboard.
- Esses primeiros resultados permanecem falhas históricas, não passes. O head atualizado precisa concluir TypeScript, Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness antes de qualquer decisão de merge.
- Nenhum merge, deploy, Production write, migration, ingestão, retry ou alteração de `PIPELINE_AUTOMATION_FROZEN=true` ocorreu.

### Próxima sequência

1. Fechar CI do head atualizado de #227 e corrigir qualquer falha real.
2. Completar idempotência de origem/lesson/version com cenário persistido e read-back descartável, sem tocar em Production.
3. Implementar os critérios Golden Witness pendentes em fixtures independentes.
4. Construir prova cega de portabilidade da Family Journey a partir de entrada canônica, sem a prosa Golden Witness como input.
5. Tratar awareness persistido e candidate→review→teacher decision→canonicalization→projection como trilhas separadas.
6. Manter schema/Neon T1/T2 bloqueados e o freeze inalterado.
