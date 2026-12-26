# PRIME — Checklist individual das 81 PRs não mergeadas

Snapshot-base do índice oficial em 2026-12-23: 77 PRs (62 autorais + 15 Dependabot). O refresh posterior incorporou #227–#229 (80 PRs) e, em seguida, a #230, elevando o inventário vivo a 81 PRs não mergeadas (66 autorais + 15 Dependabot). Consulta GitHub de 23/12/2026: 34 abertas e 47 fechadas sem merge. O caminho mantém o identificador histórico do snapshot de 77; conteúdo e contagens refletem 81. Fechada sem merge não significa conteúdo descartado: deltas úteis permanecem rastreáveis. “Analisada” só é final após diff, main, sucessoras, testes e evidências.

## Critérios por PR
- [ ] Objetivo e histórico examinados
- [ ] Diff/arquivos/commits examinados
- [ ] Main atual e sucessoras comparadas
- [ ] Testes e evidências examinados
- [ ] Necessidade e destino justificados

## Lista nominal

| PR | Estado GitHub | Título | Estado da análise | Avaliação inicial / próximo passo |
|---:|---|---|---|---|
| #1 | closed | fix: preserve transcript drafts through class report | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #18 | closed | NEW INTELLIGENCE: Candidate Record + Review Transition + publication firewall | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #19 | closed | NEW INTELLIGENCE: isolated Meet/Gemini capture to CandidateRecord | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #20 | closed | docs: partial pilot evidence audit — not Diego/Eduarda proof source | REVIEWED_FINAL_DISPOSITION | FINAL_SELECTIVE_PRESERVE |
| #30 | closed | fix(pipeline): make rigorous pedagogical extraction the default path | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #35 | closed | Phase 3: Young Learner access — Gustavo/Carol + Eduarda/Michelle | REVIEWED_FINAL_DISPOSITION | FINAL_PARTIAL_ABSORPTION |
| #36 | closed | G6: close Dashboard consumer authority after studentId resolution | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #37 | closed | Phase 7: G6 runtime proof instrumentation | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #39 | closed | Governance: establish PRIME system control layer and master auditor | REVIEWED_FINAL_DISPOSITION | FINAL_ALREADY_COVERED |
| #40 | closed | docs: constitutional learning journey and contextual narrative contracts | REVIEWED_FINAL_DISPOSITION | FINAL_SELECTIVE_PRESERVE |
| #42 | closed | Architecture: Unified Lesson & Portfolio vNext + Awareness Layer | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_HISTORICAL_BRANCH_SELECTIVE_PRESERVATION_OPEN_FOLLOWUPS |
| #46 | closed | feat: enforce CEFR, self-correction and ObservationDebt guardrails | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #49 | closed | vNext: inventory and reprocess Cláudio primary sources | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #52 | closed | Cláudio vNext: clean recovery on current main | REVIEWED_FINAL_DISPOSITION | FINAL_NO_SEPARATE_MERGE |
| #53 | closed | Hotfix: keep Ítalo Next Step in mission workspace | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #55 | closed | Cláudio: standalone Learning Journey Plan B | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #59 | closed | P0: shared Learning Machine runner + durable run history | REVIEWED_FINAL_DISPOSITION | FINAL_ALREADY_COVERED_BY_PR65 |
| #60 | closed | P0 delivery: bridge verified canonical projections into student dashboard | REVIEWED_FINAL_DISPOSITION | FINAL_ALREADY_COVERED_BY_PR65 |
| #61 | closed | Infra: Agent Coordination Bus Phase 1 | REVIEWED_FINAL_DISPOSITION | FINAL_ALREADY_COVERED_BY_PR65_WITH_PHASE2_PR64 |
| #64 | closed | Infra: Agent Coordination Bus Phase 2 — active execution | REVIEWED_FINAL_DISPOSITION | FINAL_NO_SEPARATE_MERGE_ABSORBED_BY_65 |
| #66 | closed | Runtime proof: Golden Learning Machine witness on disposable Postgres | REVIEWED_FINAL_DISPOSITION | FINAL_NO_SEPARATE_MERGE_WITNESS_ABSORBED_BY_65 |
| #67 | closed | Runtime proof: active Agent Coordination wake + ACK witness | REVIEWED_FINAL_DISPOSITION | FINAL_NO_SEPARATE_MERGE_WITNESS_ABSORBED_BY_65 |
| #68 | closed | Runtime proof: active Agent Coordination wake + ACK witness | REVIEWED_FINAL_DISPOSITION | FINAL_DUPLICATE_OF_67_NO_SEPARATE_MERGE |
| #73 | closed | Restore Portal do aluno button position | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_SUPERSEDED_BY_CURRENT_HEADER |
| #75 | closed | [SUPERSEDED] Clean Teacher Intelligence lesson trace | REVIEWED_FINAL_DISPOSITION | FINAL_NO_SEPARATE_MERGE_ABSORBED_BY_79 |
| #77 | closed | [SUPERSEDED] Clean legacy failed processing from Teacher Intelligence | REVIEWED_FINAL_DISPOSITION | FINAL_NO_SEPARATE_MERGE_ABSORBED_BY_79 |
| #88 | closed | Teacher Intelligence: expose Machine lineage truth | REVIEWED_FINAL_DISPOSITION | FINAL_NO_SEPARATE_MERGE_ABSORBED_BY_91 |
| #92 | closed | Machine: wire Drive event and cron to canonical reconciliation | REVIEWED_FINAL_DISPOSITION | FINAL_NO_SEPARATE_MERGE_ABSORBED_BY_93 |
| #96 | closed | Ops: persist infrastructure access recovery path | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_CONTENT_PORTED_BY_101_AND_UPDATED |
| #100 | open | Add privacy retention foundation | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS_SELECTIVE_PRESERVE_IN_196 |
| #104 | closed | Machine: fix orphan transcript retry and redact synthetic witness | REVIEWED_FINAL_DISPOSITION | FINAL_NO_SEPARATE_MERGE_ABSORBED_BY_105 |
| #107 | open | Privacy: disclose bounded inventory scope on current main | REVIEWED_FINAL_DISPOSITION | FINAL_NO_SEPARATE_MERGE_PRESERVE_NPM_SCRIPTS_IN_196 |
| #108 | open | PRIME Engine — retry, authority, isolation and CI closure (operational acceptance pending) | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_UMBRELLA_SPLIT_SELECTIVE_PRESERVE |
| #109 | open | test(engine): implement Issue 58 closure witnesses and ledgers | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_SEPARATE_PRESERVE_UNIQUE_WITNESSES |
| #110 | open | feat(ops): execute PRIME Learning Engine closure checklist | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS_CORE_CANDIDATE_REQUIRES_FIXES |
| #111 | open | test(engine): implement Issue 58 regression and closure suite | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_SEPARATE_CONSOLIDATE_WITH_110 |
| #168 | open | fix(security): complete Lot H dependency remediation | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_DUPLICATE_OF_177_SUPERSEDED_BY_195 |
| #169 | open | refactor: remove Firebase Admin dashboard runtime | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_SUPERSEDED_BY_178_197 |
| #170 | open | fix: distinguish current Neon data from historical snapshots | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_FALSE_CURRENT_STATUS_FIXED_BY_178 |
| #171 | open | Docs: reconcile Issue #58 current state and witness authority | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_STALE_DOC_SNAPSHOT_SELECTIVE_ONLY |
| #175 | open | docs: add pedagogical intelligence chain diagram | REVIEWED_FINAL_DISPOSITION | FINAL_MERGE_CANDIDATE_AFTER_REBASE |
| #176 | open | fix: enforce operational freeze and preserve dashboard provenance | REVIEWED_FINAL_DISPOSITION | FINAL_NO_SEPARATE_MERGE_SUPERSEDED_BY_222 |
| #177 | open | security: apply Lot H dependency remediation to current main | REVIEWED_FINAL_DISPOSITION | FINAL_DUPLICATE_OF_168_SUPERSEDED_BY_195 |
| #178 | open | fix: distinguish current Neon learning data from historical snapshots | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS_SELECTIVE_PRESERVE |
| #192 | closed | fix(machine): require canonical Drive source for manual execution | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_ABSORBED_BY_206 |
| #193 | closed | Reconcile canonical manual witness with durable one-shot authorization | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS_CONSOLIDATE_WITH_222_AUTH_LIFECYCLE_GAPS |
| #194 | closed | docs: record Neon Production reconciliation — 2026-12-21 | REVIEWED_FINAL_DISPOSITION | FINAL_SELECTIVE_PRESERVE_REPORT_IN_MAIN_NO_BRANCH_MERGE |
| #195 | open | fix(security): apply Lot H remediation to current main | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_STALE_BASE_REBASE_AND_REVALIDATE |
| #196 | open | feat(privacy): add bounded data inventory and retention proposal | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS_RESTORE_NPM_SCRIPTS_AND_SCOPE |
| #197 | closed | refactor: remove Firebase Admin from dashboard runtime | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_STALE_BASE_REBASE_AND_REVALIDATE |
| #198 | closed | docs(ops): refresh canonical Machine-proof return point | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_STALE_DUPLICATE_DOC_CHECKPOINT |
| #199 | closed | docs(ops): correct Machine and automatic-entry evidence | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_HISTORICAL_HANDOFF_APPEND_SELECTIVE_FACT |
| #200 | closed | chore(deps): bump actions/upload-artifact from 4 to 7 | REVIEWED_FINAL_DISPOSITION | FINAL_MERGE_CANDIDATE_AFTER_REBASE_AND_EXACT_CI |
| #201 | closed | chore(deps): bump actions/checkout from 4 to 7 | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_UNTIL_FAMILY_PORTFOLIO_DRIFT_RESOLVED |
| #202 | closed | chore(deps): bump actions/download-artifact from 4.3.0 to 8.0.2 | REVIEWED_FINAL_DISPOSITION | FINAL_MERGE_CANDIDATE_CONSOLIDATE_WITH_200_201_AFTER_REBASE |
| #203 | closed | chore(deps): bump actions/setup-node from 4 to 7 | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_UNTIL_FAMILY_PORTFOLIO_DRIFT_AND_CONSOLIDATION |
| #204 | closed | chore(deps): bump actions/github-script from 7.1.0 to 9.0.0 | REVIEWED_FINAL_DISPOSITION | FINAL_MERGE_CANDIDATE_CONSOLIDATE_WITH_200_203_AFTER_REBASE |
| #205 | closed | chore(deps): bump the npm-patch-and-minor group with 3 updates | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_PRISMA_CLI_AND_SECURITY_AUDIT_BLOCKERS |
| #207 | closed | chore(deps): bump lucide-react from 0.344.0 to 1.94.0 | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS; preservar upgrade Lucide e refazer após declarar Prisma CLI 5.22.0 e lockfile coerente; gates exact-head falharam. |
| #208 | closed | chore(deps): bump firebase-admin from 13.8.0 to 14.7.0 | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS; lockfile remove Prisma CLI; firebase-admin 14 resolve @firebase/util com Node >=24.12, incompatível com runtime Node 22; reavaliar necessidade com #230. |
| #209 | closed | chore(deps): bump @vercel/oidc from 3.8.4 to 6.0.5 | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS; lockfile remove Prisma CLI; validar getVercelOidcToken em PR nova; Node 22 é compatível com OIDC 6. |
| #210 | closed | chore(deps-dev): bump typescript from 5.9.3 to 7.1.2 | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS; TypeScript 7.1 conflita com peer range de @typescript-eslint/parser 8.76 (<6.1) e lockfile remove Prisma CLI. |
| #211 | closed | chore(deps): bump @prisma/client from 5.22.0 to 7.10.1 | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS; Prisma 7 exige migração coordenada de CLI/config/schema; CLI ausente, datasource ainda usa url/directUrl e não há prisma.config.ts. |
| #212 | closed | chore(deps): bump next from 15.5.29 to 16.5.3 | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS; Next 16 sem migração coordenada de React 18/ESLint Next 15; Prisma CLI removido do lockfile. |
| #213 | closed | chore(deps-dev): bump @types/node from 20.19.39 to 26.6.12 | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS; tipos Node 26 não correspondem ao runtime declarado Node 22; lockfile remove Prisma CLI. |
| #214 | closed | chore(deps): bump react-dom and @types/react-dom | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS; ReactDOM/types 19 não pareiam com React/@types React 18; lockfile remove Prisma CLI. |
| #215 | closed | chore(deps): bump tailwind-merge from 2.6.1 to 3.7.3 | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_AS_IS; tailwind-merge 3.x requer Tailwind 4, enquanto o projeto usa Tailwind 3; manter 2.6.x. |
| #217 | closed | fix(journey): remove learner-specific content from shared projection | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_SEPARATELY; o head remove 58% fixo/CTA, mas mantém NOW IT’S YOUR TURN visível à família; preservar delta e integrar com UI data-driven + autorização persistida. |
| #218 | closed | fix(auth): enforce persisted learner relations on journey routes | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_THIS_HEAD; preservar resolveJourneyAccess/G6 witness; faltam testes dinâmicos de rota/sessão, dependency audit tem 38 findings e a rota ainda lê perfil estático. |
| #219 | closed | fix(db): reconcile legacy authority schema already present in Production | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_THIS_HEAD; preservar migration de checksum confirmado e quatro modelos @@ignore; rebase/revalidar após dependency remediation; nenhuma escrita Production. |
| #220 | closed | fix(authority): make canonical teacher decisions atomic and payload-bound | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE_THIS_HEAD; preservar CAS/hash/transação; faltam testes DB concorrentes, escopo professor→aluno e read-back de PipelineEvent. |
| #221 | open | docs: reconcile all unmerged PRs and preserve repository return state | PENDING | PENDING_SELECTIVE_RECONCILIATION; 175 ahead / 175 behind, 22 arquivos; inclui 18 frentes, 33 branches órfãs e duplicatas de proveniência; portar seletivamente, não mergear pacote. |
| #222 | open | fix(safety): enforce operational freeze on ordinary manual run and retry routes | PENDING | PENDING_REBASE_AND_SAFETY_REVIEW; 6 ahead / 175 behind; três workflows SUCCESS; rotas manuais da main ainda não aplicam freeze; rebase/revalidar. |
| #223 | open | restore: recover PRIME pedagogical and Portfolio vNext work | PENDING | PENDING_CORE_RECOVERY_CONSOLIDATION; 43 ahead / 175 behind; quatro workflows SUCCESS, mas audit tem 38 findings (15 high, 2 critical); seis documentos já estão na main; código/Cláudio ainda não. |
| #224 | open | fix(pipeline): preserve non-lossy pedagogical extraction | PENDING | PENDING_DELTA_ADJUDICATION; 4 ahead / 175 behind; compartilha Teacher Intelligence self-test com #223; campos de contrato equivalentes, prompts diferem; preservar rótulo AI Draft e regra non-lossy. |
| #225 | open | fix(authority): require formal assessment for CEFR transitions | PENDING | PENDING_SUBSET_CONFIRMATION; 6 ahead / 175 behind; três arquivos G2 têm blobs idênticos a #223; não fazer merge separado. |
| #226 | open | fix(narrative): enforce ObservationDebt evidence reconciliation | PENDING | PENDING_SUBSET_CONFIRMATION; 10 ahead / 175 behind; dois módulos de domínio idênticos a #223; self-test #223 contém três assertions CEFR adicionais. |
| #227 | open | PR #42 recovery: make young learner journey data-driven | PENDING | PENDING_AUTHORIZATION_INTEGRATION; 15 ahead / 175 behind; três workflows SUCCESS; UI data-driven, mas rota resolve por email e não prova relação persistida; combinar com lógica de #218. |
| #228 | open | docs: record PR #169 audit and focused successor | PENDING | PENDING_DOCUMENTATION_PORT; 6 ahead / 102 behind; três documentos sobre audit #169; portar fatos únicos, não a branch inteira. |
| #229 | open | test: execute first PR #42 runtime coverage safety slice | PENDING | PENDING_RUNTIME_WITNESS_VALIDATION; 13 ahead / 45 behind; sem Actions no head exato; Codex review sem findings; DB guard self-test local; primeira fatia, não os 15 critérios. |
| #230 | open | refactor: reconcile Firebase dashboard isolation onto current main | PENDING | 15 ahead / 0 behind no snapshot main@acc5799; 3/3 workflows SUCCESS no head 3105b34; Preview rate-limited; remove Firebase Admin do dashboard runtime, preserva script de manutenção/dependência; ainda exige integração com relação persistida. |

