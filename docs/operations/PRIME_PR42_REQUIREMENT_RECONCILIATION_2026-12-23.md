# PRIME — reconciliação requisito por requisito da PR #42

Data: 23/12/2026  
Repositório: alexmelloenglish-gif/prime-hub-portal  
Baseline: main@5a2626109c615cb6e5679024e587552345e2662a  
Branch de trabalho: docs/prime-repository-reconciliation-2026-12-22  
PR de consolidação: #221  
Estado: **RECONCILIAÇÃO EM ANDAMENTO — NÃO É AUTORIZAÇÃO DE MERGE, MIGRATION OU EXECUÇÃO EM PRODUCTION.**

## 1. Escopo e regra de leitura

A PR #42 foi fechada sem merge em 25/09/2026. Seu branch contém 23 commits e 12 arquivos, incluindo um checkpoint antigo de UI/runtime. O próprio corpo da PR determina preservar a arquitetura como proveniência e não mesclar a branch inteira.

Esta reconciliação separa quatro perguntas: (1) o requisito continua válido? (2) o contrato atual da main o preserva? (3) existe implementação atual correspondente? (4) existe prova comportamental/runtime no limite alegado?

**Contrato presente não significa código completo. Código presente não significa execução real. Teste sintético não significa aceitação em Production.** Um requisito não será classificado como ausente apenas porque um gate de Production ainda não foi realizado.

O contrato atual da main é o documento UNIFIED-LESSON-AND-PORTFOLIO-CONTRACT-VNEXT_2026-12-21.md (586 linhas, seções 0–18). Ele evolui o contrato de 17 blocos de 20/09; não o substitui silenciosamente.

## 2. Recuperação dos artefatos originais da PR #42

Seis arquivos referenciados pela PR #42 estavam ausentes da main. Foram recuperados sem reescrita e gravados no branch desta reconciliação:

| Artefato | Blob original na PR #42 | Commit de recuperação |
|---|---|---|
| GUSTAVO-GOLDEN-WITNESS-COMPARISON-2026-09-20.md | 61893813c42feb25b15aca8bb51a7379002941c9 | cbfc0b2d166a3ad6639b38b39f517b543dbf57fb |
| HANDOFF-2026-09-20-AWARENESS-GOLDEN-WITNESS.md | 39ef7d11e0225612b159a97db9407cc51e510be3 | 91b9be63e993ec149c919c3e5a020174fb89e740 |
| UNIFIED-LESSON-PORTFOLIO-CONTRACT-vNEXT.md | 302cd0c33cad2ffab2e64934ed55554b39c383e0 | 878393b2403e47c3ba1e3ec0d3ac61d0f0a3935d |
| machine-results/EDUARDA-EXISTING-SEVEN-LESSON-VALIDATION-2026-09-21.md | 9b1f94d7a904cc2190bf814e2d5da2c74f0cc8d6 | 1258641b217cc3c94db70ddb2487228dd6728930 |
| machine-results/GUSTAVO-LATENT-LEARNING-THREAD-RECOVERY-2026-09-21.md | 55d8fdbda3edc1198c2d690b8cfe90169fb47462 | b8482e96df8f401332576858fcc26927e93ae7d5 |
| machine-results/LOUISE-NEW-MACHINE-SOURCE-REPLAY-2026-09-21.md | c7d8400fe6c1673d61e52ed22f9fa71949307962 | 40c1a67cc064f209840c12747a35b3b06c22083d |

**Limite:** os arquivos foram recuperados no branch #221; ainda não estão em main. Nenhum perfil, estado canônico, relatório publicado ou dado de aluno foi modificado. A recuperação documental não promove os resultados candidatos de Eduarda ou Louise, nem altera o baseline de Louise.

## 3. Matriz dos 17 blocos do contrato de 20/09

Legenda: **CONTRATO PRESENTE** = o contrato atual cobre o princípio. **PARCIAL** = algum detalhe ou dependência está incompleto. **IMPLEMENTAÇÃO PARCIAL / TESTE SINTÉTICO** = há código/teste, sem prova real equivalente. **GAP DE IMPLEMENTAÇÃO** = a regra está especificada, mas a implementação executável requerida não foi localizada ou está em aberto. **NÃO VERIFICADO** = falta inspeção/teste específico.

