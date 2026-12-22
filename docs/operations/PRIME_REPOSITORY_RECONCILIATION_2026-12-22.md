# PRIME — inventário forense de PRs e branches fora da main

Data da leitura: 22/12/2026  
Repositório: alexmelloenglish-gif/prime-hub-portal  
Baseline GitHub: main = 5a2626109c615cb6e5679024e587552345e2662a  
Branch do inventário: docs/prime-repository-reconciliation-2026-12-22

## 1. Objetivo e regra

Este inventário identifica trabalho que existe em PRs/branches sem integração na main, separando conteúdo ainda necessário, conteúdo já reaplicado por sucessores, artefatos históricos e itens sem delta exclusivo.

Não confundir PR fechada sem merge com trabalho descartado; PR merged com prova de Production; branch divergente com funcionalidade ausente; número de PRs/branches com número de entregas independentes.

Estados finais por requisito: PRESENT_ON_MAIN, PARTIAL_ON_MAIN, ABSENT_FROM_MAIN, SUPERSEDED_WITH_EVIDENCE, HISTORICAL_PROVENANCE, REQUIRES_OWNER_DECISION ou NOT_YET_VERIFIED. Nenhuma branch antiga deve ser mesclada inteira para recuperar conteúdo.

## 2. Contagem do repositório

| Objeto | Quantidade |
|---|---:|
| PRs do proprietário | 123 |
| PRs do proprietário merged | 71 |
| PRs do proprietário abertas | 21 |
| PRs do proprietário fechadas sem merge | 31 |
| PRs Dependabot | 15 |
| Branches no repositório | 170 |
| Branches não-main e não-Dependabot | 154 |
| Branches sem PR autoral correspondente | 33 |
| Branches Dependabot | 15 |

A conta das PRs autorais fecha: 71 + 21 + 31 = 123. Os 52 registros não merged (21 abertas + 31 fechadas sem merge) não são 52 tarefas independentes. Há sucessoras, duplicatas, branches antigas e reaplicações parciais. Também não existe base para afirmar que faltam 100 merges.

## 3. PRs abertas — 21 registros

| PR | Frente | Estado | Commits únicos vs main | Disposição inicial |
|---:|---|---|---:|---|
| #199 | Correção de evidência Machine/entrada automática | OPEN/DRAFT | 1 ahead, 20 behind | Docs; atualizar claims de cron/entrada antes de integrar |
| #198 | Atualização do ponto de retorno Machine-proof | OPEN/DRAFT | 2/20 | Docs; baseline antigo, reconciliar com estado atual |
| #197 | Remoção Firebase Admin do runtime + disponibilidade | OPEN/DRAFT | 17/55 | Candidato técnico; sobrepõe #169/#170/#176/#178 |
| #196 | Inventário de dados e proposta de retenção | OPEN/DRAFT | 8/55 | Inventário/testes; retenção é proposta, não execução; sobrepõe #100/#107 |
| #195 | Remediação Lot H sobre main atual | OPEN/DRAFT | 5/55 | Melhor candidato focado; 8 moderate, 0 high, 0 critical reportados; Preview rate-limited |
| #108 | Retry, autoridade, isolamento, CI e fechamento | OPEN/DRAFT | 82/188 | Linha ampla; CI sintético não fecha Gates A/B/C nem witness real |
| #194 | Relatório read-only Neon Production | OPEN/DRAFT | 4/175 | Documento, não implementação nem autorização de schema |
| #193 | Autorização durável one-shot para witness manual | OPEN/DRAFT | 25/177 | Candidato de segurança com migration; não mesclar branch inteira; migration/token default-off |
| #178 | Proveniência Neon atual vs snapshots | OPEN | 49/177 | Sobrepõe #176/#169/#170/#197; extrair requisitos únicos |
| #177 | Remediação Lot H | OPEN | 3/177 | Concorrente/predecessora de #195; não mesclar lockfile antigo |
| #176 | Freeze operacional e proveniência Dashboard | OPEN | 12/177 | Sobrepõe #178/#193/#197 |
| #171 | Reconciliação documental Issue #58 | OPEN | 24/177 | Claims precisam ser confrontados com #112 e prova atual |
| #175 | Diagrama da cadeia pedagógica | OPEN | 1/177 | Artefato visual; validar fidelidade |
| #170 | Isolamento de snapshots históricos | OPEN | 3/178 | Sobrepõe #169/#178/#197 |
| #169 | Remoção Firebase Admin runtime | OPEN | 37/178 | Linha antiga/ampla; #197 é candidato mais estreito |
| #168 | Remediação Lot H | OPEN | 7/178 | Linha antiga; sobreposta por #177/#195 |
| #111 | Suíte de regressão/fechamento Issue #58 | OPEN | 29/188 | Testes/ledger; comparar com #108/#109/#110 |
| #109 | Witnesses e ledgers Issue #58 | OPEN | 25/188 | Forte sobreposição com #108/#110 |
| #110 | Execução checklist Issue #58 | OPEN | 38/188 | Alterações amplas em pipeline/Teacher Authority; revisar item a item |
| #107 | Escopo do inventário de privacidade | OPEN | 4/188 | Sobrepõe #100/#196 |
| #100 | Fundação de privacidade/retenção | OPEN | 4/210 | Sobrepõe #107/#196 |