## Progresso verificável desta rodada
- #1: diff de 3 arquivos e comparação main...head examinados. Ainda falta validar comportamento/testes atuais; não decidir integração.
- #18: diff de contrato, serviço, migration, schema e self-test examinados; comparação main...head confirma 6 arquivos no delta. Comentário histórico afirma entidades específicas ausentes na main atual; precisa reconciliar com a arquitetura de autoridade atual.
- #19: diff de captura Meet/Gemini, rotas Preview, WIF, gerador e self-tests examinados; comparação main...head confirma 16 arquivos no delta. Histórico registra que Preview não foi concluído por limite de deploy; não tratar como runtime-proven.
- #20: 7 arquivos de auditoria/evidência e teste examinados; comparação main...head confirma delta documental/teste. Conteúdo preserva limites de prova dos pilotos; mapear documentos atuais antes de decidir.
- #30: contratos e prompts de extração não-lossy examinados; comparação main...head confirma 2 arquivos no delta. Reconciliar com #223/#224.
- #35: contratos de acesso de responsáveis/aluno, manifests e provisionamento examinados; comparação main...head confirma 9 arquivos no delta. Não executar script de provisionamento; comparar com G6 atual.
- #42: revisão profunda obrigatória; status GitHub closed/unmerged não equivale a trabalho descartado. Não mergear branch histórica em bloco; auditar e incorporar seletivamente os contratos, evidências, código e resultados que ainda não estejam cobertos.

**Limite do progresso:** a PR #42 não recebeu decisão final; inventário inicial de 23 commits/12 arquivos concluído, análise semântica e reconciliação ainda em andamento. O fechamento da PR no GitHub em 25/09/2026 não foi uma instrução do usuário para descartar seu trabalho.

- #36: diff de 8 arquivos examinados. Introduz consumidor G6 de dashboard ligado a relação de conta-aluno e projeção canônica; teste estrutural e gate de build adicionados. Comparação main...head mostra 10 commits à frente e 584 atrás, incluindo 8 caminhos no delta. Necessário validar compatibilidade com G6/authorization atual e testes no SHA.
- #37: diff de 3 arquivos próprios examinado; acrescenta endpoint de preflight G6 somente Preview e self-test de leitura sem mutações. Comparação main...head herda #36 e mostra 13 commits à frente/584 atrás. É extensão de #36, não deve ser avaliada como entrega independente nem executada em Production.
- #39: diff de 4 documentos de governança examinado. A proposta cria camada de orquestração, não substitui contratos de domínio; documentos são explicitamente PROPOSED. Comparação main...head mostra 4 commits à frente/582 atrás. Avaliar como referência documental e verificar se os princípios já foram absorvidos por governança mais recente.

- #40: 13 caminhos examinados; delta efetivo contra main contém 5 arquivos (governança, handoff e referência fonte). Contratos v1.1/v1.2 são propostos, com status de adoção pendente; valor histórico e conceitual relevante, mas não equivale a implementação runtime. Avaliar incorporação documental contra contratos atuais.
- #46: diff examinado de guardrails CEFR, self-correction e ObservationDebt; inclui módulos e self-test com regras importantes (aula/replay não promove CEFR; reconciliação de dívida observacional; autocorreção iniciada pelo aluno). Delta contra main mostra 5 caminhos; a consolidação atual aparece em #223/#225/#226. Não duplicar; preservar semântica e testes exclusivos.
- #49: cinco arquivos próprios de inventário/projeção candidata e resultados históricos de Cláudio examinados; comparação main...head mostra 16 caminhos no delta, herdando trabalho da #42. Os próprios artefatos registram fontes primárias ausentes/não recuperadas e candidate sem autoridade docente. Comentário confirma Preview falhou por base #42; não há runtime novo. Preservar proveniência e limites; não executar reprocessamento nem promover candidato.

- #52: cinco arquivos de Cláudio (inventário de fontes, projeção candidata e três documentos de evidência) examinados; comparação main...head mostra 5 commits à frente/480 atrás e somente esses cinco arquivos no delta. É uma recuperação documental limpa da parte Cláudio da #49, não reprocessamento runtime. Fonte primária ainda ausente em registros; projeção continua PENDING_TEACHER_AUTHORITY. Recomendo preservar os artefatos e não promover candidato nem executar replay sem fonte/autorização.
- #53: três arquivos examinados; delta inclui login callback da ação e remoção do Firebase Admin em lib/student-data.ts. Comparação main...head: 5 commits à frente/479 atrás. Mudança de runtime sensível e sobreposta às frentes #169/#197; não decidir separadamente antes da reconciliação de todas as variantes Firebase e do comportamento atual de dashboard/action.
- #55: dois arquivos examinados; cria rota e componente de jornada específicos para Cláudio, lendo snapshot local diretamente. Comparação main...head: 2 commits à frente/478 atrás. A abordagem específica por aluno conflita potencialmente com projeção compartilhada/learner-neutral que surge em #217; preservar requisitos de experiência, mas não recomendar integração isolada da rota hardcoded sem comparar arquitetura atual.


## Atualização recebida em 2026-12-23 — recuperação local da PR #42
O usuário informou que recuperou arquivos da PR #42 e criou localmente o commit `5dee9e0` (`fix: neutralize young learner journey projection`), sem push. Segundo o relato, o componente compartilhado `YoungLearnerJourneyDashboard` foi neutralizado por meio de `JourneyPresentationConfig`; a rota pública histórica de Gustavo fornece a configuração externamente; o dashboard privado genérico usa projeção canônica e dados do próprio aluno; foi adicionado self-test estático e atualizada a matriz da PR #42.

Validações relatadas pelo usuário: aprovados `young-learner-journey-presentation-self-test.mjs`, `student-dashboard-contract-self-test.mjs` e `git diff --check`. Não concluídos: `canonical-dashboard-projection-self-test.mjs` (TypeScript ausente), `golden-runtime-witness-redaction-self-test.mjs` (artifact ausente) e `tsc --noEmit` (dependências ausentes e erros de ambiente). Esta é evidência reportada pelo usuário, ainda não verificada no GitHub porque o commit não foi enviado.

Impacto na triagem: o relato da implementação `JourneyPresentationConfig` é um insumo da recuperação da #42 e reforça a direção learner-neutral da #217. Não comprova sozinho runtime/Production. Comparar a implementação publicada na main com a branch histórica e com #217/#227, sem presumir equivalência total.


## Fechamento da auditoria profunda — primeiras 15 PRs (2026-12-23)

**As 15 PRs abaixo foram revisadas em profundidade e receberam destino individual.** Esta seção substitui as marcações anteriores `REVIEWED_DIFF_AND_MAIN_DELTA`, que eram insuficientes. “Fechada” significa decisão de triagem, não merge nem execução em Production.

| PR | Decisão final | Fundamentação consolidada |
|---:|---|---|
| #1 | NÃO MERGEAR | A própria PR declara SUPERSEDED / DO NOT MERGE. O fallback antigo preservava trecho de transcript como candidato não validado; a regra semântica continua válida, mas o pipeline antigo e a alteração de Node 22 não devem voltar. Nenhum workflow encontrado no SHA. |
| #18 | NÃO MERGEAR | A própria PR declara arquitetura obsoleta. O schema introduz tabelas `intelligence_*` e usa `studentEmail` como identidade, incompatível com o modelo atual baseado em `studentId` e `canonicalRecordId`. Nenhum workflow encontrado no SHA. |
| #19 | NÃO MERGEAR | Stack dependente da #18; acrescenta captura Meet/Gemini e rotas de witness Preview específicas para Valeria, incluindo experimentos WIF. O histórico registra deployment bloqueado por limite de build; não há prova de runtime. Nenhum workflow encontrado no SHA. |
| #20 | PRESERVAR SELETIVAMENTE | Auditoria documental com aviso expresso para não ser usada como prova da claim Diego/Eduarda. Main contém a reconciliação Diego/Eduarda e os assertions do contrato do dashboard; a matriz consolidada e a auditoria semântica do Teacher Intelligence não estão todas no main. Não integrar o pacote datado como prova atual. Nenhum workflow encontrado no SHA. |
| #30 | NÃO MERGEAR | A implementação é de contrato de pipeline antigo e a própria PR a declara superseded. O princípio de extração não-lossy permanece obrigatório; contratos/prompts foram recuperados na #223 e a #224 adiciona assertions. Workflow Student Dashboard Contract: SUCCESS. |
| #35 | PARCIALMENTE ABSORVIDA | Os manifests de Gustavo/Carol e Eduarda/Michelle, contrato de acesso e self-test de neutralidade estão em main. O provisioner transacional e o teste Phase 3 não estão. O provisioner cria Users/relations/events com read-back e rollback transacional; não executar sem preflight atual. Nenhum workflow encontrado no SHA. |
| #36 | NÃO MERGEAR | A própria PR declara implementação G6 obsoleta e não mergeável. A direção User → relation → studentId → projeção verificada continua, mas a implementação antiga/feature-gated não deve ser revivida. Workflow Student Dashboard Contract: SUCCESS. |
| #37 | NÃO MERGEAR | Instrumentação somente Preview e leitura. O próprio checkpoint registra deployment não criado por build-rate-limit e banco não consultado; portanto não provou relações nem G5/G3 em runtime. Nenhum workflow encontrado no SHA. |
| #39 | JÁ COBERTA | Os três documentos centrais e o ponto de controle aparecem em main; o Governance Canon e o Control Center estão marcados ADOPTED. Conteúdo absorvido por outra sequência; não há motivo para merge duplicado. Workflow Student Dashboard Contract: SUCCESS. |
| #40 | PRESERVAR SELETIVAMENTE | É documentation-only. 11 dos 13 caminhos verificados estão em main; dois artefatos históricos (handoff de execução e referência-fonte v2.1) não estão. Os contratos e a amendment continuam rotulados PROPOSED/PENDING, não são prova de implementação nem de adoção. Não mergear o pacote inteiro. Workflow Student Dashboard Contract: SUCCESS. |
| #46 | NÃO MERGEAR | A própria PR declara branch superseded. As regras CEFR, autocorreção e ObservationDebt e seus módulos/self-test foram recuperados na #223. O próprio handoff da PR reconhece que integração ao shared runner, persistência e read-back ainda faltavam. Workflow Student Dashboard Contract: SUCCESS. |
| #49 | NÃO MERGEAR | Replay antigo de Cláudio, com corpus parcial e candidato sem autoridade docente. A #52 é a recuperação limpa e a #223 já carrega os cinco artefatos. Não repetir a branch empilhada. Nenhum workflow encontrado no SHA. |
| #52 | NÃO MERGEAR SEPARADAMENTE | Recuperação documental limpa e authority-safe de cinco artefatos de Cláudio. Os cinco arquivos estão na #223 aberta; não estão em main. O destino é a consolidação #223, mantendo fontes ausentes como ausentes e candidato PENDING_TEACHER_AUTHORITY. Workflow Student Dashboard Contract: SUCCESS. |
| #53 | NÃO MERGEAR | Correção do callback de /dashboard/action e allowlist de login já está em main. A remoção do Firebase Admin não está: main ainda importa `firebase-admin` e `getFirebaseFirestore`. A remoção atual é tratada pelas #169/#197. Workflow Student Dashboard Contract: FAILURE; logs antigos retornaram HTTP 410, portanto causa específica não confirmada. |
| #55 | NÃO MERGEAR | A própria PR declara superseded pela #57, que está merged. Main tem `app/journey/claudio-bittencourt/page.tsx`; a rota antiga `claudio-learning-journey` e o componente Plan B não estão em main. Workflow Student Dashboard Contract: FAILURE; logs antigos retornaram HTTP 410, causa específica não confirmada. |

