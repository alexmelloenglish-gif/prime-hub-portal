# PRIME — inventário forense de PRs e branches fora da main

Data da leitura inicial: 22/12/2026; atualização: 23/12/2026  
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
| PRs do proprietário | 133 |
| PRs do proprietário merged | 71 |
| PRs do proprietário abertas | 31 |
| PRs do proprietário fechadas sem merge | 31 |
| PRs Dependabot abertas/não merged | 15 |
| Branches no repositório | 180 |
| Branches não-main e não-Dependabot | 164 |
| Branches sem PR autoral correspondente | 33 |
| Branches Dependabot | 15 |

A conta das PRs autorais fecha: 71 + 31 + 31 = 133. Os 62 registros autorais não merged (31 abertas + 31 fechadas sem merge) não são 52 tarefas independentes. Há sucessoras, duplicatas, branches antigas e reaplicações parciais. Também não existe base para afirmar que faltam 100 merges.

## 3. PRs abertas — 31 registros autorais (+ 15 Dependabot)
| #218 | Autorização de rotas por relação persistida | OPEN/DRAFT | 12/0 | Inclui bloqueio de Cláudio sem vínculo e assertions estruturais por rota; checks exatos reexecutando |
| #219 | Reconciliação de migration/schema de autoridade legada aplicada em Production | OPEN/DRAFT | 5/0 | Recupera migration exata e representa quatro tabelas com @@ignore; checks ainda queued; não executa migration |
| #220 | Decisão Teacher Authority atômica e vinculada ao payload | OPEN/DRAFT | 11/0 | Port seletivo da #110; CAS agora compara payload + evidence; checks exatos reexecutando |
| #221 | Inventário integral de PRs/branches e decisão de destino | OPEN/DRAFT | 35/0 | Documento de reconciliação + archive dos addenda #171 + D0-D3; 3 arquivos, sem código |
| #222 | Freeze operacional nas rotas manuais comuns e retry | OPEN/DRAFT | 6/0 | Port seletivo da #176; fecha bypass das rotas comuns; CI queued, sem abrir exceção de witness |
| #217 | Projeção compartilhada Family/Young Learner neutra por aluno | OPEN/DRAFT | 7/0 | Remove CTA learner-only da rota family; 4/4 checks aprovados |
| #223 | Recuperação consolidada de #30/#42/#46/#52 | OPEN/DRAFT | 27 commits / 23 arquivos | Linha única de recuperação: arquivos históricos, Cláudio, extração não-lossy, G2 CEFR, ObservationDebt e self-correction event-only; exact-head checks reexecutando |
| #224 | Port isolado de extração pedagógica não-lossy | OPEN/DRAFT | 3 arquivos | 3 checks SUCCESS no head 7630199; código agora também incorporado à linha consolidada #223; não integrar em paralelo |
| #225 | Guard CEFR ligado ao G2 | OPEN/DRAFT | 4 arquivos | 3 checks SUCCESS no head 340a895; regra exige avaliação formal até para baseline inicial; incorporado em #223 |
| #226 | ObservationDebt e self-correction event-only | OPEN/DRAFT | 4 arquivos | Dashboard/Golden/Coordination SUCCESS, Read-only dependency audit FAILURE no head 17de07; lógica reforçada incorporada em #223 |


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
| #175 | Diagrama da cadeia pedagógica | OPEN | 3/177 | Mermaid conceitualmente útil; HTML logo path corrigido para ../../public/brand/...; PNG inspecionado e legível; checks reexecutando no head atual |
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
| #46 | Guardrails CEFR, self-correction, ObservationDebt | Código e self-test não estão na main; TODO atual mantém esses gaps abertos; portar seletivamente e integrar ao runner |
| #42 | Unified Lesson & Portfolio vNext + Awareness | 23 commits, 12 arquivos, +1483/-200. HISTORICAL PROVENANCE / NÃO MERGEAR INTEIRA; mapear requisitos, preservar dados e evidências |
| #36 | G6 consumer authority após studentId | Sobrepõe #33/#47/#48 e validações posteriores; verificar autoridade atual |
| #30 | Extração pedagógica rigorosa default | Campos específicos de produção, suporte, uptake, correção, boundaries e next verification ainda ausentes no PromptOneOutput atual; portar contrato/prompt com consumidores e testes |
| #19 | Captura Meet/Gemini isolada CandidateRecord | Um candidato Preview da linha existe em Production; downstream vazio; preservar dado, não reviver rotas Preview |
| #18 | Candidate Record + Review Transition + publication firewall | Migration aplicada em Production; quatro tabelas fora do schema main e um candidato legado; reconciliar migration/modelos sem reviver a cadeia |
| #1 | Preservar transcript drafts até Class Report | Fallback sem excerpt ainda presente; port seguro pode preservar excerpt não autorizado apenas na seção AI Draft, sem usá-lo como Lesson Summary ou authorized_facts |
| #55 | Cláudio standalone Learning Journey Plan B | #54 merged e #57 merged são linhas posteriores; verificar relevância residual |
| #53 | Ítalo Next Step mission workspace | OBsoleta segundo registro de 22/12; #51 e mudanças posteriores cobrem a missão |
| #52 | Cláudio vNext clean recovery | Cinco artefatos de corpus/evidência; relacionado à #49; preservar proveniência |
| #49 | Inventário/reprocessamento fontes Cláudio | 30 commits exclusivos; linha histórica importante, sobreposta a #42/#52; auditar corpus/replay |
| #35 | Young Learner access Gustavo/Carol + Eduarda/Michelle | Contratos/manifests presentes; Neon Production confirmou vínculos ativos de Gustavo e Eduarda; script de provisionamento antigo não deve ser reexecutado |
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

## 11. Atualização quantitativa e decisões preliminares — leitura ao vivo de 22/12/2026

A leitura da API do GitHub foi repetida após o merge da PR #206 e após a abertura das PRs #217/#218. O baseline de código permanece `main = 5a2626109c615cb6e5679024e587552345e2662a`.

| Medida | Valor atual |
|---|---:|
| PRs no repositório (todas as páginas da API) | 144 |
| PRs autorais totais | 129 |
| PRs autorais merged | 71 |
| PRs autorais abertas | 27 |
| PRs autorais fechadas sem merge | 31 |
| PRs não merged de autoria do proprietário | 58 |
| PRs Dependabot abertas/não merged | 15 |
| Total de PRs não merged, incluindo Dependabot | 73 |
| Branches totais | 176 |
| Branches não-main | 175 |
| Branches Dependabot | 15 |
| Branches sem PR correspondente | 33 |
| Branches sem PR correspondente, excluindo a branch deste inventário | 33 |

A contagem anterior de 52 autorais não merged estava correta para o instante anterior à criação das #217 e #218. O universo atual é 58 PRs autorais não merged (27 abertas + 31 fechadas sem merge). Não há 69 tarefas: 15 são atualizações automáticas de dependências e há sobreposições/sucessões entre PRs autorais.

### 11.1 Novas PRs de correção

- **#217:** 7 commits ahead, 0 behind, 3 arquivos. Head `9b67b5ee...`; o último commit corrigiu a regressão do self-test para exigir que o CTA learner-only não apareça na página family. Os quatro checks (Preview Comments, Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness) passaram. GitHub informa mergeable=true. Recomendação: candidata forte a merge após revisão humana final do fallback para outros alunos. Não declarar portabilidade de Family Journey completa.
- **#218:** 11 commits ahead, 0 behind, 6 arquivos. Head `da089274...`; Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness passaram; `Read-only production dependency audit` falhou (2 critical, 12 high no relatório observado). GitHub informa mergeable=true. Consulta SQL read-only ao Neon Production confirmou duas relações ativas para Gustavo, uma `LEARNER_SELF` e uma `AUTHORIZED_ACCESS`, com a referência de autorização esperada. Não foi encontrada relação para Cláudio; a rota dele foi incluída com bloqueio fail-closed para `/pending-access`, sem provisionar vínculo. Recomendação: manter Draft até resolver o audit e revisar os cenários de acesso/negação.

### 11.2 PRs Dependabot — 15 candidatas separadas

| PR | Atualização | Avaliação preliminar |
|---:|---|---|
| #200 | actions/upload-artifact 4 → 7 | Major; validar compatibilidade dos workflows |
| #201 | actions/checkout 4 → 7 | Major; validar workflows e Node runtime |
| #202 | actions/download-artifact 4.3 → 8 | Major; validar workflows e retenção/artefatos |
| #203 | actions/setup-node 4 → 7 | Major; validar runners e suporte Node |
| #204 | actions/github-script 7.1 → 9 | Major; validar scripts e runtime |
| #205 | Grupo npm patch/minor (3 pacotes) | Revisar lockfile, changelog e testes |
| #207 | lucide-react 0.344 → 1.94 | Major; validar breaking changes e build |
| #208 | firebase-admin 13.8 → 14.7 | Não priorizar antes de confirmar se dependência permanece necessária; runtime Dashboard já tem trilha de remoção |
| #209 | @vercel/oidc 3.8 → 6.0 | Major; validar API e autenticação federada |
| #210 | TypeScript 5.9 → 7.1 | Major; exige compatibilidade do ecossistema, typecheck integral |
| #211 | Prisma Client 5.22 → 7.10 | Alto risco: exige revisão coordenada de Prisma CLI, schema, adapters, driver e migrations; não mesclar isoladamente |
| #212 | Next 15.5 → 16.5 | Major; revisar React, NextAuth, middleware, build e runtime |
| #213 | @types/node 20 → 26 | Validar versão real do Node em Vercel/CI e compatibilidade de tipos |
| #214 | react-dom e @types/react-dom | Conferir versões pareadas com React e Next antes do merge |
| #215 | tailwind-merge 2.6 → 3.7 | Major; validar conflitos de classes e UI |

**Leitura de checks nos heads atuais (22/12):**
- #200, #202 e #204: todos os checks observados concluíram SUCCESS.
- #201 e #203: falharam no check `Student Family Portfolio Supervision`; os demais checks observados passaram.
- #205: falharam `Student Dashboard Contract`, `golden-runtime-witness`, `coordination-runtime-witness` e `Read-only production dependency audit`.
- #207–#215: os checks centrais de Dashboard Contract / Golden Witness / Coordination Witness / Read-only dependency audit falharam nos heads observados. #211/#212 também falharam nos quatro; os restantes seguem a mesma condição de bloqueio.
- O status `mergeable=true` de algumas PRs significa apenas que o GitHub não detectou conflito textual naquele instante; não sobrepõe checks vermelhos.

**Decisão geral para Dependabot:** nenhuma dessas 15 deve ser mesclada em lote. #200/#202/#204 são candidatas a revisão final porque seus checks estão verdes, mas são atualizações major de GitHub Actions e precisam de inspeção dos workflows. #201/#203 permanecem bloqueadas pelo check de Family Portfolio. #205–#215 NÃO MERGEAR no estado atual: corrigir os checks primeiro. #211/#212/#210/#209 e #207/#208 precisam de trilha de compatibilidade própria. A PR #208 pode tornar-se desnecessária se a remoção de Firebase for aprovada e concluída.

### 11.3 Atualização das decisões de sobreposição