| Bloco original | Correspondência no contrato atual | Estado técnico encontrado | Próxima ação |
|---|---|---|---|
| 1. Scope e representação unificada | §§0–1 | CONTRATO PRESENTE; o próprio §18 separa especificação de implementação | manter baseline; rastrear consumidores sem reconstruir arquitetura |
| 2. Identity e provenance | §§2–4 | PARCIAL; resolver G6 existe; #218 adiciona autorização fail-closed, mas faltam testes dinâmicos de sessão/conta | testar learner, responsável, conta sem relação, vínculo expirado e autoridade indisponível |
| 3. Orthogonal state dimensions | §§7–9 | CONTRATO PRESENTE; não há prova de todos os estados independentes end-to-end | mapear cada transição para persistência, UI e read-back |
| 4. Lesson archive | §§4–5, 9–11 | IMPLEMENTAÇÃO PARCIAL; PipelineRun, Class Report, Portfolio e histórico existem | testar correção/versionamento, rejeição e preservação dos fatos confirmados |
| 5. Evidence semantics | §§5–6 | PARCIAL; prompts e canon distinguem evento, contexto, suporte e independência; #30 ainda não foi portado integralmente | portar suporte, uptake, correção, boundary e next verification com consumidores e testes |
| 6. Idempotency e chronology | §§4 e 9 | IMPLEMENTAÇÃO PARCIAL / TESTE SINTÉTICO; retry e idempotência têm witnesses descartáveis | acrescentar casos de fonte antiga recebida tardiamente e identidade estável entre adapters |
| 7. Teacher approval authority | §§8–9 | GAP EM CORREÇÃO; #220 porta serviço transacional, papel persistido, hash, CAS e replay idempotente; head atual ainda em CI | fechar CI exato, revisar reviewer→learner e só então decidir integração |
| 8. Confirmation, publication e communication | §13 | PARCIAL; publicação e comunicação estão separadas no contrato; sem prova completa da cadeia real | testar falha/retry de publicação e provar que comunicação não altera estado pedagógico |
| 9. Longitudinal promotion | §§5–6, 10–11 | CONTRATO PRESENTE; guardrails executáveis de #46 não foram portados integralmente | implementar CEFR/formal-assessment, ObservationDebt e self-correction com testes |
| 10. Portfolio | §11 | CONTRATO PRESENTE; Portfolio histórico + memória cumulativa estão na arquitetura e apresentação v1.2 | verificar consumidores e proveniência campo a campo |
| 11. Projection contracts | §§10–12 | PARCIAL; Teacher/Learner/Family têm contratos distintos; #217 corrige conteúdo hardcoded na projeção compartilhada | fechar CI e testar portabilidade entre alunos, inclusive sem Class Report publicado |
| 12. Awareness Layer | §13 | GAP DE RUNTIME; lifecycle de disponibilidade/entrega/visualização/acknowledgement está especificado, sem prova persistida end-to-end | implementar como fluxo próprio, nunca como validação pedagógica |
| 13. Diary e Next Lesson | §§10–11 | PARCIAL; contrato e prompts distinguem intenção/enactment/outcome | testar que PLANNED nunca vira OBSERVED sem evidência |
| 14. Gustavo Golden-Witness | §§14–16 | DOCUMENTAÇÃO RECUPERADA; comparação Manus/Perplexity/GW preservada; Golden Runtime CI é sintético | converter critérios em testes e separar prova de referência da prova do executor |
| 15. Release gate | §§17–18 | CONTRATO PRESENTE; Issue #112 mantém Gates A/B/C bloqueados/em aberto | exigir exact-SHA, review, deployment/runtime read-back e autorização específica |
| 16. Projection-language firewall | §§10–13 e Portfolio Presentation v1.2 | PARCIAL; main tinha conteúdo específico de Gustavo e progresso fixo na projeção compartilhada; #217 corrige em branch | validar conteúdo neutro em todos os alunos sem fortalecer claims |
| 17. Non-evidence / non-validation / retained-state | §§5–7, 10 e 18 | CONTRATO PRESENTE; cobertura executável incompleta | transformar estados distintos em asserts; impedir NO_EVIDENCE/NOT_OBSERVED de virar déficit ou regressão |

## 4. Os 15 critérios originais de Golden-Witness

Estes são os critérios exatos do §14 do contrato original. O status é conservador: **não verificado** significa que não localizei evidência específica suficiente; não significa que o comportamento esteja comprovadamente quebrado.