### Estado dos workflows nos SHAs examinados
- **SUCCESS:** #30, #36, #39, #40, #46, #52.
- **FAILURE:** #53, #55 (logs expirados/HTTP 410; sem atribuir causa não comprovada).
- **Nenhum workflow encontrado:** #1, #18, #19, #20, #35, #37, #49.

### Correção de precisão
- #1, #18, #19, #30, #36, #46 e #55 declaram explicitamente supersession/DO NOT MERGE em seus próprios corpos ou estado de sucessão.
- #39 está coberta em main; #35 e #53 foram absorvidas parcialmente; #20 e #40 exigem preservação seletiva, não merge integral; #49/#52 têm destino consolidado na #223.
- #42 não faz parte das 15 primeiras decisões finais; permanece como revisão obrigatória separada. O fechamento GitHub da #42 foi em 25/09/2026, sem merge. O usuário NÃO pediu seu descarte; exige auditoria e incorporação seletiva do trabalho. Os commits `5dee9e0` e `50f1ced` citados na recuperação foram posteriormente publicados na main e precisam ser considerados como estado atual.
- Nenhuma destas análises autoriza merge, deploy, alteração de banco ou provisionamento.


---

## 2026-12-23 — SINCRONIZAÇÃO COM O PONTO ÚNICO DE RETORNO

**Autoridade operacional:** `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`. Esta checklist registra o progresso por PR; não substitui o ponto único.

### Contagem corrigida
- Snapshot-base: 77 PRs (62 autorais + 15 Dependabot). Inventário vivo verificado nesta atualização: **80 PRs não mergeadas** (65 autorais + 15 Dependabot), sendo 49 abertas (34 autorais + 15 Dependabot) e 31 fechadas sem merge (todas autorais).
- 15 PRs com auditoria técnica profunda e decisão final: #1, #18, #19, #20, #30, #35, #36, #37, #39, #40, #46, #49, #52, #53 e #55.
- #42: REVIEWED_FINAL_DISPOSITION; GitHub closed/unmerged; decisão técnica: não mergear branch histórica em bloco, preservar/integrar seletivamente e manter follow-ups explícitos.
- **71/81 com decisão técnica final registrada; 10/81 aguardam revisão.** Treze PRs da fila anterior receberam disposição final no GitHub: #207–#215 e #217–#220, todas fechadas sem merge. Permanecem abertas #221–#230; a #230 foi adicionada após o snapshot de 80.

### Correção de leitura do progresso
As notas de progresso anteriores à seção “Fechamento da auditoria profunda — primeiras 15 PRs” são registros históricos das etapas intermediárias. Para essas 15 PRs, prevalecem as decisões finais e fundamentações daquela seção; não voltar a marcá-las como pendentes de decisão. A expressão “manifestos 77/77” significa apenas que os caminhos alterados foram inventariados, não que os 77 patches foram semanticamente auditados.

### Próximo bloco
As PRs #59, #60, #61, #64, #66, #67, #68, #73, #75, #77, #88, #92, #96, #100, #104, #107, #108, #109, #110, #111, #168, #169, #170, #171, #175, #176, #177, #178 e #192 foram auditadas individualmente e receberam decisão final em 23/12/2026. Continuar pela próxima PR ainda não auditada na lista nominal; examinar diff, main, ancestry/sucessoras, sobreposições, workflows/testes no SHA exato, comentários/reviews e destino. As Dependabot também exigem avaliação individual de compatibilidade e risco. O grafo #223–#227 e as 33 branches sem PR correspondente devem ser reconciliados sem duplicar trabalho ou descartar deltas exclusivos.

**Sem autorização operacional:** esta atualização não faz merge, deploy, migration, Production write, ingestão, retry, provisionamento ou alteração de dados. `PIPELINE_AUTOMATION_FROZEN=true` permanece.

## Fechamento da auditoria profunda — PRs #59, #60 e #61 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #59 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #65 | A PR individual foi fechada sem merge (head `20c7ffee7320257b138c2bd74f903fbcebba413c`). Implementava runner compartilhado, identidade normalizada, histórico durável, retomada e continuação pós-Teacher Authority, além de migration aditiva em `pipeline_runs`. A comparação de seu head com a main atual mostra divergência histórica (6 commits ahead / 445 behind), portanto o workflow antigo isolado não certifica a main. Contudo, a PR #65 foi efetivamente merged (`57e2d633f0f6b1a87a3f13fa1baec1783e47f877`) e declarou incorporar o estado final da #59; os arquivos `shared-runner.ts`, `run-history.ts`, `shared-run-contract.ts` e a migration correspondente existem na main atual. A #65 também publicou prova de integração pré-Production, com Golden Runtime Witness, Coordination Runtime Witness, CI e rehearsal de migrations em Postgres descartável. Não reabrir #59 nem reaplicar sua migration; preservar a regra de freeze e não inferir que Production foi migrada. |
| #60 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #65 | A PR individual foi fechada sem merge (head `a55657fb165989b8ca561a44acd7caf7826de246`). Implementava o read-bridge entre projeções canônicas verificadas de Portfolio + Learning Intelligence e o dashboard, mantendo fallback/histórico legado e sem escrita canônica pelo dashboard. O primeiro workflow falhou apenas em `prefer-const`; o SHA final da PR teve Student Dashboard Contract SUCCESS e Preview READY conforme comentário de validação. A #65 declara incorporar a versão validada da #60, foi merged, e `lib/canonical-dashboard-bridge.ts` existe na main atual. Não reintroduzir a branch isoladamente; qualquer regressão deve ser demonstrada contra a implementação integrada atual. |
| #61 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #65 | A PR individual foi fechada sem merge (head `66478b0f1dab001f193a33f27c5add6a85a36f81`). Criava o Coordination Bus Phase 1: allowlist de seis eventos de coordenação, chave idempotente, ingestão protegida por segredo, inbox PENDING, ACK terminal e migration isolada. O SHA exato teve workflows Agent Coordination Bus e Student Dashboard Contract SUCCESS; a validação independente limitava a prova a repositório/Preview, sem delivery Pipedream, wake automático ou Production. A Phase 2 foi isolada na #64; a #65 integrou Phase 1 + Phase 2 e foi merged. A migration Phase 1, APIs e módulos do bus existem na main atual. Não executar migration Production nem configurar/ativar wake externo com base nesses testes. |

### Prova integrada comum às três PRs

- PR #65: **MERGED**, merge commit `57e2d633f0f6b1a87a3f13fa1baec1783e47f877`; a comparação confirma que esse merge commit é ancestral da main atual (0 commits ahead; main 411 commits à frente).
- O corpo da #65 identifica expressamente como escopo a versão final do runner #59, o dashboard bridge #60 e o Coordination Bus #61/#64, incluindo modelos, migrations, APIs, dispatcher, claim/lease e testes.
- Comentário de validação da #65 registra no candidato integrado `1f704ab97ac858fbad54a01126f12293e6f39358`: Student Dashboard Contract, Agent Coordination Bus, Golden Runtime Witness e Coordination Runtime Witness SUCCESS; Vercel deployment SUCCESS; rehearsal combinado de migrations em Postgres descartável SUCCESS.
- Os três artefatos principais e as três migrations correspondentes foram localizados na main atual. Isso comprova presença do código integrado, não execução de migration ou ativação em Production.
- #64, #66, #67 e #68 continuam exigindo auditoria individual como PRs da lista; a evidência de que conteúdo foi incorporado pela #65 não substitui a análise de cada PR.
- Nenhum merge adicional, deploy, migration, Production write, retry, ingestão ou alteração de dados foi executado nesta auditoria.


## Fechamento da auditoria profunda — PR #64 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #64 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #65 | A PR individual foi fechada sem merge; head `d29f87480d43168311deab635c93acfcb0137118`, empilhada sobre a Phase 1 da #61. Implementa Phase 2 do Coordination Bus: claim atômico de eventos PENDING, lease de 30–3600 s (default 300 s), dispatcher, wake adapter por papel via HTTPS, proteção por segredo, observabilidade de tentativas/erros e liberação do lease para fallback/retry. O workflow Agent Coordination Bus no SHA exato terminou SUCCESS (run `36190599095`); Prisma generate/validate, self-tests Phase 1 e Phase 2 e TypeScript passaram; Preview READY para o mesmo SHA. A validação delimitou corretamente que isso ainda não era prova de agente externo real. Comentário posterior registra witness isolado completo pela #68: evento persistido/deduplicado, claim/lease único, wake HTTPS, verificação de segredo, validação do ponteiro GitHub, ACK read-back e retry após wake HTTP 503; Production não tocada. A #65 integrou explicitamente #61/#64 e foi merged; os módulos de dispatcher/claim e migration Phase 2 estão na main atual. Não mergear #64 separadamente nem executar sua migration/ativar wake em Production. |

**Prova e limites específicos da #64**
- Compare main...head: divergência histórica (27 commits ahead / 481 behind), incluindo os caminhos da Phase 2 e arquivos herdados da Phase 1; não usar esse delta bruto como inventário exclusivo da PR.
- A integração pela #65 é confirmada por merge commit `57e2d633f0f6b1a87a3f13fa1baec1783e47f877`, ancestral da main atual.
- A #68 é testemunho de runtime isolado para o mecanismo Phase 2; não é autorização de Production, nem comprova Pipedream ou destino externo real.
- Nenhuma migration, configuração de segredo, ativação de wake ou alteração em Production foi feita nesta auditoria.
- Próxima PR da fila: **#193**.

## Fechamento da auditoria profunda — PR #66 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #66 | NÃO MERGEAR SEPARADAMENTE — WITNESS ABSORVIDO PELA #65 | PR fechada sem merge, head `ff0ce74a9378548aeed1bd97a1d76b71fcd2425e`, 4 arquivos: workflow Golden Runtime Witness, harness de 636 linhas, alias loader e schema-base descartável de 598 linhas. O workflow exato `36194719921` terminou SUCCESS e produziu artifact `golden-runtime-witness` (digest `sha256:626c8f38f54a0c9b284bb45d55d4ee40b3d6c934d11d12200a3cf998a53fb2fc`). O witness usou Postgres descartável, aplicou a migration compartilhada após materializar a baseline histórica, e registrou read-back de PipelineRun, Teacher Authority, canonical record, G3, G4, G5, Class Report, dashboard bridge, replay idempotente e manifesto; Production não foi tocada. Comentário de fechamento diz que o harness foi portado para a #65 e rerun no candidato integrado `1f704ab97ac858fbad54a01126f12293e6f39358`; #65 registra os dois runtime witnesses e rehearsal combinado de migrations SUCCESS. Os arquivos do harness/workflow existem na main atual. **Correção de privacidade importante:** o head histórico #66 continha identificador e e-mail de learner realistas (Gustavo/Carol); a versão atual na main foi sanitizada para `stu_runtime_witness_synthetic` e `golden.learner@invalid.test`, com etapa de redaction self-test no workflow. Não reintroduzir o head antigo nem dados reais em fixtures. |
 
### Limites da prova da #66
- O compare main...head é divergente (13 commits ahead / 448 behind); o delta é um harness de witness, não feature de produto.
- A prova é de runtime isolado em banco descartável e não autoriza migration, replay ou escrita em Production.
- A ausência do artifact JSON no repositório main é esperada: é evidência de execução anexada ao workflow, não fixture versionada. Não tratar 404 do caminho `artifacts/golden-runtime-witness.json` na main como falha do witness.
- Próxima PR da fila: **#67**.

## Fechamento da auditoria profunda — PR #67 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #67 | NÃO MERGEAR SEPARADAMENTE — WITNESS ABSORVIDO PELA #65 | PR fechada sem merge; head `5cb5048efc4f848bc2348ded3a43ed7b83102a99`, 2 arquivos próprios: workflow `Coordination Runtime Witness` e harness de 324 linhas. O compare herda Phase 1/2 (#61/#64) e adiciona o witness; não interpretar os 29 commits ahead / 489 behind como 29 commits exclusivos. Dois runs do workflow no SHA foram SUCCESS (`36195151304` e `36363675565`). O harness usa Postgres descartável e HTTPS local com certificado efêmero para validar evento persistido/deduplicado, claim/lease exclusivo, entrega wake com segredo, validação do ponteiro GitHub, ACK persistido, falha HTTP 503 com liberação do lease e retry. Comentário da PR registra que foi superseded pela #65, onde o witness foi portado e passou no candidato integrado `1f704ab97ac858fbad54a01126f12293e6f39358`. A main atual contém o workflow e harness; #65 é merged. Não mergear separadamente nem inferir ativação de agente externo/Production. |
 
