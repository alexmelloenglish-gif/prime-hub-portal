# PRIME — Checklist individual das 77 PRs não mergeadas

Snapshot do índice oficial em 2026-12-23. A lista inclui 62 PRs autorais e 15 PRs Dependabot. Cada PR tem registro próprio. “Analisada” só será marcada após exame de diff, estado atual da main, sobreposições/sucessoras, testes e evidências disponíveis. A comparação main...head é uma fotografia de divergência e não prova isoladamente trabalho exclusivo.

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
| #42 | closed | Architecture: Unified Lesson & Portfolio vNext + Awareness Layer | CLOSED_BY_USER_DIRECTION | User directed to treat PR #42 recovery as done; do not reopen. |
| #46 | closed | feat: enforce CEFR, self-correction and ObservationDebt guardrails | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #49 | closed | vNext: inventory and reprocess Cláudio primary sources | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #52 | closed | Cláudio vNext: clean recovery on current main | REVIEWED_FINAL_DISPOSITION | FINAL_NO_SEPARATE_MERGE |
| #53 | closed | Hotfix: keep Ítalo Next Step in mission workspace | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #55 | closed | Cláudio: standalone Learning Journey Plan B | REVIEWED_FINAL_DISPOSITION | FINAL_NO_MERGE |
| #59 | closed | P0: shared Learning Machine runner + durable run history | REVIEWED_FINAL_DISPOSITION | absorvida pela #65; migration Production aplicada, mas 0 shared_machine runs e 0 normalizedRunIdentity |
| #60 | closed | P0 delivery: bridge verified canonical projections into student dashboard | REVIEWED_FINAL_DISPOSITION | absorvida pela #65; bridge presente na main; não reabrir nem reaplicar branch histórica |
| #61 | closed | Infra: Agent Coordination Bus Phase 1 | REVIEWED_FINAL_DISPOSITION | absorvida pela #65; migrations Production aplicadas; 1 ACK persistido, sem prova de wake externo/Pipedream |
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
| #193 | closed_unmerged | Reconcile canonical manual witness with durable one-shot authorization | CLOSED_NO_MERGE_REBASE_REQUIRED | one-shot G6 witness passou em Postgres descartável; branch 352 behind; migration sem CHECK; fluxo HTTP não testado |
| #194 | closed_unmerged | docs: record Neon Production reconciliation — 2026-12-21 | CLOSED_SUPERSEDED_CONTENT_IN_MAIN | arquivo integralmente incorporado à main com provenance addendum; sem delta exclusivo |
| #195 | open_draft | fix(security): apply Lot H remediation to current main | REVIEWED_FINAL_DISPOSITION | única candidata Lot H; 0 high/critical prod, 8 moderate; 230 commits behind e Preview rate-limited; rebase + Preview + review antes do merge |
| #196 | open_draft | feat(privacy): add bounded data inventory and retention proposal | REVIEWED_FINAL_DISPOSITION | candidata a merge após rebase/review; inventário limitado e self-test seguros; retenção permanece proposta não aprovada |
| #197 | closed_unmerged | refactor: remove Firebase Admin from dashboard runtime | CLOSED_SUPERSEDED_BY_230 | branch original stale; sucessora limpa #230; falta provenance mixed e gate published Class Report |
| #198 | closed_unmerged | docs(ops): refresh canonical Machine-proof return point | CLOSED_SUPERSEDED | checkpoint 21/12 substituído pela main; alegação de transcript fallback já falsa |
| #199 | closed_unmerged | docs(ops): correct Machine and automatic-entry evidence | CLOSED_SUPERSEDED_OBSOLETE | apêndice em handoff histórico contém fallback/estado #192 falsos; ponto atual é autoridade |
| #200 | closed_unmerged | chore(deps): bump actions/upload-artifact from 4 to 7 | CLOSED_CONSOLIDATE_200_204 | quatro workflows passaram; Preview READY; consolidar com #201–204 e pin SHA completo |
| #201 | closed_unmerged | chore(deps): bump actions/checkout from 4 to 7 | CLOSED_NO_MERGE_PORTFOLIO_DRIFT | cinco workflows passaram; sexto falhou no drift Family Edition Gustavo; separar conteúdo do bump |
| #202 | closed_unmerged | chore(deps): bump actions/download-artifact from 4.3.0 to 8.0.2 | CLOSED_CONSOLIDATE_200_204 | download v8.0.2 compatível; quatro workflows e Preview passam; workflow sobreposto |
| #203 | closed_unmerged | chore(deps): bump actions/setup-node from 4 to 7 | CLOSED_CONSOLIDATE_200_204_PORTFOLIO_DRIFT | Node22 mantido; cinco workflows passam; Family Portfolio drift falha; workflow sobreposto |
| #204 | closed_unmerged | chore(deps): bump actions/github-script from 7.1.0 to 9.0.0 | CLOSED_CONSOLIDATE_200_204 | script usa apenas require de módulos nativos; quatro workflows/Preview passam; workflow sobreposto |
| #205 | closed_unmerged | chore(deps): bump the npm-patch-and-minor group with 3 updates | CLOSED_NO_MERGE | updates razoáveis, mas branch antiga remove Prisma CLI fora do escopo; exact-head CI/Vercel falham |
| #207 | closed_unmerged | chore(deps): bump lucide-react from 0.344.0 to 1.94.0 | CLOSED_NO_MERGE | NÃO MERGEAR COMO ESTÁ — lockfile remove Prisma CLI; rebase e corrigir manifest/lock + exact-head CI |
| #208 | closed_unmerged | chore(deps): bump firebase-admin from 13.8.0 to 14.7.0 | CLOSED_NO_MERGE | NÃO MERGEAR COMO ESTÁ — Prisma CLI removido + transitive engine Node >=24.12 incompatível com Node 22; rebase/corrigir/revalidar |
| #209 | closed_unmerged | chore(deps): bump @vercel/oidc from 3.8.4 to 6.0.5 | CLOSED_NO_MERGE | Prisma CLI removido; exact-head CI falha; API getVercelOidcToken requer teste específico em nova PR |
| #210 | closed_unmerged | chore(deps-dev): bump typescript from 5.9.3 to 7.1.2 | CLOSED_NO_MERGE | Prisma CLI removido; TS7 fora do peer range do parser; exact-head CI falha |
| #211 | closed_unmerged | chore(deps): bump @prisma/client from 5.22.0 to 7.10.1 | CLOSED_NO_MERGE | Prisma 7 sem CLI correspondente/config migration; exact-head gates falham |
| #212 | closed_unmerged | chore(deps): bump next from 15.5.29 to 16.5.3 | CLOSED_NO_MERGE | Next 16 major sem migração coordenada; Prisma CLI removido; exact-head CI/Vercel falham |
| #213 | closed_unmerged | chore(deps-dev): bump @types/node from 20.19.39 to 26.6.12 | CLOSED_NO_MERGE | Node 26 types vs runtime Node 22; Prisma CLI removido; exact-head gates falham |
| #214 | closed_unmerged | chore(deps): bump react-dom and @types/react-dom | CLOSED_NO_MERGE | React 18 mantido vs ReactDOM19 peer React19; tipos 18 vs tipos DOM19; Prisma CLI removido; CI falha |
| #215 | closed_unmerged | chore(deps): bump tailwind-merge from 2.6.1 to 3.7.3 | CLOSED_NO_MERGE | tailwind-merge 3 requer Tailwind4; projeto permanece Tailwind3; Prisma CLI removido; CI falha |
| #217 | closed_unmerged | fix(journey): remove learner-specific content from shared projection | CLOSED_NO_SEPARATE_MERGE | delta útil absorver na #218; prompt de autoavaliação ainda visível em publicMode; rota sem guard próprio |
| #218 | closed_unmerged | fix(auth): enforce persisted learner relations on journey routes | CLOSED_NO_MERGE_REBASE_REQUIRED | resolver/witness G6 úteis; draft 175 behind; dynamic route tests faltam; audit 2 critical/15 high |
| #219 | closed_unmerged | fix(db): reconcile legacy authority schema already present in Production | CLOSED_NO_MERGE_REBASE_REQUIRED | checksum/schema parity comprovados; draft 175 behind; audit 2 critical/15 high |
| #220 | closed_unmerged | fix(authority): make canonical teacher decisions atomic and payload-bound | CLOSED_NO_MERGE_TESTS_REQUIRED | CAS bem desenhado, mas apenas self-test estrutural; falta teste transacional/concurrency e escopo teacher |
| #221 | open_draft | docs: reconcile all unmerged PRs and preserve repository return state | REVIEWED_FINAL_DISPOSITION | manter como workspace documental; 22 arquivos, branch altamente divergente, mergeable=false; corrigir registros e portar para PR limpa |
| #222 | open_draft | fix(safety): enforce operational freeze on ordinary manual run and retry routes | REVIEWED_FINAL_DISPOSITION | finding real; 3 workflows passam; keep open como candidata após teste de rota 503/zero side effect, rebase, Preview e review |
| #223 | open_draft | restore: recover PRIME pedagogical and Portfolio vNext work | REVIEWED_FINAL_DISPOSITION | candidata única para #30/#42/#46/#52; 4 workflows passam; bloqueios source/attendance, CEFR mismatch, ObservationDebt e sem Preview |
| #224 | closed_unmerged | fix(pipeline): preserve non-lossy pedagogical extraction | CLOSED_CONSOLIDATE_223 | Prompt2 AI Draft useful but self-test does not cover it; overlap contracts/prompts with #223 |
| #225 | closed_unmerged | fix(authority): require formal assessment for CEFR transitions | CLOSED_DUPLICATE_OF_223 | canonicalization/contract/self-test blobs idênticos; workflow remove gates #223; CEFR literal mismatch e sem runtime witness |
| #226 | closed_unmerged | fix(narrative): enforce ObservationDebt evidence reconciliation | CLOSED_DUPLICATE_OF_223 | helpers idênticos à #223; Dependency Audit falha; evidenceRefs blank e partial sem successor não bloqueados |