- #192 está fechada sem merge e foi substituída pela #206, que já está merged em `main` (merge commit `047bccae41c6c46ff9380873f42e143e7cc4a942`). Não reabrir #192 nem portar a branch.
- #193 permanece distinta: trata de autorização one-shot e migration. #206 não a substitui.
- #195 é a candidata atual da linha Lot H; #168/#177 são predecessoras sobrepostas. Não mesclar lockfiles concorrentes.
- #197 é a candidata mais recente da linha Firebase/data availability; #169 é predecessor mais amplo. #170/#178 têm requisitos de proveniência Neon que devem ser comparados separadamente, não descartados só pelo título semelhante.
- #196 é a candidata atual da linha de inventário/retention proposal; #100/#107 são versões anteriores/escopo parcial. A proposta não implementa TTL, exclusão ou anonimização.
- #108/#109/#110/#111 continuam quatro branches diferentes e não devem ser tratados como quatro entregas. Comparação de arquivos e contratos é obrigatória; a quantidade de commits exclusivos não determina autoridade.
- #198/#199 são documentos operacionais divergentes da main; antes de integrar, rebasear/atualizar os fatos contra os checkpoints de 22/12 e evitar sobrescrever o registro já atualizado.
- #217/#218 são novas PRs deste trabalho e passam a integrar o inventário; nenhuma delas foi mesclada.

### 11.4 Critério para recomendação de merge

Uma PR só recebe recomendação `MERGE` quando: (1) o requisito continua válido; (2) não há sucessora já integrada; (3) o diff foi lido por inteiro; (4) não substitui silenciosamente comportamento canônico; (5) os testes correspondem ao requisito; (6) o head está atualizado com main; (7) CI/Preview passam no head exato; (8) riscos de dados, migrations, autorização e Production estão resolvidos. Caso contrário, classificar como `PORT SELECTED CHANGES`, `REBASE/REWORK`, `PRESERVE HISTORICAL`, `SUPERSEDED` ou `CLOSE`, com evidência.


### 11.5 Estado de checks e revisão técnica das PRs de dezembro

**Detalhe do artefato de audit de #219:** os dois pacotes classificados como critical são `cross-spawn` e `websocket-driver`. Os 12 pacotes high são `@fastify/busboy`, `@grpc/grpc-js`, `@vercel/cli-config`, `@vercel/oidc`, `fast-xml-builder`, `form-data`, `nanoid`, `node-forge`, `postcss`, `protobufjs`, `source-map-js` e `zod`. O relatório marca correção disponível para todos; `@vercel/oidc` requer 6.0.7 (major) e `next` 16.5.3 (major) para resolver parte das cadeias. Portanto, a falha é dívida real do baseline de dependências, não falha da migration/schema #219.

- **#219:** 5 commits ahead, 0 behind, 5 arquivos. Head `89a6cf29...`; GitHub informa mergeable=true; Student Dashboard Contract, Agent Coordination Bus, Coordination Runtime Witness e Golden Runtime Witness passaram; `Read-only production dependency audit` falhou com 38 vulnerabilidades (15 high, 2 critical, 20 moderate, 1 low). Recupera a migration histórica cujo checksum já está no ledger Production e representa quatro tabelas como modelos Prisma `@@ignore`, preservando a linha candidata existente sem expor delegates de aplicação. A falha não é causada pela migration; indica dívida de dependências no baseline. #195 é a candidata de correção que reduz o audit para 8 moderadas/0 high no head observado, mas precisa rebase. Recomendação: não mesclar #219 antes de resolver o audit ou de uma decisão explícita de exceção; não executar migration em Production.
- **#220:** 11 commits ahead, 0 behind, 4 arquivos. Head `d354c78d...`; GitHub informa mergeable=true. O serviço agora faz compare-and-set sobre status/decision **e** os valores JSON exatos de `suggestedValue` e `evidence`, fechando a corrida em que um upsert poderia alterar o payload entre a leitura/hash e a decisão. Os checks estão sendo reexecutados no novo head. Recomendação: candidata forte a merge depois dos checks e da revisão de role/escopo do professor.

Checks lidos diretamente nos heads atuais:

| PR | Mergeable GitHub | Checks observados | Decisão técnica preliminar |
|---:|---|---|---|
| #217 | true | 4/4 checks PASS | Candidata forte a merge após revisão humana do fallback e do Preview |
| #218 | true | Dashboard Contract + Golden Runtime + Coordination PASS; Read-only production audit FAIL (2 critical, 12 high) | Manter Draft; resolver dívida de dependências antes do merge |
| #219 | true | Dashboard Contract + Agent Coordination + 2 witnesses PASS; read-only audit FAIL (38 findings: 15 high, 2 critical, 20 moderate, 1 low) | Manter Draft; falha é dívida de dependências do baseline, não da migration; aguardar correção/audit limpo |
| #195 | true | Read-only production dependency audit, coordination witness, Student Dashboard Contract e golden runtime witness concluídos com sucesso; issue-upsert skipped | Melhor candidata Lot H; rebase e reexecutar checks |
| #196 | true | coordination witness, Student Dashboard Contract e golden runtime witness concluídos com sucesso | Candidata para inventário limitado/proposta; não ativa retenção |
| #197 | true | Student Dashboard Contract, coordination witness e golden runtime witness concluídos com sucesso | Candidata mais focada para retirar tentativa Firestore do runtime do dashboard |
| #193 | false | Preview, coordination, Agent Coordination Bus, Student Dashboard Contract e golden runtime witness concluídos com sucesso | Não mesclar branch inteira; migration + token one-shot sem fluxo de emissão no código + conflito exigem revisão e port seletivo |
| #194 | true | coordination witness, Student Dashboard Contract e golden runtime witness concluídos com sucesso | Documento read-only; revisar atualidade/redação e integrar como registro datado |
| #108 | false | Production dependency audit, concurrent Postgres claim, provider health/fallback e retry legacy eligibility concluídos com sucesso | Não mesclar; 82 ahead/188 behind, validações não equivalem ao fechamento operacional integral |

**Achado específico da linha Firebase:** a `main` ainda importa `getFirebaseFirestore` e `isFirebaseConfigured` em `lib/student-data.ts`. O adapter atual lança erro porque Firestore está congelado, e a tentativa fica dentro de um caminho de fallback. #197 remove esse caminho morto, mantém a semântica de snapshots históricos versus projeção atual e adiciona aviso de disponibilidade. Isso reduz ambiguidade real. A #169 é mais antiga e ampla; além disso, ela remove a dependência `firebase-admin` e scripts de manutenção que ainda importam Firebase Admin. Não mesclar #169 em bloco sem resolver essa dependência operacional. Preferência preliminar: rebasear #197, verificar o diff completo, preservar scripts legados necessários e validar o aviso de dados históricos.

**Linha Lot H:** #195 é preferível a #168/#177 porque é a atualização mais recente e focada sobre main. Ainda assim, o head está 55 commits atrás e o lockfile deve ser regenerado/retestado depois do rebase. A existência de 8 vulnerabilidades moderadas reportadas no audit não equivale a zero risco; confirmar o relatório atual no head final.

**Linha privacidade:** #196 é a versão mais recente do inventário/proposta. Seu scanner examina arquivos rastreados e dois padrões de conteúdo explicitamente declarados; o próprio teste exige divulgar que não é PII/DLP abrangente. É útil como inventário delimitado, não como certificação de ausência de dados pessoais. A política contém prazos propostos; não autoriza deleção, anonimização ou TTL.

**Linha Neon:** #194 é um registro de leitura de 21/12, com 20 migrations no ledger, 16/20 hashes comprovados e quatro fontes ainda não recuperadas, conforme o documento. Não autoriza DDL nem prova que a divergência de schema esteja resolvida. O documento pode ser preservado/mesclado como fotografia datada após revisão de identificadores e consistência; a reconciliação técnica continua aberta.

**Linha manual witness:** #193 introduz autorização one-shot e migration. O check de GitHub informa `mergeable=false`; apesar de checks sintéticos verdes, não há fundamento para mesclar. A PR #206 já resolveu a exigência de sourceFileId canônico em rota manual; não confundir esse fechamento com autorização durável one-shot.

### 11.6 Achados de requisitos pedagógicos e autoridade — comparação de arquivos na main

**PR #46 — guardrails CEFR, ObservationDebt e self-correction: NÃO SUPERADA; requisito continua aberto.**

- Os três módulos adicionados por #46 (`lib/narrative/cefr-authority.ts`, `lib/narrative/observation-debt.ts`, `lib/narrative/self-correction.ts`) não existem na main.
- O handoff canônico da main ainda marca ObservationDebt reconciliation e CEFR authority regression coverage como pendentes; self-correction amplo também não está provado.
- A PR #46 declara no próprio handoff que a biblioteca/self-test foram implementados, mas integração com shared runner e persistência durável continuavam abertas.
- Decisão: não fechar como superseded. Preservar como implementação de referência e portar seletivamente os guardrails + testes para a arquitetura atual, sem afirmar integração completa. Requer revisão do algoritmo e integração com o shared runner atual; merge da branch inteira não recomendado.

**PR #30 — extração pedagógica não-lossy: DELTA AINDA AUSENTE NO CONTRATO ATUAL.**

- A PR acrescenta campos de produção do aluno, produções bem-sucedidas, instabilidade/erros, scaffolding, uptake, correções com source span, boundaries e próximas verificações.
- O `PromptOneOutput.presentation_candidates` atual na main ainda contém essencialmente `class_report_facts`, `student_facing_summary`, `vocabulary_candidates`, `grammar_focus_candidates` e homework. Os campos adicionais de #30 não estão no tipo atual.
- O prompt atual já tem contratos de EvidenceCandidate, LearningSignalProposal e TeacherInsightProposal; isso não prova que os detalhes de aprendizagem da fonte sejam preservados sem perda.
- Decisão: não classificar #30 como superada. Portar o contrato de extração rico e as instruções source-grounded para o Prompt 1 atual, depois adaptar os consumidores e adicionar regressões. Não mesclar a branch antiga diretamente porque contratos e prompts evoluíram.

**PR #18 — Candidate Record / Review / publication firewall: MIGRATION APLICADA EM PRODUCTION, MODELO AUSENTE DA MAIN; reconciliação de schema obrigatória.**

- A main possui `EvidenceCandidate`, `LearningSignalProposal`, `TeacherInsightProposal`, eventos de revisão, `CanonicalLearningRecord`, `CanonicalizationProvenance` e projeções canônicas.
- Não existe `IntelligenceCandidateRecord` nem `intelligence_candidate_records` na schema atual da main, mas a migration `20260912031500_add_intelligence_authority_firewall` consta no ledger Production e criou quatro tabelas: `intelligence_candidate_records`, `intelligence_review_transitions`, `intelligence_canonicalizations` e `intelligence_authorized_projections`.
- A consulta read-only de 22/12 encontrou 1 linha em `intelligence_candidate_records`, 0 em cada uma das três tabelas downstream. O registro é um candidato AI de Preview para a demonstração Valeria de 12/09, com `authorityStatus=candidate` e `requiresReview=true`; não há review, canonicalization ou projeção autorizada.
- A migration fonte não está em main, mas foi recuperada da branch histórica #18 e o checksum no ledger Production é `3ef0165f49dc48806f5375b731853b8ed4ba2d84bcba06ac637a11526477822e`, conforme verificação do relatório #194.
- A main já registra decisão humana em outro fluxo (`EvidenceCandidate` + review events) e mantém `canonicalEvidenceCreated=false`; isso não elimina as quatro tabelas antigas nem o candidato que permanece nelas.
- Decisão: NÃO mesclar o app/service de #18 como uma segunda cadeia de produção. Porém, recuperar a migration e reconciliar os quatro modelos como legado explicitamente não utilizado/ignorado na schema (ou registrar decisão formal de retenção/depreciação compatível com Prisma), preservando a linha existente. Não apagar, migrar ou canonicalizar esse candidato automaticamente.

**PR #19 — captura Meet/Gemini para CandidateRecord: NÃO MERGEAR COMO CÓDIGO DE PRODUTO; preservação de evidência obrigatória.**