### Limites da prova da #67
- O runtime witness é local/isolado e não comprova integração com Pipedream ou endpoint externo real; o comentário #68 posterior detalha a mesma execução e não deve ser contado como outro runtime witness.
- Artifact JSON é publicado como workflow artifact, não versionado em `main`; 404 ao procurar `artifacts/coordination-runtime-witness.json` como arquivo do repositório não invalida o run.
- Nenhuma migration, wake secret, configuração externa ou Production foi alterada nesta auditoria.
- Próxima PR da fila: **#68**.

## Fechamento da auditoria profunda — PR #68 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #68 | DUPLICATA EXATA DA #67 — NÃO MERGEAR | A PR #68 foi aberta posteriormente e fechada em 10/10/2026; head e branch são idênticos aos da #67: `5cb5048efc4f848bc2348ded3a43ed7b83102a99`, `test/coordination-runtime-witness-2026-09-25`. Mesmos 2 arquivos, mesmo diff de 397 adições, mesmos dois workflows SUCCESS (`36195151304` e `36363675565`). A comparação contra main repete o delta herdado da Phase 1/2 e do mesmo witness; não há código ou evidência técnica exclusiva. Comentário de fechamento da própria #68 afirma expressamente que ela duplica a witness lane concluída pela #67 e fecha como superseded evidence. A prova original e a repetição integrada pela #65 já estão registradas. Não há ação de código a recuperar desta PR; manter apenas o registro histórico da duplicação. |

- #68 não constitui um segundo witness nem aumenta a contagem de execuções independentes: é a mesma cabeça e os mesmos artifacts da #67.
- A #67/#68 comprovam o mecanismo em ambiente isolado; não autorizam Production wake targets, Pipedream, migration ou ativação de agente externo.
- Próxima PR da fila: **#73**.

## Fechamento da auditoria profunda — PR #73 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #73 | NÃO MERGEAR — AJUSTE VISUAL SUPERADO PELO HEADER ATUAL | PR fechada sem merge, um commit, um arquivo (`components/layout/header.tsx`), alterando apenas a altura/padding do botão Portal do aluno e removendo a marca Prime interna para preservar o footprint anterior com tratamento vermelho. O head tem 1 commit ahead / 334 behind; workflow-associated runs no SHA foram SUCCESS, e o comentário de Vercel registra Preview READY. Porém, a main atual tem implementação materialmente diferente: botão navy/branco, ícone `UserRound`, min-height 40 e classes próprias; não usa o tratamento vermelho nem o markup da #73. O patch não contém mudança de auth, rota ou estado de aluno e não há prova de que o design vermelho ainda seja requisito vigente. Aplicar o patch agora reintroduziria uma apresentação antiga e regrediria a direção visual atual. Decisão: não mergear; preservar apenas a intenção histórica de footprint compacto, já refletida de outra forma no header atual. |

- Os três workflows SUCCESS não são testes específicos do botão; não os usar como validação funcional desse ajuste de UI.
- A evidência de Preview READY é histórica e não substitui revisão visual da implementação atual.
- Nenhuma mudança de código foi feita; próxima PR da fila: **#75**.

## Fechamento da auditoria profunda — PRs #75 e #77 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #75 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #79 | A #75 foi fechada como superseded pela #77. Seu escopo reduzia ruído técnico na Lesson Intelligence: falhas sem evidência/ReviewTask/Report/propostas deixariam a lista pedagógica e continuariam preservadas em Audit; o detalhe de aula simplificaria o resumo e manteria provenance atrás de Technical trace/audit. O SHA final teve Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness SUCCESS, e Preview READY registrado. Entretanto, #77 foi recriada sobre main para preservar trabalho de learner submissions e depois #79 foi merged; #79 inclui a mesma limpeza de falhas técnicas, detalhe de aula e self-test. A main atual contém os marcadores de implementação e testes. Não reabrir #75 nem aplicar sua branch antiga. |
| #77 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #79 | A #77 foi fechada como superseded pela #79. Seu escopo incluía o núcleo da limpeza da #75, encaminhamento de eventos `learner_action_submission`/`learner_self_perception` para Review em vez de link de PipelineRun inexistente, alias `/cockpit`, navegação do cabeçalho e contraste do aviso de autopercepção. O SHA exato teve Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness SUCCESS. A #79 foi merged no commit `880d4869e1f339e8ee7267a06015646dfc59a538`; a comparação confirma que esse merge é ancestral da main atual. Main read-back confirma filtro `technicalOnlyFailure`, preservação das falhas em Audit, rota de Review com âncora `submission-{id}`, cockpit redirect, Technical trace/audit, Test artifact badge e self-test atualizado. Não mergear #77 nem #75 em separado; a implementação integrada da #79 é a referência atual. |

### Prova integrada comum — PR #79
- #79 está **MERGED** (merge commit `880d4869e1f339e8ee7267a06015646dfc59a538`); Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness no head exato terminaram SUCCESS.
- A #79 foi recriada sobre main depois da #78 e incluiu explicitamente correções e conteúdo das #75/#77; o body a identifica como sucessora direta da #77 e a #77 identifica a #79 como sucessora.
- O read-back dos arquivos atuais confirmou as rotas, filtros, disclosure técnico, identificação de artefatos sintéticos e assertions do self-test.
- Não houve exclusão de dados, mutação de estado de aluno/canônico, alteração de Teacher Authority ou descongelamento de automação.
- Próxima PR da fila: **#88**.

## Fechamento da auditoria profunda — PR #88 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #88 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #91 | A #88 foi fechada como superseded pela #91, que foi recriada sobre a main atual após a #89. A #88 acrescentava ao Teacher Intelligence learner page uma classificação explícita da linhagem do canonical record: Machine-linked somente quando ambos `pipelineRunId` e `transcriptId` existem; sem ambos, manter validade como historical/backfill teacher authority, mas não alegar prova end-to-end da Machine. Também atualizava assertions do self-test. Seu SHA exato teve Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness SUCCESS. A #91 foi merged no commit `9f16732633db71894cc8fe4fde423454c8f9b2f2`; o compare confirma que o merge é ancestral da main atual. Read-back da página atual confirma os dois estados e a explicação explícita de que ausência de PipelineRun/transcript lineage não invalida a teacher authority histórica, mas não prova produção pela Machine. O self-test atual contém as assertions correspondentes. Não reabrir nem reaplicar a branch antiga. |

- A #91 declara expressamente que supersede a #88; preserva também o contrato do inbox de Machine após a #89.
- Os três workflows no SHA exato da #91 terminaram SUCCESS.
- Nenhuma alteração de learner state, banco, Teacher Authority ou automação foi feita por esta mudança.
- Próxima PR da fila: **#92**.

## Fechamento da auditoria profunda — PR #92 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #92 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #93 | A #92 foi fechada como composição obsoleta; seu próprio body declara supersession pela #93, recomposta em um commit sobre main após a #91. Escopo: conectar Drive Pub/Sub event e cron à mesma função `reconcileDriveTranscripts()`, mantendo freeze antes da chamada, e adicionar assertions ao shared-machine behavioral self-test. O SHA exato #92 teve Golden Runtime Witness, Coordination Runtime Witness e Student Dashboard Contract SUCCESS; Preview READY foi registrado. A #93 está MERGED no commit `5aa12d28a2783c76483918cc10a7b569a1380b92`; compare confirma ancestralidade na main atual. Read-back confirma as duas rotas chamam o worker e verificam `PIPELINE_AUTOMATION_FROZEN`; `lib/pipeline-freeze.ts` mantém literalmente `PIPELINE_AUTOMATION_FROZEN = true`. Portanto o código de reconciliação está ligado, mas os triggers continuam bloqueados enquanto o freeze estiver ativo. Não reabrir #92 nem ativar cron/webhook/ingestão. |

- #93 declara que não altera Teacher Authority, DB, provider ou learner state; os três workflows exatos terminaram SUCCESS.
- O teste estrutural garante que as rotas invocariam o mesmo worker se descongeladas, mas não prova Drive Pub/Sub/cron real nem processamento runtime. O freeze atual impede esse caminho.
- Nenhuma mudança de código, configuração de webhook, cron, Production ou freeze foi feita nesta auditoria.
- Próxima PR da fila: **#96**.

## Fechamento da auditoria profunda — PR #96 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #96 | NÃO MERGEAR — CONTEÚDO PORTADO PELA #101 E ATUALIZADO | PR fechada sem merge, um arquivo documental `docs/operations/INFRA_ACCESS_RECOVERY.md`, 86 adições. Propunha registrar fontes canônicas de acesso a GitHub/Vercel/Firebase/Neon, proibir plaintext secrets e reduzir o ônus de pedir ao proprietário IDs/credenciais já disponíveis. A própria discussão da #96 registra que o conteúdo foi portado pela #101, merged em `f6ebe00f5f854c643ffcd5759d2c267317dd4c4c`; no checkpoint de 06/11, o blob da #96 e o da main eram idênticos. A main atual mantém o documento no mesmo caminho e preserva o princípio de não usar o proprietário como registro de credenciais, mas acrescentou o checkpoint Neon de 21/12 e corrigiu o diagnóstico antigo de ausência de visibilidade de gerenciamento. A comparação textual atual confirma que as linhas específicas da antiga conclusão “management visibility unavailable” e seu roteiro antigo de recovery foram substituídas por estado mais recente. Os workflows associados à #96 terminaram SUCCESS, mas não são validação específica do documento. Não recriar nem mergear a cópia histórica; a versão atual da main é a referência. |

- A #96 não contém secrets em plaintext; registra nomes de variáveis e IDs/locais operacionais.
- O diagnóstico de 10/10/2026 é histórico e não deve prevalecer sobre o checkpoint de 21/12/2026.
- Próxima PR da fila: **#100**.

## Fechamento da auditoria profunda — PR #100 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #100 | NÃO MERGEAR COMO ESTÁ — PRESERVAR DELTAS EXCLUSIVOS NA CONSOLIDAÇÃO #196 | PR aberta, head `097c61db53ed885b5bc6e6269b0af399c57dc4cd`, 4 commits/4 arquivos. Cria proposta de política de retenção, inventário de arquivos rastreados e self-test limitado a e-mails/URLs Google Docs; não contém exclusão, migration, alteração de banco ou secret. A política lista 12 meses após fim de relação, 24 meses para fontes/evidências/projeções, 90 dias para áudio e 180 dias para eventos técnicos, mas esses prazos são propostas e não podem ser tratados como aprovados nem operacionalizados sem aprovação expressa do proprietário. O inventário é deliberadamente limitado: não inspeciona DB, storage remoto, áudio/imagens/PDFs, untracked, Git history ou conteúdo externo; arquivos ilegíveis são ignorados. O número local reportado (426 arquivos, 13 snapshots e 14 portfolios) não foi reproduzido no head atual da main e não é inventário global confirmado. |
 
### Falhas, privacidade e sobreposição
- Golden Runtime Witness do head #100 falhou no passo `Verify Golden witness artifact redaction`, run `42165135953`, job `127719733745`: o arquivo `scripts/golden-runtime-witness-redaction-self-test.mjs` não existia no checkout antigo. O witness/migrations anteriores passaram, mas o artifact foi enviado mesmo após a falha.
- Os logs desse run imprimiram identificador e e-mail de learner realista. Isso é exposição de PII em log/artifact de Actions; não reproduzir os valores. A main atual já usa fixture sintética e o redaction self-test. Nenhuma limpeza de artifact/log foi executada nesta auditoria.
- #107 e #196 são lanes concorrentes sobre os mesmos três arquivos de política/inventário/self-test. #107 tem os scripts npm `privacy:inventory` e `privacy:inventory:self-test`, mas não inclui o gate de privacy no workflow Student Dashboard. #196 inclui o gate de CI (run `50750493899`: PASS), mas não inclui os scripts npm no `package.json`.
- A versão #100 do documento tem conteúdo exclusivo útil: detalhamento explícito dos limites de leitura UTF-8/binários, critérios de aceite e necessidade de allowlist/policy adicional. A consolidação final deve preservar esse conteúdo, manter os scripts npm da #107 e o gate CI da #196. #100, #107 e #196 não devem ser mergeadas em paralelo.
- Workflows #100: Student Dashboard Contract SUCCESS e Coordination Runtime Witness SUCCESS; Golden Runtime Witness FAILURE pelo arquivo de redaction ausente. Isso não é falha do scanner de privacidade; é uma falha de witness/harness na branch antiga.
- **Destino:** não mergear #100 como está. Manter a análise e os critérios exclusivos para incorporação seletiva na lane única #196; aguardar revisão final da #107/#196 antes de decidir merge/fechamento. Não aprovar prazos de retenção nem executar exclusões.
- Próxima PR da fila: **#104**.

## Fechamento da auditoria profunda — PR #104 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #104 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #105 | A #104 foi fechada como superseded pela #105, rebaseada na main atual e merged no commit `c7b63aad7f16b506d5856791dd2a83ce840ece46`. Escopo exclusivo: política explícita para Transcript órfão sem PipelineRun, primeiro attempt sobre o mesmo Transcript preservando identidade/hash, retry de FAILED, skip de COMPLETED/PROCESSING, fixture sintética do Golden Runtime Witness, redaction self-test e retry-state witness em Postgres descartável. O SHA da #104 falhou em dois gates: Student Dashboard Contract por regex incorreta na assertion do branch órfão; Golden Runtime Witness porque o retry-state witness usava top-level await com saída CJS. Reviews também identificaram risco de normalizedRunIdentity derivada do Drive export novo enquanto o conteúdo processado vinha do Transcript antigo, e assertion obsoleta em pipeline-attempts-self-test. A #105 corrigiu todos esses pontos, removeu next/font/google para evitar build dependente de rede e foi merged. |
 