| # | Critério de aceitação | Evidência/estado em 23/12 |
|---:|---|---|
| 1 | Reprocessar a mesma aula não cria duplicatas | PARCIAL: retry/idempotência cobertos em witnesses sintéticos; não prova todos os adapters nem Production |
| 2 | Ausência de correção na fonte não inventa dificuldade | REGRA CONTRATUAL/PROMPT PRESENTE; falta teste focal exato |
| 3 | Palavra dita apenas pelo professor não vira recuperação independente do aluno | REGRA CONTRATUAL PRESENTE; falta teste focal de atribuição e suporte |
| 4 | Rejeição docente remove interpretação dos derivados dependentes | NÃO VERIFICADO: transição/rejeição existe; propagação/remoção de cada derivado precisa de read-back |
| 5 | Correção de relatório confirmado cria versão substituta e atualiza derivados | NÃO VERIFICADO end-to-end na cadeia atual |
| 6 | Aula antiga recebida tardiamente preserva cronologia pedagógica | REGRA CONTRATUAL PRESENTE; teste específico de late arrival ainda não demonstrado |
| 7 | Falha de publicação após confirmação permite retry sem nova aprovação | PARCIAL: shared runner/witness sintético cobre retomada/idempotência; publicação exige prova dedicada |
| 8 | Proposta com memória antiga exige reconciliação antes de aplicar | NÃO VERIFICADO: localizar e testar concorrência/stale-memory no fluxo atual |
| 9 | Speaker identity não confiável impede atribuição automática ao aluno | CONTRATO/FONTE exige limites de diarização; teste focal no caminho atual não confirmado |
| 10 | Atividade planejada não é registrada como realizada sem evidência | REGRA CONTRATUAL/PROMPT PRESENTE; falta cenário comportamental exato no gate atual |
| 11 | Melhoria do processador nunca é apresentada como progresso do aluno | REGRA CONTRATUAL PRESENTE; falta assert ligado à versão do processor |
| 12 | Autoavaliação do aluno é self-perception, nunca proficiência | PARCIAL: existe check-in separado de Gustavo; generalização, persistência e projeções precisam de validação |
| 13 | Projeções Teacher/Learner/Family são compatíveis com uma única história de evidências | PARCIAL: projeções e witnesses sintéticos existem; portabilidade familiar compartilhada aguarda #217 |
| 14 | Family projection publicada, mas não vista, não conta como acknowledgement | GAP DE RUNTIME: contrato presente; lifecycle persistido/viewed/acknowledged não demonstrado |
| 15 | Comunicação enviada não modifica estado pedagógico canônico | REGRA CONTRATUAL PRESENTE; não foi localizado teste end-to-end específico |

## 5. Lacunas executáveis confirmadas e frentes de reparo

### 5.1 PR #46 — pedagogical guardrails

Na busca da main:
- não foi localizado formal_assessment em código;
- não foi localizado módulo executável observation-debt/reconciliação equivalente em lib/;
- self-correction aparece em prompts/contratos e no check-in, mas não foi localizado o helper de guardrail específico da #46;
- não foi localizado LATENT_THREAD_CANDIDATE/tipo de domínio equivalente.

O contrato atual proíbe inferências indevidas, mas isso não substitui gates executáveis. **A PR #46 não deve ser mergeada inteira** (está 498 commits atrás); os helpers e testes devem ser portados sobre a arquitetura atual e conectados aos pontos reais de canonicalização/revisão.

### 5.2 PR #30 — extração pedagógica

A intenção válida de #30 é preservar informação pedagógica source-grounded quando não existe mudança de estado canônico. A main e os prompts já distinguem movimento/evento de mudança de estado, mas os campos de extração e consumers/testes de suporte, uptake, correção, boundary e próxima verificação ainda precisam de reconciliação. **Não copiar a branch antiga** (703 commits atrás); portar schema/prompt e todos os consumidores num change set focado.

### 5.3 PRs de dezembro relacionadas

| PR | Estado lido no último SHA | Consequência para #42 |
|---:|---|---|
| #217 | 3 checks do novo head em execução; head 1dfd8c93d6569fe01ff788602e76aa480ab1be60 | correção da projeção compartilhada; não certifica portabilidade completa |
| #218 | Dashboard + Golden + Coordination SUCCESS; dependency audit FAILURE | autorização fail-closed necessária, mas faltam testes dinâmicos de sessão/conta e audit de dependências |
| #219 | Dashboard + Agent Bus + Golden + Coordination SUCCESS; dependency audit FAILURE | restaura migration/schema histórico aplicado; não executa migration nem fecha drift restante |
| #220 | head c07fb887393ab12aaa6cdaa9e6a5fd8d8247b8ec; Coordination SUCCESS; Dashboard e Golden em execução | port seletivo da decisão atômica; ainda não considerar integrado |
| #222 | os três checks centrais SUCCESS no head b23794dbfa2b70600fab22cea01004470150663e | proteção do freeze nas rotas comuns; não autoriza execução nem substitui #193 |
| #193 | Draft; migration não aplicada; sem ciclo completo de emissão/revogação de token | não integrar até provar emissor autorizado, expiração, revogação, consumo único e audit trail |