## Progresso verificável desta rodada
- #1: diff de 3 arquivos e comparação main...head examinados. Ainda falta validar comportamento/testes atuais; não decidir integração.
- #18: diff de contrato, serviço, migration, schema e self-test examinados; comparação main...head confirma 6 arquivos no delta. Comentário histórico afirma entidades específicas ausentes na main atual; precisa reconciliar com a arquitetura de autoridade atual.
- #19: diff de captura Meet/Gemini, rotas Preview, WIF, gerador e self-tests examinados; comparação main...head confirma 16 arquivos no delta. Histórico registra que Preview não foi concluído por limite de deploy; não tratar como runtime-proven.
- #20: 7 arquivos de auditoria/evidência e teste examinados; comparação main...head confirma delta documental/teste. Conteúdo preserva limites de prova dos pilotos; mapear documentos atuais antes de decidir.
- #30: contratos e prompts de extração não-lossy examinados; comparação main...head confirma 2 arquivos no delta. Reconciliar com #223/#224.
- #35: contratos de acesso de responsáveis/aluno, manifests e provisionamento examinados; comparação main...head confirma 9 arquivos no delta. Não executar script de provisionamento; comparar com G6 atual.
- #42: encerrada por orientação expressa do usuário; não reabrir esta pendência.

**Limite do progresso:** as seis primeiras PRs acima tiveram diff e delta contra main examinados, mas ainda não têm certificação completa de testes/runtime nem decisão final. #42 está encerrada por orientação, não por nova auditoria técnica. As demais permanecem pendentes.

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