### Prova integrada da #105
- #105: **MERGED**, commit `c7b63aad7f16b506d5856791dd2a83ce840ece46`; compare confirma que é ancestral da main atual.
- No SHA final #105, Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness SUCCESS; comentário de execução registra 5/5 required checks, Preview READY, TypeScript/self-tests locais PASS.
- Witness descartável verificou: legacy FAILED → attempt 2; retry concorrente shared FAILED com claim único; COMPLETED skip; PROCESSING sem duplicação; Transcript órfão → attempt 1 no mesmo Transcript, sem duplicar fonte, preservando conteúdo/hash e sem usar hash de Drive mais recente. Provider foi mockado e retornou HTTP 503; `productionTouched=false`, `externalProviderContacted=false`.
- Read-back na main atual confirmou helper `resolveExistingDriveTranscriptDisposition`, redaction self-test, retry-state witness, pipeline-attempts self-test corrigido e stacks de fontes locais/sistêmicas sem `next/font/google`.
- Nenhuma Production DB, Drive real, learner real, migration, retry de aluno ou automação foi acionada nesta auditoria.
- Próxima PR da fila: **#107**.

## Fechamento da auditoria profunda — PR #107 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #107 | NÃO MERGEAR SEPARADAMENTE — PRESERVAR SCRIPTS NPM NA LANE #196 | PR aberta, head `bff5899567f49669ffaf23992ce0838961446f7f`, 4 arquivos/156 adições. Recompõe a política de retenção e o inventário limitado sobre main atual, corrige a declaração do escopo, mantém scanner/self-test e acrescenta os scripts npm `privacy:inventory` e `privacy:inventory:self-test`. Os três workflows exatos terminaram SUCCESS. O Student Dashboard Contract, porém, não executou o self-test de privacidade: seus passos foram TypeScript, Dashboard contract, Canonical strict, G6 authority e Next build. A main atual ainda não contém os quatro arquivos nem os scripts. A PR #196 repete a política e os mesmos scripts de inventário/self-test, acrescenta o gate de CI, mas não inclui os comandos npm no `package.json`. Não mergear #107 em paralelo com #196; preservar seus dois scripts npm na consolidação única da #196. |

### Conteúdo e limites
- O scanner lê somente `git ls-files`, classifica padrões conhecidos de caminho e procura apenas strings semelhantes a e-mail e URLs Google Docs; saída limitada a contagens/categorias, sem valores ou paths. Não é PII/DLP abrangente.
- A política de retenção continua proposta; prazos 12/24/90/180 dias/meses não aprovados para operação. Não implementar exclusão, anonimização, TTL ou alteração de dados com base nela.
- #107 removeu a seção longa e os critérios de aceite explícitos presentes em #100; preservar esses critérios na consolidação final. A #196 é a única lane adequada para o gate CI, mas precisa recuperar os scripts npm e os detalhes de escopo/aceitação antes de qualquer merge.
- **Destino:** manter #107 sem merge separado; transportar scripts npm para #196. Não fechar/mergear #107 automaticamente antes da consolidação final da #196. Próxima PR: **#108**.

## Fechamento da auditoria profunda — PRs #108–#111 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #108 | NÃO MERGEAR COMO UMBRELLA — PRESERVAR APENAS DELTAS ÚNICOS EM PRs FOCADAS | PR aberta/draft, head atual `06bd1f39ff0b7e9213c93af4e87452b6d81ac8e4`, 82 commits, 37 arquivos, comparação 82 ahead / 253 behind main; nenhum workflow no head atual. O body ainda cita heads e baselines antigos. Grande parte da engine/testes foi repartida em #109–#111. Deltas não cobertos por elas nem pela main: (1) guard G6 na rota específica `/api/journey/gustavo/check-in`, que exige relação autorizada mas ainda usa identificador/answer-set/journeyKey fixos; (2) `lib/pipeline/provider-health.ts` e endpoint `/api/health/providers` protegido por `PRIME_HEALTH_TOKEN`, sem teste direto específico e ausente da main; (3) documentação Item 8. A documentação Item 8 contém uma afirmação histórica de autorização para teste sintético em Production, mas o próprio corpo da #108 reconhece conflito com Issue #112, que proíbe mutações Production; essa afirmação não é autorização executável e Gates A/B/C continuam BLOCKED/NOT STARTED. `vercel.json` também desativa deploy da branch específica, não é mudança a carregar para main. Não mergear o pacote de 37 arquivos. Preservar os dois deltas de código em PRs focadas, com teste/escopo próprio; rejeitar a cópia antiga do Item 8 e os artefatos/baselines obsoletos. |
| #109 | NÃO MERGEAR SEPARADAMENTE — PRESERVAR WITNESSES EXCLUSIVOS NA CONSOLIDAÇÃO #110/#111 | PR aberta, head `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f`, 25 commits/14 arquivos, 25 ahead / 253 behind. Golden Runtime Witness, Coordination Runtime Witness e Student Dashboard Contract SUCCESS; PRIME Production Dependency Audit FAILURE. O artifact reportou 27 advisories de produção no snapshot 06/11: 3 critical, 13 high, 10 moderate, 1 low. Conteúdo útil: `student-isolation-witness.ts` (relação A→A/A→B, guardian/revogação, seleção teacher/ambígua) e `providers-health-witness.ts`/self-test. Esses witnesses devem ser comparados e preservados onde acrescentem cobertura em relação ao G6 witness da #110 e aos specs da #111. A auditoria falha deliberadamente com high/critical; não ignorar nem chamar de correção. Não mergear #109 em paralelo. |
| #110 | NÃO MERGEAR COMO ESTÁ — CANDIDATA DE IMPLEMENTAÇÃO CENTRAL, COM BLOQUEIOS | PR aberta, head `c7b2355702fce7d37026dad7c80bf4484afd8f32`, 38 commits/25 arquivos, 38 ahead / 253 behind. Os quatro workflows exatos terminaram SUCCESS, mas o Dependency Security Audit é apenas relatório e não gate: reportou 3 critical, 13 high, 10 moderate, 1 low e mesmo assim concluiu SUCCESS. Codex deixou três findings P2 ainda presentes no head atual: (1) após G5 VERIFIED e falha transitória de finalização, não há ação de recuperação; o formulário G5 desaparece e retry espera `ReviewTask/PublicationReviewApproved`, não `ValidationTask/TeacherAuthorityDecisionRecorded`; (2) G6 witness escreve `\\\\n` literal depois do JSON, não newline, tornando artifact inválido; (3) erro `Stored shared-run identity no longer matches the preserved transcript` não é classificado como conflito 409 e cai em 500. Adicionalmente, `recordTeacherAuthorityDecision` verifica apenas role teacher/admin, sem provar escopo de atribuição teacher→learner; precisa decisão de produto e teste fail-closed. O GET admin-only `meet-healthcheck` pode renovar token OAuth armazenado; isso é efeito externo e não foi invocado. A implementação de Teacher Authority/finalização, retry API, G6 boundary e Meet health é a principal base de código a preservar, mas só após corrigir os bloqueios, reconciliar com main atual e reexecutar exact-head CI. |
| #111 | NÃO MERGEAR SEPARADAMENTE — CONSOLIDAR A SUÍTE DE REGRESSÃO COM #110 | PR aberta, head `1d331ea9db3d14790575ec95df74bffaedadd63a`, 29 commits/17 arquivos, 29 ahead / 253 behind. Golden Runtime Witness, Student Dashboard Contract e Coordination Runtime Witness SUCCESS; suíte PRIME 16/16 PASS. Dependency Audit FAILURE com o mesmo snapshot de 27 advisories (3 critical, 13 high, 10 moderate, 1 low). Specs de retry legado/compartilhado, GL-003, G6 e provider fallback são cobertura complementar importante para #110; contudo não substituem a implementação de Teacher Authority/finalização da #110, e o audit failure bloqueia a aceitação. Consolidar specs e witnesses com a #110, mantendo o gate de dependências bloqueante e exigindo reexecução contra main atual. |

### Relação entre as quatro PRs e decisão de consolidação

- As quatro branches partem do merge base antigo `c7b63aad7f16b506d5856791dd2a83ce840ece46` e estão 253 commits atrás da main consultada em 23/12. O head atual da #108 não tem workflows; não usar sucessos históricos de outros SHAs como prova atual.
- #108 é o umbrella antigo; #109 e #111 são suites/witnesses parcialmente sobrepostos; #110 contém a implementação central. Não fazer quatro merges independentes.
- Uma única integração futura precisa combinar: implementação da #110 corrigida; cobertura complementar de #109/#111; provider-health/Gustavo guard da #108 em PRs focadas; auditoria de dependências realmente bloqueante e atualizada; documentação de Issue #58 sem afirmar aceite Production.
- Os resultados de dependências acima são snapshots de 06/11, não diagnóstico atual da main. Reexecutar sobre o SHA que for candidato a merge; não declarar remediado nem aceitar risco por agregados antigos.
- Item 8 de Issue #58 permanece BLOCKED/NOT STARTED enquanto não houver autorização vigente e explícita, ambiente de teste separado e execução humana controlada. A documentação antiga não substitui isso.
- Nenhuma migration, retry, OAuth refresh, healthcheck externo, learner/Teacher Authority write, deploy, merge ou alteração no freeze foi executada nesta auditoria.
- Próxima PR da fila: **#168**.

## Fechamento da auditoria profunda — PR #168 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #168 | NÃO MERGEAR — DUPLICATA EXATA DA #177; SUPERSEDED PELA #195 | PR aberta, branch `lot-h/dependency-remediation`, head exato `52a792169310db28b4616a1d881e86cec5b080a2`, 7 commits, 3 arquivos, 7 ahead / 247 behind main. O corpo da PR tem HEAD desatualizado, mas a metadata do run confirma que o workflow #42769864240 executou no SHA `52a792...`. Quatro workflows no head passaram: Dependency Audit Report, Golden Runtime Witness, Coordination Runtime Witness e Student Dashboard Contract. A remediação aplica pisos Firebase/gRPC/XML/form-data/protobuf, OIDC 4.0.8, PostCSS 8.5.23, nanoid/source-map-js e Prisma CLI 5.22.0. A auditoria registrada informa 0 critical, 0 high e 8 moderate em produção; o restante moderado permanece documentado, não eliminado. |
 
### Duplicação e sucessora
- #177 tem os mesmos três arquivos e os mesmos blob SHAs de #168: `package.json`, `package-lock.json` e `docs/audits/LOT-H-EXECUTION-2026-11-10.md`. Não há diferença funcional entre as duas branches.
- #195 declara explicitamente que reaplica Lot H sobre main atual sem mergear #168/#177; atualiza ainda `fast-xml-builder` para 1.3.2, `protobufjs` para 7.6.6 e adiciona overrides de `cross-spawn`, `websocket-driver` e `fast-xml-parser`. #195 está em Draft, tem quatro workflows SUCCESS, reporta 8 moderate/0 high/0 critical em produção e Preview rate-limited. É a lane atual a revisar; não significa que #195 esteja pronta para merge.
- #168/#177 usam base antiga `fa2e028...`; não aplicar seus lockfiles sobre a main atual. #195 usa base mais recente (21/12), embora ainda esteja 124 commits atrás da main consultada em 23/12.
- **Destino:** não mergear #168 nem #177. Preservar a intenção da remediação exclusivamente pela #195, sujeita à auditoria própria, revisão de advisories moderados e validação de Preview. Nenhum pacote/lockfile foi alterado nesta auditoria.
- Próxima PR da fila: **#169**.

