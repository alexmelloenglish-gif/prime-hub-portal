# Matriz de recuperação da PR #42

**Data da reconciliação:** 23/12/2026  
**Repositório:** `alexmelloenglish-gif/prime-hub-portal`  
**Base comparada:** `main` em `5a2626109c615cb6e5679024e587552345e2662a`  
**Origem histórica:** PR #42, branch `architecture/unified-lesson-portfolio-vnext-2026-09-20`, head `520e22d836ffe719a413c0a4213efbf6f0f8bff2`  
**Estado:** PR fechada em 25/09/2026, sem merge, 23 commits, 12 arquivos, 1.483 adições e 200 remoções.
**Inventário relacionado:** [PR #221 — reconciliação do repositório](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/221), especialmente `PRIME_REPOSITORY_RECONCILIATION_2026-12-22.md` na branch `docs/prime-repository-reconciliation-2026-12-22`. Esta matriz fecha o item #42 que o inventário deixou como próxima etapa; ela não declara o inventário inteiro concluído.

## Decisão de recuperação

A PR #42 foi preservada como proveniência arquitetural. Seus seis documentos históricos agora estão em [`docs/architecture/provenance/pr-42-2026-09-20/`](provenance/pr-42-2026-09-20/). A UI/runtime histórica e os dois JSONs individuais não foram copiados.

A consulta ao Google Drive localizou artefatos derivados relacionados, mas não cópias 1:1 com esses seis nomes. A comparação de IDs, hashes, escopo e status está em [`PR42_DRIVE_RECONCILIATION_2026-12-23.md`](PR42_DRIVE_RECONCILIATION_2026-12-23.md).

A `main` possui um contrato posterior, [`UNIFIED-LESSON-AND-PORTFOLIO-CONTRACT-VNEXT_2026-12-21.md`](UNIFIED-LESSON-AND-PORTFOLIO-CONTRACT-VNEXT_2026-12-21.md), que é a referência semântica atual. A presença de um conceito nesse contrato não prova que seu runtime esteja implementado. A classificação abaixo separa contrato, documentação, código e prova de execução.

**Estados usados:**

- **Presente na main:** correspondência documental ou estrutural explícita.
- **Parcial:** parte do requisito está documentada ou implementada, mas falta cobertura, generalização ou teste.
- **Histórico preservado:** existe na PR #42 e foi arquivado, sem equivalência atual afirmada.
- **Sem correspondência verificável:** esta leitura não encontrou implementação ou teste que satisfaça o requisito.
- **Superado:** a regra foi substituída por decisão posterior identificável.

## 1. Os 17 blocos contratuais

| # | Bloco da PR #42 | Correspondência na main | Estado | Evidência e lacuna delimitada |
|---:|---|---|---|---|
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
| 11 | Projeções por audiência | Class Report, Portfolio, Dashboard e Family Journey contracts | Parcial | As três audiências estão definidas. O componente compartilhado agora separa layout de `JourneyPresentationConfig`; a portabilidade de uma segunda configuração em runtime ainda requer prova de renderização. |
| 12 | Awareness Layer | Family Journey/Awareness Contract e Product Thesis, seção 18 | Parcial | O ciclo AVAILABLE→DELIVERED→VIEWED→ACKNOWLEDGED está especificado. A store/eventos de view e acknowledgement não foram comprovados. |
| 13 | Diário e próxima aula | Contrato atual, Learning Narrative Machine e handoff histórico | Parcial | Tipos OBSERVED/HYPOTHESIS/PLANNED estão preservados no contrato. A promoção de atividade planejada para histórico requer teste. |
| 14 | Golden Witness de Gustavo | Comparação histórica arquivada e referências na main | Histórico preservado | A comparação semântica de cinco aulas está preservada. Ela não certifica portabilidade independente nem runtime atual. |
| 15 | Release gate | Contrato atual, Closure Ledger e freeze operacional | Presente na main | O gate proíbe generalização por cópia da UI. A suíte completa continua aberta. |
| 16 | Projection-language firewall | Contrato atual e Product Thesis | Presente na main | A distinção entre vocabulário interno e narrativa familiar/learner está explícita. |
| 17 | Estados sem evidência, não validação e estado retido | Contrato atual e governança | Presente na main | `NO_EVIDENCE_RECORDED`, `NOT_OBSERVED`, `INSUFFICIENT_FOR_CLAIM`, `PENDING_TEACHER_AUTHORITY` e `STATE_RETAINED` estão documentados. |

## 2. Os 15 critérios de aceitação do Golden Witness

| # | Critério | Evidência atual | Estado |
|---:|---|---|---|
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
|---|---|---|---|
| `app/dashboard/page.tsx` | `app/dashboard/page.tsx` | Parcial | Código atual existe, mas não foi tratado como merge da branch histórica; comparar comportamento antes de qualquer alteração. |
| `components/dashboard/progress-state-badge.tsx` | Mesmo caminho | Parcial | Componente atual existe; equivalência semântica com a versão histórica não foi afirmada. |
| `components/dashboard/student-dashboard-primitives.tsx` | Mesmo caminho | Parcial | Primitivas atuais existem; requer teste de neutralidade de learner. |
| `components/dashboard/young-learner-journey-dashboard.tsx` | Mesmo caminho | Parcial | Hardcodes de Gustavo/Carol/Guilherme foram removidos do componente. `JourneyPresentationConfig` recebe rota, evidências e copy; o fallback usa a projeção canônica e permanece neutro. |
| `data/students/eduarda-coelho-gabriel-hotmail-com.firestore.json` | Mesmo caminho | Presente na main | O perfil de sete aulas já existe. Reutilizar; não reprocessar do zero. |
| `data/students/louise-d-silva-nogueira.firestore.json` | Mesmo caminho | Presente na main | Preservar o estado aprovado e separar do stress test de novas fontes. |
| `docs/architecture/GUSTAVO-GOLDEN-WITNESS-COMPARISON-2026-09-20.md` | `docs/architecture/provenance/pr-42-2026-09-20/` | Histórico preservado | Copiado com o SHA da branch e seu próprio nível de prova. |
| `docs/architecture/HANDOFF-2026-09-20-AWARENESS-GOLDEN-WITNESS.md` | `docs/architecture/provenance/pr-42-2026-09-20/` | Histórico preservado | Copiado sem promovê-lo a ponto de retomada atual. |
| `docs/architecture/UNIFIED-LESSON-PORTFOLIO-CONTRACT-vNEXT.md` | `docs/architecture/provenance/pr-42-2026-09-20/` | Histórico preservado | O contrato de 20/09 foi preservado; o contrato de 21/12 continua sendo a referência atual. |
| `docs/architecture/machine-results/EDUARDA-EXISTING-SEVEN-LESSON-VALIDATION-2026-09-21.md` | `docs/architecture/provenance/pr-42-2026-09-20/machine-results/` | Histórico preservado | Reutilização de perfil existente, não novo processamento. |
| `docs/architecture/machine-results/GUSTAVO-LATENT-LEARNING-THREAD-RECOVERY-2026-09-21.md` | Mesmo diretório de proveniência | Histórico preservado | Latent Learning Thread permanece resultado histórico e candidato a comparação semântica. |
| `docs/architecture/machine-results/LOUISE-NEW-MACHINE-SOURCE-REPLAY-2026-09-21.md` | Mesmo diretório de proveniência | Histórico preservado | Resultados permanecem candidatos até autoridade docente e não são promovidos automaticamente. |

Os seis documentos históricos ausentes foram recuperados. Os seis caminhos de código/dados já existentes foram apenas classificados nesta primeira matriz; nenhuma implementação ou dado de aluno foi reescrito.

## 4. Os seis documentos preservados

| Documento | Proveniência | Uso atual |
|---|---|---|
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
2. a prova de portabilidade da Family Journey a partir de uma segunda configuração em renderização real;
3. a prova de portabilidade da Family Journey a partir de entrada canônica sem a prosa de referência;
4. o lifecycle persistido de view/acknowledgement de awareness;
5. a matriz completa de candidate→review→teacher decision→canonicalization→projection;
6. a reconciliação de schema/migrations mantida no Audit Register como T1/T2 bloqueada.

## 6. Escopo executado e próximo passo

Executado nesta recuperação:

- comparação read-only da PR #42 e da PR #221;
- cópia dos seis documentos históricos para localização estável;
- inventário dos 17 blocos, 15 critérios e 12 arquivos;
- classificação inicial contra a `main` atual;
- preservação do freeze `PIPELINE_AUTOMATION_FROZEN=true`;
- nenhuma migration, escrita em Production, ingestão ou reprocessamento de aluno.
- parametrização do `YoungLearnerJourneyDashboard`, com configuração específica de Gustavo mantida apenas na rota pública;
- novo `scripts/young-learner-journey-presentation-self-test.mjs`, comprovando ausência de identidade, rota e evidências de Gustavo no componente compartilhado;
- self-tests de projeção e contrato executados com sucesso; o witness redaction ficou bloqueado pela ausência pré-existente de `artifacts/golden-runtime-witness.json` no checkout.

Próximo passo delimitado: converter os critérios 1, 4–8, 10, 13–15 em fixtures/testes determinísticos sobre os contratos e modelos que já existem, começando pela idempotência e pela prova de renderização com uma segunda configuração. Essa próxima etapa deve atualizar o registro único e o Closure Ledger com commit, teste e read-back.


---

## 7. Correção de publicação e localização documental — 2026-12-23

### Estado corrigido

A entrega foi publicada em `origin/main`. O HEAD consultado da `main` é `50f1ced65ac428538315efeb2de1a1ed2a59fa6b`; a comparação de `main` com esse commit retornou `identical`. A tag anotada `v1.0.0` existe e aponta para o mesmo SHA, mas está unsigned.

Commits da entrega:
- `445047380d2b71adf5b0750e592da8625c5ce0f3` — recuperação da proveniência;
- `83533be22576df431ee7a2c0f1c00ad8388243e3` — reconciliação documental Drive;
- `5dee9e0ad585e676aff2cf01df2027dcfead3483` — neutralização do dashboard compartilhado;
- `50f1ced65ac428538315efeb2de1a1ed2a59fa6b` — handoff/ponto de retorno.

A declaração anterior de “commit local / sem push” foi substituída por este estado posterior de publicação; os registros anteriores são preservados como histórico.

### Função dos documentos — sem concorrência

| Caminho | Função | Autoridade |
|---|---|---|
| `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md` | Estado atual, limites e próxima ação | Único ponto de retorno; atualizar na main |
| `docs/operations/PRIME_AGENT_HANDOFF_2026-11-05.md` | História da transição e decisões de novembro/dezembro | Histórico; não duplicar estado corrente |
| `docs/architecture/PR42_RECOVERY_MATRIX_2026-12-23.md` | Requisitos, evidências e lacunas técnicas da #42 | Registro especializado da entrega |
| `docs/architecture/PR42_DRIVE_RECONCILIATION_2026-12-23.md` | Correspondência/ausência de artefatos relacionados no Drive | Investigação Drive separada |
| `docs/architecture/provenance/pr-42-2026-09-20/` | Seis arquivos recuperados do commit histórico | Proveniência imutável/histórica, não handoff |

O resumo apresentado pelo proprietário é um resumo de handoff da entrega, não um novo artefato canônico a criar. Seu estado atual fica resumido no ponto único; a análise permanece na matriz e na reconciliação especializada. A investigação do Drive não substitui a proveniência Git.

### Validações e limitações

Manter os resultados já registrados: neutralidade da jornada, contrato do dashboard e `git diff --check` PASS; projeção canônica bloqueada por dependências ausentes; witness redaction bloqueado pela ausência de `artifacts/golden-runtime-witness.json`; TypeScript integral inconclusivo. Não declarar runtime/Production nem suíte completa.

Não houve migration, Production write, reprocessamento de aluno ou alteração do freeze. A recuperação dos seis documentos e a neutralização do componente compartilhado foram publicadas; a auditoria semântica integral da #42 permanece aberta. Não repetir cópias idênticas, mas continuar a comparação dos 23 commits/12 caminhos e incorporar requisitos, resultados e testes ainda exclusivos. A continuidade inclui #217/#223/#227, sem merge/fechamento automático.


## 8. Correção de status e escopo de preservação — 2026-12-23

A classificação anterior que dizia que a recuperação #42 estava concluída e que a PR não deveria ser reaberta foi excessiva. O usuário não pediu para descartar a PR nem o trabalho nela. O estado `closed/unmerged` do GitHub e a instrução do corpo histórico `DO NOT MERGE` aplicam-se à branch histórica como pacote; não significam que seus requisitos, resultados e correções devam ser abandonados.

**Status desta investigação: EM ANDAMENTO — sem decisão final.** O inventário Git confirma 23 commits e 12 caminhos no head `520e22d836ffe719a413c0a4213efbf6f0f8bff2`. O inventário por commit e caminho foi recuperado, mas cada alteração ainda precisa ser classificada como: (a) já incorporada em main; (b) incorporada parcialmente; (c) substituída por contrato posterior; (d) ainda exclusiva e necessária; (e) histórica/candidata sujeita a autoridade; (f) mudança de código/dado obsoleta ou insegura para cherry-pick. Nenhum resultado de estudante ou contrato pode ser descartado sem apontar o destino exato e a evidência equivalente.

### Preservação obrigatória

- Contrato Unified Lesson & Portfolio vNext: mapear cláusula a cláusula contra o contrato canônico atual; quando houver semântica exclusiva, incorporar ao contrato atual e aos testes, mantendo o documento de 20/09 como proveniência.
- Gustavo Golden Witness e comparação cross-executor: preservar diferenças factuais, divergências interpretativas, latent learning threads e limites do replay; não converter resultados candidatos em estado canônico sem autoridade docente.
- Eduarda: preservar a validação longitudinal de sete aulas já existentes; não reprocessar nem substituir o perfil existente. Conferir se evidências, sinais, insights, prioridades e próxima verificação estão rastreáveis no estado atual.
- Louise: preservar inventário de fontes, replay dos originais e limites de atribuição; distinguir resultados candidatos de decisões docentes e não perder as fontes de abril, junho e julho nem o 404 da fonte de agosto.
- Projection-language firewall: preservar a distinção entre linguagem interna de autoridade/evidência e comunicação learner/family; comparar todas as alterações de UI contra a implementação atual `JourneyPresentationConfig` e PRs #217/#227.
- Os dois JSONs de learner da PR #42 não devem ser copiados ou sobrescritos cegamente. Fazer diff semântico campo a campo e preservar o estado canônico aprovado da main, registrando separadamente qualquer conteúdo histórico ainda não representado.

### Próximas etapas de auditoria da #42

1. Examinar os 23 commits em ordem e associar cada commit aos arquivos/alterações exclusivas.
2. Comparar os 12 caminhos do head com main atual, incluindo commits publicados posteriormente para neutralização do componente e correção de apresentação.
3. Comparar o conteúdo exclusivo com #217, #223, #224, #225, #226, #227 e outras sucessoras, evitando duplicação sem perder critérios.
4. Atualizar o contrato canônico, testes e registros de evidência onde houver lacunas comprovadas; não criar contratos concorrentes.
5. Atualizar esta matriz, o ponto único e a checklist a cada lote concluído. Só então registrar decisão final da #42 na fila das 77.

Nenhum merge da branch histórica, reprocessamento de learner, alteração de perfil, migration, Production write, deploy ou unfreeze é autorizado por esta auditoria.

## 9. Resultados da reconciliação semântica inicial — 2026-12-23

### 9.1 Inventário cronológico dos 23 commits da PR #42

Todos os commits pertencem à branch histórica e culminam no head 520e22d836ffe719a413c0a4213efbf6f0f8bff2:

1. 9d4796a3a1 — handoff de Awareness e Golden Witness.
2. c4da1b1148 — contrato Unified Lesson & Portfolio vNext.
3. c34d3d96c4 — comparação do replay cego de Gustavo com Golden Witness.
4. 08295335f5 — comparação cross-executor Perplexity/Golden Witness.
5. fd90af1212 — recuperação de Latent Learning Threads.
6. 7e5c9d393a — validação do histórico de sete aulas de Eduarda.
7. ae0e328e3a — normalização de Eduarda na jornada young learner.
8. 930aa543fa — dashboard young learner evidence-driven/reusable.
9. eda1a62ef8 — narrativa familiar de Eduarda.
10. 1d73a83250 — separação da narrativa familiar da linguagem de validação interna.
11. d3996266bc — projection-language firewall.
12. 31bc8dcad2 — remoção de labels internos de autoridade do dashboard.
13. a67fa52ef9 — tradução de estados de progresso para a interface learner.
14. 000ffd05e0 — estados técnicos de validação fora do dashboard learner.
15. 34e5def673 — stress test de replay de fontes de Louise.
16. 933aeb7164 — limites internos de evidência fora de Class Reports learner-facing.
17. bf14f8e359 — narrativa da aula em vez de boundary text interno.
18. c40a4e68da — correção do replay de Louise para os PDFs originais de junho.
19. c2739531ad — reparo do dashboard após o presentation firewall.
20. 973dcf83b5 — remoção de transformador familiar sem uso.
21. 1ac4a872ba — semântica de ausência de evidência e estado retido.
22. 79740c1250 — recuperação do registro de fontes Louise e artifacts de revisão docente.
23. 520e22d836 — canonicalização de Louise após aprovação docente.

Este inventário garante que nenhum commit seja omitido; não substitui a revisão linha a linha dos patches.

### 9.2 Código de apresentação: resultado comparativo confirmado

- O componente histórico da #42 contém lógica específica de Gustavo (isGustavo, rota de check-in e exemplos de jornada) e não deve ser copiado para a main.
- A main atual contém JourneyPresentationConfig no componente compartilhado. O dashboard privado chama o componente sem configuração específica; a rota familiar de Gustavo injeta configuração própria. O componente compartilhado não contém os nomes Carol/Guilherme nem a rota fixa de Gustavo.
- O self-test scripts/young-learner-journey-presentation-self-test.mjs existe na main e verifica a separação do componente e a configuração específica da rota.
- #217 é uma tentativa anterior de generalização com shape de apresentação diferente (familyLabel, checkInHref, evidenceCards); #227 é posterior e adiciona resolução autenticada de conta→learner, familyMode, Class Reports publicados e self-test. Nenhuma está mergeada. Não integrar #217/#227 sem reconciliar seus contratos com JourneyPresentationConfig atual; #227 é a candidata mais recente para a fronteira de acesso/portabilidade, mas sua troca de contrato não pode apagar configurações específicas já publicadas.
- A neutralização do componente foi incorporada à main nos commits de recuperação publicados; isso encerra a cópia do código antigo, não a auditoria dos requisitos de apresentação da #42.

### 9.3 Eduarda — diferenças de dados que exigem preservação seletiva

Os dois JSONs têm o mesmo studentId; ambos preservam sete registros de attendance e sete Class Reports. A main atual acrescenta campos de fronteira de identidade e evidência/status nas prioridades, portanto o JSON histórico não deve substituir o atual.

Entretanto, a comparação por ID encontrou conteúdo exclusivo na versão histórica: progress trackers concept-vs-language e try-first, ausentes como registros separados na main; e o objeto dashboardExperience, ausente na main.

A main tem trackers adicionais de independent-listening e independent-task-performance, não presentes na versão histórica. Os status dos três trackers correspondentes também diferem entre as versões. Os objetivos principais de Eduarda permanecem presentes nos dois lados.

Decisão provisória: não sobrescrever o JSON da main nem descartar os dois conceitos exclusivos. Mapear concept-vs-language e try-first contra os Class Reports, prioridades e próximos passos atuais; se não houver equivalência explícita, incorporar como memória/evidência rastreável sem inventar novo estado nem alterar autoridade docente. dashboardExperience precisa ser comparado com a projeção atual antes de decidir se é legado de apresentação ou conteúdo pedagógico.

### 9.4 Louise — diferenças de dados que exigem reconciliação, não cherry-pick

Os dois JSONs preservam o mesmo studentId, o mesmo nível atual B1 e o mesmo alvo B2, e quatro lesson IDs correspondentes (02/03, 22/04, 01/06 e 20/07). A main atual mantém quatro Class Reports publicados com esses lesson IDs, porém usa IDs/títulos de apresentação diferentes e adiciona source hashes, lessonRecords, legacySourceGaps e vNextEvidencePolicy.

A branch histórica contém cinco progress trackers, incluindo trilhas explícitas de fluency/professional English/structured opinion; a main mantém quatro trackers com IDs e rótulos revisados. A branch tinha sourceDocumentId nos quatro registros de attendance; na main esses vínculos estão nos lessonRecords, acompanhados de sourceHash, não nos objetos de attendance. A branch tinha duas entradas historicalMemory para fontes legadas não recuperadas; a main representa os mesmos limites por legacySourceGaps (16/03 e 10/08). A branch tem quatro objetivos, enquanto a main atual mantém três; structured-opinion existe na projeção atual como prioridade, mas a equivalência dos demais itens precisa ser rastreada.

Decisão provisória: a proveniência de fonte não foi simplesmente apagada: os quatro lessonRecords atuais contêm sourceDocumentId e sourceHash; os gaps históricos também foram remodelados na main. Não copiar os registros de attendance da branch. Ainda é necessário mapear as trilhas e objetivos exclusivos para confirmar se o significado pedagógico está integralmente representado. Preservar B1/B2 como está; nenhum avanço de CEFR decorre desta análise.

### 9.5 O que esta rodada prova — e o que ainda não prova

Confirmado: seis documentos históricos preservados; 23 commits e 12 paths inventariados; componente compartilhado atual neutralizado; identidade canônica de Eduarda/Louise preservada; quatro lesson IDs de Louise mantidos; fontes Louise presentes nos lessonRecords atuais; dois gaps legados explicitamente representados.

Ainda aberto: equivalência semântica de concept-vs-language, try-first e dashboardExperience de Eduarda; equivalência dos trackers e objetivos históricos de Louise; portabilidade real de uma segunda configuração familiar; critérios Golden Witness que ainda não têm teste executável; lifecycle persistido de Awareness; confirmação de todos os limites de narrativa e publicação por audiência.

A PR #42 tem REVIEWED_FINAL_DISPOSITION: não mergear a branch histórica em bloco; preservar e integrar seletivamente. As lacunas listadas permanecem follow-ups do produto, não pendência de decisão sobre o destino da PR. Nenhum JSON foi alterado nesta rodada.

### 9.6 Refinamento do mapeamento dos campos exclusivos

**Eduarda:** o marcador histórico dashboardExperience = young-learner foi substituído na main por experienceMode = young-learner, consumido pela rota app/dashboard/page.tsx; portanto, não é perda funcional demonstrada. O conceito concept-vs-language está presente no objetivo/foco e na prioridade Geography in English, embora não como tracker separado. O conceito try-first aparece no nextAction (tentativa independente antes de acrescentar modelos) e no tracker independent-task-performance com status Not Assessed. Classificação: conteúdo semanticamente representado em outros campos, mas sem equivalência de ID/objeto; preservar a trilha de proveniência e não duplicar trackers sem necessidade.

**Louise:** os trackers históricos têm correspondências prováveis na main: fluency → meaningful-fluency; professional-english → professional-communication; precision → precision; lexical-retrieval → lexical-retrieval. structured-opinion não permanece como tracker, mas está como prioridade estruturada na projeção atual. Os dois registros historicalMemory foram convertidos em legacySourceGaps e o source policy separa fontes ativas de gaps legados. Isso sugere migração semântica, não exclusão simples. Ainda precisa validar texto/evidência por lessonId e confirmar que cada objetivo/feedback histórico continua rastreável; não concluir equivalência total só por rótulos.

**Conclusão desta subetapa:** as diferenças estruturais identificadas não justificam sobrescrever os JSONs atuais. Parte dos campos foi renomeada/movida e parte precisa de comparação semântica de conteúdo por aula. A main preserva B1/B2 e os quatro lesson IDs; nenhuma alteração de learner data é necessária nesta fase.


### 9.7 Presentation firewall: status-signal regression to verify
A leitura atual de main confirmou que components/dashboard/student-dashboard-primitives.tsx ainda possui EvidenceStatus, mas a função retorna null para todos os status exceto not-available. CurrentStateCard usa borda slate neutra; portanto, não há sinal visual explícito de teacher-validated/portfolio-confirmed no cartão de estado atual. A PR #42 removeu os rótulos técnicos Teacher confirmed/Teacher note do componente, o que é correto como firewall de linguagem interna, mas o estado atual parece ter removido junto o sinal visual de confirmação. O requisito de produto é preservar o sinal de estado confirmado pelo professor em azul, sem expor nomenclatura de governança. Classificação: lacuna de apresentação a corrigir/validar na integração #42/#217/#227; não inventar cópia nem promover status. Nenhuma alteração de UI foi feita nesta rodada.


## 10. Decisão final de destino da PR #42 — 2026-12-23

**Destino final: NÃO MERGEAR A BRANCH HISTÓRICA COMO PACOTE; PRESERVAR E INCORPORAR SELETIVAMENTE.** A PR está closed/unmerged no GitHub, mas essa condição não veio de uma ordem do proprietário para descartar trabalho. O branch inteiro está obsoleto contra a main atual; por isso, seu merge integral reintroduziria UI/data antigas e conflitaria com as correções já publicadas. Os seis documentos históricos permanecem arquivados; os contratos e resultados estão mapeados; o componente compartilhado foi neutralizado na main; os dados de Eduarda/Louise foram reconciliados sem sobrescrita.

Follow-ups que continuam abertos no produto: (1) restaurar um sinal visual azul para teacher-validated/portfolio-confirmed sem expor labels internos; (2) completar os testes executáveis dos 15 critérios Golden Witness; (3) materializar/provar lifecycle persistido de Awareness; (4) validar segunda configuração Family Journey com contrato compatível com JourneyPresentationConfig; (5) fechar a verificação de equivalência de trackers/objetivos por lessonId para Eduarda/Louise. Nenhum desses pontos autoriza alterar learner data sem revisão e aprovação próprias.

A #42 recebe decisão técnica final na fila das 77 PRs. Isso não fecha os follow-ups do produto nem certifica runtime/Production. Nenhum merge da branch histórica, learner write, migration ou deploy foi executado.


## 11. Execução do plano de cobertura de runtime — 23/12/2026

**Baseline desta execução:** `main` em `e6c1aef3a69f7dda588c5abd61910faf207f211d`.  
**Branch de trabalho:** `fix/pr42-runtime-coverage-phase1-2026-12-23`.  
**Natureza:** primeira fatia executável e fail-closed; não é declaração de encerramento dos 10 RTs nem dos 15 cenários do contrato.

### 11.1 O que o código atual realmente prova

A leitura foi feita contra o código de `main`, não contra a documentação ou os branches antigos:

- `scripts/golden-runtime-witness.ts` já executa um cenário sintético em PostgreSQL descartável, cria o estado canônico autorizado no fixture, verifica G3/G4/G5, lê de volta registros persistidos e repete o mesmo run. O replay retorna duplicata e as contagens antes/depois permanecem iguais. Isso cobre **uma fatia** de RT-01, não todos os invariantes de presença, relatório e memória exigidos pelo plano.
- `scripts/pipeline-retry-state-witness.ts` já cobre tentativa falha, retry legado, claim concorrente único no Shared Learning Machine, replay de run concluído/em processamento e transcript órfão. O provider é interceptado e retorna 503. Isso prova a máquina de tentativas nesses cenários; não prova retry da etapa de publicação RT-05.
- `scripts/lesson-observability-self-test.mjs` e `scripts/lesson-digest-self-test.mjs` cobrem a distinção entre oportunidade planejada, oportunidade criada e evidência ligada. Quando a oportunidade não acontece, o resultado é `not_observable`, sem inferir incapacidade. São testes de domínio/candidato, não prova de efeitos persistidos sobre presença, Class Report ou Portfolio.
- `scripts/learning-narrative-machine-self-test.mjs` cobre produção com suporte, ajuste do aprendiz, participação em Science por meio do inglês e lembrança parcial/reconstruída com prompts. Preserva limites de evidência e revisão docente; não é replay independente da Family Journey.
- `scripts/pedagogical-processing-semantics-self-test.mjs` verifica que estágios são candidatos não autoritativos, condicionais e não promovidos por contagem isolada.
- `scripts/young-learner-journey-presentation-self-test.mjs` verifica neutralidade estrutural do componente compartilhado e mantém a configuração de Gustavo na rota própria. É um teste estático de separação, não renderização real de duas configurações com pacotes canônicos distintos; esta execução o liga ao comando `student-dashboard:self-test` e, por consequência, ao gate de dashboard no CI.

### 11.2 Status individual dos dez critérios runtime

| Critério | Estado confirmado na main | Evidência e limite |
|---|---|---|
| RT-01 — replay da mesma aula | **PARCIAL** | Golden Runtime Witness faz replay idempotente e read-back em PostgreSQL descartável; Retry State Witness cobre retries/claim concorrente. Falta provar conjuntamente uma única presença, Class Report corrente e memória cumulativa para o mesmo lessonId sob todos os caminhos e falhas previstos. |
| RT-02 — rejeição de interpretação e dependentes | **NÃO COBERTO** | A rejeição de ReviewTask altera a etapa do run/tarefa. Não foi encontrada propagação executável que invalide todas as propostas dependentes de uma interpretação rejeitada. |
| RT-03 — correção versionada de relatório | **BLOQUEADO POR MODELO** | `ClassReportProjection` tem unicidade por aluno/aula e o fluxo faz update da mesma projeção. O schema lido não fornece histórico imutável de versões do Class Report. Não escrever teste que simule versionamento inexistente. |
| RT-04 — fonte antiga fora de ordem | **NÃO COBERTO** | `Transcript` armazena `effectiveAt` e `recordedAt`, mas não foi identificada uma asserção runtime que demonstre ordenação pedagógica por `effectiveAt` sem perder o horário de registro. |
| RT-05 — retry de publicação após falha | **PARCIAL / NÃO CERTIFICADO** | O fluxo grava eventos de publicação com deduplicação e reabre a etapa quando a publicação falha, mas a publicação e a aplicação do patch não formam uma única transação demonstrada. Falta witness de falha induzida + retry sem nova decisão + read-back sem duplicata. |
| RT-06 — proposta baseada em memória obsoleta | **NÃO COBERTO** | O G2 protege a versão canônica no momento da canonicalização; isso não prova reconciliação de uma proposta pendente construída sobre memória N depois de o estado avançar para N+1. |
| RT-07 — planejado não é realizado | **PARCIAL** | Os testes de observabilidade/digest impedem attainment quando a oportunidade planejada não foi criada. Falta prova integrada de que isso não gera attendance, Class Report, memória observada ou conclusão persistida. |
| RT-08 — coerência das três projeções | **PARCIAL** | Há contratos por audiência, projeção canônica e neutralidade estrutural da Journey. Falta gerar Teacher/Learner/Family a partir do mesmo pacote autorizado e comparar datas, evidência, suporte, incerteza e claims. |
| RT-09 — publicado, mas não visualizado | **NÃO IMPLEMENTADO / NÃO PROVADO** | O contrato descreve AVAILABLE/SENT/DELIVERED/VIEWED/PARENT_AWARE/ACKNOWLEDGED. O schema e o código consultados não demonstram store/eventos persistidos de view e awareness. |
| RT-10 — comunicação isolada do estado pedagógico | **NÃO IMPLEMENTADO / NÃO PROVADO** | O contrato separa comunicação e pedagogia, mas não foi localizado serviço/modelo de Family Communication Candidate, confirmação, transporte ou feedback familiar persistido. Nenhuma mensagem deve ser enviada. |

### 11.3 Os quinze cenários adicionais do contrato

| # | Cenário | Estado desta verificação |
|---:|---|---|
| 1 | Revisitar tema sem mudança de estado | **PARCIAL** — o Golden Witness preserva estado/priority anteriores quando o payload canônico não propõe mudança; falta cenário explícito de revisita no Class Report e arquivo. |
| 2 | Nenhuma correção registrada | **NÃO COBERTO** — os testes encontrados cobrem exemplos com evidência de ajuste, não a ausência de correção como estado não conclusivo. |
| 3 | Ajuste após pista do professor | **PARCIAL** — Lesson Digest separa resposta independente, resposta após pista e ação docente; falta afirmar a preservação do texto exato da primeira tentativa e da resposta posterior em runtime persistido. |
| 4 | Maior complexidade com mais suporte | **NÃO COBERTO** — não há teste localizado que mantenha complexidade e suporte como dimensões independentes. |
| 5 | Ciência com scaffolding | **PARCIAL** — narrativa sintética separa participação em Science usando inglês de domínio independente do conteúdo; não é certificação longitudinal/runtime. |
| 6 | Lembrança parcial posterior | **PARCIAL** — fixture narrativa registra parte recuperada e parte reconstruída com prompts; falta read-back persistido e limite por área. |
| 7 | Sem oportunidade de demonstrar | **PARCIAL** — `not_observable` é testado; o estado persistido `NOT_TESTED`/equivalente e seus efeitos downstream não são. |
| 8 | Fonte duplicada/retry | **PARCIAL** — coberto pelos dois witnesses PostgreSQL nos caminhos descritos em RT-01; não cobre todas as projeções e presença no conjunto de operações. |
| 9 | Fonte indisponível | **NÃO COBERTO** — não foi certificado fallback por snapshot de continuidade autorizado, com versão, proveniência e motivo explícito. |
| 10 | Acesso do responsável | **PARCIAL** — G6 define relação autorizada, revogação, auditoria e resolução ambígua fail-closed; os self-tests incluem fixtures/estrutura, mas não fecham todos os cenários runtime de relação ausente, revogada, cross-tenant e recurso indevido. |
| 11 | Responsável não visualiza | **NÃO IMPLEMENTADO / NÃO PROVADO** — depende do lifecycle persistido de RT-09 e da tarefa limitada de follow-up. |
| 12 | Ack ou discordância do responsável | **NÃO IMPLEMENTADO / NÃO PROVADO** — não foi localizado feedback familiar persistido e isolado da Teacher Authority. |
| 13 | Aula ordinária | **PARCIAL** — o Golden Witness Shared Machine não publica Class Report legado automaticamente nesse cenário; não existe prova de ausência de todos os transportes de mensagem/PDF. |
| 14 | Fechamento de ciclo significativo | **NÃO IMPLEMENTADO / NÃO PROVADO** — candidato de comunicação, confirmação docente, validação de destinatário/canal e transporte simulado ainda não têm fluxo executável localizado. |
| 15 | Replay independente de Gustavo | **HISTÓRICO PRESERVADO; NOVA PROVA NÃO EXECUTADA** — a comparação cega Manus/Perplexity continua preservada como artefato histórico; não foi reexecutado o gerador Family Journey recebendo somente pacote canônico congelado + contrato, com referência oculta. |

### 11.4 Implementação executada nesta branch

1. Criado `scripts/runtime-witness-database-guard.mjs`. Ele só aceita o alvo exato do serviço PostgreSQL descartável do workflow: `postgresql://prime:prime@localhost:5432/prime_runtime_witness?schema=public`, com `NODE_ENV=test`. Host remoto, banco diferente, credenciais diferentes, porta diferente, parâmetros extras ou URLs ausentes são recusados.
2. Criado `scripts/runtime-witness-database-guard-self-test.mjs` com casos positivos e negativos para URL ausente/malformada, host remoto, banco Production, credenciais, porta, loopback alternativo, query adicional, NODE_ENV e divergência de DATABASE_URL_UNPOOLED.
3. Os dois harnesses PostgreSQL chamam o guard antes de abrir Prisma. O workflow roda o self-test e valida o ambiente antes de materializar schema ou executar migration — sempre no serviço descartável que ele próprio inicia.
4. `student-dashboard:self-test` agora inclui `young-learner-journey-presentation-self-test.mjs`. O workflow Student Dashboard Contract também executa `npm run learning-narrative:self-test`, colocando os testes existentes de evidência pedagógica/observabilidade/narrativa na CI; isso continua sendo cobertura de domínio, não runtime E2E.

**Comandos desta fatia:** `npm run runtime-witness:db-guard:self-test`; `node scripts/runtime-witness-database-guard.mjs` dentro do workflow com as duas URLs do serviço; `npm run student-dashboard:self-test`; além dos workflows Golden Runtime Witness e Student Dashboard Contract no SHA exato.

**Validação exata do branch:** pendente até os workflows do novo head terminarem. Nenhum PASS de CI é antecipado nesta matriz.

### 11.5 Fases ainda abertas e limites

- Fase 0 — baseline e mapeamento dos cenários: **executada nesta rodada**; este bloco registra o baseline e separa regra, código, teste e runtime.
- Fase 1 — testes determinísticos de domínio: **parcial**; os testes de evidência pedagógica/observabilidade/narrativa e neutralidade da Journey estão conectados ao workflow Student Dashboard Contract. Os cenários ausentes acima continuam ausentes.
- Fase 2 — integração RT-01/03/04/05/06 em banco descartável: **parcial**; os witnesses atuais executam idempotência e retry de tentativa. RT-03/04/05/06 ainda não têm witness específico.
- Fase 3 — Family Journey independente a partir de duas entradas canônicas: **não executada**.
- Fase 4 — lifecycle persistido de awareness e comunicação simulada: **não executada**.
- Fase 5 — replay independente cego a partir do pacote canônico congelado: **histórico preservado; nova execução não feita**.
- Fase 6 — CI/Preview: CI aguarda resultado do SHA exato desta branch; Preview/Vercel continua sujeito ao bloqueio documentado de quota. Nenhum status de Production é inferido.

**Não executado:** migration, alteração de schema, Production write, acesso ou mutação de dados de learner, ingestão/retry real, publicação, envio a família, deploy ou alteração de `PIPELINE_AUTOMATION_FROZEN=true`. O próximo avanço de RT-03/09/10 requer desenho/revisão própria de modelos/serviços e autorização antes de qualquer migration.