- A branch contém rotas e páginas de witness Preview específicas da Valeria, IDs de fonte/aluno fixos e configuração de autenticação/runtime de Preview.
- O fluxo de captura pode conter ideias úteis, mas a implementação de witness e rotas específicas de Preview não é código de produto genérico.
- A main já possui `lib/drive-reconciliation.ts`, ingestão canônica e contratos compartilhados para fontes Drive.
- A tabela Production criada pela #18 contém exatamente um candidato Preview ligado à demonstração Valeria de 12/09, compatível com o experimento de captura da #19; downstream continua vazio.
- Decisão: preservar o registro e os artefatos de prova do experimento; extrair apenas requisitos genéricos que ainda faltem na captura canônica. Não portar rotas Preview, credenciais, URLs, identidade de aluno nem recriar a migration. A linha Candidate existente deve continuar não canônica até decisão humana autorizada.

**PR #35/#36/#37 — Young Learner / G6: infraestrutura em parte incorporada; execução ainda requer prova.**

- A main tem `AccountLearnerRelation` e `AccountLearnerRelationEvent`, além do contrato de acesso de 21/09; isso cobre a base de dados e a política de múltiplas contas para um aluno.
- A main não contém os antigos módulos `lib/g6-canonical-consumer.ts` e `lib/canonical-learner-directory.ts`; as rotas atuais não podem presumir que a antiga implementação G6 esteja ativa.
- Os arquivos de autorização Gustavo preservam a decisão explícita de duas contas distintas, mas a presença do JSON não prova que as relações correspondentes estejam provisionadas no banco Production.
- Decisão: não mesclar #35/#36/#37 integralmente. Usar #35 como proveniência da autorização aprovada e #36/#37 como especificação/testes históricos; validar o caminho atual de leitura das relações e os registros reais antes de afirmar G6 concluído. A consulta read-only de 22/12 confirmou as duas relações Gustavo (aluno e responsável) no Neon Production; não encontrou relação para Cláudio. PR #218 foi reduzida às rotas de Gustavo e não substitui provisionamento para outros alunos.

### 11.7 Requisitos antigos cujo código já está na main — não abrir merge duplicado

A comparação de caminhos e arquivos da main confirma que parte importante das PRs fechadas sem merge foi reimplementada ou incorporada por sucessores. Para esses casos, a decisão é **não reabrir nem mesclar o branch antigo**:

| PR/linha antiga | Evidência atual na main | Decisão |
|---|---|---|
| #59 shared runner/run history | `lib/learning-machine/shared-runner.ts`, `shared-run-contract.ts`, `behavioral-boundary.ts`, `canonical-continuation.ts`, `run-history.ts`, migration `20260925013000...` e self-tests presentes | SUPERSEDED/PORTADO; não mesclar #59 |
| #60 canonical dashboard bridge | `lib/canonical-dashboard-bridge.ts` presente e integrado a `lib/student-data.ts` | SUPERSEDED/PORTADO; não mesclar #60 |
| #61/#64 Agent Coordination Bus | migration Phase 1, `lib/agent-coordination/store.ts`, rotas de events/dispatch, self-test e runtime witness presentes | SUPERSEDED/PORTADO por integrações posteriores; não mesclar branches #61/#64 |
| #66/#67/#68 witnesses | workflows/scripts de runtime witness e coordination witness presentes na main | Harnesses posteriores já existem; não mesclar versões antigas |
| #92 Drive cron/webhook | `app/api/cron/drive-transcripts/route.ts` e `app/api/webhooks/drive-events/route.ts` chamam `reconcileDriveTranscripts` | SUPERSEDED pela #93 e código atual |
| #104 retry órfão/redação witness | `lib/pipeline/retry-eligibility.ts`, `scripts/pipeline-retry-state-witness.ts` e witness atual presentes | SUPERSEDED/PORTADO por sucessora #105; não mesclar #104 |
| #96 recovery de infraestrutura | `docs/operations/INFRA_ACCESS_RECOVERY.md` existe na main, com atualização de 21/12 e referência a checkpoint Neon | Conteúdo incorporado e atualizado; não mesclar #96 |
| #75/#77 Teacher Intelligence cleanup | a rota cockpit é alias/redirect e a tela de lesson trace atual contém a superfície posterior | Não mesclar versões antigas; confirmar comportamento por testes atuais |
| #73 botão Portal | o componente atual já contém layout próprio e evoluído; PR #73 é apenas ajuste pequeno e antigo | Não mesclar sem bug visual reproduzido no Preview |
| #88 lineage truth | a tela de Teacher Intelligence atual e os modelos/proveniência foram evoluídos depois | Não mesclar a branch antiga; preservar requisito de lineage e verificar cobertura atual |
| #55 Cláudio Plan B | o dashboard e a rota dedicada evoluíram depois; branch antiga diverge em dois arquivos | Não mesclar branch; comparar apenas qualquer conteúdo pedagógico ainda exclusivo |

**Observação:** “presente na main” prova presença de código/artefato, não prova que a funcionalidade esteja operacional em Production. Para #59, #61/#64, #66–#68, #92 e #104, o runtime permanece sujeito aos gates e evidências atuais do Learning Machine.

### 11.8 Conteúdo de alunos e evidência histórica — preservar sem promoção automática

**#42 (12 arquivos; 23 commits exclusivos):**
- O contrato vNext e o handoff de Awareness/Golden Witness contêm requisitos válidos de identidade, proveniência, estados ortogonais, separação de evidência/narrativa, reprocessamento idempotente, Teacher Authority e consciência do aluno/família.
- A main possui o contrato unificado de 21/12 e os outputs recuperados do replay, portanto não se deve substituir o contrato atual pelo documento de setembro.
- Os documentos de resultado Gustavo/Eduarda/Louise e o comparativo Manus/Perplexity são evidência histórica relevante. Devem ser reconciliados e preservados como registros datados; não os tratar como prova de execução Production.
- As alterações de UI e os JSONs de Louise/Eduarda na #42 são candidatos de setembro. Não mesclar sobre os perfis atuais sem comparar cada campo, fonte, autoridade e decisão docente.
- Decisão: **não mergear #42 inteira**. Portar somente documentação/evidência ainda ausente, mantendo o contrato de 21/12 como autoridade atual e os perfis aprovados atuais como baseline.

**#49/#52 (Cláudio vNext):**
- A branch contém inventário de fontes, registro histórico, replay parcial e projeção candidata.
- O inventário registra fontes primárias não recuperadas para algumas datas, uma única fonte elegível no replay e artefatos excluídos/memory-only. Isso é informação de proveniência útil, não autorização para atualizar o perfil.
- #52 reapresenta subconjunto da recuperação de #49; não são duas implementações independentes.
- Decisão: preservar os registros de corpus e limitações como artefatos de auditoria, depois conferir se já há cópia na main. Não mesclar JSON de projeção candidata nem alterações do dashboard sem Teacher Authority explícita.

**#20 (auditoria de evidências):**
- A branch é documental e contém matriz de claims/evidence, auditoria longitudinal e semântica de Teacher Intelligence.
- Decisão: preservar e comparar cada achado contra os registros atuais; não usar a branch antiga como estado atual. Integrar apenas gaps ainda não documentados.

**#39/#40 (governança e constituição):**
- São documentos de canon e handoff, não mudanças de runtime. A main contém contratos posteriores de governança e o contrato unificado de dezembro.
- Decisão: não criar uma segunda autoridade canônica. Mapear regras únicas ainda não refletidas nos documentos atuais e incorporar como adendo versionado, preservando os documentos originais como histórico.

### 11.9 Governança, evidência e apresentação — comparação de presença dos arquivos

**#39 — Governance control layer:** todos os quatro caminhos do diff estão presentes na main (`DO_NOT_REINVESTIGATE.md`, Control Center, Master Auditor Prompt e System Governance Canon). Decisão: NÃO MERGEAR; verificar apenas se o conteúdo da branch diverge do atual. Não há arquivo novo a recuperar.

**#40 — Learning Journey constitution/contracts:** 11 dos 13 caminhos do diff estão presentes na main, incluindo Amendment, Learning Machine Canon, System Governance Canon, contratos Class Report/Portfolio/Dashboard, Product Decision Log e auditoria de apresentação. Os dois caminhos ausentes são o handoff de execução de 19/09 e a referência textual integral v2.1. Decisão: NÃO MERGEAR a PR. A maior parte já foi portada; os dois arquivos ausentes devem ser tratados como proveniência/handoff histórico e avaliados separadamente, sem reviver a autoridade proposta de setembro onde o contrato de dezembro já governa.


**#171 — Issue #58 closure addenda: NÃO MERGEAR A BRANCH, MAS NÃO DESCARTAR SEUS ADENDOS.**

A comparação de conteúdo confirmou que os seis caminhos do diff existem na main, mas os seis addenda de 11/11 não estão nela (não basta a presença do mesmo nome de arquivo). Eles registram correções históricas úteis:
- override de autoridade/release e separação dos witness lanes no GL-003 protocol;
- distinção de GL-001/GL-002 históricos versus witness atual no Runtime Verification Register;
- correção de que o Drive cron não estava agendado e retornava 503 sob freeze;
- read-back de 11/11 do Issue #58/Issue #112, branch/main e deployment boundary no Agent Handoff;
- cronologia e distinção entre commit, publicação, deployment histórico e prova do domínio oficial no Closure Ledger;
- correção append-only do TODO/Handoff e de sua autoridade operacional.
A main já possui avisos mais recentes de dezembro, então a branch inteira (24 ahead/177 behind) não deve sobrescrever os arquivos atuais. Decisão executada nesta reconciliação: os seis tails históricos (com atualizações de 11 a 16/11) foram preservados em `docs/operations/archive/ISSUE_58_2026-11-11_RECONCILIATION_ADDENDA.md` na PR #221. O branch original não deve ser mesclado inteiro; os avisos de dezembro continuam como autoridade mais recente. A tarefa foi de preservação de proveniência, não de reativar GL-003 nem automações.


**#20 — Pilot evidence audit:** a reconciliação específica Diego/Eduarda e o self-test já existem na main; cinco documentos de entrada/matriz/auditoria não estão na main. A #21 merged cobre a prova específica de projeção Diego/Eduarda, mas não substitui automaticamente a matriz consolidada de sete pilotos nem a auditoria de semântica de Teacher Intelligence. Decisão: não mergear #20 como um bloco; preservar os documentos ausentes como auditoria histórica datada, comparando claims contra os registros atuais e retirando afirmações superadas. O objetivo é recuperar os achados, não apresentar o retrato de 15/09 como estado atual.

**#42 — Unified vNext/Awareness:** dos 12 caminhos, seis já existem na main (quatro arquivos de UI/estado e dois perfis de estudante); seis documentos de contrato/handoff/resultados históricos continuam ausentes. Decisão: NÃO MERGEAR branch. Recuperar os seis documentos históricos em arquivo versionado após conferir o replay original e as limitações; manter as alterações de perfil/UI fora do merge, pois são snapshots/candidatos de setembro e não substituem a main atual.

**#49/#52 — Cláudio vNext:** os cinco caminhos do subconjunto analisado não estão na main: inventário de fontes, projeção candidata, registro histórico, replay de fonte e auditoria da pasta compartilhada. #52 reapresenta o mesmo subconjunto documental de #49; não contar como dois pacotes. Decisão: preservar os três documentos de auditoria e o inventário de fontes como proveniência datada, depois de validar contra fontes primárias. A projeção JSON é explicitamente `PENDING_TEACHER_AUTHORITY`; não deve ser promovida nem mesclada como perfil atual. A auditoria da pasta compartilhada declara que o Drive ao vivo não estava montado; não afirmar que a pasta foi integralmente examinada.