## 6. O que foi deliberadamente preservado, sem transplante cego

- Os seis arquivos originais da PR #42 foram restaurados no branch #221, com o mesmo conteúdo/blob de origem.
- Alterações antigas de UI e snapshots de Gustavo/Louise/Eduarda da PR #42 não foram copiados sobre main. A PR #42 está 563 commits atrás e contém alterações específicas de alunos que exigem comparação contra estados atuais.
- O resultado de Gustavo registra comparação semântica compatível, mas não certifica os dez cenários de runtime listados na comparação.
- Eduarda continua caso de validação de sete aulas já existentes, não autorização para reprocessar ou alterar seu estado.
- Louise continua com baseline docente B1 e alvo B2; o replay candidato não autoriza promoção para B2.
- Cláudio #49/#52 permanece linha separada de recuperação de fonte/proveniência; não misturar ao replay de Gustavo/Eduarda/Louise.

## 7. Próxima sequência de correção

1. Fechar a reconciliação dos requisitos de #42 com read-back de cada caminho atual, incluindo itens ainda não verificados.
2. Portar #46: ObservationDebt, formal-assessment/CEFR guardrail e self-correction, com testes de domínio e conexão ao fluxo atual.
3. Portar #30: contratos de extração não-lossy, com consumers e teste de que candidato nunca vira estado sem autoridade.
4. Fechar #217 e #218 com testes dinâmicos e portabilidade, sem merge em lote.
5. Fechar #220 e #222 por exact-SHA, review e limites de autoridade.
6. Continuar PR por PR sobre as 58 PRs autorais não merged e 33 branches sem PR, preservando histórico e promovendo apenas deltas comprovadamente exclusivos.

**Regra de encerramento:** nenhum item será marcado DONE por ter sido documentado, criado em branch, ter self-test estrutural ou CI sintético. A matriz só fecha com artefato, commit, teste e limite da prova identificados.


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


## 2026-12-23 — errata de estado após auditoria individual e read-back

Este bloco **supersede** as disposições provisórias anteriores deste documento para as PRs abaixo. O registro antigo permanece como snapshot histórico, não como estado atual.

- Live GitHub: 152 PRs totais; 71 merged; 81 não mergeadas (66 autorais + 15 Dependabot); 23 abertas (todas autorais) e 58 fechadas sem merge (43 autorais + 15 Dependabot).
- Checklist original: 77 PRs únicas, 77/77 com disposição final, zero PENDING. O CSV de índice tem 81 linhas por incluir #227–#230, follow-ups posteriores ao snapshot original.
- #59/#60/#61: absorvidas pela #65 merged. Neon Production read-only confirmou migrations do shared runner/Coordination Bus aplicadas; 24 PipelineRuns, zero shared_machine e zero normalizedRunIdentity; um evento VALIDATION_REQUESTED ACKNOWLEDGED não prova wake externo/Pipedream nem execução da Machine.
- #193/#194: fechadas sem merge/superseded. #193 preserva mecanismo one-shot, mas branch stale, migration sem CHECKs estáticos e falta teste HTTP; #194 já está incorporada à main com addendum de provenance.
- #195 permanece aberta como candidata única Lot H: 0 high/critical e 8 moderate no audit de produção, mas 230 commits behind, sem Preview e sem review; exige rebase/lockfile/Preview/review.
- #196 permanece aberta como candidata de privacidade; inventário bounded, não DLP abrangente; retenção é PROPOSTA NÃO APROVADA e não pode ser operacionalizada.
- #197 fechada como superseded pela #230; a sucessora #230 tem 3/3 workflows SUCCESS, Preview não verificado e ainda falha em provenance: PortfolioProjection precisa corresponder a Class Report publicado, itens Neon/snapshot precisam de origem individual, estado mixed e falha parcial de query precisam ser representados.
- #198/#199 fechadas como snapshots obsoletos; main exige sourceFileId e não contém transcript fallback; PR #192 está CLOSED/UNMERGED. Handoff de setembro permanece histórico.
- #200/#202/#203/#204 fechadas para consolidação de actions; #201 fechada por Generated Portfolio Drift do Family Edition de Gustavo. Nenhum action bump foi merged por esta rodada.
- #207–#215 e #217–#220: disposições finais individuais na checklist e comentários de cada PR. #217–#220 foram fechadas sem merge; preservar deltas úteis somente em lanes rebaseadas e com os testes indicados.
- #221 permanece OPEN/DRAFT como workspace documental; head 2f68c9612cf99bbf1c0194336fb2a75a543a3cec, 227 ahead/177 behind, mergeable=false. Não integrar como monólito; portar/rebasear documentação em PR limpa.
- #222 permanece OPEN/DRAFT como candidata de segurança para freeze; precisa teste de rota 503/redirect e zero side effects, rebase, Preview e review.
- #223 permanece OPEN/DRAFT como candidata única de recuperação #30/#42/#46/#52, mas não mergeável no head atual: source/date/attendance Cláudio não comprovados, replay não executado, CEFR textual A1 vs A1-progressing mismatch, G2 sem runtime witness, teacher scope não definido, ObservationDebt aceita evidenceRefs blank e partial sem successor, prompt non-lossy sem fixture runtime.
- #224 fechada sem merge: Prompt2 AI Draft útil, mas não implementa novo teacher-review gate e self-test não cobre a mudança; portar seletivamente para #223 com filtro published-only.
- #225 fechada como duplicata: canonicalization/contract/G2 test blobs iguais à #223; workflow remove três gates da #223; bug de CEFR literal permanece.
- #226 fechada como duplicata: helpers ObservationDebt/self-correction iguais à #223; TESTED_PARTIAL sem successor e evidenceRefs blank não são bloqueados.
- Nenhuma migration, canonicalização, replay, Teacher Authority, ingestão, retry, Production/Neon write, learner-data mutation, deploy ou unfreeze ocorreu.