## Fechamento da auditoria profunda — PRs #169, #170, #171, #175, #176, #177 e #178 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #169 | NÃO MERGEAR COMO ESTÁ — SUBSTITUÍDA PELAS LANES #178/#197 | PR aberta, 25 arquivos, head `090f8e514d50060b9755dec4f490491fdd68e127`, 37 ahead / 251 behind; cinco workflows SUCCESS. Remove Firestore runtime, adapter e scripts de escrita, altera snapshots para fonte histórica, separa contagem publicada e muda o dependency audit para comparação de delta com a base. A mudança do audit deixa de bloquear high/critical preexistentes e só bloqueia regressões; a main atual mantém gate read-only estrito para high/critical, sem auto-fix/push. Não adotar a flexibilização sem política explícita. A #178 contém a versão mais completa de data provenance/admin labels e #197 reimplementa a remoção do runtime sobre main mais recente. A decisão de manter ou remover o script de manutenção Firestore e sua dependência precisa ser explícita; #197 documenta que ainda existe um writer legado. Não mergear #169 isoladamente. |
| #170 | NÃO MERGEAR — STATUS DE FRESCOR INCORRETO; CORRIGIDO NA #178 | PR aberta, 22 arquivos, head `f2aae0ba323085199f4d0c0af9b988a96aabbb4e`, 3 ahead / 251 behind. Quatro workflows SUCCESS; Dependency Audit Report FAILURE por high/critical no snapshot de dependências. Defeito funcional confirmado em `classifyAdminDataAvailability`: `Boolean(latestPipelineStatus)` classificava qualquer status — inclusive `failed`/tentativa — como dado atual; `learningRecordStatus` também virava ready por status de pipeline. A #178 corrige: somente published report conta para estado mixed; latest pipeline status isolado não torna o perfil atual. Não mergear #170. |
| #171 | NÃO MERGEAR COMO SNAPSHOT DOCUMENTAL — PRESERVAR APENAS CORREÇÕES AINDA AUSENTES | PR aberta, 6 arquivos documentais, head `7e3798847e95a8e704e604beeb4e19358403d1c5`, 24 ahead / 250 behind, 3 workflows SUCCESS; Vercel deployment CANCELED, sem Preview URL. Contém 752 linhas append-only com reconciliação Issue #58/#112 e correção da distinção entre `/api/admin/process-drive` (503 sob freeze, sem payload) e `/api/admin/learning-machine/run` (session/admin, sem freeze no baseline e com payload fallback). O finding P2 foi respondido e a thread resolvida; o Codex review do SHA exato não encontrou issues. Porém, main já contém supersession addenda de 21/12 no protocolo GL-003, Runtime Register e Drive Trigger; o TODO histórico declara não ser autoridade; handoff e closure ledger foram atualizados diretamente nesta rodada. Não reaplicar os snapshots de 11/11–16/11 nem copiar as antigas contagens/status. Preservar apenas route-specific details que ainda sejam úteis e atuais. |
| #175 | MERGE CANDIDATE APÓS REBASE — DOCUMENTAÇÃO/ASSET ÚNICO | PR aberta, 3 arquivos, head `7f77c2750a2e9a9bb721d988eb5c5567702ac0b9`, 3 ahead / 250 behind; três workflows SUCCESS e Vercel Preview READY. Adiciona PNG executivo, Mermaid editável e HTML/CSS determinístico da cadeia Aula real → Transcript/proveniência → Evidence → Learning Signal → Teacher Insight → Teacher Authority → Canonical Learning Record → Dashboard/Portfólio → próxima intervenção. O diagrama afirma explicitamente que o witness E2E real ainda está pendente; distingue a decisão do professor e o estado operacional do Dashboard da memória longitudinal do Portfólio. Os três caminhos são únicos e não foram encontrados na main. Recomenda-se preservar e integrar após rebase/confirmar asset e fontes, sem alterar código, arquitetura ou status de execução. Não foi mergeada nesta auditoria. |
| #176 | NÃO MERGEAR SEPARADAMENTE — FREEZE ABSORVIDO PELA #222/#178 | PR aberta, 11 arquivos, head `24a5a4722c7358bf417f5e0525b10a44d9d4b566`, 12 ahead / 250 behind; três workflows SUCCESS. Protege REST manual, retry, Server Action e UI do inbox com `PIPELINE_AUTOMATION_FROZEN`, além de separar contagem de snapshot da contagem publicada e corrigir protocolo GL-003. A mesma proteção de código foi refeita sobre main mais recente na #222 (6 ahead / 73 behind, três workflows SUCCESS); #178 também a inclui. As correções de autoridade GL-003 já têm supersession mais recente em main (21/12). Não mergear #176 em paralelo; usar #222 como lane focada para freeze e preservar somente docs não cobertos. |
| #177 | NÃO MERGEAR — DUPLICATA EXATA DA #168; SUPERSEDED PELA #195 | PR aberta, 3 arquivos, head `7ec40a595f1325b3e9d19c5d761dcfc0f62f538c`, 3 ahead / 250 behind; quatro workflows SUCCESS. Os três blob SHAs (`package.json`, `package-lock.json`, Lot H execution record) são idênticos aos da #168. A #195 reaplica Lot H sobre main mais recente e acrescenta overrides adicionais. Não mergear #177 nem reaplicar lockfile antigo. |
| #178 | NÃO MERGEAR COMO ESTÁ — PRESERVAR PROVENIÊNCIA, NÃO O PACOTE | PR aberta, 32 arquivos, head `e909527400df00fb2dc5f71a8ed58cea57b2d900`, 49 ahead / 250 behind; cinco workflows SUCCESS. Traz o modelo mais completo de disponibilidade: Neon/current, mixed Neon + perfil histórico, historical snapshot e unavailable; somente published report projections estabelecem mixed; PortfolioProjection só é exposto quando `sourceRunId` corresponde a Class Report published. Corrige a falha da #170 e rotula contagens/estados no admin dashboard. Porém, o manual REST ainda aceita `parseTranscriptPayload(body)` quando `sourceFileId` não é enviado, violando a exigência de origem Drive canônica antes de qualquer futuro unfreeze. O freeze bloqueia o endpoint agora, mas não corrige o fallback latente. O Preview ficou BUILDING e Vercel events retornou 403; logs não inspecionados. Inclui `PRIME_CURRENT_RETURN_POINT_2026-11-23.md`, que criaria um segundo ponto concorrente; não integrar esse arquivo. Os controles de freeze devem vir da #222, a remoção runtime pode vir da #197, e o modelo mixed/admin provenance deve ser rebaseado como mudança focada. Não mergear #178 em bloco. |

### Consolidação necessária — Firebase, snapshots e freeze
- Main atual ainda contém `lib/firebase-admin.ts`, a rota de diagnóstico Firestore e o writer de manutenção; não afirmar que Firebase Admin foi removido da main.
- #197 é a remoção runtime mais estreita e mais recente (2c43edc, 17 ahead / 128 behind), mas não contém o estado `mixed` nem os rótulos/admin counts da #178. Também preserva `scripts/upsert-student-firestore.mjs` e `firebase-admin` deliberadamente. #178 tem melhor provenance/admin labeling, mas é mais antigo e ainda tem fallback de payload.
- A futura integração deve combinar: runtime isolation da #197; estados mixed/historical/unavailable e admin published-vs-historical da #178; freeze focado da #222; e política explícita sobre manter ou remover o writer Firestore legado. Nenhuma dessas PRs foi mergeada aqui.
- O manual Learning Machine route ainda aceita payload fallback na main; antes de qualquer futuro unfreeze/manual witness, deve exigir canonical `sourceFileId`. A #192 é a próxima PR da fila e trata exatamente dessa fronteira.
- Nenhuma execução, retry, OAuth refresh, migration, alteração de Firestore/Neon, deployment, merge ou unfreeze foi feita nesta auditoria.
- Próxima PR da fila: **#192**.

## Fechamento da auditoria profunda — PR #192 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #192 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #206 | PR fechada como superseded, head `c3a22c549e1977edf7c32251353bf9a564972b2d`, 2 arquivos, 2 commits, 2 ahead / 255 behind. Exclui `parseTranscriptPayload` do manual Learning Machine endpoint, exige `sourceFileId` canônico e responde 400 `canonical_drive_source_required` quando ausente; adiciona duas assertions ao shared-machine behavioral self-test. Três workflows exatos SUCCESS e Vercel Preview READY. A #206 está MERGED no commit `047bccae41c6c46ff9380873f42e143e7cc4a942`; read-back na main atual confirma que a rota rejeita sourceFileId ausente e não contém fallback `parseTranscriptPayload`, e que o self-test verifica ambas as invariantes. Não reabrir nem mergear #192 separadamente. |

- A #192 resolve o fallback raw-body identificado nas #178 e #222 para o endpoint manual; não remove por si só o bloqueio global de execução nem autoriza manual witness.
- Nenhum endpoint foi invocado; nenhuma ingestão, retry, Production write ou unfreeze ocorreu nesta auditoria.
- Próxima PR da fila: **#193**.


## Correção de governança — PR #42 (2026-12-23)
A classificação anterior `CLOSED_BY_USER_DIRECTION` foi incorreta e é revogada. O usuário não determinou descartar nem deixar de analisar a #42. A PR está `closed/unmerged` no GitHub desde 25/09/2026, e seu próprio corpo histórico diz para não fazer merge integral da branch obsoleta; isso NÃO elimina o dever de recuperar e incorporar seletivamente o trabalho válido. A revisão semântica da #42 recebeu decisão de destino: não mergear a branch histórica inteira; preservar documentos e resultados, manter código/data atual da main e encaminhar lacunas específicas para correções/testes focalizados. Isso é decisão sobre a PR, não declaração de que todas as capacidades estão implementadas. Nenhum trabalho do usuário deve ser descartado por causa do estado fechado da PR.


### PR #42 — resultado da primeira comparação semântica (ainda sem decisão final)
- O componente atual na main usa JourneyPresentationConfig; a configuração de Gustavo está isolada na rota pública. O componente histórico com lógica fixa de Gustavo não deve ser cherry-picked.
- #217 e #227 ainda não estão mergeadas e têm contratos de apresentação diferentes; reconciliar com o contrato atual antes de qualquer integração.
- Eduarda: 7 attendances e 7 reports permanecem; os conceitos concept-vs-language, try-first e dashboardExperience da branch não aparecem como registros separados na main. Não descartar sem mapear equivalência.
- Louise: B1/B2 e quatro lesson IDs permanecem; sourceDocumentIds/sourceHashes estão nos lessonRecords atuais e os gaps antigos aparecem em legacySourceGaps. Ainda mapear progress trackers e objetivos exclusivos.
- Nenhum JSON foi alterado. A #42 continua pendente; contagem permanece 41 decisões finais / 77 e 36 pendências.

- Refinamento da #42: Eduarda experienceMode substitui dashboardExperience; concept-vs-language e try-first estão semanticamente presentes em objetivo/foco/Geography/nextAction/independent-task-performance. Louise tem correspondências prováveis de trackers; historicalMemory foi remodelado como legacySourceGaps. Falta validar conteúdo e evidência por lessonId; nenhum dado foi alterado.


## Fechamento da auditoria profunda — PRs #59–#61 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #59 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #65 | Head final `20c7ffee7320257b138c2bd74f903fbcebba413c`, 40 commits/16 arquivos; compare com main atual: 6 ahead/533 behind e 4 paths de delta. Exact-head workflow Student Dashboard Contract SUCCESS (`36189472142`) e Preview READY (`dpl_5zTReCGgibGSsLb555GoYRZocZHW`). A main contém shared-runner, run-history, shared-run-contract, behavioral-boundary, canonical-continuation, self-test e migration `20260925013000_add_shared_learning_machine_runner_state`. PR #65 foi merged (`57e2d633f0f6b1a87a3f13fa1baec1783e47f877`) e declara preservar o estado final da #59. Não reintroduzir branch antiga. A migration Production e E2E real continuam não comprovadas. |
| #60 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #65 | Head `a55657fb165989b8ca561a44acd7caf7826de246`, 4 commits/3 arquivos; compare 4 ahead/565 behind. Exact-head Student Dashboard Contract SUCCESS (`36164723293`) e Preview READY (`dpl_B1JLKDJ4cFW7qXPzDgLNaAXVAaei`). A main contém `canonical-dashboard-bridge.ts`, integração em `student-data.ts` e self-test de projeção. A #65 integrou o read bridge com #59. Não aplicar branch isolada. |
| #61 | NÃO MERGEAR SEPARADAMENTE — ABSORVIDA PELA #65 JUNTO COM #64 | Head `66478b0f1dab001f193a33f27c5add6a85a36f81`, 13 commits/12 arquivos; compare 13 ahead/565 behind. Dois workflows exact-head SUCCESS (`36164112864`, `36164112870`) e Preview READY (`dpl_AtvXk4jt383qUTfuHL8AGVhA2GXH`). Main contém auth, contract, store, endpoints de events/ack, migration Phase 1 e self-test. A #64 Phase 2 também está fechada sem merge próprio e seu merge commit consta em #65; main contém dispatcher, claim route, active contract, dispatch core, self-test e migration Phase 2. #65 merged no commit acima. Não duplicar Phase 1/2. |

**Limite comum:** #65 comprova integração no repositório; não comprova migration Production, secret externo, GitHub→Pipedream→Neon real, ACK em Neon ou wake automático. Nenhuma migration Production ou ativação foi executada nesta revisão. Próxima pendência da fila: #193.

- Novo achado de UI #42: EvidenceStatus na main só renderiza not-available; para teacher-validated/portfolio-confirmed retorna null e CurrentStateCard usa borda neutra. O firewall removeu labels técnicos, mas o sinal visual azul de confirmação docente precisa ser preservado em linguagem learner-friendly. Lacuna registrada na matriz; sem alteração de UI nesta rodada.


## Decisão final da PR #42 — 2026-12-23
**NÃO MERGEAR A BRANCH HISTÓRICA COMO PACOTE. PRESERVAR E INCORPORAR SELETIVAMENTE.** Os 23 commits/12 caminhos foram inventariados e comparados com a main e sucessoras. Os seis documentos estão preservados no diretório de proveniência; a semântica dos 17 blocos e 15 critérios está mapeada na matriz; a neutralização do componente compartilhado já está na main via JourneyPresentationConfig; os dois perfis de learner não serão sobrescritos e seus conteúdos foram mapeados para estruturas atuais. Os pontos ainda sem prova ficam como follow-ups explícitos: sinal visual azul de confirmação docente; testes executáveis faltantes do Golden Witness; lifecycle persistido de Awareness; prova de segunda configuração Family Journey; validação final da equivalência de trackers/objetivos por lessonId. O estado closed/unmerged do GitHub não foi decisão do usuário. Não houve alteração de dados, merge da branch histórica ou deploy. A #42 passa a contar como PR tecnicamente revisada com destino final, sem significar encerramento das lacunas do produto.


## Fechamento da auditoria profunda — PR #193 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #193 | NÃO MERGEAR COMO ESTÁ — PRESERVAR O ONE-SHOT E CONSOLIDAR COM O FREEZE DA #222 APÓS CORREÇÕES | Head `72974f525d5cccc9a5fbd30d53ef37c78d9b3388`, 25 commits/11 arquivos, 25 ahead/298 behind main. Quatro workflows exact-head SUCCESS: Golden Runtime Witness, Agent Coordination Bus, Coordination Runtime Witness e Student Dashboard Contract. O Golden Runtime Witness executou em Postgres descartável e passou os cenários de token concorrente, replay, source errado, expiry e janela excessiva; não é witness Production. Comentário Vercel mostra Preview READY, mas não vincula explicitamente esse deployment ao SHA atual; não contar como exact-head Preview confirmado. |