**#55 — Cláudio standalone Journey Plan B:** os dois caminhos do diff não existem na main. A main possui uma rota dedicada diferente (`/journey/claudio-bittencourt`) e a PR #218 acrescenta a verificação de vínculo nessa rota. Decisão: não mesclar Plan B sem reavaliar conteúdo, audiência, estado atual do dashboard e identidade. Preservar como alternativa de UX histórica; não criar segunda jornada concorrente sem necessidade demonstrada.

**#35/#36/#37 — G6:** o contrato e os dados de autorização aprovados estão presentes na main, e o modelo relacional está no Prisma. Os antigos módulos G6 e a rota de preflight da #36/#37 não estão. Decisão: não recuperar os módulos antigos por nome; validar se o fluxo atual de account→learner entrega o comportamento exigido pelo contrato. O novo #218 cobre gates de rota, mas a presença dos dados JSON e os checks de código não demonstram que as linhas de relação estão provisionadas em Production.

### 11.10 Read-only Neon Production cross-check — 22/12/2026

**Correção material de #18/#19:** a decisão anterior de não mesclar o modelo novo como cadeia de produto continua válida, mas a afirmação de que a migração não está adotada na Production seria incorreta. O banco tem as quatro tabelas antigas e um candidato Preview pendente. A ação necessária é reconciliação de schema/histórico e preservação do candidato, não importar a antiga UI/serviço nem ignorar a existência dessas tabelas.

Consulta realizada no branch Production `main` do projeto `holy-block-04720208`, database `neondb`. Somente SELECTs/catalog reads; nenhuma escrita, migration ou DDL.

- `public._prisma_migrations`: 20 linhas; 20 com `finished_at`; 0 com `rolled_back_at`.
- `public.account_learner_relations`: tabela existe.
- `manual_witness_authorizations`: tabela não existe em Production.
- Gustavo (`stu_4c4da6c04ac4`): duas relações ACTIVE encontradas, `LEARNER_SELF` e `AUTHORIZED_ACCESS`, ambas com `sourceType=owner_explicit_authorization` e referência `phase3-gustavo-dual-account-access-2026-09-18`.
- Eduarda (`stu_e8661006824a`): uma relação ACTIVE `AUTHORIZED_ACCESS`, referência `phase3-eduarda-michelle-access-2026-09-21`.
- Cláudio (`stu_e22a6c379329`): nenhuma relação encontrada na consulta.

Consequências para a decisão das PRs:
1. A política e os manifestos de #35 não são apenas documentação: as relações de Gustavo e Eduarda estão efetivamente provisionadas no banco. O script de provisionamento antigo não deve ser reexecutado nem portado como caminho normal.
2. #218 tem base real para proteger as rotas de Gustavo. A rota de Cláudio foi removida da PR porque o banco não contém relação autorizada para ele; não inventar/provisionar vínculo.
3. #193 ainda depende de migration que não está em Production. A tabela one-shot proposta não existe; nenhum código que dependa dela pode ser considerado operacional antes de uma revisão de migration e autorização explícita.
4. #194 permanece coerente quanto à contagem de migrations (20/20 finalizadas, 0 rollback). O gap dos quatro arquivos-fonte/hashes não foi resolvido por esta consulta; o documento deve ser preservado como auditoria datada e atualizado com esse read-back.


**#175 — diagrama pedagógico:** o Mermaid descreve corretamente a cadeia geral fonte → transcript → Evidence → Learning Signal → Teacher Insight → Teacher Authority → Canonical Learning Record → Dashboard/Portfolio e registra que a prova E2E real ainda está pendente. O HTML usa `/home/ubuntu/prime-refresh/public/brand/...` como imagem, caminho local não portável. Decisão: não mesclar a PR como está; portar Mermaid e HTML corrigido como documentação datada, depois de validar a arquitetura contra o contrato unificado de 21/12. Não é bloqueador de runtime.

### 11.11 Última leitura de PRs de pipeline, UI e Teacher Authority

**#110 — Issue #58 execution checklist: não mesclar a branch inteira; um trecho crítico foi portado na #220.**

- O branch #110 está 38 commits ahead / 188 behind e inclui alterações amplas de pipeline, access boundary, G6 witness e documentação.
- O helper `lib/teacher-authority-decision.ts` não existe na main. O caminho atual em `app/dashboard/admin/intelligence/validation/[taskId]/page.tsx` atualiza diretamente `ValidationTask`, sem update condicional de `pending/null`, sem verificar o hash do payload antes da decisão e sem idempotência para replay.
- A main já tem canonical authority review, exact-payload hash e G2 checks, mas a ação humana de aprovação não usa a proteção transacional do helper antigo.
- Decisão: NÃO MERGEAR #110 inteira. Portar o helper de decisão atômica e testes, adaptados à main, como PR #220. As partes de dashboard access boundary e G6 witness devem ser comparadas com `learner-account-resolution` e os witnesses atuais; não copiar duplicatas.

**#1 — transcript draft fallback: parcialmente válido, não mergear como está.**

- A main mantém `class_report_facts: []` quando Prompt 1 cai no fallback; a implementação de #1 acrescenta um excerpt de até 360 caracteres do transcript como candidato explicitamente não validado.
- Prompt 2 já separa draft candidates de `authorized_facts` e marca AI Draft como validação necessária, mas o código atual também usa `draftSummary` no primeiro bullet de Lesson Summary. Portar literalmente #1 exige garantir que o excerpt fique apenas na seção AI Draft, não no resumo que pode ser confundido com conteúdo validado.
- O segundo delta de #1 (usar `contentStatus` declarado para determinar publicação) já tem uma implementação mais nova na main, com estados published/draft/awaiting_validation.
- Decisão: port seguro do excerpt, com label e teste de não promoção; não mergear o branch antigo.

**#53 — Ítalo Next Step hotfix: SUPERSEDED.**

- O callback de login para `/dashboard/action` já existe na main; o fluxo de ação atual também preserva callback.
- A remoção de Firebase do `lib/student-data.ts` proposta pela #53 está coberta pela linha mais recente #197, que preserva os scripts legados e explicita disponibilidade.
- Decisão: não mergear #53. O requisito de Firebase deve seguir a #197; não duplicar alteração de runtime.

**#46 — pedagogical guardrails:** além dos módulos ausentes, a busca na main não encontrou `formal_assessment` em código. A política CEFR está documentada, mas o handoff ainda marca regressão CEFR como pendente. Portanto, a regra formal-assessment-only ainda não tem gate de código demonstrado. O helper da #46 deve ser adaptado e ligado ao ponto atual de autoridade/canonicalization; não basta copiar uma função isolada.

### 11.12 Checks dos demais PRs abertos — leitura de 22/12/2026

- **#175:** o caminho absoluto do logo no HTML foi corrigido para `/brand/prime-digital-hub-full-transparent.png`, que corresponde ao asset público usado pela aplicação. A PR continua 2 commits ahead / 177 behind; após a correção, três checks de contrato/witness estavam em execução. O PNG está versionado como binário, mas ainda precisa de inspeção visual real; não declarar a arte validada só pelo nome do arquivo. O Mermaid e o HTML são úteis como representação conceitual, mas não substituem os contratos/ADRs atuais. Recomendação: integrar apenas depois dos checks, inspeção do PNG e revisão de consistência terminológica.
- **#193:** leitura direta do código encontrou uma lacuna adicional: o helper consome um token one-shot vinculado a `sourceFileId`, mas não há no diff uma rota/ação de emissão/revogação do token nem prova de como a autorização é criada por um ator autorizado. A action server comum fica bloqueada pelo freeze, enquanto o endpoint API exige token. A migration cria a tabela e o consumo é atômico, mas isso não fecha o ciclo de governança. Recomendação: não mesclar; especificar/implementar o ciclo de emissão, validade, revogação, auditoria e prova de que o token foi autorizado por identidade persistida antes de qualquer migration.
- **#220:** a revisão do head exato confirmou 4/4 checks PASS; o serviço verifica role persistida, hash do payload, transição condicional de pending/null e replay idempotente. A recomendação preliminar muda de “aguardar CI” para “candidata a merge após revisão humana do diff e política de audit”. Não houve gravação em Production.

| PR | Ahead/behind main | Mergeable | Checks observados | Decisão |
|---:|---:|---|---|---|
| #100 | 4/210 | true | Preview, Dashboard e Coordination PASS; Golden Runtime FAIL porque falta `scripts/golden-runtime-witness-redaction-self-test.mjs` no branch | Não mergear; predecessor da #196 e branch obsoleta frente ao witness atual |
| #107 | 4/188 | true | 4/4 PASS | Não mergear isolada; escopo sobreposto à #196 |
| #168 | 7/178 | true | 6/6 PASS; dependency issue upsert skipped | Não mergear; predecessora da #195 |
| #169 | 37/178 | false | 7/7 PASS | Não mergear branch ampla; #197 é mais focada e menos antiga |
| #170 | 3/178 | false | Read-only production audit FAIL (9 high); outros checks PASS | Não mergear; snapshot Neon mais antigo, sobreposto à #178/#194 |
| #177 | 3/177 | true | 6/6 PASS; issue upsert skipped | Não mergear isolada; predecessora da #195 |
| #198 | 2/20 | false | 4/4 PASS | Não mergear branch stale; portar apenas fatos que ainda não estejam nos docs atuais, corrigidos para 22/12 |
| #199 | 1/20 | true | 4/4 PASS | Não mergear: handoff histórico contém status/PRs já superados; manter como proveniência |

Esses resultados confirmam que checks verdes e `mergeable=true` não bastam para recomendar merge: #107/#168/#177 têm checks verdes, mas são versões anteriores de linhas que possuem sucessoras mais completas. #169 tem todos os checks verdes, porém é ampla, antiga e mergeability false; #197 é a candidata focada. #100 e #170 têm falhas reais de witness/audit.

### 11.13 Issue #58 — comparação de #108/#109/#110/#111 com main

**Não mesclar nenhuma das quatro branches inteiras.** Todas estão fortemente divergentes da main (82/188, 25/188, 38/188 e 29/188 commits ahead/behind, respectivamente), e os diffs misturam implementação, contratos, workflows, documentação e witnesses.

- **#108:** o provider pool, fallback sequencial, provenance de tentativas, erro `all_providers_failed`, `canonical-continuation` e `run-history` já existem na main. O gap concreto encontrado é mais estreito: `lib/pipeline/provider-health.ts` e `app/api/health/providers/route.ts` não existem na main. O endpoint da branch é token-gated e reporta healthy/degraded/unhealthy/not_configured sem expor secrets; isso é candidato de port seletivo, depois de revisão de timeout/rate limit e compatibilidade com os providers atuais. #108 tem 4 checks verdes no head observado, mas mergeable=false e 188 commits atrás. **Não mergear a branch.**
- **#109:** os witnesses e ledger têm sobreposição com scripts atuais; `scripts/pipeline-retry-state-witness.ts` já existe na main e o golden runtime witness também. O production dependency audit falha no head observado. Reaproveitar apenas testes que cubram lacunas não provadas no main; não copiar workflows/ledgers inteiros.
- **#110:** contém três deltas distintos. (1) `lib/teacher-authority-decision.ts` foi portado e adaptado na #220; (2) `lib/dashboard-access-boundary.ts` e `scripts/g6-account-learner-authorization-witness.ts` não existem na main, mas o resolver atual `lib/learner-account-resolution.ts` e a #218 cobrem parte do limite de autorização; é necessário comparar a semântica e acrescentar testes de rota antes de portar; (3) `lib/meet-attendance-collector.ts` já existe na main, portanto não copiar sem delta concreto. A PR #110 tem 4 checks verdes no head observado, mas está 188 commits atrás; mergeable=true não torna seguro o branch inteiro.
- **#111:** é majoritariamente regressão/witness suite. O Golden Runtime e Coordination Witness passam, mas o audit de dependências falha. A main já tem parte dos testes de retry e runtime; os casos de isolamento de estudante devem ser comparados com os testes de auth atuais, não transplantados cegamente.
- **#217/#218:** #217 neutraliza conteúdo de aluno na projeção compartilhada. #218 adiciona autorização persistida às rotas de jornada; porém seu CI atual falha no read-only dependency audit e não adiciona teste dedicado de rota para learner/responsável/conta não relacionada. A existência de G6 witness na #110 não prova que os novos handlers de #218 estão cobertos. Antes de merge, adicionar testes de autorização de rota e verificar sessão→User.id.
- **#220:** port seletivo da decisão Teacher Authority de #110. Os quatro checks atuais passaram. A revisão final deve confirmar que o filtro JSON `equals` é aceito pelo Prisma/DB no head exato e decidir role global versus vínculo do professor com o learner.