## 2026-12-23 — validação individual das propostas de recuperação #223–#226

Este addendum supersede qualquer disposição provisória anterior que recomendava manter #224/#225/#226 abertas como PRs independentes.

- #223 permanece a única lane de recuperação #30/#42/#46/#52, OPEN/DRAFT, sem merge. Quatro workflows exact-head SUCCESS; Preview não verificado no SHA atual. Corrigir evidência Cláudio, normalização CEFR, validação de fonte formal, escopo teacher→learner, G2 runtime witness, ObservationDebt e fixture non-lossy.
- Cláudio: Neon Production read-only confirmou transcript cmtcalwpt000219r457hlsba9 (93.426 chars), sourceFileId e driveFolderId, identityVerified=true e triageStatus=usable_transcript; pipeline run falhou Gemini 403. effectiveAt NULL, recordedAt 19/08, metadata sem classDate/pedagogicalDate/attendanceStatus/attendanceSource e sem AttendanceRecord em 17/08. Data pedagógica e presença não podem ser tratadas como confirmadas sem fonte primária externa. A fonte está recuperada/elegível, não replayada; primaryReplayIncluded é rótulo contraditório.
- Gustavo: canonical longitudinal atual em Neon contém CEFR A1. O pacote gustavo-drummond-v2 envia 'CEFR A1 — progressing toward A2' e levelDecision=no_change. O guard G2 compara strings literalmente e exigiria formal_assessment, embora não haja mudança de banda; package sourceReferences são google_drive_document. Normalizar banda CEFR ou omitir display label do campo de nível.
- O self-test G2 não exercita a regra real em runtime. canAuthorizeCefrTransition aceita assessmentProcess sem assessmentReference, enquanto assertFormalAssessmentCefrTransition exige assessmentReference em sourceReferences formal_assessment. O G2 runtime proof não cobre baseline, no-change, transição válida e rejeições por fonte ausente/mismatch.
- A autoridade do reviewer verifica role teacher/admin e payload exato, mas não demonstra atribuição do professor ao learner. Documentar política global ou implementar scope check antes de canonicalizar.
- ObservationDebt é helper puro, não persistido. TESTED_PARTIAL fecha mesmo sem successorDebt; evidenceRefs=[''] passa por verificação apenas de length. Exigir refs não vazias/validadas e successor ou debt aberto. Self-correction continua event-only, sem estágio/proficiency.
- #224 foi fechada sem merge: Prompt2 AI Draft mantém documentStatus=draft, authorityStatus=non_authoritative e implementationStatus=not_proven; self-test idêntico ao #223 não cobre a nova regra. Portar seletivamente com teste de não exposição ao learner até published.
- #225 foi fechada como duplicata: canonicalization/contract/G2 test blobs idênticos à #223; workflow remove Teacher Intelligence, G2 contract e Learning Narrative gates, reduzindo cobertura.
- #226 foi fechada como duplicata: helpers ObservationDebt/self-correction idênticos à #223; Dependency Audit falha e os dois negativos (blank refs/partial sem successor) não são cobertos.
- Nenhum canonical record, ValidationTask, CEFR, learner portfolio, transcript replay, Production/Neon write ou teacher authorization foi criado/alterado durante a auditoria.