### O que deve ser preservado
- Token de alta entropia armazenado apenas como SHA-256; consumo atômico por UPDATE condicional; vínculo ao sourceFileId; expiração máxima de 15 minutos verificada no consumo; token consumido antes da aquisição Drive; endpoint exige sessão admin e rejeita cross-origin; não aceita transcript montado pelo caller.
- A main atual ainda permite as rotas comuns de manual run/retry e ação do inbox apesar de PIPELINE_AUTOMATION_FROZEN=true. #193/#222 fecham esse bypass; o manual one-shot deve permanecer separado e só passar com autorização específica.

### Bloqueios antes de merge
1. A tabela não tem lifecycle de revogação: faltam revoked_at, revoked_by, motivo e evento de auditoria durável de emissão/revogação/consumo. O requisito de lifecycle completo não está satisfeito.
2. O consumo verifica apenas authorized_by <> '' e NÃO compara authorized_by com requestedBy. A identidade que aprovou a autorização não fica vinculada à identidade admin que a consome.
3. A migration não tem CHECK constraints para authorized_by não vazio, authorized_at não futuro ou janela <=15 min. A documentação diz que o banco rejeita esses dados; na realidade, a query de consumo os rejeita. Corrigir a afirmação/documentação e decidir se os invariantes também devem ser constraints.
4. O token é consumido antes da leitura Drive; qualquer falha de aquisição queima a autorização e exige nova emissão. É seguro contra replay, mas deve ser explícito no procedimento de operação.
5. A #193 contém os mesmos freeze changes de #222 nos quatro caminhos de manual/retry/UI. Não manter duas cópias concorrentes: consolidar em uma só lane, preservando o endpoint one-shot como exceção explicitamente autorizada e mantendo as rotas ordinárias bloqueadas.

**Destino:** manter #193 sem merge isolado; transportar a autorização one-shot para consolidação com #222 após implementar revogação/audit trail e binding de identidade. Migration continua não aplicada; nenhum token/linha foi provisionado; nenhum source foi executado; nenhuma Teacher Authority foi criada; nenhum merge/deploy/Production write ocorreu. Próxima PR: #194.


## Fechamento da auditoria profunda — PR #194 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #194 | NÃO MERGEAR A BRANCH DOCUMENTAL — RELATÓRIO ÚNICO PRESERVADO NA MAIN | PR aberta/draft, head `bfa437fa359feae811037ab9f17e10d89575106e`, 4 commits/1 arquivo, compare 4 ahead/300 behind. Três workflows GitHub Actions no SHA exato SUCCESS (Golden Runtime Witness, Coordination Runtime Witness, Student Dashboard Contract); Vercel bot reportou Preview READY, sem necessidade de tratá-lo como Production. O único arquivo não existia na main e contém evidência detalhada que não estava no ponto único: 20/20 migrations finalizadas, 16/20 checksums verificados, quatro fontes históricas ausentes; 31 tabelas/424 colunas Production versus 27 modelos/373 campos Prisma; quatro tabelas físicas de autoridade sem modelos; 98/98 índices esperados presentes e 117 físicos; cinco triggers de autoridade habilitados; um candidate persisted sem review/canonicalization/projection; `transcripts.pipelineRunId` classificado como resíduo da migration expand-phase, com contraction ainda não localizada. O relatório foi copiado integralmente para `docs/operations/NEON_PRODUCTION_RECONCILIATION_2026-12-21.md` na main pelo commit `7e1e84963c8f551cfc9df01daacb7e5d1753a391`, com nota de proveniência e limite temporal. A PR original não precisa ser mergeada para preservar o relatório. |

**Limite:** o documento é snapshot read-only de 21/12/2026; não é nova leitura do Neon em 23/12, não fecha T1/T2, não prova teacher lifecycle/E2E e não autoriza migration/DDL. Quatro hashes, contraction e nullability drift permanecem abertos. Nenhuma escrita Production ocorreu. Próxima PR: #195.


## Fechamento da auditoria profunda — PR #195 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #195 | NÃO MERGEAR HEAD ATUAL — REBASEAR NA MAIN E REVALIDAR | Head `ef474e3d1c54413afd3b20e5a6c79147e0b8a8ff`, 5 commits/2 arquivos, compare 5 ahead/185 behind main. O diff é limitado a package.json/package-lock e continua relevante: main ainda tem @vercel/oidc 3.8.4, PostCSS ^8.4.32 e nenhum override; #195 atualiza OIDC 4.0.8, PostCSS 8.5.23, Prisma CLI 5.22.0 e 12 grupos de overrides, incluindo cross-spawn, websocket-driver, fast-xml-parser/builder, protobufjs, grpc-js e Firebase/gRPC/XML/form-data. Quatro workflows exact-head SUCCESS: Dependency Audit Report (`50750441894`), Student Dashboard Contract (`50750441888`), Golden Runtime Witness (`50750441909`) e Coordination Runtime Witness (`50750441931`); npm ci PASS. O artifact audit (`17416261376`) foi baixado e conferido: 8 moderate, 0 high, 0 critical; os 8 itens são firebase-admin/Google Cloud Firestore/Storage/gaxios/google-gax/retry-request/teeny-request/uuid. O log do npm ci também imprimiu 19 moderate no install tree; o relatório de produção `npm audit --omit=dev` contém 8. Preview Vercel está rate-limited; não há Preview READY. |

**Destino:** preservar a remediação como candidata, mas não integrar esse head antigo. Rebasear sobre main atual e reexecutar os quatro workflows, novo audit e Preview. Os 8 moderados permanecem concentrados na cadeia Firebase Admin/gaxios; #197 ainda mantém firebase-admin como dependência do script legado, portanto não declarar vulnerabilidades zeradas. Nenhuma dependência da main foi alterada; nenhum secret, OAuth, banco, learner ou Production foi tocado. Próxima PR: #196.


## Fechamento da auditoria profunda — PR #196 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #196 | NÃO MERGEAR COMO ESTÁ — RESTAURAR NPM SCRIPTS E DETALHE DE ESCOPO; REBASEAR | Head `387b874030bf9a9a2c419f8e104270b862aaf76f`, 8 commits/4 arquivos, compare 8 ahead/189 behind main. Três workflows exact-head SUCCESS: Golden Runtime Witness (`50750493819`), Student Dashboard Contract (`50750493899`) e Coordination Runtime Witness (`50750493835`); o gate do Student Dashboard inclui o bounded privacy inventory self-test. O inventário é deliberadamente limitado a tracked files, padrões de caminho e dois padrões de conteúdo (e-mail e URLs Google Docs); saída só agrega contagens e não imprime valores/caminhos. Não é PII/DLP abrangente e não inspeciona banco, storage remoto, áudio, imagens, PDFs, Git history ou arquivos untracked. A política de retenção é proposta, sem aprovação; não executa exclusão, TTL, anonymization, migration ou job. |

### Conteúdo que precisa ser preservado na consolidação
- #196 reutiliza os scripts e política da #107; #100 contém detalhes adicionais de escopo real e critério de aceite. Não perder o aviso de que resultado negativo significa apenas que os dois padrões não foram encontrados dentro do escopo limitado.
- **Gap confirmado:** o `package.json` da main e o head #196 não contêm os scripts `privacy:inventory` e `privacy:inventory:self-test`, embora #100/#107 os adicionem. O workflow chama `node` diretamente, então o CI passa, mas os comandos npm acordados não estão disponíveis. Reintroduzir os dois scripts npm antes de aceitar a consolidação.
- Preservar o critério de aceite de #100: inventário local e CI, limitações explícitas/testadas, exclusão futura com dry-run/confirmação/recibo e aprovação do owner para prazos definitivos. O #107/#196 têm versão resumida; conservar a formulação mais completa de #100.
- Os prazos (90 dias áudio, 180 dias eventos, 24 meses fontes/evidências etc.) continuam proposta, não política operacional ou aconselhamento jurídico.

**Destino:** não mergear este head antigo (189 commits atrás). Rebasear em main, restaurar npm scripts e detalhes exclusivos de #100, rerodar CI e confirmar Preview. Nenhum dado foi apagado, anonimizado ou migrado. Próxima PR: #197.


## Fechamento da auditoria profunda — PR #197 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #197 | NÃO MERGEAR HEAD ATUAL — REBASEAR E REVALIDAR | Head `2c43edc9c7b360c816e01e9580abce8915407a74`, 17 commits/9 arquivos, compare 17 ahead/193 behind main. Três workflows exact-head SUCCESS: Coordination Runtime Witness (`50750526868`), Golden Runtime Witness (`50750526904`) e Student Dashboard Contract (`50750526855`). Vercel Preview rate-limited; nenhum Preview/Production é reivindicado. O diff é focado: remove Firestore imports/lookup da dashboard runtime, elimina shim `lib/firebase-admin.ts`, mantém diagnóstico `firestore-auth-check` como HTTP 410, adiciona `LearningDataStatus` (current/historical/unavailable), aviso learner-facing e self-test. O code search na main confirma que os únicos usos runtime de `getFirebaseFirestore`/`firebase-admin/firestore` estão em `lib/firebase-admin.ts` e `lib/student-data.ts`; o script separado `scripts/upsert-student-firestore.mjs` usa Firebase Admin para upsert e deve permanecer, assim como a dependência `firebase-admin`, enquanto esse maintenance tool existir. |

**Pontos de preservação:** não apagar snapshots históricos; distinguir projeção Neon atual de snapshot histórico e indisponibilidade temporária; não chamar snapshot de estado atual nem Machine proof; manter o endpoint diagnóstico estático 410; preservar o script de manutenção. O PR #169 predecessor é mais amplo e não deve ser mergeado em pacote. Rebase sobre main atual, resolver os 9 arquivos individualmente e reexecutar os três workflows + Preview no SHA final. Nenhum Firestore/Neon/Production/learner write foi executado. Próxima PR: #198.


## Fechamento da auditoria profunda — PR #198 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #198 | NÃO MERGEAR — CHECKPOINT DOCUMENTAL STALE/REDUNDANTE | PR aberta/draft, 2 commits/2 arquivos; compare 2 ahead/162 behind main. Três workflows exact-head SUCCESS; comentário Vercel reporta Preview READY. O patch apenas acrescenta checkpoint ao ponto de retorno e ao Documentation Audit Register, ambos já atualizados diretamente na main com fatos posteriores. O checkpoint parte de `main@e14517be69e501a5d1b774aef8427527ae2053fa`, agora obsoleto. Sua afirmação de que o endpoint manual ainda aceita `parseTranscriptPayload` sem `sourceFileId` está falsa para a main atual: `app/api/admin/learning-machine/run/route.ts` exige `sourceFileId` e não contém `parseTranscriptPayload`. O texto também não contempla as decisões #42/#59–#61/#193–#197 feitas nesta auditoria. Não criar um novo ponto concorrente nem substituir o ponto atual por uma cópia antiga. |

**Destino:** nenhum conteúdo operacional exclusivo precisa ser copiado desta PR; as fronteiras de Issue #112, histórico versus Machine proof e gates já estão no ponto atual/audit register. Manter a PR sem merge. Nenhum código, Production, learner data ou freeze foi alterado. Próxima PR: #199.


## Fechamento da auditoria profunda — PR #199 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #199 | NÃO MERGEAR — NÃO ATUALIZAR HANDOFF HISTÓRICO COMO PONTO CORRENTE; PRESERVAR FATO NO PONTO ÚNICO | PR aberta/draft, 1 commit/1 arquivo, compare 1 ahead/166 behind. Três workflows exact-head SUCCESS e Vercel bot reporta Preview READY. O único arquivo é `PRIME_TODO_AND_HANDOFF_2026-09-21.md`, já marcado como backlog histórico e sem autoridade de handoff. A informação nova válida foi confirmada diretamente na main: webhook Drive e cron chamam `reconcileDriveTranscripts()` quando o freeze está false; webhook reconhece o evento sem executar enquanto congelado e cron retorna 503 freeze. O manual admin route atual exige `sourceFileId` e não contém `parseTranscriptPayload`, portanto a afirmação da PR de fallback caller-supplied está obsoleta/falsa para a main atual. |

**Destino:** não integrar o apêndice na handoff histórica; registrar apenas a evidência de code path no ponto único atual, sem inferir execução automática real. `PIPELINE_AUTOMATION_FROZEN=true` permanece; nenhum webhook/cron/source foi acionado. Próxima PR: #200.


## Fechamento da auditoria profunda — PR #200 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #200 | CANDIDATA A MERGE APÓS REBASE E NOVA VALIDAÇÃO EXACT-HEAD | Dependabot, head `25f8a71712ca8c09ecc7792b45398f39bd1614b8`, 1 commit/3 arquivos, compare 1 ahead/169 behind. Atualiza somente `actions/upload-artifact` de v4 para v7 nos workflows Golden Runtime Witness, Coordination Runtime Witness e Dependency Audit. Quatro workflows exact-head SUCCESS: Student Dashboard Contract (`51153351349`), Golden (`51153351411`), Coordination (`51153351423`) e Dependency Audit (`51153351516`). Vercel Preview READY reportado em `HDeESkJanFpHzX2AYADDppgQVN78`. Os três workflows usam `ubuntu-latest` e mantêm o padrão de archive default; não usam `archive:false`, então o glob múltiplo do Golden continua compatível com o comportamento de arquivo ZIP. A mudança é isolada de runtime/app/learner. |

**Condição:** rebase/sync contra main atual e rerun dos quatro workflows. Por consistência de supply chain, considerar fixar também os dois `@v7` em SHA completo (o workflow de Dependency Audit já usa SHA `cf430e...`); isso é melhoria recomendada, não falha funcional comprovada. Nenhum merge foi executado nesta auditoria. Próxima PR: #201.