- **#222:** 6 commits ahead, 0 behind, 5 arquivos. Head `b23794db...`; GitHub informa mergeable=true; Preview Comments passou e Student Dashboard Contract + dois witnesses estavam queued. Portou seletivamente a proteção da #176: bloqueia API manual comum, retry e server action com o freeze atual; o inbox informa pausa e oculta Process. O self-test foi atualizado para exigir freeze. A exceção one-shot da #193 não foi incluída; se autorizada futuramente, deverá ser endpoint distinto com emissão/revogação auditável de token. Recomendação: candidata importante de segurança; manter Draft até os checks exatos passarem e revisar se a mensagem do freeze corresponde ao comportamento operacional esperado.
- **#218:** foi acrescentado ao Student Dashboard Contract um conjunto de assertions estruturais para todas as rotas protegidas e para o fail-closed do resolver. Isso não substitui testes dinâmicos com sessões/contas reais; os checks reexecutam no head `4ecb8a50...`.
- **#175:** o PNG foi aberto e inspecionado: é legível, com cadeia pedagógica, separação entre evidência/interpretação/autoridade/memória e aviso de E2E pendente. O HTML passou a referenciar o logo por caminho relativo ao repositório. O head atual está 3 ahead/177 behind; não mesclar até CI concluir. O conteúdo é conceitual e deve permanecer subordinado aos ADRs/contratos da main.

### 11.14 PRs de documentação e evidência operacional

- **#194 — Neon Production reconciliation:** documento datado e read-only, tecnicamente útil. Registra 20 migrations no ledger, 16 hashes comprovados, quatro fontes ausentes, quatro tabelas de autoridade e drift Prisma/Neon. #219 recupera a migration `20260912031500_add_intelligence_authority_firewall` e a representa com modelos `@@ignore`; isso resolve parte da recuperação documental, não os outros três arquivos nem o drift `transcripts.pipelineRunId`/nullability. Recomendação: integrar o registro datado após revisão dos identificadores e atualizar o status para refletir #219; não mesclar como se a reconciliação estivesse concluída.
- **#198 — return point:** o documento usa baseline de 21/12 e SHA antigo, com afirmações de runtime/Production que foram explicitamente delimitadas no inventário atual. PR tem 2 ahead/20 behind e mergeable=false. Não mergear branch; preservar como fonte histórica e portar apenas fatos ainda válidos.
- **#199 — TODO/handoff:** texto de 25/09 e instruções para PRs/estados já superados. A correção sobre webhook/cron é útil como nota histórica de caminho de código, mas não prova execução automática. PR tem 1 ahead/20 behind. Não mergear o handoff inteiro; manter histórico e preservar a distinção code-path ≠ runtime.
- **#221 — inventário atual:** 33 commits ahead/0 behind, três arquivos de documentação, checks Student Dashboard Contract, Coordination Runtime Witness e Golden Runtime Witness PASS. Continua Draft enquanto a reconciliação de todos os grupos e branches sem PR não estiver fechada; é a fonte de consolidação, não uma PR de runtime.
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


## 11.15 — Recuperação da PR #42 e status atualizado (23/12/2026)

Seis arquivos originais da PR #42 que retornavam NOT_FOUND na main foram recuperados, sem reescrita, no branch #221. Os blobs de origem, commits de recuperação e matriz dos 17 blocos/15 critérios estão em PRIME_PR42_REQUIREMENT_RECONCILIATION_2026-12-23.md. O contrato atual da main (seções 0–18) preserva grande parte da arquitetura, mas a matriz distingue contrato, implementação, teste sintético e runtime. Não declara a arquitetura plenamente implementada.

A recuperação não altera main, Production ou dados de alunos. As alterações antigas de UI e snapshots individuais da #42 não foram transplantados. A PR #42 permanece como proveniência; a matriz individualiza lacunas de implementação, incluindo #30 e #46.

### Estado dos heads atuais

| PR | Head | Último estado de checks lido | Decisão |
|---:|---|---|---|
| #217 | 1dfd8c93d6569fe01ff788602e76aa480ab1be60 | Dashboard, Golden e Coordination em execução | aguardar este head e revisar portabilidade |
| #218 | 4ecb8a50da430441381c81abd5250b27c8f49397 | 3 workflows SUCCESS; Dependency Audit FAILURE | manter Draft; faltam testes dinâmicos de acesso e corrigir audit |
| #219 | 89a6cf29eda1d3fa34521641f6ba871dc93f2ad5 | Dashboard/Bus/Golden/Coordination SUCCESS; Dependency Audit FAILURE | manter Draft; restauração read-only, sem migration |
| #220 | c07fb887393ab12aaa6cdaa9e6a5fd8d8247b8ec | Coordination SUCCESS; Dashboard e Golden em execução | aguardar exact-head CI e revisar serviço transacional |
| #221 | e2c782ab3b623bc4f7dbb2e30812681d875de8fa | novos checks iniciados após recuperação | manter Draft; continuar reconciliação semântica |
| #222 | b23794dbfa2b70600fab22cea01004470150663e | Dashboard, Golden e Coordination SUCCESS | correção importante do freeze; ainda requer review |

#193 continua separada: não há ciclo completo demonstrado de emissão, expiração, revogação e consumo autorizado do token. #222 não autoriza a exceção one-shot.

### Contagem corrigida

A API do GitHub retorna 144 PRs: 129 autorais (71 merged, 27 abertas, 31 fechadas sem merge) e 15 Dependabot abertas/não merged. Portanto, são 58 PRs autorais não mergeadas e 73 PRs não mergeadas incluindo Dependabot. Esses registros não correspondem a entregas independentes.


---

## 2026-12-23 — INVENTÁRIO INTEGRAL DE OMISSÕES: ESCOPO, ESTADO E REGRA DE CONTINUIDADE

**Diretriz do proprietário:** não avançar para descobertas novas nem para funcionalidades novas enquanto o trabalho histórico já identificado não estiver integralmente inventariado, reconciliado e resolvido. A PR #42 é apenas uma das fontes; não representa o universo da omissão.

### Contagem viva do repositório (GitHub, 23/12/2026)

- 146 PRs no repositório: 131 autorais + 15 Dependabot.
- PRs autorais: 71 merged, 29 abertas e 31 fechadas sem merge.
- PRs não mergeadas: 60 autorais + 15 Dependabot = 75 registros.
- As 75 PRs não equivalem a 75 entregas independentes: existem duplicatas, sucessoras, branches obsoletas, ports seletivos e trabalho já presente na main.
- Esta contagem inclui as novas PRs #223 e #224. O inventário quantitativo anterior de 144 PRs / 129 autorais / 27 abertas foi supersedido.
- A lista integral de PRs foi paginada na API do GitHub (146 registros, páginas 1 e 2). As 33 branches órfãs sem PR autoral, já listadas na seção 5 deste inventário, ainda precisam de read-back atualizado; não declarar essa contagem como atualizada em 23/12.

### Frentes históricas que entram no inventário de omissão

1. **Portfolio vNext / Awareness / memória longitudinal:** #42; contrato unificado, Lesson Archive + Cumulative Learning Memory, separação Projection ≠ Communication, NOW/RECENT/MEMORY, evidências históricas e artefatos de Gustavo, Eduarda e Louise. Parte documental foi recuperada em #221/#223; falta reconciliação de requisito→implementação→teste→runtime.
2. **Guardrails pedagógicos:** #46; autoridade formal para CEFR, self-correction longitudinal e ObservationDebt. Código/self-test recuperados na #223; persistência e integração ao shared runner ainda não comprovadas.
3. **Extração pedagógica não-lossy:** #30; campos de learner production, successful production, errors/instability, support/scaffolding, uptake, corrections, boundaries e next verification; ausência de mudança canônica não pode apagar informação pedagógica. Contrato/prompt recuperados na #223 e ampliação/testes em #224; há sobreposição direta entre as duas PRs e não se deve contar como duas entregas.
4. **Corpus e proveniência Cláudio:** #49/#52; inventário de fontes, replay, auditoria de pasta compartilhada, registro histórico e projeção candidata. Artefatos recuperados na #223; PENDING_TEACHER_AUTHORITY permanece e nenhum estado canônico é autorizado.
5. **Candidate / Review / Publication Firewall:** #18/#19; captura Meet/Gemini isolada, CandidateRecord, revisão append-only, autoridade docente e firewall de publicação. A migration histórica foi aplicada em Production; quatro tabelas antigas e candidato Preview foram observados. Falta reconciliar lifecycle e schema atuais sem reviver a stack obsoleta.
6. **G6 / identidade / autorização:** #35/#36/#37 e sucessoras; relação conta→aluno, vínculo docente/responsável, isolamento A→A/A→B, preflight e prova de runtime. #217/#218 fazem parte da sequência atual, mas CI estrutural não equivale a E2E autenticado.
7. **Governança e constituição da jornada:** #39/#40; canon de governança, master auditor, contextualização da aprendizagem, finalidade da tarefa, linguagem como meio de expressão e versões de Class Report/Portfolio/Dashboard. Requer matriz de adoção e gaps de runtime/renderização.
8. **Auditoria de evidência piloto:** #20 e documentos associados; claims, fontes primárias, limites e proveniência. Preservar como evidência histórica; não promover resumo/claim sem fonte.
9. **Learning Machine / runner / retry / coordenação:** #59, #61/#64/#67/#68, #87/#89/#91/#93, #104/#105, #108–#111 e #206. Distinguir código integrado, sucessões, witnesses sintéticos, triggers conectados e execução real; preservar o shared runner existente, sem reconstrução.
10. **Issue #58 / encerramento operacional:** #108–#111 e Issue #58; retry, autoridade, isolamento, provider resilience, CI, closure ledger e gates A/B/C. As branches antigas não devem ser mescladas em bloco; #220 já porta parte de Teacher Authority.
11. **Autorização one-shot do witness manual:** #193; ciclo completo de emissão, validade, consumo, revogação e auditoria ainda incompleto. Não aplicar migration nem provisionar token.
12. **Neon / Prisma / migrations:** #194/#219 e fontes históricas; 20/20 migrations finalizadas no ledger, apenas 16/20 hashes historicamente comprovados; quatro arquivos-fonte/hash pendentes, quatro tabelas de autoridade fora do schema Prisma principal no snapshot anterior, `transcripts.pipelineRunId` e duas diferenças de nulabilidade. Revalidar estado atual antes de qualquer alteração.
13. **Privacidade / retenção:** #100/#107/#196; inventário limitado, política, TTL, retenção, exclusão/anonymização e áudio. Proposta não é política aprovada nem execução.
14. **Firebase / snapshots / freeze / disponibilidade:** #169/#170/#176/#178/#197; remover dependências de runtime histórico, distinguir dados Neon atuais de snapshots e preservar freeze/proveniência. Comparar sucessoras sem mesclar branches amplas.
15. **Segurança e dependências:** #168/#177/#195 e 15 PRs Dependabot abertas; classificar por dependência, severidade, sobreposição e compatibilidade. Não tratar PR aberta como vulnerabilidade resolvida.
16. **Produto, dashboard e jornadas:** #1, #53–#57, #60/#62/#63/#74–#86, #95–#97 e #175; transcript draft, UI, journeys, family editions, missão, navegação e comunicação. Separar requisitos já incorporados de deltas ainda exclusivos.
17. **Governança documental e anti-retrabalho:** D0–D3, T1–T3, Issue #112, Closure Ledger, índice e ponto único; D2/D3 continuam incompletos, quatro migrations seguem bloqueadas e o witness real não está provado.
18. **Branches órfãs sem PR autoral:** 33 identificadas no inventário anterior, incluindo branches de auditoria/corpus, teacher-review UI/API, dossiês, handoffs incompletos, analytics, candidate de Eduarda, Railway e reconexão. Cada branch deve ser classificada por delta exclusivo e destino; aliases com zero commits ahead não são trabalho novo.