### Grupos de sobreposição nas abertas

1. Dependências: #168/#177/#195.
2. Firebase, snapshots, freeze e disponibilidade: #169/#170/#176/#178/#197.
3. Privacidade: #100/#107/#196.
4. Engine/Issue #58: #108/#109/#110/#111.
5. Autorização manual: #193.
6. Documentação: #171/#198/#199.

#193 é uma linha separada de segurança. #206 não incorporou a autorização one-shot nem sua migration. #194 é relatório read-only. Nenhum CI verde equivale a execução real.

## 4. PRs fechadas sem merge — 31 registros

| PR | Frente | Disposição inicial |
|---:|---|---|
| #192 | Exigir fonte Drive canônica na rota manual | SUPERSEDED pelo port estreito #206 merged; não mesclar |
| #104 | Retry de transcript órfão e redação de witness | Sucessora #105 merged; verificar cobertura residual |
| #96 | Recuperação de acesso infraestrutura | Documento equivalente referenciado na documentação atual; comparar conteúdo |
| #68 | Witness coordenação wake + ACK | Linha compartilhada com #61/#64/#67; #65/#69 são integrações posteriores; runtime precisa reavaliação |
| #92 | Drive event/cron para shared reconciliation | SUPERSEDED pela #93 merged |
| #88 | Machine lineage truth no Teacher Intelligence | SUPERSEDED pela #91 merged |
| #73 | Posição do botão Portal do aluno | SUPERSEDED pela #80 merged |
| #77 | Limpeza de ruído legacy Teacher Intelligence | SUPERSEDED pela #79 merged v3 |
| #75 | Limpeza de lesson trace | Sobreposta/sucedida pela #79 |
| #64 | Agent Coordination Bus Phase 2 | Sobrepõe #61/#67/#68 e integração #65/#69; conferir migrations/código ativos |
| #61 | Agent Coordination Bus Phase 1 | Sobrepõe #64/#67/#68 e integração #65/#69 |
| #60 | Bridge de projeções canônicas Dashboard | Linha reaparece em #63 e dashboards posteriores; conferir funções/testes |
| #59 | Shared Learning Machine runner + durable history | Re-trabalhada em #87/#89/#91/#93/#108; comparar contratos/código |
| #67 | Witness coordenação wake + ACK | Mesmo head/branch de #68; duplicata de PR, não segunda implementação |
| #66 | Golden Machine witness em Postgres descartável | Harness sintético; comparar com #108/#111, não é prova Production |
| #46 | Guardrails CEFR, self-correction, ObservationDebt | Requisito pedagógico potencialmente relevante; verificar se foi reimplementado |
| #42 | Unified Lesson & Portfolio vNext + Awareness | 23 commits, 12 arquivos, +1483/-200. HISTORICAL PROVENANCE / NÃO MERGEAR INTEIRA; mapear requisitos, preservar dados e evidências |
| #36 | G6 consumer authority após studentId | Sobrepõe #33/#47/#48 e validações posteriores; verificar autoridade atual |
| #30 | Extração pedagógica rigorosa default | Alterações contracts/prompts; verificar comportamento atual |
| #19 | Captura Meet/Gemini isolada CandidateRecord | Linha ampla; avaliar contra arquitetura atual sem reviver preview routes |
| #18 | Candidate Record + Review Transition + publication firewall | Migration/autoridade de setembro; verificar substituição pelos fluxos atuais |
| #1 | Preservar transcript drafts até Class Report | Verificar comportamento atual e testes |
| #55 | Cláudio standalone Learning Journey Plan B | #54 merged e #57 merged são linhas posteriores; verificar relevância residual |
| #53 | Ítalo Next Step mission workspace | OBsoleta segundo registro de 22/12; #51 e mudanças posteriores cobrem a missão |
| #52 | Cláudio vNext clean recovery | Cinco artefatos de corpus/evidência; relacionado à #49; preservar proveniência |
| #49 | Inventário/reprocessamento fontes Cláudio | 30 commits exclusivos; linha histórica importante, sobreposta a #42/#52; auditar corpus/replay |
| #35 | Young Learner access Gustavo/Carol + Eduarda/Michelle | Parte da infraestrutura aparece em #33/#47/#48 merged; verificar autorizações/dados |
| #37 | G6 runtime proof instrumentation | Conferir se preflight/proof foi substituído ou continua lacuna |
| #20 | Auditoria parcial de evidências piloto | Claims/evidence podem conter achados não incorporados; preservar como prova histórica |
| #39 | Governance control layer + master auditor | Parte do canon aparece na main; comparar conteúdo e adoção |
| #40 | Constituição Learning Journey e contratos narrativa | Propostas de apresentação/canon; D2 registra sucessores ainda propostos |

