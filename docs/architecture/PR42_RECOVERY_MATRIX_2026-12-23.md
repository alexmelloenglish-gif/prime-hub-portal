# Matriz de recuperação da PR #42

**Data da reconciliação:** 23/12/2026
**Repositório:** `alexmelloenglish-gif/prime-hub-portal`
**Base comparada:** `main` em `5a2626109c615cb6e5679024e587552345e2662a`
**Origem histórica:** PR #42, branch `architecture/unified-lesson-portfolio-vnext-2026-09-20`, head `520e22d836ffe719a413c0a4213efbf6f0f8bff2`
**Estado:** PR fechada em 25/09/2026, sem merge, 23 commits, 12 arquivos, 1.483 adições e 200 remoções.
**Inventário relacionado:** [PR #221 — reconciliação do repositório](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/221), especialmente `PRIME_REPOSITORY_RECONCILIATION_2026-12-22.md` na branch `docs/prime-repository-reconciliation-2026-12-22`. Esta matriz fecha o item #42 que o inventário deixou como próxima etapa; ela não declara o inventário inteiro concluído.

## Decisão de recuperação

A PR #42 foi preservada como proveniência arquitetural. Os seis documentos históricos foram movidos sem alteração de conteúdo para docs/architecture/provenance/pr-42-2026-09-20/ e chegaram à main pelo merge da PR #223 em 28/12/2026 (merge commit 26a7e0cc595273c499a9a1715d924f62688ceda4). A UI/runtime histórica e os dois JSONs individuais não foram copiados.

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
| 10 | Portfolio como arquivo + memória cumulativa | Portfolio v1.2 e contrato atual | Contrato presente; runtime não certificado | A definição está no contrato. A projeção canônica atual é por canonicalRecord/version; não foi encontrada uma memória cumulativa longitudinal que consolide o arquivo confirmado entre múltiplas aulas. |
| 11 | Projeções por audiência | Class Report, Portfolio, Dashboard e Family Journey contracts | Parcial | A correção #227 foi mergeada e tornou a Young Learner Journey data-driven, removendo conteúdo nominal de Gustavo do layout compartilhado. A portabilidade independente Teacher/Learner/Family e a consistência end-to-end entre todas as projeções ainda não foram certificadas. |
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
| `app/dashboard/page.tsx` | `app/dashboard/page.tsx` | Divergente; não restaurar em bloco | A versão atual acrescenta filtro de attendance pendente, reconciliação de recentes e firewall `learnerFacingText`; a histórica removia o campo `Boundary` de `noticed` e expunha `Next verification`. Manter as proteções atuais; avaliar separadamente se a perda de `Next verification` é regressão semântica. |
| `components/dashboard/progress-state-badge.tsx` | Mesmo caminho | Divergente; decisão de UX pendente | A histórica traduz estados técnicos (`Strong`→`Available now`, etc.); a main voltou a exibir o estado normalizado. A mudança histórica não é equivalente à policy atual e deve ser reavaliada com linguagem por audiência, não copiada sem teste. |
| `components/dashboard/student-dashboard-primitives.tsx` | Mesmo caminho | Divergente; main contém proteção adicional | A main acrescenta `EvidenceStatus` para `not-available`, `learnerFacingText` e `learnerFacingNextAction`; a histórica removeu o componente de estado de evidência. Preservar o firewall e a distinção de evidência; não restaurar a remoção histórica. |
| `components/dashboard/young-learner-journey-dashboard.tsx` | Mesmo caminho | Regressão confirmada na main; correção proposta em #227 | A main contém rótulo familiar específico “Carol & Guilherme”, nome Gustavo fixo na reflexão e rota check-in fixa. A versão histórica já generalizava o nome na reflexão, contava aulas dinamicamente e condicionava a rota ao `studentId`, mas ainda continha dados específicos de Gustavo. #227 remove hardcoding do layout e adiciona modo familiar; CI atual ainda pendente. |
| `data/students/eduarda-coelho-gabriel-hotmail-com.firestore.json` | Mesmo caminho | Dados equivalentes em histórico de aulas; divergência de projeção | Os sete `lessonId`, sete attendance entries e sete Class Reports são os mesmos nas duas versões. A main contém boundary de identidade/responsável e substitui dois itens do progress tracker; a histórica traz copy em português e estados `Growing`. Não sobrescrever a main: preservar os sete registros e a boundary atual; avaliar copy separadamente. |
| `data/students/louise-d-silva-nogueira.firestore.json` | Mesmo caminho | Divergente; main posterior é referência atual | Ambas têm quatro `lessonId` (02 Mar, 22 Apr, 01 Jun, 20 Jul) e B1→B2. A main usa IDs/relatórios atualizados, hash da fonte do Portfolio aprovado, gaps históricos explícitos (16 Mar/10 Aug) e policy de evidência; a versão histórica usa outra síntese de origem e nomenclatura. Não substituir nem promover B2. Preservar a main e a separação entre evidência ativa e lacunas legadas. |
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

Próximo passo delimitado: manter a evidência sintética já adicionada em #110 para o critério 1 (replay idempotente) e critério 7 (retomada da projeção de comunicação com a mesma aprovação), e converter os critérios 4, 5, 6, 8, 10, 13, 14 e 15 em fixtures/testes determinísticos. Em paralelo, recuperar seletivamente a memória cumulativa do Portfolio e o lifecycle persistido de Awareness. Cada etapa exige commit, teste exato e read-back no registro único e Closure Ledger.

## 7. Atualização de execução — 23/12/2026

### Arquivo histórico

- PR #223 permanece OPEN / DRAFT / UNMERGED.
- Os seis documentos da PR #42 estão agora em `docs/architecture/provenance/pr-42-2026-09-20/` e `machine-results/` **na branch #223**, acompanhados de README que registra o SHA histórico, os seis arquivos e seus limites de prova.
- Os seis blobs de destino foram lidos de volta e mantêm exatamente os mesmos blob SHAs das seis fontes. Os caminhos anteriores foram removidos somente da branch de recuperação.
- Nenhum dos seis documentos foi incorporado à main. A documentação canônica de 21/12 continua sendo a referência atual.

### Primeira correção funcional — PR #227 (merged 28/12/2026)

- PR #227: https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/227
- Branch: `fix/pr42-learner-journey-data-driven-2026-12-23`
- Base: `5a2626109c615cb6e5679024e587552345e2662a`
- Head registrado neste adendo: `189c35c98be1423d2dd0cd8f5eef836411246c22`
- Estado: CLOSED / MERGED em 28/12/2026; merge commit 652f96ae39066b12813c0813f9ec5f1e9f8b99f9.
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
- Esses primeiros resultados permanecem falhas históricas, não passes. No head `189c35c98be1423d2dd0cd8f5eef836411246c22`, TypeScript, Student Dashboard Contract (incluindo o teste específico da jornada), canonical strict, G6, Shared Learning Machine, Next build, Golden Runtime Witness e Coordination Runtime Witness passaram. O status Vercel do mesmo SHA falhou por rate limit de deploy; Preview exato permanece NÃO VERIFICADO. CI verde não substitui Preview nem autoriza merge.
- Nenhum merge, deploy, Production write, migration, ingestão, retry ou alteração de `PIPELINE_AUTOMATION_FROZEN=true` ocorreu.

### Próxima sequência

1. Revisar a autorização da rota familiar e obter Preview exato; o CI do head atual já passou.
2. Completar idempotência de origem/lesson/version com cenário persistido e read-back descartável, sem tocar em Production.
3. Implementar os critérios Golden Witness pendentes em fixtures independentes.
4. Construir prova cega de portabilidade da Family Journey a partir de entrada canônica, sem a prosa Golden Witness como input.
5. Tratar awareness persistido e candidate→review→teacher decision→canonicalization→projection como trilhas separadas.
6. Manter schema/Neon T1/T2 bloqueados e o freeze inalterado.


## 8. Reconciliação detalhada dos seis caminhos de UI/runtime e dados — 23/12/2026

### Método e baseline

- Comparei cada caminho no commit histórico exato `520e22d836ffe719a413c0a4213efbf6f0f8bff2` com o mesmo caminho na `main` em `5a2626109c615cb6e5679024e587552345e2662a`.
- Os seis caminhos têm blobs SHA diferentes. Portanto, “o caminho existe na main” não equivale a “o trabalho histórico está integrado”.
- A PR #42 tinha 23 commits e 12 caminhos. O diff completo da PR contra sua base de setembro confirma seis arquivos de código/dados modificados e seis documentos novos.
- Nenhum dos seis arquivos históricos de código/dados foi copiado para a main nem restaurado em bloco. A correção proposta na #227 é uma alteração seletiva, separada e ainda não aprovada.

### Resultado por caminho

1. **`app/dashboard/page.tsx` — preservar a main, revisar uma possível perda semântica.** A main acrescentou `learnerFacingText`, reconciliação mais cuidadosa de attendance recente e exibição de registros pendentes. A versão histórica removeu `Boundary` da frase `noticed` e preservava `Next verification`; a main aplica o firewall de linguagem, mas deixa de devolver `next` em `reportLearningNotes`. A lacuna a testar é se `Next verification` ainda chega ao local correto sem misturar boundary técnico na narrativa do aluno. Não reverter a página inteira.

2. **`components/dashboard/progress-state-badge.tsx` — decisão de linguagem ainda aberta.** A PR #42 substituía os estados normalizados por rótulos de audiência: `Available now`, `Growing`, `Next step`, `To explore`. A main voltou a apresentar `Strong`, `Improving`, `Needs Focus`, `Not Assessed`. Não é uma diferença de runtime neutra: envolve linguagem visível ao learner. Requer teste por audiência e alinhamento com o contrato de linguagem atual.

3. **`components/dashboard/student-dashboard-primitives.tsx` — preservar proteções posteriores.** A main reintroduziu/expandiu `EvidenceStatus` para sinalizar indisponibilidade e aplica `learnerFacingText` e `learnerFacingNextAction`. A versão histórica removia os estados de evidência da UI. A decisão atual é manter a separação de estado/evidência e não restaurar a remoção; verificar que rótulos internos não vazem para a projeção learner/family.

4. **components/dashboard/young-learner-journey-dashboard.tsx — generalização corrigida por #227.** A PR #227 foi mergeada em 28/12/2026. A configuração da jornada agora deriva do learner recebido; o layout compartilhado não codifica nomes de Gustavo, Carol ou Guilherme, nem a rota específica de check-in. O self-test de apresentação e o gate de acesso foram incluídos na validação da PR. A rota familiar usa o resolver de conta/perfil autorizado e confere o studentId esperado. Isso resolve a regressão de hardcoding identificada na matriz; não certifica por si só o lifecycle persistido de Awareness nem a portabilidade independente de todas as projeções.

5. **`data/students/eduarda-coelho-gabriel-hotmail-com.firestore.json` — preservar dados e identidade atuais.** As duas versões contêm os mesmos sete IDs de aula, sete presenças e sete Class Reports. A PR histórica ajustou copy em português e status de alguns itens para `Growing`; a main atual acrescenta `learnerEmail`, `studentEmailOwnership`, `accountContactEmail`, `responsibleAdult` e `identityBoundary`, além de dois itens específicos de desempenho independente no tracker. Não há justificativa para substituir o arquivo atual. Qualquer alteração de copy deve manter os sete registros e a separação entre aprendiz e conta do responsável.

6. **`data/students/louise-d-silva-nogueira.firestore.json` — preservar a versão teacher-approved atual.** As duas versões mantêm os quatro IDs canônicos de aula (02/03, 22/04, 01/06 e 20/07) e a referência B1 com alvo B2. A main atual tem hash e autoridade da fonte de Portfolio aprovada, IDs de relatórios atualizados, quatro itens de progresso, feedback atualizado e campos explícitos de legacy gaps/policy. A versão histórica usa uma síntese de origem diferente, outra nomenclatura e outra composição de prioridades. A main registra que 16/03 e 10/08 permanecem lacunas de fonte e não fortalecem o estado vNext. Não sobrescrever, não reprocessar e não promover B2.

### Estado de execução da correção #227

- PR #227: CLOSED / MERGED.
- Head mergeado: a7806d3adf1471969112580550b5af8d877f036f; merge commit: 652f96ae39066b12813c0813f9ec5f1e9f8b99f9.
- Quatro workflows exatos concluíram SUCCESS: Dependency Audit Report #52343793817, Coordination Runtime Witness #52343793925, Student Dashboard Contract #52343793930 e Golden Runtime Witness #52343793883.
- A mudança data-driven da jornada e o gate de autorização familiar estão na main. O merge não prova uma Family Journey independente com lifecycle de Awareness, nem substitui a prova real de Production/Preview.

### Decisão

- **Não restaurar** os seis arquivos históricos como snapshot.
- **Preservar** a main nos caminhos de dashboard, primitives, identidade e dados dos alunos, salvo correções seletivas justificadas por teste.
- **Corrigir** a generalização da Young Learner Journey por #227: IMPLEMENTADO E MERGEADO. A validação real de Production/Preview e a portabilidade completa por audiência continuam separadas.
- **Revalidar** o transporte de `Next verification` e a linguagem de badges por audiência como itens explícitos, sem misturar com a mudança de dados.
- A PR #42 permanece fonte histórica de requisitos e decisões, não uma release pendente para merge integral.


## 2026-12-23 — atualização consolidada da rodada viva #217–#230

- Snapshot do GitHub: 152 PRs totais = 71 merged + 81 não mergeadas. As 81 não mergeadas são 66 autorais + 15 Dependabot; 34 abertas (29 autorais + 5 bot) e 47 fechadas sem merge (37 autorais + 10 bot). #217–#220 estão fechadas sem merge e continuam no universo de 81.
- O índice de PRs foi atualizado de 77 para 81 linhas, preservando os registros históricos e acrescentando #227–#230. Head/status de #217–#223 também foram corrigidos por read-back.
- #217/#218/#219/#220: decisões técnicas individuais registradas em comentário do owner; nenhuma foi merged. #219 preserva migration/modelos para reapresentação pós-remediação; #220 preserva CAS para integração com teste dinâmico e verificação de escopo docente; #218 preserva AccountLearnerRelation para rework de autorização; #217 não deve ser mesclada em separado.
- #223–#226: análise por conteúdo/blob e gates concluída neste recorte. #224 não tem delta funcional/teste exclusivo encontrado após comparação de contract/prompt/self-test; #225 repete os três blobs de G2 e seu gate é coberto na #223; #226 repete os dois módulos de domínio, possui package.json semanticamente igual e self-test que é subconjunto da #223. As três assertions CEFR exclusivas da #223 foram enumeradas no Closure Ledger e no relatório de auditoria. Classificação recomendada: conteúdo subsumido em #223, sujeito a review; manter PRs abertas/Draft até decisão formal.
- #227: 3/3 workflows success; a rota usa getStudentDashboardState por e-mail/snapshot e studentId check, não o resolvedor persistido AccountLearnerRelation. Autorização formal de responsável continua aberta.
- #228: auditoria documental #169; 3 workflows success, mas base histórica 03fdf290... está 102 commits atrás da main atual. Registrar como documento histórico; não mergear stale branch.
- #229: guard de banco witness positivo/negativo passou isoladamente; o workflow usa PostgreSQL efêmero local e valida o guard antes de Prisma/migrations descartáveis. Nenhum run exact-head foi retornado; CI integrado não verificado.
- #230: nova candidata baseada na main atual acc5799..., 15 ahead/0 behind. A remoção Firebase do runtime é reaplicada sem trazer o histórico inteiro de #197; a dependência e o script de manutenção são preservados. No read-back, Coordination SUCCESS; Student Dashboard e Golden em andamento. CI exato incompleto e Preview não verificado.
- #221 branch documental: diverged 175 ahead/175 behind de main; não integrar sem rebase/port revisável. A contagem 181 branches/33 sem PR é o último inventário completo anterior e não foi renovada nesta rodada.
- Nenhuma escrita em main, Production, Neon ou dados de learners; nenhum merge/deploy/migration/retry/ingestion/Teacher Authority; PIPELINE_AUTOMATION_FROZEN=true. Fase 0 e Fase 1 permanecem abertas.


## 2026-12-28 — PR #42 current-main recovery status

> This appendix supersedes the older execution-state statements in Sections 6–8 below. The historical analysis and source hashes remain preserved; only current disposition and implementation status are refreshed.

### PR #223 and PR #227 are now merged

- **#223** merged 2026-12-28 17:05:59 UTC. PR head eae66c7d687fab5246627a730d5f6e5343561f6f; merge commit 26a7e0cc595273c499a9a1715d924f62688ceda4. The six historical PR #42 documents now reside in docs/architecture/provenance/pr-42-2026-09-20/ on current main. They are no longer only on the #223 branch.
- **#227** merged 2026-12-28 17:09:41 UTC. PR head a7806d3adf1471969112580550b5af8d877f036f; merge commit 652f96ae39066b12813c0813f9ec5f1e9f8b99f9. The data-driven young-learner journey correction is now in main. The old hardcoded learner/family presentation is not to be restored.
- Original PR #42 remains CLOSED / UNMERGED. Its entire September branch is not a release candidate and must not be merged wholesale.

### Learner JSON preservation

- data/students/eduarda-coelho-gabriel-hotmail-com.firestore.json and data/students/louise-d-silva-nogueira.firestore.json remain protected current-main records.
- Do not copy the September snapshots over current records, do not reprocess learner data, and do not promote Louise from B1 toward B2 based on the historical PR.
- Any future changes must be explicit, teacher-authorized and independently read back; this appendix makes no learner-data change.

### Current implementation truth — contract is not runtime

- The 21 December Unified Lesson & Portfolio Contract is the current semantic authority, but it does not itself prove the runtime bank exists.
- **Portfolio = Lesson Archive + Cumulative Learning Memory** remains a requirement. The current G6 consumer is a single-record consumer of the latest VERIFIED G5 projection; it is not the cumulative Portfolio memory bank and does not satisfy longitudinal accumulation across canonical lesson records.
- The Family Journey/Awareness contract explicitly states that a persisted awareness event store, authenticated view tracking, notification integration, teacher follow-up queue and independent-executor portability test are not asserted as implemented. The AVAILABLE/DELIVERED/VIEWED/ACKNOWLEDGED lifecycle remains unproven in runtime.
- The #110 Golden witness now proves synthetic idempotent replay, Teacher Authority role/scope, concurrent finalizer exclusion, stale/legacy lease reclaim, post-publication communication recovery and a single published Class Report. It does not prove the full PR #42 Portfolio/Awareness contract or real Production execution.

### Golden Witness acceptance criteria — refreshed disposition

- **Synthetic evidence now present:** criterion 1 (same-run replay without duplicate rows) and criterion 7 (resume communication projection after post-publication failure using the same approved decision). Evidence is #110 head 9568d98188836502db3e4562f49d70fa6f553a88, Golden artifact #18079012441; Production remains untouched.
- **Partially covered:** criterion 13 (G6 account-to-learner consumer path for a single learner relation, not independent Teacher/Learner/Family portability across all projections); criterion 15 (communication recovery/idempotency is tested, but full proof that all communication/awareness side effects cannot mutate canonical pedagogical state remains open).
- **Still requires deterministic executable proof:** criterion 4 (rejected interpretation removes dependent proposals), 5 (corrected report creates version and refreshes derived projections), 6 (late-arriving old lesson preserves chronology), 8 (stale proposal reconciliation), 10 (planned activity is not promoted to completed without evidence), 14 (published-but-unseen remains unacknowledged with persisted awareness lifecycle).
- Criteria 2, 3, 9, 11 and 12 remain semantic constraints; historical comparison or documentation is not a current runtime witness.

### Remaining PR #42 recovery work — not discarded, not counted in the original 17

1. Implement and test the append-only, versioned, idempotent Portfolio memory bank over confirmed lesson archive records; distinguish it from the G6 latest-G5 vertical slice.
2. Add deterministic witnesses for chronology, corrections, stale proposal reconciliation and rejection propagation.
3. Implement and prove persisted Awareness lifecycle events (view/acknowledgement) without allowing communication to mutate canonical learner state.
4. Revalidate Next verification transport and audience-specific badge language without restoring the obsolete dashboard snapshot.
5. Preserve the two current learner JSONs and their teacher-approved authority boundaries.

No new PR is created by this appendix. The historical PR #42 remains a source of requirements and provenance; remaining implementation must be recovered selectively from current main after the current four-PR queue is stabilized.




## 2027-01-01 — live recovery crosswalk addendum
- PR #232's `lib/drive-reconciliation.ts` preservation delta is already present byte-for-byte in current main (blob `528e169a22f5720ba2f833a9009476a706982d0e`); classify the corresponding recovery branch ABSORBED, not pending.
- PR #169 was selectively rebased on current main; exact head `33b14e0f94ea6bc787a58f3168c4ffe6ae2e22a5`, one commit ahead / zero behind, two files. Its exact-head checks were three IN_PROGRESS and one Vercel Preview Comments SUCCESS at checkpoint; no human review or merge.
- Preserve learner-specific candidate artifacts. The 2026-12-23 PR42 status branch is historical and requires semantic comparison before adoption.




## 2027-01-01 — Issue 58 recovery branch synchronization
- #108, #110 and #111 were selectively rebased onto current main; original heads are archived. New heads: #108 `d2ca5032fc989a4f6e202e1357a9793f6f93ae60`, #110 `0ffc2f8945bade4f9b35d7114b810ebee0b0de29`, #111 `7581d86a94b5d4af7323846e84fe667445e48c2a`. Each is one commit ahead / zero behind and retains its original changed-file set.
- Exact-head Actions were still in progress/queued at checkpoint; no CI or review status from the previous heads is carried forward. These PRs remain open/unmerged.