### Recuperação já executada nesta sessão — 23/12

- PR #223, branch `restore/pedagogical-guardrails-2026-12-23`, head `4ce0c0a3c737ad344e212253fb3721750dc04401`: recuperação seletiva de código/self-test #46, contrato/prompt #30, seis documentos históricos #42 e cinco artefatos de corpus/proveniência #52. PR Draft, não merged; CI ainda não foi confirmado como concluído. ObservationDebt persistente/shared-runner permanece pendente.
- PR #224, branch `repair/non-lossy-pedagogical-extraction-2026-12-23`, head `b8db933bf9f869b9da58e788573973521485ca40`: amplia contrato/prompt #30 e acrescenta assertions ao Teacher Intelligence self-test. Draft, não merged; CI exato ainda pendente. Sobrepõe `lib/pipeline/contracts.ts` e `lib/pipeline/prompts.ts` da #223; consolidar em uma única linha antes de qualquer merge.
- PR #221 já contém inventário anterior de PRs/branches, matriz de requisitos #42, registro D0–D3/T1–T3 e arquivos históricos. Seu inventário quantitativo anterior foi atualizado aqui; sua reconciliação semântica ainda não está concluída.
- Nenhuma destas PRs foi mergeada nesta sessão. Nenhuma alteração foi feita em main, Production, Neon, dados de alunos ou freeze.

### Roadmap e cronograma de execução (estimativas de planejamento, não promessas de data)

| Fase | Escopo de saída | Estimativa de esforço | Critério de passagem |
|---|---|---:|---|
| 0 — Congelar o inventário | Fechar contagem PR/branches/commits; reconciliar as 75 PRs não mergeadas, 33 branches órfãs e os artefatos documentais sem criar backlog paralelo | 1–2 dias | Cada registro classificado e ligado a requisitos/deltas; duplicatas e sucessoras identificadas |
| 1 — Requisitos históricos | Matriz completa #42/#46/#30/#49/#52/#18/#19/#20/#35–#40; requisito→main→teste→runtime | 2–4 dias | Nenhum requisito sem estado, fonte e destino |
| 2 — Recuperação de implementação | Consolidar #223/#224; ObservationDebt/runner; candidate-review; G6; governança/narrativa; ports seletivos | 3–7 dias | PRs focadas, testes de domínio e sem atalhos candidate→canonical |
| 3 — Infra/schema e segurança | Quatro migrations/hashes; drift Prisma/Neon; lifecycle #193; privacidade/retenção; Firebase/snapshots; dependências | 3–6 dias | Diff aditivo revisável, checksums e schema explicados; nenhuma escrita Production não autorizada |
| 4 — Regressão e encerramento | Reconciliar #108–#111/Issue #58, CI exact-SHA, isolamento autenticado, Teacher Authority e gates | 2–5 dias | Testes reproduzíveis e cada gate A/B/C com prova própria |
| 5 — Witness real controlado | Uma execução ponta a ponta autorizada, sem descongelar automação global; read-back de fonte até Portfolio/Dashboard | 1–3 dias após bloqueios | Trace real persistido, identidade e autoridade humana comprovadas |
| 6 — Fechamento e handoff | Atualizar ponto único, handoff, register, Closure Ledger, Issue #112 e matriz de evidências; fechar/superar PRs/branches | 1–2 dias | Read-back dos documentos e nenhuma divergência de status |

**Estimativa agregada inicial:** 13–29 dias úteis de trabalho efetivo, com dependências externas e gates de autorização podendo ampliar o calendário. A estimativa só pode ser refinada depois da Fase 0 e da matriz da Fase 1. Não há promessa de data final antes de medir o delta real.

### Regra de parada e prioridade

A sequência acima é uma fila de recuperação, não autorização para novas funcionalidades. A Fase 0 e a Fase 1 têm prioridade exclusiva até o inventário fechar. Não abrir frentes novas, não reprocessar alunos, não aplicar migrations, não fazer merge/deploy/Production writes e não remover `PIPELINE_AUTOMATION_FROZEN=true` sem autorização explícita. O trabalho só conta como recuperado quando o estado correspondente for comprovado; documentação, branch, CI sintético e PR aberta não equivalem a runtime concluído.


## 11.16 — Consolidação da recuperação pedagógica e revisão de contagem (23/12/2026)

A recuperação inicialmente separada em branches #224–#226 foi confrontada com a PR #223, criada por outro fluxo e abrangendo #30/#42/#46/#52. Para não deixar código concorrente nos mesmos arquivos, os deltas mais restritivos foram portados para o branch da #223:

- G2 canonicalization: CEFR baseline inicial e transições futuras exigem fonte formal_assessment vinculada, autorização pedagógica, update explícito do perfil e teacher decision aprovado.
- ObservationDebt: NOT_OCCURRED permanece NOT_TESTED/OPEN; AMBIGUOUS permanece unresolved/OPEN; source-quality failure sem evidenceRefs não pode fechar a dívida; uma reconciliação exata por dívida no início da aula.
- Self-correction: resumo event-only com learner-initiated, tipo, lição, condição, support context e evidenceId; sem buildSelfCorrectionStageAssessment e sem conversão de contagem em stage/proficiency.
- Pipeline prompt: extraction, Class Report e coaching preservam conteúdo pedagógico source-grounded sem promover candidato; fala de professor ou speaker incerto não é atribuída ao aluno.
- Student Dashboard Contract workflow: inclui gates explícitos de Teacher Intelligence/non-lossy extraction, G2 e Learning Narrative/pedagogical guardrails.

**PR #223** está OPEN/DRAFT no head `c23362016f64257defe1193e1420991d377a9e90`, 27 commits, 23 arquivos, +2778/-12. Student Dashboard Contract, Golden Runtime Witness, Coordination Runtime Witness estão em execução; Read-only production dependency audit está queued no último read-back. Nenhuma integração em main ou Production ocorreu.

**PRs #224–#226** permanecem abertas como branches de trabalho focalizadas até a validação final da #223. O conteúdo está incorporado na linha #223; não devem ser integradas em paralelo se a #223 passar e for aceita. Seus checks no último SHA focal: #224 3/3 SUCCESS; #225 3/3 SUCCESS; #226 Student Dashboard/Golden/Coordination SUCCESS, dependency audit FAILURE.

### Contagem atualizada após abertura das PRs #223–#226

A consulta paginada atual do GitHub retorna 148 PRs: 133 autorais (71 merged, 31 abertas, 31 fechadas sem merge) e 15 Dependabot. Portanto, 62 PRs autorais e 77 PRs no total permanecem não merged. O repositório tem 180 branches: 164 não-main/não-Dependabot e 15 Dependabot; 33 branches continuam sem PR autoral correspondente. Esses números contam registros GitHub, não 77 entregas independentes.



---

## 2026-12-23 — CORREÇÃO DO SNAPSHOT E RESULTADO DA EXTRAÇÃO INDEPENDENTE