As 31 PRs fechadas sem merge não são 31 tarefas. Sucessões já comprováveis: #192→#206; #104→#105; #92→#93; #88→#91; #73→#80; #77/#75→#79; #61/#64/#67/#68→integrações posteriores; #59→linha #87/#89/#91/#93/#108. Isso reduz frentes independentes, mas não dispensa comparação semântica.

Linhas que ainda exigem matriz requisito→main: #42, #46, #49/#52, #18/#19, #20, #30, #35/#36/#37 e #39/#40.

## 5. Branches sem PR autoral correspondente — 33 registros

| Branch(s) | Delta contra main | Classificação inicial |
|---|---:|---|
| arch/remove-firebase-admin | 6 commits | Sobrepõe #168/#177/#195 |
| audit/corpus-reprocessing-v2-2026-09-15 | 3 | Dois documentos de protocolo/auditoria; preservar e comparar |
| canonical/rafael-copolillo-v1 | 0 | Sem delta exclusivo |
| codex/meet-gemini-capture-pr18-base; codex/meet-gemini-capture-review; codex/meet-gemini-capture-review-pr | 14; mesmo SHA | Três aliases da mesma linha #18/#19 |
| codex/meet-gemini-capture-review-final | 6 | Variante da mesma linha #18/#19 |
| codex/pipeline-attempts | 0 | Sem delta exclusivo |
| codex/teacher-review-ui-api | 16 | Código capture/review UI/API; comparar com Teacher Intelligence atual |
| docs/canonical-current-state-2026-08-28-mergecheck | 0 | Snapshot sem delta exclusivo |
| docs/perplexity-complaint | 16 | Dossiê de reclamação com 8 arquivos; preservar separado do produto |
| docs/prime-complete-handoff-2026-12-21 | 1 | Só README; anuncia 00/01/02 ausentes; declara-se superado |
| docs/prime-contract-execution-checkpoint-2026-12-21 | 1 | Só README; anuncia 01/02/03 ausentes; não é certificação completa |
| docs/prime-evidence-reconciliation-2026-12-21 | 0 | Atrás da main; registro/matriz já estão na main |
| docs/prime-portable-audit-pack-2026-12-21 | 3 | Pacote portátil útil, mas fontes primárias marcadas como ausentes/summary-only |
| feat/eligibility-boundary | 0 | Sem delta exclusivo |
| feat/teacher-intelligence-analytics | 3 | Analytics page/nav/service; sem PR; revisar relevância |
| feat/teacher-intelligence-eduarda-v2-candidate | 11 | Candidate + dados de estudante; preservar com cuidado, não promover automaticamente |
| feature/actionable-vocabulary-reuse | 0 | Sem delta exclusivo |
| fix/issue-58-dependency-audit | 6 | Workflows dependências; sobrepõe #108/#111/#115/#147/#195 |
| fix/italo-action-workspace | 0 | Sem delta exclusivo |
| g6-account-learner-relation | 0 | Sem delta exclusivo; #33 e linhas G6 são referências |
| integration/final-golden-coordination-witness-2026-09-25; integration/final-golden-coordination-witness-2026-09-26; integration/final-runtime-proof-2026-09-26 | 0; mesmo SHA | Três aliases de snapshot sem delta |
| issue-58-closure-execution | 2; compare sem arquivos | Ler commits/metadata; não presumir implementação |
| landing-asset-audit | 1 | Somente três arquivos tmp/*.webp; avaliar necessidade |
| landing-polish-final | 0 | Sem delta exclusivo |
| product/learning-continuity-message | 1 | Alteração isolada de hero copy; revisar como copy |
| railway-migration | 2 | CommandCenter.ps1 e railway.json; trilha possivelmente abandonada; não ativar |
| reconnection-phase1-landing-v2 | 1 | Checklist reconexão/landing; avaliar estratégia |
| security/critical-next-sharp-2026-11-10 | 0 | Sem delta exclusivo; correção integrada via #165 |
| strategy/reconnection-network-governance | 1 | Charter estratégico; preservar até revisão de relevância |

Há 33 nomes, com aliases explícitos. Branches com 0 commits ahead foram comparadas contra main e não apresentam delta exclusivo; isso não apaga o histórico nem prova que a necessidade original foi atendida.

## 6. Linhas de trabalho consolidadas

1. Arquitetura pedagógica/Learning Journey: #42/#40/#46/#30/#20/#39, #49/#52 e audit/corpus-reprocessing. Mapear regras a contratos/código/adoção e casos; não copiar dados de aluno em bloco.
2. Candidate/Review/Teacher Authority: #18/#19, codex/teacher-review-ui-api e G6 #35/#36/#37. Comparar lifecycle antigo com candidate/review/canonicalization/projection atuais.
3. Learning Machine/runner/retry/triggers: #59/#66/#67/#68/#92/#104, #108/#109/#110/#111, #193/#192/#206 e issue-58-closure-execution. #206 resolve apenas sourceFileId canônico na rota manual.
4. Agent Coordination: #61/#64/#67/#68, #65/#69 merged e aliases integration/final. Separar bus ativo de fixtures/witnesses.
5. Dashboard/G6/family projection: #36/#37/#60/#63/#86 e #169/#170/#176/#178/#197.
6. Dependências/segurança: #106/#115/#147/#165/#166/#167 merged; #168/#177/#195 e branches correlatas.
7. Privacidade/retenção: #100/#107/#196; inventário, proposta e TTL/deleção são estados distintos.
8. Neon/migrations/schema: #194, migration #193 e fontes históricas; reconciliar SQL/checksum/Prisma antes de DDL.
9. Operações/governança: #96/#171/#198/#199, branches handoff e Issue #112.
10. Produto/landing/reconexão: #55/#53 e branches hero/landing/reconnection/strategy/#175.

## 7. Correções imediatas confirmadas

- PR #42 está fechada desde 25/09/2026, sem merge. O próprio corpo diz DO NOT MERGE e a define como proveniência arquitetural; UI antiga e dados individuais não podem ser copiados em bloco.
- PR #192 foi superada por #206. #206 foi merged em 22/12, squash 047bccae41c6c46ff9380873f42e143e7cc4a942; exige sourceFileId Drive canônico e remove fallback de transcript bruto. #193 continua separado.
- PRIME_DOCUMENTATION_AUDIT_REGISTER e PRIME_D2_DUPLICATION_CANONICITY_MATRIX já estão em main. D1 foi fechado no escopo declarado; D2 teve três passagens, mas a matriz integral dos 100 documentos continua aberta. Não criar backlog documental paralelo.
- Branches complete-handoff e contract-execution-checkpoint têm somente README e links para arquivos inexistentes. Não tratá-los como pacotes completos.
- Portable audit pack tem três arquivos; seu próprio evidence register marca vários itens como OWNER_REPORTED/SUMMARY_ONLY e fontes integrais ausentes. Usar outputs primários recuperados/arquivados em main; não certificar runtime/Golden Witness com esse pacote sozinho.
- O ponto de retorno contém snapshots antigos e apêndices atuais; os checkpoints de 22/12 supersedem explicitamente trechos antigos. Próxima atualização deve sincronizar topo sem apagar histórico.
- PIPELINE_AUTOMATION_FROZEN=true permanece. CI verde não autoriza execução real, migration, alteração de aluno ou unfreeze.

## 8. Limites deste inventário

Este documento conclui o inventário quantitativo e a primeira classificação. Ainda não declara as 52 PRs resolvidas funcionalmente; não declara todos os requisitos de #42/#46/#49/#52/#18/#19/#30/#35/#36/#37/#39/#40 portados; não declara todos os branches órfãos irrelevantes; não certifica Production/runtime; não autoriza migration, DDL, token, OAuth, trigger, ingestão, retry, publicação ou mudança do freeze.

## 9. Próxima sequência executável

1. Matriz de #42: requisito por requisito dos contratos vNext e resultados Gustavo/Eduarda/Louise contra contratos/código atuais; classificar presente/parcial/ausente/superado/proveniência.
2. Auditar requisitos #46/#30/#40: CEFR, ObservationDebt, self-correction, evidência, temporalidade, narrativa, estado e apresentação.
3. Auditar #18/#19 e G6: candidate → review → teacher decision → canonicalization → authorized projection; mapear modelos/migrations.
4. Auditar corpus Cláudio #49/#52 e artefatos individuais; verificar proveniência sem promover estado.
5. Fechar a linha Machine #59/#87/#89/#91/#93/#108/#193/#206, separando CI sintético de runtime real.
6. Compor #195–#197 e #193 sobre main atual sem merge de branches obsoletas.
7. Classificar as 33 branches órfãs: preservar, arquivar, fechar ou descartar somente após comprovar ausência de requisito único.
8. Atualizar ponto único, Issue #112 e Closure Ledger com read-back, SHA e evidência.

Não calcular percentual global até definir denominador por requisitos únicos e status verificável.

## 10. Evidências GitHub

- https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/42
- https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/108
- https://github.com/alexmelloenglish-gif/prime-hub-portal/issues/112
- https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/193
- https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/194
- https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/195
- https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/196
- https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/197
- https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/206
- https://github.com/alexmelloenglish-gif/prime-hub-portal/issues/58

Status: inventário quantitativo e primeira classificação concluídos; reconciliação semântica e decisões de incorporação continuam abertas. Nenhum código de produto, dado de aluno, schema ou Production foi alterado.