## Fechamento da auditoria profunda — PR #201 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #201 | NÃO MERGEAR ATÉ RESOLVER DRIFT DO FAMILY PORTFOLIO; REBASE E RERUN | Dependabot, head `5b94fe6c0b61b721990a87bf0b347472f5ca2a63`, 1 commit/6 arquivos, compare 1 ahead/173 behind. Atualiza checkout v4→v7 em seis workflows. Cinco workflows exact-head SUCCESS: Student Dashboard Contract (`51153362877`), Golden (`51153362720`), Coordination (`51153363074`), Agent Coordination Bus (`51153363521`) e Dependency Audit (`51153363549`). Vercel Preview READY reportado. **Student Family Portfolio Supervision FAILURE** (`51153363423`): checkout v7 passou, geração passou, self-test passou; o gate `git diff --exit-code -- docs/student-portfolios/family-edition` falhou porque o generator altera o arquivo `gustavo-drummond-de-andrade-salgado-family-edition.md`. O diff inclui revisão de narrativa/forças e estados de progresso, não alteração da action checkout. É drift preexistente de conteúdo gerado que este PR expõe; não atualizar automaticamente o portfólio familiar neste bump de action. |

**Destino:** manter sem merge até o drift do Family Edition ser reconciliado por revisão própria, depois rebase e rerun dos seis workflows. A atualização checkout v7 em si passou em cinco workflows; a falha não é prova de incompatibilidade do v7. O release note do v7 inclui bloqueio de checkout inseguro de forks em pull_request_target/workflow_run; os workflows testados usam `ubuntu-latest` e os checkouts exatos passaram. Recomenda-se pin SHA completo em vez de `@v7` para supply-chain consistency. Nenhum conteúdo de learner foi alterado. Próxima PR: #202.


## Fechamento da auditoria profunda — PR #202 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #202 | CANDIDATA A MERGE APÓS REBASE — CONSOLIDAR COM #200/#201 NO WORKFLOW COMPARTILHADO | Dependabot, head `9b24701ca7a992445b5fc8e7ed8d10f3fa30a4bb`, 1 commit/1 arquivo, compare 1 ahead/177 behind. Atualiza `actions/download-artifact` 4.3.0→8.0.2 somente em `.github/workflows/dependency-audit-auto.yml`, pinned SHA `9000827ccba6bdab643e8b6fd33ac0654aef8333`. Quatro workflows exact-head SUCCESS (Dependency Audit `51153375511`, Coordination `51153375656`, Golden `51153376061`, Student Dashboard `51153375536`); Vercel Preview READY reportado. O workflow usa `name`/`path` padrão, baixa ZIP produzido por upload-artifact e não usa `skip-decompress`/direct download; a mudança v8 de digest mismatch default=error aumenta fail-closed. O runner é `ubuntu-latest`, compatível com Node24. |

**Consolidação necessária:** #200 atualiza upload-artifact no mesmo workflow; #201 atualiza checkout nos mesmos seis workflows e tem o Family Portfolio drift blocker. Não integrar #202 isoladamente e depois gerar conflitos. Consolidar checkout v7 + upload v7 + download v8 em uma única atualização de workflows, resolver o drift do Family Edition de #201 separadamente e rodar todos os gates no SHA final. Nenhum workflow foi alterado nesta revisão. Próxima PR: #203.


## Fechamento da auditoria profunda — PR #203 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #203 | NÃO MERGEAR ATÉ RESOLVER DRIFT — CONSOLIDAR COM #200–#202 | Dependabot, head `308d3bbab198a646625ef5152df00420dcd4c99b`, 1 commit/6 arquivos, compare 1 ahead/181 behind. Atualiza setup-node v4→v7 em seis workflows; v7 é ESM/Node24 e o input continua instalando Node22 para os scripts do projeto. Cinco workflows exact-head SUCCESS: Agent Coordination Bus (`51153387675`), Coordination (`51153387931`), Dependency Audit (`51153387689`), Student Dashboard (`51153387710`) e Golden (`51153387690`); Vercel Preview READY reportado. Student Family Portfolio Supervision FAILURE (`51153387824`): checkout, setup-node, install, geração e self-test passaram; o `Generated portfolio drift gate` falhou no mesmo arquivo Family Edition de Gustavo já visto em #201. Portanto, a falha não é incompatibilidade de setup-node v7. |

**Consolidação necessária:** #200 (upload-artifact), #202 (download-artifact), #201 (checkout) e #203 (setup-node) alteram workflows sobrepostos. Não mergear separadamente; preparar um único lote de actions com os quatro upgrades, pin de SHA completo e rebase atual. Resolver a divergência do Family Edition por revisão pedagógica própria antes de exigir os seis workflows verdes. Nenhum workflow ou conteúdo de learner foi alterado nesta revisão. Próxima PR: #204.


## Fechamento da auditoria profunda — PR #204 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #204 | CANDIDATA APÓS REBASE — CONSOLIDAR COM #200–#203 | Dependabot, head `aeee62b91cf800af3a410e1da67f7edbfb790ae2`, 1 commit/1 arquivo, compare 1 ahead/185 behind. Atualiza `actions/github-script` 7.1.0→9.0.0 no `dependency-audit-auto.yml`, pin SHA `3a2844b7e9c422d3c10d287c895573f7108da1b3`. Quatro workflows exact-head SUCCESS (Student Dashboard `51153397215`, Dependency Audit `51153397000`, Coordination `51153396996`, Golden `51153397059`); Vercel Preview READY reportado. Revisão do script atual confirma uso de `require('node:fs')`/`require('node:crypto')` e APIs injetadas `github`/`context`; não usa `require('@actions/github')`, nem redeclara `getOctokit`, portanto a breaking change v9 descrita não atinge o script atual. Runner ubuntu-latest suporta Node24. |

**Consolidação:** #200–#204 atualizam actions em workflows sobrepostos; #201/#203 continuam bloqueados pelo Family Edition drift. Não integrar isoladamente. Consolidar upload/download/checkout/setup-node/github-script num único lote, com pins SHA completos e seis workflows verdes após resolver o drift e rebase. Nenhum workflow foi alterado nesta revisão. Próxima PR: #205.


## Fechamento da auditoria profunda — PR #205 (2026-12-23)

| PR | Decisão final | Fundamentação |
|---:|---|---|
| #205 | NÃO MERGEAR — BLOQUEADA POR PRISMA CLI AUSENTE, TYPESCRIPT E 12 HIGH/2 CRITICAL | Dependabot, head `1165a1c6c3cc322c910249c5a6bc005dd60c5df4`, 1 commit/2 arquivos, compare 1 ahead/189 behind. Atualiza sharp 0.35.5→0.35.6, autoprefixer 10.4.16→10.7.1 e postcss 8.4.32→8.5.35. Quatro workflows exact-head FAILURE: Dependency Audit, Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness; Vercel Deployment ERROR. O artifact audit (`17587411572`) foi baixado e lido: 25 pacotes vulneráveis — 2 critical, 10 high, 12 moderate, 1 low. Itens críticos incluem cross-spawn e websocket-driver; high incluem @vercel/oidc, @fastify/busboy, grpc-js, fast-xml-builder, form-data, node-forge, postcss e protobufjs. |

### Falhas de CI comprovadas
- Golden/Coordination: `npx prisma` não encontrou CLI local e instalou `prisma@8.0.0-rc.46`; `prisma db push` falhou porque esse comando não existe no Prisma 8. Isso ocorre porque o lockfile regenerado remove o pacote `prisma` local; #195 adiciona o CLI pinado 5.22.0 e precisa ser consolidada antes/ao mesmo tempo.
- Student Dashboard Contract: TypeScript falhou com múltiplos TS7006 (implicit any) em `lib/pipeline/run.ts`, `lib/student-data.ts` e `lib/teacher-intelligence.ts`, além de propriedades inexistentes em objetos `{}`. A causa raiz exata não foi isolada; não atribuir automaticamente ao bump de sharp/postcss.
- Dependency Audit: gate bloqueou por 2 critical/10 high; não tratar a elevação de PostCSS isolada como remediação completa.

**Destino:** preservar os três bumps como úteis, mas reconstruir o lockfile junto com #195 (OIDC/security overrides e Prisma CLI 5.22.0), manter PostCSS 8.5.35, rerodar npm ci, TypeScript, runtime witnesses e audit até high/critical zero. Não integrar este lockfile atual. Nenhum banco, migration, Production ou learner foi alterado. Próxima PR: #207. A #206 já está CLOSED/MERGED no commit `047bccae41c6c46ff9380873f42e143e7cc4a942` e não integra o inventário não mergeado.


## Atualização do inventário vivo — 2026-12-23, após revisão consolidada

- 81 PRs não mergeadas: 66 autorais + 15 Dependabot; GitHub retorna 34 abertas e 47 fechadas sem merge.
- 71/81 decisões finais; 10/81 pendentes. A fila pendente atual é #221–#230.
- Treze decisões finais recentes: #207–#215 e #217–#220. Todas foram encerradas sem merge. O encerramento rejeita os heads avaliados, não elimina a necessidade futura de versões corrigidas ou de portar deltas úteis.
- #207–#215: a falha comum do lockfile remove o Prisma CLI 5.22.0 enquanto scripts/workflows continuam chamando Prisma. Há incompatibilidades adicionais por PR: Node engine do Firebase Admin 14, peer range do TypeScript 7, migração Prisma 7 incompleta, Next 16 sem alinhamento de React/ESLint, tipos Node 26 em runtime Node 22, ReactDOM 19 com React 18 e tailwind-merge 3 com Tailwind 3. Não reabrir esses heads; qualquer upgrade futuro deve ser uma PR nova com manifest/lockfile e toolchain coerentes.
- #217–#220: decisões finais sem merge; preservar, respectivamente, o delta de apresentação familiar, o resolver de relação persistida/G6 witness, a migration/schema legado com checksum confirmado e o serviço de decisão docente CAS/hash. Cada delta exige reimplementação/integração e validação no main atual.
- #221–#230 continuam abertas:
  - #221 inventário documental, 175 ahead / 175 behind e 22 arquivos; não mergear como pacote. Contém 18 frentes de trabalho, 33 branches sem PR correspondente e manifestos 77/77, mas não auditoria semântica integral.
  - #222 freeze nas rotas manuais; 6 ahead / 175 behind, três workflows SUCCESS; rebase e revalidação antes de qualquer integração.
  - #223 linha principal de recuperação #30/#42/#46/#52; 43 ahead / 175 behind; quatro workflows SUCCESS no head, mas relatório de dependências contém 38 findings (15 high, 2 critical, 20 moderate, 1 low) e Preview não verificado.
  - #224–#226 sobrepõem #223; consolidar campos/prompt/assertions e gates, sem merges paralelos.
  - #227 UI de jornada data-driven; 15 ahead / 175 behind e três workflows SUCCESS; a rota usa getStudentDashboardState por email, não prova relação persistida AccountLearnerRelation.
  - #228 documentação do audit #169; 6 ahead / 102 behind; portar fatos úteis, não a branch inteira.
  - #229 primeira fatia de runtime-witness DB guard; 13 ahead / 45 behind, sem Actions no head exato; Codex review sem findings não substitui CI/runtime.
  - #230 sucessora limpa da #197, baseada em main@acc5799; 15 ahead / 0 behind nesse snapshot; 3/3 workflows SUCCESS no head 3105b341688821e014526b21be19afeb7708aa43; Preview rate-limited. Remove Firebase Admin/Firestore do dashboard runtime e preserva o script de manutenção e a dependência necessária a ele.
- #206 permanece CLOSED/MERGED em 047bccae41c6c46ff9380873f42e143e7cc4a942; não pertence ao conjunto não mergeado.
- Nenhuma das 13 PRs fechadas foi mergeada. Nenhum merge/deploy/Production/Neon write, migration, learner-data write, ingestão, retry ou alteração do freeze foi executado nesta atualização.
- O estado 71/81 não fecha a auditoria dos 18 workstreams nem das 33 branches órfãs; F0/F1 e a matriz requisito→main→teste→runtime permanecem abertas.


---

## 2026-12-26 — OVERRIDE DE FOTOGRAFIA VIVA / RECUPERAÇÃO SEM PERDA

Esta checklist mantém o nome e os registros históricos do snapshot de 23/12. Não reescrever retroativamente contagens, estados ou decisões daquele dia.

**GitHub read-back em 26/12/2026:** 155 PRs no total; 73 merged; 82 sem merge; destas, 24 OPEN (incluindo drafts) e 58 CLOSED/UNMERGED. Main SHA consultada: `dd6f47761cef904dd4c804a4f3327f4b4881e837`.

As PRs #231, #232 e #233 passaram a integrar o inventário vivo. PRs merged desde a fotografia anterior, incluindo #175, #206 e #222, não pertencem ao conjunto atual de 82. A lista nominal de IDs e a decisão de preservação/ação para cada PR estão em:

`docs/operations/PRIME_PR_RECOVERY_EXECUTION_CHECKLIST_2026-12-26.md`.

**Regra:** esta checklist histórica permanece a prova das análises e decisões anteriores. O novo checklist não apaga nenhuma linha; acrescenta a fila de execução e os itens que surgiram depois do snapshot. Uma PR CLOSED/UNMERGED não autoriza descartar seu conteúdo. Nenhum trabalho é encerrado sem origem, delta, destino, prova e read-back.

**Limite desta atualização:** correção de inventário e navegação documental. Não equivale a auditoria semântica integral de todos os 82 patches, nem a implementação, CI, Preview, Production/runtime, merge ou encerramento dos workstreams. O freeze `PIPELINE_AUTOMATION_FROZEN=true` permanece.