O snapshot anterior de 146 PRs ficou desatualizado durante a própria auditoria: novas PRs foram abertas (#225 e #226) e a PR #223 recebeu novos commits. A leitura paginada mais recente do GitHub retornou:

- **148 PRs totais**.
- **133 PRs autorais**: 71 merged, 31 abertas e 31 fechadas sem merge.
- **77 PRs não mergeadas no total**, incluindo 62 autorais e 15 Dependabot.
- **180 branches remotas**.
- **33 branches sem correspondência exata com o campo head.ref de qualquer PR**. Isto confirma a contagem anterior de 33, mas a composição nominal foi atualizada no novo relatório.

Os registros detalhados foram criados nesta branch:
- `PRIME_UNMERGED_PR_AUDIT_2026-12-23.md`
- `PRIME_UNMERGED_PR_INDEX_2026-12-23.csv` (77 PRs)
- `PRIME_ORPHAN_BRANCH_AUDIT_2026-12-23.md` (33 branches)
- `PRIME_RECONCILIATION_MATRIX_SPEC_2026-12-23.md`

**Importante:** o CSV é um índice verificável de 77 PRs com metadados oficiais, não uma auditoria semântica concluída. Os campos de conteúdo, sucessora, commits exclusivos, presença na main, testes e destino permanecem pendentes até a leitura dos diffs e comparações. Não contar 77 PRs como 77 entregas perdidas.

### Sobreposição objetiva identificada: PRs #223–#226

A leitura dos endpoints de arquivos/diffs mostrou:
- #223 contém, além da recuperação documental/corpus e extração pedagógica, mudanças de guardrail CEFR em `lib/canonical-learning-record-contract.ts`, `lib/canonicalization.ts` e `scripts/canonicalization-g2-self-test.mjs`. A #225 contém as mesmas quatro áreas/alterações como PR separada. Classificação inicial: **sobreposição de implementação; #225 parece subconjunto da #223**, pendente de comparação integral de commits e conteúdo.
- #223 contém `lib/narrative/observation-debt.ts`, `lib/narrative/self-correction.ts`, workflow, `package.json` e teste de guardrails. A #226 contém novamente esses dois módulos e parte da mesma integração de workflow/package/teste. Classificação inicial: **sobreposição substancial; #226 parece subconjunto da #223**, mas o self-test tem conteúdo diferente e precisa ser reconciliado por assertions.
- #224 contém ampliação separada dos contratos/prompts não-lossy e do self-test Teacher Intelligence. #223 também toca os mesmos arquivos `lib/pipeline/contracts.ts`, `lib/pipeline/prompts.ts` e `scripts/teacher-intelligence-self-test.mjs`. A #224 não deve ser descartada: seu delta exclusivo precisa ser preservado e consolidado.
- Nenhuma dessas quatro PRs foi mesclada. Não fechar ou mesclar automaticamente; primeiro consolidar o delta semântico e as assertions sem duplicação.

A extração também confirmou que a #223 atualizada passou a conter alterações que antes estavam descritas como frentes separadas. Portanto, o registro anterior que tratava #223/#224 como as únicas linhas de recuperação estava incompleto: #225/#226 agora precisam constar do grafo de sucessoras/duplicatas.

### Correção de prioridade

A Fase 0 permanece aberta. O próximo trabalho deve completar a auditoria de conteúdo das 77 PRs e comparar as 33 branches sem PR correspondente com main e entre si. Só depois a matriz de requisitos poderá receber estado final. A Fase 1 não pode ser considerada concluída com base apenas no inventário de metadados.


## 2026-12-23 — execução da matriz e manifesto das PRs

A auditoria independente executou leitura read-only dos manifestos de arquivos das **77 PRs não mergeadas (77/77)**, incluindo 62 PRs autorais e 15 Dependabot. Isso significa que os caminhos alterados e estatísticas por arquivo foram consultados para todas as 77; **não** significa que os 77 diffs foram semanticamente reconciliados ou que os commits exclusivos foram comparados à main.

Arquivos de trabalho adicionados:
- `PRIME_UNMERGED_PR_FILE_MANIFEST_COVERAGE_2026-12-23.md`: cobertura dos 77 manifestos e agrupamento por domínio.
- `PRIME_RECONCILIATION_MATRIX_SEED_2026-12-23.csv`: primeira matriz por requisito, explicitamente parcial.
- `PRIME_223_226_CONSOLIDATION_2026-12-23.md`: sobreposição e plano de consolidação.
- `PRIME_UNMERGED_PR_AUDIT_2026-12-23.md` e `PRIME_UNMERGED_PR_INDEX_2026-12-23.csv`: índice das 77 PRs.
- `PRIME_ORPHAN_BRANCH_AUDIT_2026-12-23.md`: nomes/SHAs das 33 branches sem PR head correspondente.

Snapshot corrigido: 148 PRs totais; 133 autorais (71 merged, 31 abertas, 31 fechadas sem merge); 77 não mergeadas no total; 180 branches remotas; 33 branches sem PR head correspondente.

A Fase 0 ainda não está fechada: falta ler e comparar semanticamente todos os patches, mapear commits exclusivos/ancestry/sucessoras, comparar as 33 branches órfãs com main e entre si, e ampliar a matriz para cada requisito independente. A Fase 1 ainda não está fechada: main/test/runtime não estão mapeados para todos os requisitos.

Sobre #223–#226: #223 tem sobreposição de conteúdo com #224, #225 e #226; #225 repete o guardrail CEFR da #223; #226 repete módulos de ObservationDebt/self-correction e parte dos gates; #224 contém delta não-lossy que precisa ser preservado. Não mesclar nem fechar antes da consolidação e checks no SHA final.


## 11.17 — Resultado de validação da linha única de recuperação (23/12/2026)

### PR #223 — SHA exato

- PR: #223 — OPEN / DRAFT / mergeable; 30 commits, 26 arquivos, +2.867/-18 em relação à main.
- Head validado: `4d449527dcde60c202b3da8b90977a30956fb12c`.
- GitHub Actions: **4/4 SUCCESS** no mesmo SHA:
  - Student Dashboard Contract — run [51248744699](https://github.com/alexmelloenglish-gif/prime-hub-portal/actions/runs/51248744699). TypeScript, Teacher Intelligence/non-lossy extraction, Student Dashboard v1.0, canonical strict, G2, G6, shared Machine, Learning Narrative/guardrails e Next build passaram.
  - Golden Runtime Witness — run [51248744701](https://github.com/alexmelloenglish-gif/prime-hub-portal/actions/runs/51248744701). PostgreSQL descartável, migrações isoladas, Golden witness, redaction e retry-state witness passaram.
  - Coordination Runtime Witness — run [51248744835](https://github.com/alexmelloenglish-gif/prime-hub-portal/actions/runs/51248744835). Isolated schema, receiver HTTPS efêmero e witness de coordination/wake/ACK passaram.
  - Dependency Audit Report — run [51248744713](https://github.com/alexmelloenglish-gif/prime-hub-portal/actions/runs/51248744713). Detector corrigido; a execução de auditoria e upload do report passaram.
- O detector de dependências agora compara apenas seções de dependências do package.json e o package-lock. Alterar scripts/package commands não é classificado como versão/árvore de dependências; alterações reais de dependências e lockfile continuam sujeitas ao gate high/critical.
- O audit não foi desativado: o log completo da instalação ainda mostra baseline de 38 findings (15 high, 2 critical, 20 moderate, 1 low). A correção da classificação não corrige esses advisories. Remediação real de dependências continua aberta como lane separada.

### Vercel / Preview

- O status Vercel do SHA exato `4d449527dcde60c202b3da8b90977a30956fb12c` é **FAILURE — rate limited**, erro `api-deployments-free-per-day` (mais de 100 deployments no período diário).
- O bot Vercel registrou outro deployment READY para um SHA anterior da branch (`c7a189...`), não para `4d449...`. Não reutilizar esse READY como prova do head atual.
- Preview do SHA atual: **NOT VERIFIED**. O connector de Vercel retornou 403 por falta de autorização ao escopo da team; a solicitação de autorização não encontrou o team. Nenhum deployment alternativo foi criado.

### Decisão de integração

- #223 é a única linha de integração para os deltas de #30/#42/#46/#52.
- #224, #225 e #226 preservam as correções em branches focadas; seus deltas já foram portados para #223. Não mesclar em paralelo. Após review/integração formal de #223, fechar as três como SUPERSEDED com referência explícita a #223.
- #223 permanece Draft: os quatro workflows GitHub passaram, mas o Preview exato não está verificado e falta revisão humana. Não fazer merge em lote nem liberar Production com base em CI sintético.
- A PR #221 permanece documentação/inventário; não substitui a linha de código #223. Ela contém a matriz de 17 blocos e 15 critérios Golden-Witness da #42, os 62 itens autorais não merged e a separação de 15 PRs Dependabot.

### Snapshot quantitativo

- PRs: 148 total; 133 autorais (71 merged, 31 abertas, 31 fechadas sem merge) e 15 Dependabot abertas.
- PRs não merged: 62 autorais + 15 Dependabot = 77.
- Branches: 180 total; 164 não-main/não-Dependabot, 15 Dependabot; 33 sem PR autoral correspondente.


## 2026-12-23 — atualização específica PR #42 após read-back

- A matriz `docs/architecture/PR42_RECOVERY_MATRIX_2026-12-23.md` foi adicionada à branch documental #221 e corrige o destino dos seis documentos: eles estão arquivados na branch #223, não na main.
- PR #223 head `1aa37e682c89df677125242aa4bbc49f16cfad61`: os seis documentos #42 estão em `docs/architecture/provenance/pr-42-2026-09-20/` e subdiretório `machine-results/`; os blobs copiados são idênticos às fontes; o README declara status fechado/sem merge da PR histórica e limites de evidência.
- PR #227 head `189c35c98be1423d2dd0cd8f5eef836411246c22`: primeira correção funcional separada. Layout learner data-driven; rota familiar usa resolver de acesso e falha fechada; teste cobre regressão de hardcoding e replay determinístico da reconciliação de projeção.
- O primeiro head #227 teve falha TypeScript por prop familiar ausente e falha no gate de dependências porque o manifesto foi alterado apenas para wiring de teste, revelando baseline de 15 high / 2 critical / 20 moderate / 1 low. A prop foi restaurada; package.json foi revertido ao conteúdo da main; novo teste foi conectado ao workflow. Head `189c35c98be1423d2dd0cd8f5eef836411246c22`: três checks GitHub PASS (Student Dashboard Contract, Golden Runtime Witness, Coordination Runtime Witness); status Vercel FAILURE por rate limit. Preview exato continua não verificado.
- #223 e #227 continuam OPEN / DRAFT / UNMERGED. Nenhuma alteração na main, Production, Neon, schema, migrations, dados de aluno ou freeze. Não inferir runtime proof a partir dos testes puros ou de CI ainda pendente.


## 2026-12-23 — retomada executada: correção de estado e próximo ciclo F0/F1

Esta nota prevalece sobre qualquer snapshot anterior conflitante nos cinco documentos de continuidade.

### Estado confirmado nesta retomada
- Inventário GitHub de referência consultado anteriormente nesta mesma auditoria: 148 PRs totais; 133 autorais (71 merged, 31 abertas, 31 fechadas sem merge) e 15 Dependabot; 77 PRs não mergeadas no total. 180 branches remotas; 33 sem correspondência exata com `head.ref` de PR. Os 77 manifestos de arquivos foram consultados, mas isso não equivale à leitura semântica dos 77 patches.
- PR #223: head validado `4d449527dcde60c202b3da8b90977a30956fb12c`; quatro workflows GitHub no SHA exato concluídos com SUCCESS (Student Dashboard Contract, Golden Runtime Witness, Coordination Runtime Witness e Dependency Audit Report). O relatório de auditoria ainda registra baseline de 38 findings (15 high, 2 critical, 20 moderate, 1 low); sucesso do workflow não significa remediação. Preview Vercel desse SHA: NOT VERIFIED / rate limited. PR permanece OPEN/DRAFT/UNMERGED.
- PR #227: head `189c35c98be1423d2dd0cd8f5eef836411246c22`; três workflows GitHub no SHA exato concluídos com SUCCESS (Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness). Preview Vercel: NOT VERIFIED / rate limited. PR permanece OPEN/DRAFT/UNMERGED.
- Na rota familiar da #227, a evidência é o resolver existente `getStudentDashboardState(session.user)`, com verificação do `studentId` esperado e falha fechada. Não descrever isso como prova de uma relação canônica formal aluno-conta, nem como certificação completa de autorização de responsável.
- A PR #223 atual avançou além do snapshot antigo de `1aa37e6...` para `4d44952...`. O arquivo de proveniência #42 permanece na branch da #223, não em `main`; o SHA `1aa37e6...` é histórico, não o head atual.
- #224–#226 continuam sobrepostas à #223; #224 contém delta/assertions que precisam ser comparados e preservados. Nenhuma deve ser mergeada ou fechada por inferência.

### Correção obrigatória de leitura
- A nota anterior que indicava como próxima ação “fechar CI” da #227 está superada: os três workflows exatos acima já passaram. O bloqueio remanescente dessa fatia é Preview não verificado por rate limit e revisão humana; não se deve repetir CI como tarefa pendente.
- Qualquer contagem anterior de 146 PRs / 75 não mergeadas está superada pelo snapshot de 148 / 77 descrito acima.
- Qualquer uso da expressão “canonical learner-access resolver” deve ser corrigido para “resolver existente de conta autenticada para perfil, com verificação do studentId”, sem elevar o alcance da evidência.

### Próximas execuções obrigatórias — sem desvio de escopo
1. Fase 0: ler semanticamente cada patch das 77 PRs não mergeadas; comparar commits/ancestry e deltas exclusivos com `main`; registrar sucessoras, duplicatas, ports seletivos, obsoletas e evidência histórica preservada.
2. Fase 0: comparar as 33 branches sem PR head correspondente com `main` e entre si; classificar commits exclusivos, branches vazias/ancestrais, aliases e destino recomendado.
3. Fase 1: expandir a matriz parcial para unidades de requisito atômicas e mapear cada uma para fonte histórica, estado em `main`, teste, evidência runtime e lacuna; não usar presença documental como prova de comportamento.
4. Consolidar #223–#226 por delta semântico e assertions, sem merge. Manter #227 separada como correção funcional ainda sem Preview validado.
5. Atualizar este ponto, Audit Register, Repository Reconciliation, Handoff e Closure Ledger após cada lote material, com commit SHA e read-back efetivo.

### Limites preservados
Nenhum merge, deploy, Production/Neon write, migration, learner data write, ingestion, retry, execução manual, alteração de autorização ou mudança em `PIPELINE_AUTOMATION_FROZEN=true`. CI sintético não equivale a Preview, runtime autenticado ou E2E real. Fase 0 e Fase 1 permanecem ABERTAS.


## 2026-12-23 — F0: primeira comparação semântica #223–#226

A comparação `main...branch` confirmou branches divergentes: #223 43 commits ahead / 167 behind; #224 4/167; #225 6/167; #226 10/167. Os manifestos de arquivos da comparação registraram respectivamente 26, 4, 4 e 5 caminhos alterados.

Read-back por blob SHA confirmou: (a) #223=#225 nos três arquivos de guardrail G2/canonicalization; (b) #223=#226 nos dois módulos ObservationDebt/self-correction; (c) #223=#224 no Teacher Intelligence self-test. Não confirmou igualdade global das PRs: os prompts e contratos #223/#224 têm blobs diferentes; o self-test pedagógico #223/#226 é distinto (195 vs 164 linhas) e integração de workflow/package também difere. Portanto, #225 tem sobreposição exata nos três arquivos testados; #226 tem sobreposição exata nos dois módulos, mas delta de assertions/gates pendente; #224 ainda requer adjudicação semântica dos contratos/prompts. Nenhuma PR foi fechada ou mergeada.

Esta é uma primeira fatia de F0, não auditoria completa das 77 PRs. F0/F1 continuam ABERTAS. A execução seguinte é enumerar assertions exclusivas #226, resolver diferenças de prompt/contract #224 e avançar no restante das PRs e nas 33 branches sem PR correspondente.


## 2026-12-23 — retomada executada: inventário vivo e auditoria individual #217–#230

### Snapshot de PRs revalidado no GitHub
- Consulta is:pr is:unmerged: **81 PRs não mergeadas** — 66 autorais e 15 Dependabot. Consulta is:pr is:merged: **71 merged**. Total verificado por essas duas consultas: **152 PRs**.
- Das 81 não mergeadas, **34 estão abertas** (29 autorais e 5 Dependabot) e **47 fechadas sem merge** (37 autorais e 10 Dependabot). PR fechada sem merge continua na contagem de não mergeadas.
- As contagens anteriores de 148/77 estão superadas. O último inventário completo de branches disponível continua sendo 181 branches/33 sem PR head correspondente; essa contagem não foi renovada nesta rodada e não deve ser apresentada como snapshot contemporâneo.
- main atual confirmado pelo endpoint de comparação: SHA acc5799ad9676ca42fd0fd92477e9b3be1258a94.

### Disposição técnica registrada — #217 a #220 (fechadas sem merge)
- **#217:** não mergear este head. Remoção de conteúdo hardcoded e neutralização da Journey são válidas como deltas seletivos, mas a proposta isolada não resolveu a autorização relacional do responsável. A UI deve ser reconciliada com #227; a rota precisa ser avaliada com a lane de autorização.
- **#218:** não mergear este head antigo. Preservar resolveAuthorizedLearnerRelation e o modelo AccountLearnerRelation; antes de reapresentar, exigir testes dinâmicos de aluno, responsável, conta não relacionada, relação ausente/expirada, fonte indisponível e identidade da sessão. O estado de Cláudio sem relação ativa permanece bloqueado; nenhuma relação deve ser criada nesta auditoria.
- **#219:** não mergear este head. A migration 20260912031500_add_intelligence_authority_firewall tem checksum confirmado em Production e os quatro modelos @@ignore foram representados pelo self-test; o candidate existente continua candidate. O Dependency Audit exact-head falhou com 38 findings (2 critical, 15 high, 20 moderate, 1 low), contra 3 workflows funcionais bem-sucedidos. Preservar migration/modelos para reapresentação sobre main atual após #195 e revisão dos gates; nenhuma escrita/migration foi feita.
- **#220:** não mergear este head. CI estrutural verde não executa recordTeacherAuthorityDecision em Postgres. Falta witness para concorrência, replay, payload/hash alterado, rollback e read-back do evento; falta definir/validar escopo professor→aluno/tarefa, pois a role persistida teacher/admin isolada não comprova atribuição. Preservar serviço/CAS para rework e integração; nenhuma decisão docente foi aplicada.

### Consolidação semântica #223–#226 — revisão de deltas concluída neste recorte
- #223 atual: 1aa37e682c89df677125242aa4bbc49f16cfad61; 4 workflows exact-head SUCCESS. #224 7630199a4f73dfd3c225df75f25997b6aaf1d539: 3/3 SUCCESS. #225 340a8953742b3b996d7a679bce7dea8242f46c6e: 3/3 SUCCESS. #226 17de07fe5c1e24ddc9261813a26f532c68be7635: Student Dashboard, Golden e Coordination SUCCESS; Dependency Audit FAILURE. Nenhuma PR foi mergeada.
- **#224:** não foi encontrado delta funcional/teste exclusivo após a comparação completa do contrato, prompt e self-test. Os campos do contrato são equivalentes; Teacher Intelligence self-test tem blob idêntico; as instruções de extração não-lossy de #224 estão contempladas na #223, cuja política de Class Report e coaching é mais extensa. Classificação: conteúdo subsumido pela #223, sujeito a review; não fechar a PR automaticamente.
- **#225:** blobs idênticos em contrato CEFR, canonicalization e G2 self-test; o gate G2 correspondente está incluído no workflow mais abrangente da #223. Classificação: conteúdo duplicado/subsumido pela #223, sujeito a review; não fechar automaticamente.
- **#226:** módulos ObservationDebt/self-correction têm blobs idênticos; package.json é semanticamente idêntico (diferença apenas de blob/serialização); o self-test da #223 contém três assertions G2 adicionais (lesson accumulation não autoriza nível, lesson replay exige avaliação formal, formal_assessment autorizado pode passar); o workflow #223 também executa gates mais amplos. Classificação: conteúdo subsumido pela #223; persistência no shared runner continua ausente. Não fechar automaticamente.
- Comparação atual contra main: #223 43 ahead/175 behind; #224 4/175; #225 6/175; #226 10/175. #223 continua candidata consolidada, mas 175 commits atrás e Preview exato não verificado. Manter todas em Draft/abertas até rebase/review e decisão explícita.

### #227 e o limite de autorização da Journey
- #227 189c35c98be1423d2dd0cd8f5eef836411246c22: 3/3 workflows GitHub SUCCESS; Preview exato não verificado por rate limit. Layout learner-data-driven e testes de replay/deduplicação são uma fatia válida.
- A rota chama getStudentDashboardState(session.user). Read-back de lib/student-data.ts mostrou que esse resolver parte do e-mail de sessão e usa allowlist/snapshot de repositório e consultas do dashboard; **não** chama resolveAuthorizedLearnerRelation nem valida AccountLearnerRelation.relationType, validade ou fonte. Portanto, #227 não prova autorização relacional formal de responsável. #218 fechado sem merge contém o resolver relacional, mas precisa ser reapresentado com os testes dinâmicos pendentes.

### #228–#230: sucessoras recentes
- **#228** 8d2bcfe3a650c01face470411776d7bbb1efffed: auditoria documental #169 e seleção de #197 como sucessora funcional mais estreita; 3 workflows exatos SUCCESS. Base 03fdf290..., 102 commits atrás da main atual; não mergear stale branch. A tentativa SQL do checkpoint #228 retornou 401; nenhuma SQL foi executada.
- **#229** 6f7ba2c6f553c3a9ceba991a964b34db8af981c3: 13 commits ahead/45 behind da main atual. O guard de banco witness foi testado localmente com URLs sintéticas; workflow configura o PostgreSQL service exato prime_runtime_witness@localhost:5432 e invoca o guard antes de Prisma/migrations descartáveis. Não foi encontrado workflow run associado ao SHA exato nesta consulta; CI integrado permanece NÃO VERIFICADO. A matriz #42 continua indicando RT-02/03/04/05/06/08/09/10 e outros cenários sem prova.
- **#230** 3105b341688821e014526b21be19afeb7708aa43: branch nova baseada exatamente na main acc5799..., 15 commits ahead/0 behind, 12 caminhos alterados. Reaplica a remoção de Firebase Admin/Firestore do runtime do dashboard identificada em #197; remove lib/firebase-admin.ts, deixa a rota diagnóstica em HTTP 410, acrescenta status current/historical/unavailable e self-test, preservando firebase-admin e scripts/upsert-student-firestore.mjs para manutenção. No último read-back, Coordination Runtime Witness SUCCESS; Student Dashboard Contract e Golden Runtime Witness IN_PROGRESS. Preview não comprovado. PR permanece Draft; não mergear enquanto CI exato não terminar e o comportamento de disponibilidade não for revisto.

### PR #221 — limitação da própria linha documental
- #221 continua OPEN/DRAFT/UNMERGED, head fa60dc10347761859420cf777cef54cb5e02a1b9, base antiga 5a2626109c615cb6e5679024e587552345e2662a. Compare com main atual: diverged, 175 ahead/175 behind, merge base 5a262.... Não integrar esta branch como está; rebase/port documental revisável é necessário. A atualização do índice e das notas preserva o registro histórico, não equivale a incorporação na main.

### Limites e próxima ordem de execução
Nenhum merge, deploy, Production/Neon write, migration, alteração de learner data, retry, ingestão, Teacher Authority ou mudança de PIPELINE_AUTOMATION_FROZEN=true. Próxima ordem: receber/verificar CI exact-head #229 e #230; revalidar #230 diff de status de dados; preparar rebase documental de #221 para main sem copiar arquivos obsoletos; continuar os patches individuais restantes e as branches sem PR correspondente. Fase 0 e Fase 1 permanecem ABERTAS.


## 2026-12-23 — read-back final desta rodada: #230 CI e estado real da PR #221

- PR #230, SHA exato 3105b341688821e014526b21be19afeb7708aa43: **3/3 workflows GitHub Actions SUCCESS** — Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness. Isto fecha a validação GitHub desta fatia; não prova Preview nem Production.
- A tentativa de verificar deployment/Preview #230 via Vercel não foi autorizada pelo escopo da equipe prime-digital-hun-dasboard (403). Portanto Preview permanece **NÃO VERIFICADO**; não houve criação de deployment, reautorização ou alteração de projeto.
- PR #229 SHA 6f7ba2c6f553c3a9ceba991a964b34db8af981c3: nenhuma workflow run foi retornada na consulta exact-head mais recente; CI integrado continua NÃO VERIFICADO. O guard isolado permanece PASS.
- Após as atualizações documentais, a própria PR #221 avançou para um head posterior a eb82fff779f15084f1695d18980154f026487e88. O compare mais recente ainda precisa ser renovado após este novo commit. O último compare verificado foi diverged, 200 commits ahead / 175 behind, merge base 5a2626109c615cb6e5679024e587552345e2662a. Não mergear esta branch como está; manter o registro de auditoria e exigir port/rebase documental controlado.
- Contagem viva permanece 152 totais: 71 merged + 81 não mergeadas (66 autorais + 15 Dependabot), 34 abertas e 47 fechadas sem merge.
- Nenhum merge, deployment, Production/Neon write, migration, learner-data mutation, retry, ingestion, Teacher Authority action ou unfreeze ocorreu. Fase 0 e Fase 1 continuam abertas.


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
- #221 permanece OPEN/DRAFT como workspace documental; head 2f68c9612cf99bbf1c0194336fb2a75a543a3cec, branch altamente divergente, mergeable=false, mergeable=false. Não integrar como monólito; portar/rebasear documentação em PR limpa.
- #222 permanece OPEN/DRAFT como candidata de segurança para freeze; precisa teste de rota 503/redirect e zero side effects, rebase, Preview e review.
- #223 permanece OPEN/DRAFT como candidata única de recuperação #30/#42/#46/#52, mas não mergeável no head atual: source/date/attendance Cláudio não comprovados, replay não executado, CEFR textual A1 vs A1-progressing mismatch, G2 sem runtime witness, teacher scope não definido, ObservationDebt aceita evidenceRefs blank e partial sem successor, prompt non-lossy sem fixture runtime.
- #224 fechada sem merge: Prompt2 AI Draft útil, mas não implementa novo teacher-review gate e self-test não cobre a mudança; portar seletivamente para #223 com filtro published-only.
- #225 fechada como duplicata: canonicalization/contract/G2 test blobs iguais à #223; workflow remove três gates da #223; bug de CEFR literal permanece.
- #226 fechada como duplicata: helpers ObservationDebt/self-correction iguais à #223; TESTED_PARTIAL sem successor e evidenceRefs blank não são bloqueados.
- Nenhuma migration, canonicalização, replay, Teacher Authority, ingestão, retry, Production/Neon write, learner-data mutation, deploy ou unfreeze ocorreu.