Impacto na triagem: #42 permanece encerrada por orientação do usuário; o relato reduz a força da justificativa para integrar isoladamente a rota hardcoded da #55 e reforça a direção learner-neutral da #217. Não altera o status de auditoria dessas PRs nem comprova runtime/Production. A revisão de #55/#217 deve comparar esta implementação local assim que o diff estiver disponível; não presumir que o commit local esteja em main.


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
- #42 não faz parte destas 15: continua encerrada por orientação expressa do usuário. O commit local `5dee9e0` informado pelo usuário ainda não foi enviado nem verificado remotamente.
- Nenhuma destas análises autoriza merge, deploy, alteração de banco ou provisionamento.


---

## 2026-12-23 — SINCRONIZAÇÃO COM O PONTO ÚNICO DE RETORNO

**Autoridade operacional:** `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`. Esta checklist registra o progresso por PR; não substitui o ponto único.

### Contagem corrigida
- 77 PRs não mergeadas no snapshot de 23/12: 62 autorais + 15 Dependabot.
- 15 PRs com auditoria técnica profunda e decisão final: #1, #18, #19, #20, #30, #35, #36, #37, #39, #40, #46, #49, #52, #53 e #55.
- #42: encerrada por orientação expressa do proprietário; não reabrir. Não contar como auditoria técnica nova.
- **45/77 com destino registrado; 32/77 aguardam auditoria profunda.** (44 com auditoria técnica profunda e decisão individual; #42 permanece encerrada por orientação, sem nova auditoria.)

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


## Fechamento da auditoria profunda — PR #207 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #207 | NÃO MERGEAR COMO ESTÁ — REBASE + CORREÇÃO DO CONTRATO PRISMA/LOCKFILE + EXACT-HEAD CI | PR aberta, não draft, head `4a973bf7a4d1c4f67c2a6a9bc3057d006c4f4a6f`, base registrada em `e160611fe6b453c5386793589d47990fbaf3d28a`; comparação com a main consultada nesta auditoria: 1 commit ahead / 193 behind (merge base `e7bd0732d7ea3110f28933f2a3b9963e0228eb5f)). Delta de dois arquivos: `package.json` eleva `lucide-react` de `^0.344.0` para `^1.94.0`; `package-lock.json` altera o pacote, mas também remove do lockfile o pacote CLI `prisma@5.22.0` e seus pacotes de engine, embora scripts do projeto invoquem `prisma generate` e workflows executem `npx prisma db push`. No lockfile da main consultada, a raiz ainda declara `prisma: ^5.8.0`, embora o `package.json` não declare essa dependência: há drift preexistente entre manifest e lockfile que precisa ser corrigido deliberadamente, não apagado silenciosamente. | 

### Evidência exact-head
- Student Dashboard Contract — FAILURE; a etapa TypeScript falhou com erros em cascata de tipos Prisma ausentes (`Prisma.InputJsonValue`, `Prisma.JsonValue`, `Prisma.DbNull`, `PrismaClientKnownRequestError`) e parâmetros implicitamente `any`; os gates posteriores foram skipped.
- Golden Runtime Witness — FAILURE antes dos witnesses: `npx prisma db push` não encontrou o CLI bloqueado no lock e baixou `prisma@8.0.0-rc.46`; essa versão rejeita `prisma db push` (`CLI.V7_COMMAND`).
- Coordination Runtime Witness — mesma falha: download implícito de Prisma 8.0.0-rc.46 e comando `db push` indisponível.
- Dependency Audit Report — FAILURE no gate de enforcement por achados high/critical; o artifact foi gerado, mas seus detalhes não foram inspecionados nesta revisão. Não atribuir esses advisories especificamente ao Lucide sem comparar o relatório/base.
- Vercel — deployment associado reportado como ERROR; Preview não validado.
- Reviews/threads: nenhuma review submetida e nenhum thread inline retornado. Comentário do Dependabot registra labels `dependencies` e `security` ausentes no repositório; é ruído administrativo, não causa técnica do build.

### Decisão e próximo passo
- O bump Lucide pode ser avaliado isoladamente, mas a PR atual não é mergeável: o lockfile remove ferramenta de build/teste necessária e os quatro workflows exact-head falham.
- Reconciliar em branch atualizada: declarar explicitamente uma versão estável e compatível do Prisma CLI alinhada a `@prisma/client` e aos comandos existentes; regenerar lockfile a partir dos manifests consistentes; não substituir comandos por Prisma 8 RC nem migrar para novos comandos Prisma sem revisão arquitetural.
- Rebasear sobre a main atual e repetir Student Dashboard Contract, Golden Runtime Witness, Coordination Runtime Witness, Dependency Audit e Preview no mesmo SHA. Separar o resultado de segurança do impacto específico do Lucide.
- Nenhuma alteração foi feita na PR #207, na main, em Production, banco, migrations, secrets ou automação durante esta auditoria.

**Próxima PR ainda pendente na sequência nominal:** #208. A auditoria global das 77 continua aberta; esta decisão é triagem da #207, não autorização de merge.


## Fechamento da auditoria profunda — PR #208 (2026-12-23)

| PR | Decisão final | Fundamentação e evidência |
|---:|---|---|
| #208 | NÃO MERGEAR COMO ESTÁ — REBASE + RESTAURAR PRISMA CLI + RESOLVER NODE ENGINE + EXACT-HEAD CI | PR aberta, não draft, head `ae22da13bc0bbf7d7cb40b200225155c2965497e`, base registrada `e160611fe6b453c5386793589d47990fbaf3d28a`; comparação com a main consultada (`6e3529ecc556c73b82e11091cd3f9fce675645e6`) = 1 ahead / 193 behind. Delta: `package.json` eleva `firebase-admin` de `^13.8.0` para `^14.7.0`; `package-lock.json` atualiza 536 entradas e remove 770, incluindo novamente o pacote CLI `prisma@5.22.0`. O projeto mantém Node `22.x`, enquanto a resolução do Firebase Admin 14.7.0 inclui `@firebase/util@1.15.4` com engine declarado `node >=24.12.0`. |

### Evidência exact-head
- npm install concluiu, mas emitiu `EBADENGINE` para `@firebase/util@1.15.4`: exigido Node >=24.12.0, runner Node v22.24.0.
- Student Dashboard Contract — FAILURE no TypeScript, com o mesmo padrão de tipos Prisma ausentes observado em #207; os gates seguintes não foram alcançados.
- Golden Runtime Witness e Coordination Runtime Witness — FAILURE na materialização do schema: `npx prisma` baixou implicitamente `prisma@8.0.0-rc.46` e o comando existente `prisma db push` foi rejeitado (`CLI.V7_COMMAND`).
- Dependency Audit Report — FAILURE no gate high/critical; artifact gerado (ID `17588495855`), mas conteúdo do relatório não foi inspecionado nesta revisão. Não atribuir os advisories exclusivamente ao Firebase Admin.
- Vercel — deployment associado reportado como ERROR; Preview não validado.
- Reviews/threads: nenhuma review submetida e nenhum thread inline retornado. Dependabot também reporta labels `dependencies` e `security` ausentes; questão administrativa separada.

### Decisão e próximo passo
- Além do bloqueio Prisma repetido de #207, esta PR introduz uma incompatibilidade explícita de engine transitiva com o Node 22 declarado/configurado. O warning não prova sozinho falha de runtime, mas impede aceitar o pacote sem resolver a matriz de engines.
- Rebasear na main atual; corrigir manifest/lockfile para declarar Prisma CLI estável compatível com `@prisma/client`; avaliar Firebase Admin 14.7.0 e todas as engines transitivas contra Node 22. Não elevar Node para 24 como atalho sem decisão arquitetural e validação do ambiente Vercel.
- Reexecutar os quatro workflows, auditoria de dependências e Preview no mesmo SHA; inspecionar o artifact de auditoria e separar vulnerabilidades herdadas das introduzidas/resolvidas pelo bump.
- Nenhuma alteração foi feita na PR #208, na main, em Production, banco, migrations, secrets ou automação durante esta auditoria.

**Próxima PR ainda pendente na sequência nominal:** #209.


### Registro de encerramento operacional — PR #208
- GitHub confirmou `state=closed`, `merged=false`, head `ae22da13bc0bbf7d7cb40b200225155c2965497e`, encerrada em 2026-12-23.
- Comentário de auditoria publicado na conversa da PR (comment ID `7982171294`) com decisão e evidências. A atualização do Firebase Admin permanece elegível para nova PR corrigida; esta implementação específica está rejeitada.
- Próxima PR nominal: #209. Não contar #208 como apenas parcialmente examinada: revisão e disposição concluídas.


### Registro de encerramento operacional — PR #209
- GitHub read-back: `closed`, `merged=false`, head `896c4dc07084a625bb52870630566a18de97c4b6`. Comentário de decisão publicado (ID `7982188831`).
- Razão: lockfile remove Prisma CLI 5.22.0, indispensável aos comandos existentes; os quatro workflows exact-head falham, com TypeScript Prisma sem tipos e witnesses baixando Prisma 8 RC incompatível com `prisma db push`; Dependency Audit gate falha; Vercel FAILURE; branch 1 ahead/194 behind. Node >=22 do OIDC 6.x não é o bloqueio (é compatível com Node 22 do projeto). API `getVercelOidcToken` usada em `lib/drive-reconciliation.ts` requer teste explícito numa nova PR; não declarei quebra sem evidência.
- Próxima PR nominal: #210.


### Registro de encerramento operacional — PR #210
- GitHub read-back: `closed`, `merged=false`, head `982ac623e57e9bc546c56e355c42e56d8a31f051`; comentário de decisão publicado (ID `7982202553`).
- Fundamentação: lockfile remove Prisma CLI 5.22.0; exact-head Student Dashboard Contract falha com tipos Prisma ausentes, Golden/Coordination Runtime falham com Prisma 8 RC sem `prisma db push`, Dependency Audit falha no gate high/critical, Vercel FAILURE; além disso `@typescript-eslint/parser@8.76.0` declara peer TypeScript `<6.1.0`, incompatível com TypeScript 7.1.2. Branch 1 ahead/194 behind; sem review aprovada.
- Reconsiderar somente como migração coordenada de toolchain, não bump isolado. Próxima PR nominal: #211.


### Registro de encerramento operacional — PR #211
- GitHub read-back: closed, merged=false, head e53e2bab97a7bf70e64c9576bc11b6b6fe495ed6; comentário publicado (ID 7982223290).
- Razão: bump isolado do Client 5→7 sem Prisma CLI 7 correspondente e sem prisma.config.ts; schema mantém url/directUrl no datasource; build e scripts ainda invocam prisma generate/db push/migrate/studio. Student Dashboard Contract, Golden Runtime, Coordination Runtime e Dependency Audit falharam; Vercel FAILURE. Node 22 é compatível com engine declarada pelo Client 7; não é o bloqueio. Main já tem drift preexistente: package.json sem Prisma CLI explícito e lockfile antigo contendo Prisma 5.22.0.
- Reconsiderar apenas como migração coordenada com config, CLI, Client, schema e gates exact-SHA. Próxima PR nominal: #212.


### Registro de encerramento operacional — PR #212
- GitHub read-back: closed, merged=false, head 02445a168a0f65621bb3d88c1105f274cb18127a; comentário publicado (ID 7982236508).
- Razão: atualização Next 15→16 sem migração coordenada de React 18/eslint-config-next 15/código e config; lockfile remove Prisma CLI ainda necessário pelos scripts; quatro workflows exact-head e Vercel reportam FAILURE; branch 1 ahead/194 behind, sem review aprovada. Release body inclui correções de segurança High no Next 16.5.2, então a atualização deve ser refeita com validação, não abandonada.
- Próxima PR nominal: #213.


### Registro de encerramento operacional — PR #207
- GitHub read-back: closed, merged=false, head 4a973bf7a4d1c4f67c2a6a9bc3057d006c4f4a6f; comentário publicado (ID 7982245043).
- Decisão: rejeitar esta implementação por remoção do Prisma CLI do lockfile e falhas nos quatro gates exact-head, além de Vercel ERROR. O bump Lucide pode ser reapresentado isoladamente após manifest/lockfile coerentes e validação. Drift de Prisma CLI na main é preexistente e deve ser corrigido explicitamente.


### Registro de encerramento operacional — PR #213
- GitHub read-back: closed, merged=false, head 294ef4fb6b5d1ac64706f79c55281c0646495280; comentário publicado (ID 7982257101).
- Razão: projeto declara Node 22.x; PR eleva @types/node à major 26 sem upgrade de runtime, arriscando tipos para APIs indisponíveis no runtime. Lockfile também remove Prisma CLI; Student Dashboard Contract, Golden Runtime, Coordination Runtime e Dependency Audit falham; Vercel FAILURE; sem review aprovada; 1 ahead/194 behind.
- Próxima PR nominal: #214.


### Registro de encerramento operacional — PR #214
- GitHub read-back: closed, merged=false, head 77a7dfc22ddffee9dd34a99e1a46bdf8a0ba7fd9; comentário publicado (ID 7982269268).
- Razão: ReactDOM 19.3.1 exige React ^19.3.1, mas manifest mantém React 18.3.1; @types/react-dom 19.3.0 exige @types/react ^19.3.0, mas manifest mantém tipos React 18. Lockfile também remove Prisma CLI; os quatro gates exact-head falham e Vercel não passou. Sem review aprovada; branch 1 ahead/194 behind.
- Próxima PR nominal: #215.


### Registro de encerramento operacional — PR #215
- GitHub read-back: closed, merged=false, head 0802035e99c452d7b44f624373f08089d860a0be; comentário publicado (ID 7982281686).
- Razão: tailwind-merge 3.7.3 suporta Tailwind CSS 4.0–4.3; projeto permanece em Tailwind CSS 3.4.17, para o qual o mantenedor indica tailwind-merge 2.6.0. Lockfile remove Prisma CLI; quatro gates exact-head falham e Vercel não passou. Sem review aprovada; branch 1 ahead/194 behind.
- Próxima PR nominal: #216.


### Registro de encerramento operacional — PR #205
- GitHub read-back: closed, merged=false, head 1165a1c6c3cc322c910249c5a6bc005dd60c5df4; comentário publicado (ID 7982297724).
- Decisão: rejeitar esta implementação, preservando os updates de sharp 0.35.6, autoprefixer 10.7.1 e postcss 8.5.35 para nova PR sobre main atual. O diff também remove Prisma CLI e lockfile; quatro gates exact-head e Vercel falham; branch 1 ahead/194 behind. Não há incompatibilidade de major comprovada nos três updates anunciados; o bloqueio é a remoção não relacionada do Prisma CLI e a base obsoleta.
- A sequência nominal da checklist salta de #215 para #217; #216 não consta do conjunto auditado e o endpoint GitHub para #216 retorna 404. Próximo item listado: #217.


### Registro de encerramento operacional — PR #217
- GitHub read-back: closed, merged=false, head 1dfd8c93d6569fe01ff788602e76aa480ab1be60; comentário publicado (ID 7982316999).
- Decisão: não mergear separadamente. Preservar componente learner-neutral, Class Reports apenas publicados e remoção do progresso fictício na lane #218; corrigir prompt learner-only ainda renderizado em publicMode e incorporar autorização persistida. Os três workflows do head passaram e Preview foi publicado, mas isso não cobre autorização dinâmica; branch draft, 175 commits behind e overlap direto com #218.
- Próxima PR nominal: #218.


### Registro de encerramento operacional — PR #218
- GitHub read-back: closed, merged=false, head 4ecb8a50da430441381c81abd5250b27c8f49397; comentário publicado (ID 7982345199).
- Preservar resolver persistido e G6 witness: os três workflows funcionais passaram, Preview Ready; witness sintético passou. A leitura estática de auth.ts e consulta read-only Neon confirmaram a relação de IDs persistidos para as duas contas do Gustavo (responsável AUTHORIZED_ACCESS; aluno LEARNER_SELF).
- Não mergear este head: draft, 175 commits behind, sem review; faltam testes dinâmicos por rota/sessão. Dependency Audit exact-head: 38 vulnerabilidades (2 critical, 15 high, 20 moderate, 1 low), enquanto o body dizia 2 critical/12 high. Recriar sobre main após baseline de dependências remediada e executar os testes dinâmicos no mesmo SHA. Não provisionar relações nem tocar Production.
- Próxima PR nominal: #219.


### Registro de encerramento operacional — PR #219
- GitHub read-back: closed, merged=false, head 89a6cf29eda1d3fa34521641f6ba871dc93f2ad5; comentário publicado (ID 7982362435).
- A verificação read-only em Neon Production confirmou migration aplicada, checksum exato, quatro tabelas com contagens 1/0/0/0 e candidate ainda `candidate` + `requiresReview=true`. Student Dashboard Contract self-test PASS, Agent Coordination Bus SUCCESS, Golden Runtime SUCCESS, Coordination Runtime SUCCESS, Preview DEPLOYED.
- Não mergear este head: draft, 175 commits behind, sem review e Dependency Audit FAILURE (38 vulnerabilidades: 2 critical, 15 high, 20 moderate, 1 low). Preservar migration SQL exata e modelos `@@ignore` para PR nova sobre main após remediação/review da baseline de dependências. Nenhuma escrita Production.
- Próxima PR nominal: #220.


### Registro de encerramento operacional — PR #220
- GitHub read-back: closed, merged=false, head c07fb887393ab12aaa6cdaa9e6a5fd8d8247b8ec; comentário publicado (ID 7982380765).
- Três workflows funcionais SUCCESS e Preview DEPLOYED. A lógica CAS/transação é promissora, mas o novo self-test é estrutural; G2 runtime proof testa canonicalizeLearningRecord, não recordTeacherAuthorityDecision. Não há testes de concorrência, replay, payload mutado, persistência do evento nem escopo de professor por aluno. Serviço checa role persistido teacher/admin, mas não atribuição/escopo. Draft, 175 commits behind, sem review.
- Reapresentar após rebase com testes de integração em DB descartável e política explícita de escopo do professor. Nenhuma decisão de professor ou ValidationTask alterada.
- Próxima PR da lista: verificar sequência da checklist; #221 é o branch documental que contém este próprio registro, não tratar como PR de produto.


### Registro de encerramento operacional — PR #193
- GitHub read-back: closed, merged=false, head 72974f525d5cccc9a5fbd30d53ef37c78d9b3388; comentário publicado (ID 7982406757).
- Golden Runtime Witness, Agent Coordination Bus, Coordination Runtime Witness e Student Dashboard Contract SUCCESS; Preview DEPLOYED. Witness descartável provou consumo único sob concorrência, replay/source incorretos/expirados/overlong rejeitados e nenhum token bruto persistido. Neon Production read-only confirmou tabela ausente; nenhuma migration/token foi aplicada.
- Não mergear head: 352 commits behind, draft, sem review; migration não tem CHECK constraints para metadados estáticos e docs afirmam incorretamente que o DB rejeita inserts inválidos; teste de serviço não cobre rota HTTP completa. Preservar mecanismo one-shot para rebase/recomposição, reconciliando #192/#206 e freeze #222. Nenhum source executado, Production alterada ou freeze removido.


### Registro de encerramento operacional — PR #194
- GitHub read-back: closed, merged=false, head bfa437fa359feae811037ab9f17e10d89575106e; comentário publicado (ID 7982421530).
- A PR altera apenas `docs/operations/NEON_PRODUCTION_RECONCILIATION_2026-12-21.md`. O blob da main contém integralmente todo o conteúdo do head e acrescenta provenance addendum que declara a incorporação documental sem merge da PR e sem nova leitura Neon. Nenhum delta exclusivo; branch 350 commits behind, draft, sem review. Fechada como superseded; não mergear nem reaplicar.
- O snapshot de 21/12 continua histórico. Uma rechecagem read-only em 23/12 confirmou a migration authority e seu checksum, mas não revalida todo o inventário do documento.


### Fechamento da auditoria individual — PR #195
- GitHub permanece open/draft; head `ef474e3d1c54413afd3b20e5a6c79147e0b8a8ff`, 5 commits ahead / 230 behind; sem review aprovada. Comentário de auditoria publicado (ID 7982453217).
- Diff de 2 arquivos. `npm ci` e os quatro workflows exact-head passaram. Artifact de auditoria de produção (ID `17416261376`, digest `sha256:6f47119fd3ddecf0a7981727009984e8b16e9f8dacfe82f4544132986f132931`) confirma 8 moderate, 0 high, 0 critical; a árvore completa reportou 19 moderate incluindo dev.
- Corrige drift package.json/package-lock do Prisma CLI ao declarar `prisma@5.22.0` em devDependencies; atualiza OIDC para 4.0.8 e PostCSS 8.5.23; aplica overrides Lot H. A API `getVercelOidcToken` permanece suportada em @vercel/oidc 4.x.
- Vercel Preview não produzido por limite `api-deployments-free-per-day`; não é falha de build, mas Preview não validado. Não mergear este head: rebase/recomposição na main atual, lockfile reconciliado, npm ci + quatro workflows + Preview + review. Manter #195 como única candidata Lot H; não substituir por #168/#177 nem usar Firebase Admin 14.7.0 sem resolver Node 24.12.


### Fechamento da auditoria individual — PR #196
- GitHub permanece open/draft; head `387b874030bf9a9a2c419f8e104270b862aaf76f`, 8 commits ahead / 230 behind; comentário publicado (ID 7982466966).
- Diff de 4 arquivos. Student Dashboard Contract, Golden Runtime Witness e Coordination Runtime Witness SUCCESS; Vercel Preview READY no head. O workflow atual da main foi preservado e o PR só adiciona o privacy self-test.
- Scanner bounded: git ls-files, path categories e apenas dois padrões de conteúdo (email-like e Google Docs URLs); output apenas counts/categories, sem valores ou paths. Exclui DB, storage remoto, áudio/imagens/PDFs, untracked, Git history e conteúdo externo; não é PII/DLP abrangente.
- Política de retenção mantém 12/24 meses, 90 dias áudio e 180 dias eventos como PROPOSTA NÃO APROVADA; nenhuma exclusão, anonimização, TTL, migration ou job. Destino: rebase + review + três gates/Preview no mesmo SHA; não operacionalizar prazos.


### Registro de encerramento operacional — PR #197
- GitHub read-back: closed, merged=false, head 2c43edc9c7b360c816e01e9580abce8915407a74; comentário publicado (ID 7982487726).
- A remoção Firebase Admin/Firestore é direção correta; três workflows exact-head SUCCESS. Vercel Preview não validado por rate limit. Branch 17 ahead/230 behind, sem review; fechada como superseded pela #230, criada sobre main atual.
- Bloqueios herdados que #230 deve corrigir: PortfolioProjection usada sem vínculo a Class Report publicado; `classReports` mistura Neon e snapshot sem proveniência por item; status sem `mixed`; falha parcial de query pode rotular estado incorretamente; self-test deve afirmar substituição da política `dashboardSourcePolicy` pelo allowlist.
- Preservar writer de manutenção Firestore e dependência; não remover scripts, não tocar em credenciais, Firestore, Neon, Production ou freeze. #230 é candidata, ainda não aprovada; CI/Preview do head final pendentes.


### Registro de encerramento operacional — PR #198
- GitHub read-back: closed, merged=false, head 032d208f596c68eeadabeb2f27971e8e9fa2780f; comentário publicado (ID 7982501400).
- Os dois documentos da PR foram substituídos por versões posteriores na main. A afirmação de que a rota manual aceitava transcript fallback sem sourceFileId está obsoleta: o arquivo atual da main exige sourceFileId e não contém parseTranscriptPayload(body). Três workflows e Preview histórico passaram, mas não tornam o checkpoint atual. Fechada como superseded; não copiar nem reintroduzir snapshot.


### Registro de encerramento operacional — PR #199
- GitHub read-back: closed, merged=false, head 3f07b7a88af9c0b3ae1ad2ffe1f5375a51c03c99; comentário publicado (ID 7982514552).
- Apêndice 21/12 contém afirmações obsoletas: main exige sourceFileId (sem parseTranscriptPayload fallback); PR #192 está CLOSED/UNMERGED, não OPEN. A afirmação sobre webhook/cron chamar reconcile quando freeze false permanece code-path, não prova de execução; freeze true continua. Não anexar snapshot ao handoff histórico; manter fato validado no ponto único atual.
- Três workflows e Preview histórico passaram; branch 1 ahead/195 behind, sem review. Fechada como superseded.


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


### Registro de encerramento operacional — PR #200
- GitHub read-back: closed, merged=false, head 25f8a71712ca8c09ecc7792b45398f39bd1614b8; comentário publicado (ID 7982527110).
- Upload Artifact v7 é compatível com uso atual: `archive=true` default preserva ZIP e Golden glob multiplo; quatro workflows exact-head SUCCESS, Preview READY. O uso do audit report já tem SHA pin; dois `@v7` restantes devem ser pinados.
- Fechada sem merge separado porque #201–#204 alteram workflows sobrepostos e devem ser consolidadas em um único lote após rebase/review. Nenhum deploy Production ou alteração de automação foi feita.


### Registro de encerramento operacional — PR #201
- GitHub read-back: closed, merged=false, head 5b94fe6c0b61b721990a87bf0b347472f5ca2a63; comentário publicado (ID 7982541603).
- Cinco workflows SUCCESS e Vercel Preview READY. O sexto falhou no Generated Portfolio Drift gate: generator alterou o Family Edition de Gustavo (narrativa, evidências, níveis e próximo passo). Isso não é falha do checkout v7; é alteração pedagógica real que exige revisão separada. Não sobrescrever portfólio como side effect de dependency bump.
- Fechada sem merge; preservar checkout v7 no lote consolidado #200/#202/#203/#204, pinado por SHA completo, após rebase e resolução independente do drift familiar.


### Registro de encerramento operacional — PR #202
- GitHub read-back: closed, merged=false, head 9b24701ca7a992445b5fc8e7ed8d10f3fa30a4bb; comentário publicado (ID 7982552689).
- Atualização download-artifact v8.0.2 por SHA completo compatível com o único caller (name/path; ZIP padrão); quatro workflows SUCCESS e Preview READY. Fechada sem merge separado porque sobrepõe `dependency-audit-auto.yml` com #200/#203/#204; consolidar actions após rebase e review. #201 permanece bloqueada por drift pedagógico independente.


### Registro de encerramento operacional — PR #203
- GitHub read-back: closed, merged=false, head 308d3bbab198a646625ef5152df00420dcd4c99b; comentário publicado (ID 7982562924).
- setup-node v7 usa runtime interno Node24, mas mantém `node-version:22` para o projeto; cinco workflows SUCCESS. Student Family Portfolio Supervision falhou no mesmo Generated Portfolio Drift da #201; Preview READY. Fechada sem merge separado para consolidar com #200/#202/#204; preservar o bump e resolver Family Edition de Gustavo independentemente.


### Registro de encerramento operacional — PR #204
- GitHub read-back: closed, merged=false, head aeee62b91cf800af3a410e1da67f7edbfb790ae2; comentário publicado (ID 7982575404).
- O script usa require('node:fs'/'node:crypto') e context/github/core injetados; não usa require('@actions/github') nem getOctokit, portanto compatível com v9. Quatro workflows SUCCESS, Preview READY. Fechada sem merge separado para consolidar com #200/#202/#203; preservar SHA v9.0.0 e revalidar no head consolidado. #201 permanece bloqueada pelo drift Family Edition.


### Revalidação individual — PRs #59, #60 e #61 (23/12/2026)
- #65 foi read-back como CLOSED/MERGED em `57e2d633f0f6b1a87a3f13fa1baec1783e47f877`; a PR declara preservar os três deltas. As três PRs originais permanecem CLOSED/UNMERGED e não devem ser reaplicadas.
- #59: main contém `shared-runner.ts`, `run-history.ts`, `shared-run-contract.ts`; Neon Production read-only confirma migration `20260925013000_add_shared_learning_machine_runner_state` aplicada em 30/09. `pipeline_runs` tem 24 rows, 0 `executionMode='shared_machine'`, 0 `normalizedRunIdentity` não nulos. Schema aplicado não é prova de Machine run.
- #60: `lib/canonical-dashboard-bridge.ts` existe na main; mantém a regra de exigir Portfolio + Learning Intelligence VERIFIED para o mesmo canonicalRecordId. A presença do bridge não prova que cada aluno tenha projeção publicada.
- #61: main contém `lib/agent-coordination/store.ts` e endpoints de events/ACK. Neon Production read-only confirma migrations Phase 1 e Phase 2 aplicadas em 30/09. Existe 1 evento `VALIDATION_REQUESTED` com ACKNOWLEDGED, dispatchAttempts=1, claimedBy=null, sem erro final. Isso prova registro/ACK persistido, não Pipedream delivery, wake externo ou Machine run.
- Comentários finais publicados nas três PRs. Nenhuma escrita, migration, trigger, dispatch, retry ou alteração de freeze foi executada nesta auditoria.


### Fechamento da auditoria individual — PR #222
- GitHub permanece OPEN/DRAFT; head `b23794dbfa2b70600fab22cea01004470150663e`, 6 commits ahead / 175 behind; `mergeable=true`, sem review aprovada. Comentário publicado (ID 7982623198).
- Finding confirmado na main: `PIPELINE_AUTOMATION_FROZEN=true`, mas endpoints ordinários manual/retry e Server Action não verificavam freeze; inbox mostrava Process. PR adiciona 503 no API, redirect na action e esconde botão; sourceFileId obrigatório permanece.
- Três workflows exact-head SUCCESS; Vercel CANCELED, sem Preview. Self-test é estrutural; falta teste de rota/ação que prove 503/redirect e zero chamadas ao worker/retry/Drive. Destino: manter como candidata de segurança, não mergear head atual; rebase, teste dinâmico, Preview e review.
- Nenhum run, retry, ingestão, migration, Production write, deploy, dado de aluno ou mudança do freeze executada.


### Fechamento da auditoria individual — PR #223
- GitHub permanece OPEN/DRAFT; head `1aa37e682c89df677125242aa4bbc49f16cfad61`, 43 commits ahead / 175 behind; sem review. Comentário publicado (ID 7982685991).
- Quatro workflows exact-head SUCCESS. Vercel Preview não verificado no SHA atual (rate limit); Preview READY citado pertence a SHA anterior.
- Recuperação de #30/#42/#46/#52 é valiosa e concentrada; manter branch como candidata única, não mergear head atual.
- Neon read-only confirmou transcript Cláudio `cmtcalwpt000219r457hlsba9`, 93.426 chars, sourceFileId/Drive ID e identityVerified/triageStatus; pipeline run falhou Gemini 403. `effectiveAt` nulo, `recordedAt` 19/08, sem attendance metadata e sem AttendanceRecord em 17/08; data/presença precisam de prova independente. `primaryReplayIncluded` contradiz replay ainda pendente.
- G2: package Gustavo V2 envia `CEFR A1 — progressing toward A2` contra último canonical `CEFR A1`, com `levelDecision=no_change`; comparação literal dispara formal assessment guard e rejeita payload. G2 runtime proof não testa essa regra; helper/teste permite assessmentProcess sem assessmentReference, enforcement real exige sourceReference formal_assessment. Falta também escopo de teacher→learner.
- ObservationDebt permite TESTED_PARTIAL fechar sem successor e evidenceRefs blank; helpers não persistem. Prompt non-lossy é instrução/static test, falta fixture runtime.
- Dependency Audit artifact ainda reporta 2 critical/15 high; scripts-only detector não é remediação. Corrigir, rebase, 4 workflows + Preview + review no mesmo SHA. Nenhum replay/canonicalization/CEFR/Production write.


### Registro de encerramento operacional — PR #224
- GitHub read-back: closed, merged=false, head 7630199a4f73dfd3c225df75f25997b6aaf1d539; comentário publicado (ID 7982726892).
- Diff altera contracts/prompts/self-test; não implementa novo teacher-review gate. Prompt2 permite AI Draft não autorizado, mas runPromptTwo mantém documentStatus=draft, authorityStatus=non_authoritative, implementationStatus=not_proven. Quatro workflows SUCCESS e Preview READY.
- Self-test é idêntico ao da #223 e não testa o novo comportamento Prompt2. Fechada sem merge separado por overlap direto com #223; portar seletivamente AI Draft com teste integrado de draft/nonauthoritative e filtro published-only do learner dashboard. Draft, 44 ahead/175 behind, sem review.


### Registro de encerramento operacional — PR #225
- GitHub read-back: closed, merged=false, head 340a8953742b3b996d7a679bce7dea8242f46c6e; comentário publicado (ID 7982755515).
- Os três arquivos de contrato/canonicalization/G2 self-test são idênticos aos da #223. O workflow #225 remove três gates da #223 (Teacher Intelligence, G2 canonical contract, Learning Narrative) e os substitui por um único G2 gate; cobertura menor. Fechada como duplicada.
- O código comum tem bug: string CEFR `A1` vs `A1 — progressing toward A2` dispara transição apesar de `levelAssessment=no_change`; não há G2 runtime witness. Corrigir somente na #223 com normalização, fonte formal persistida e testes de Postgres descartável.


### Registro de encerramento operacional — PR #226
- GitHub read-back: closed, merged=false, head 17de07fe5c1e24ddc9261813a26f532c68be7635; comentário publicado (ID 7982776534).
- `observation-debt.ts` e `self-correction.ts` são blobs idênticos à #223; #223 tem mais gates e mantém os testes CEFR. #226: Dependency Audit FAILURE, Preview rate-limited, draft 10 ahead/177 behind.
- Helpers são puros/não persistidos. Corrigir em #223: evidenceRefs com strings vazias passam; TESTED_PARTIAL fecha sem successor; self-correction não prova existência do evidenceId. Fechada como duplicada; não reaplicar.
