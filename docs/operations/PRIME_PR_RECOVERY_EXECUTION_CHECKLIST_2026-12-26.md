# PRIME — checklist mestre de execução e preservação das PRs não mergeadas

**Criado:** 2026-12-26  
**Status:** ACTIVE / REC-00 read-back concluído; REC-01 CLOSED; REC-02 MERGED / CI_VERIFIED; REC-03 CLOSED
**Repositório:** `alexmelloenglish-gif/prime-hub-portal`  
**Branch operacional:** `main`  
**SHA da main confirmado no GitHub no baseline histórico:** `dd6f47761cef904dd4c804a4f3327f4b4881e837`

**SHA live consultado para REC-01:** `f2c27914483a24a5f797162be5b602b3832a48a1` (main; commit `docs(ops): clarify final REC-82 main readback reference`)
**Fonte de estado:** GitHub Pull Requests API, duas páginas de `state=all`, reconciliadas com `merged_at` e a referência `main`; corte em 26/12/2026.  
**Autoridade documental única:** `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`.

> Este é o checklist de execução da recuperação. Não substitui o ponto único de retorno, o Audit Register, o Closure Ledger, a Issue #112, as ADRs ou os contratos especializados. O ponto único continua sendo a única porta de entrada. Este documento transforma as decisões de auditoria em tarefas rastreáveis e define o que precisa sobreviver antes de qualquer fechamento de trabalho.

---

## 1. Fotografia viva e reconciliação do inventário

A consulta ao GitHub retornou **155 PRs no total**, das quais **74 merged** e **81 sem merge** após a integração da PR #236. As 81 sem merge estão distribuídas em:

- **23 OPEN** (incluindo drafts).
- **58 CLOSED / UNMERGED**.
- **0** tratadas como descartadas por estarem fechadas. O fechamento da PR não prova que seu conteúdo foi perdido, integrado ou desnecessário.

A checklist histórica `PRIME_77_UNMERGED_PR_REVIEW_CHECKLIST_2026-12-23.md` permanece preservada com seu nome e seus snapshots. O inventário vivo foi ampliado depois dela: a consulta atual inclui as PRs #231, #232 e #233; também exclui da lista não mergeada PRs anteriormente pendentes que agora aparecem como merged, entre elas #175, #206 e #222. **Não reescrever a fotografia histórica de 23/12.** Esta é a correção de estado em 26/12.

### 1.1 Lista completa reconciliada — cada PR aparece uma única vez

| PR | Estado GitHub em 26/12 | Destino de preservação / ação executável |
|---:|---|---|
| #1 | CLOSED / UNMERGED | Preservar a intenção de manter transcript drafts ao longo do Class Report; comparar com o fluxo atual de drafts/publicação. Não ressuscitar o head antigo sem teste de regressão no contrato atual. |
| #18 | CLOSED / UNMERGED | Preservar candidate/review/publication firewall, transições e proveniência. Comparar com as quatro tabelas de autoridade e o schema atual; não reaplicar migration ou stack histórica. |
| #19 | CLOSED / UNMERGED | Preservar captura isolada Meet/Gemini e separação CandidateRecord/autoridade. Reavaliar somente contra a arquitetura ADR-004 atual; sem trigger ou fonte real. |
| #20 | CLOSED / UNMERGED | Preservar os limites da auditoria piloto e suas distinções de evidência. Não usar como prova de aluno nem como substituto de fonte primária. |
| #30 | CLOSED / UNMERGED | Preservar extração pedagógica rigorosa e non-lossy. Reconciliar requisitos com #223/#224 e manter conteúdo source-grounded, lacunas explícitas e rótulo AI Draft. |
| #35 | CLOSED / UNMERGED | Preservar requisitos de acesso familiar/learner e o histórico de contas. Comparar com G6 e relação persistida atual; não executar scripts de provisionamento antigos. |
| #36 | CLOSED / UNMERGED | Preservar o contrato de consumo de projeção por studentId/autoridade G6. Verificar sucessores e contrato atual; não duplicar o consumidor. |
| #37 | CLOSED / UNMERGED | Preservar instrumentação de prova G6 como teste/artefato, não como autorização de Production. Comparar com os witnesses existentes. |
| #39 | CLOSED / UNMERGED | Preservar os princípios de governança já cobertos pela camada sistêmica adotada; não duplicar o canon nem promover texto PROPOSED a ADOPTED. |
| #40 | CLOSED / UNMERGED | Preservar a constituição da jornada e os contratos contextuais que ainda não tenham adoção comprovada. Comparar com os contratos atuais; não substituir versões canônicas. |
| #42 | CLOSED / UNMERGED | Não fazer merge da branch histórica. Os seis documentos estão preservados em `docs/architecture/provenance/pr-42-2026-09-20/`; manter follow-ups de jornada, Awareness, Golden Witness e reconciliação pedagógica conforme a matriz #42. |
| #46 | CLOSED / UNMERGED | Preservar CEFR formal, self-correction e ObservationDebt. Consolidar com #223/#225/#226 sem duplicar módulos; não promover CEFR por replay ou inferência. |
| #49 | CLOSED / UNMERGED | Preservar inventário de fontes Cláudio e resultados de recuperação. Fonte bruta 17/08 recuperada; 02/03 e 13/07 continuam não recuperadas no snapshot auditado. Candidate segue sem autoridade docente. |
| #52 | CLOSED / UNMERGED | Preservar a recuperação limpa do corpus Cláudio e seus limites. Sem merge separado ou replay de Production; comparar deltas com #49/#223 e manter proveniência. |
| #53 | CLOSED / UNMERGED | Preservar o ajuste de missão/Next Step de Ítalo apenas se ainda existir necessidade no contrato/UI atual; validar contra a main antes de qualquer port. |
| #55 | CLOSED / UNMERGED | Preservar o Plan B da jornada Cláudio como artefato de contingência histórico; não duplicar a jornada canônica nem alterar dados. |
| #59 | CLOSED / UNMERGED | Marcar o runner/histórico de runs como absorvido pela linha integrada #65. Conservar vínculo de proveniência e evidência; não criar outro shared runner. |
| #60 | CLOSED / UNMERGED | Marcar a ponte de projeções ao dashboard como absorvida pela linha #65, sujeita aos contratos atuais. Não inferir que isso comprova uma execução real atual. |
| #61 | CLOSED / UNMERGED | Preservar a fase 1 do Coordination Bus como absorvida pela #65 e pela continuação de coordenação; não criar infraestrutura paralela. |
| #64 | CLOSED / UNMERGED | Preservar fase 2 do Coordination Bus como absorvida na linha #65; manter witnesses e prova de ACK separados. |
| #66 | CLOSED / UNMERGED | Preservar Golden Learning Machine witness como parte da linha #65. Confirmar cobertura atual dos critérios; não confundir witness sintético com execução Production. |
| #67 | CLOSED / UNMERGED | Preservar o witness de wake/ACK da coordenação como absorvido pela linha #65; manter resultado e condições de teste. |
| #68 | CLOSED / UNMERGED | Duplicata da #67 pelo mesmo head/branch; manter apenas a referência histórica e a decisão de duplicidade. Nenhuma segunda integração. |
| #73 | CLOSED / UNMERGED | Supersedida pelo header atual. Registrar como não necessária separadamente; não restaurar posição/layout antigo sem requisito atual. |
| #75 | CLOSED / UNMERGED | Preservar a limpeza de lesson trace como absorvida pela #79; não fazer cherry-pick independente. |
| #77 | CLOSED / UNMERGED | Preservar a limpeza de legacy failed processing como absorvida pela #79; não fazer cherry-pick independente. |
| #88 | CLOSED / UNMERGED | Preservar lineage truth como absorvida pela #91; validar apenas se a main atual mantém o contrato. |
| #92 | CLOSED / UNMERGED | Preservar trigger/reconciliation wiring como absorvido pela #93. A existência do código não autoriza reativar automação. |
| #96 | CLOSED / UNMERGED | Conteúdo de recuperação de acesso foi portado e atualizado por #101; conferir o runbook atual apenas se surgir lacuna concreta. |
| #100 | OPEN | Não mergear o head como pacote. Preservar requisitos de privacidade/retention como fonte da linha #196; política segue proposta, sem TTL/delete/anonymization executados. |
| #104 | CLOSED / UNMERGED | Preservar correção de orphan transcript/retry e redaction de witness como absorvida pela #105. Confirmar por código/teste específico antes de alegar runtime fechado. |
| #107 | OPEN | Não mergear o head como pacote. Preservar wrappers/scripts de inventário e escopo delimitado junto da #196; ampliar inventário somente com revisão de privacidade. |
| #108 | OPEN / DRAFT | Tratar como umbrella/histórico de aceitação da Issue #58, não como pacote integrável. Distribuir requisitos e witnesses únicos entre #109–#111 e os contratos atuais. |
| #109 | OPEN | Preservar witnesses únicos de regressão/closure da Issue #58. Mapear critério por critério ao Closure Ledger; não duplicar testes que já existam. |
| #110 | OPEN | Candidato de implementação central da linha #58, mas com blockers. Isolar o delta útil, rebasear somente após mapear requisitos e corrigir falhas; não integrar head inteiro sem gates. |
| #111 | OPEN | Preservar suíte de regressão adicional e consolidar com #110 sem duplicar witnesses. Cada assertion deve mapear a um critério de aceitação. |
| #168 | OPEN | Duplicada/sucedida pela família #177/#195. Preservar a intenção de remediação; não aplicar lockfile/base antiga. |
| #169 | OPEN | Não mergear head antigo. Preservar a análise de remoção Firebase do runtime de dashboard; linha sucessora #178/#197/#230, com manutenção e dependência necessárias preservadas. |
| #170 | CLOSED / UNMERGED — DO NOT INTEGRATE AS A WHOLE | 22/22 file deltas mapped in the 2027-01-01 Ledger appendix: #230 absorbed Firebase runtime removal; #178 supersedes availability semantics; two doc corrections selectively recovered in #256; manual writers retained; stale lockfile/runbook deletions rejected. Source branch preserved. |
| #171 | OPEN | Preservar somente fatos únicos de reconciliação da Issue #58; o checkpoint é antigo e não substitui o ponto único. |
| #176 | OPEN | Não reaplicar o pacote. #222 absorveu os guards de freeze; preservar o delta exclusivo de contagem de relatórios publicados em `lib/admin-dashboard.ts` e corrigi-lo em trilha estreita com teste. |
| #177 | OPEN | Duplicata da #168 nos três arquivos comparados; preservar apenas como evidência de duplicidade. A linha de segurança mais recente é #195, rebaseada e validada, sem merge cego. |
| #178 | OPEN | Não mergear o pacote. Preservar estado current/historical/mixed/unavailable, proveniência item a item, fail-closed e writer de manutenção; consolidar criticamente com #230. |
| #192 | CLOSED / UNMERGED | Delta de sourceFileId obrigatório já absorvido pela merged #206. Não restaurar fallback de transcript em raw-body/caller-supplied payload. |
| #193 | CLOSED / UNMERGED | Preservar desenho one-shot (token hash-only, source-bound, expiração curta, consumo atômico, concorrência) sem integrar head. Completar constraints, revogação/audit, vínculo de owner e testes HTTP; migration exige gates e aprovação explícita. |
| #194 | CLOSED / UNMERGED | Snapshot de reconciliação Neon preservado na main; não mesclar novamente. Atualizar apenas com novo read-only evidence; os números de 21/12 não são fotografia de 26/12. |
| #195 | OPEN / DRAFT | Candidata de base para Lot H, mas está atrás da main. Preservar Prisma CLI 5.22.0, overrides e remediação útil; rebase/lockfile novo/npm ci/TypeScript/build/audit exact-head antes de decisão. |
| #196 | OPEN / DRAFT | Preservar scanner de inventário limitado, self-test e proposta de retenção. Reavaliar wrappers/scripts e limites; não afirmar cobertura de DB, blob, áudio, imagem, PDF ou fontes remotas, nem executar retenção. |
| #197 | CLOSED / UNMERGED | Não reabrir/mesclar: sucessora funcional #230 foi derivada em branch limpa. Preservar a proveniência do delta Firebase/current-historical. |
| #198 | CLOSED / UNMERGED | Checkpoint antigo duplicado/supersedido. Não substituir nem criar segundo ponto de retorno; fatos válidos já estão no ponto único. |
| #199 | CLOSED / UNMERGED | Handoff de 21/09 é histórico. Preservar apenas o fato único confirmado no código (webhook/cron quando descongelados); não copiar handoff para autoridade atual. |
| #200 | CLOSED / UNMERGED | Candidata de atualização upload-artifact; consolidar com #202–#204, pin completo por SHA, rebase e rerun no SHA final. |
| #201 | CLOSED / UNMERGED | Não integrar até resolver drift do Family Edition por revisão pedagógica própria. Nunca suprimir o drift gate nem regenerar conteúdo de aluno para forçar verde. |
| #202 | CLOSED / UNMERGED | Candidata de download-artifact; consolidar com #200–#204, rebase, SHA pin e teste de consumo de artifacts. |
| #203 | CLOSED / UNMERGED | Não integrar até resolver o mesmo drift de Family Edition da #201; setup-node v7 passou no caminho próprio, mas o conjunto de workflows precisa ficar coerente. |
| #204 | CLOSED / UNMERGED | Candidata de github-script v9; consolidar com #200–#203, rebase, SHA pin e validar script atual/permissões/outputs. |
| #205 | CLOSED / UNMERGED | Não integrar head. Preservar bumps úteis de sharp/autoprefixer/PostCSS; reconstruir lockfile junto com CLI Prisma estável e validações de dependência/TypeScript. |
| #207 | CLOSED / UNMERGED | Não integrar head. Preservar a intenção de upgrade Lucide para uma revisão isolada futura; falha observada era Prisma CLI/TypeScript e não prova incompatibilidade Lucide–React 18. |
| #208 | CLOSED / UNMERGED | Não integrar head histórico. Seu delta Firebase Admin 14.7.0 foi recuperado como fonte na #236; engines >=22 são compatíveis com Node 22.x declarado. A dependência permanece necessária ao script manual de manutenção até aposentadoria autorizada. |
| #209 | CLOSED / UNMERGED | Não integrar head. Preservar candidato OIDC 6 para PR isolada após Prisma/lockfile; validar getVercelOidcToken, contexto, cache, scopes e token exchange. |
| #210 | CLOSED / UNMERGED | Não integrar head. TypeScript 7 conflita com peer range então observado de @typescript-eslint/parser; exige upgrade coordenado de lint/toolchain. |
| #211 | CLOSED / UNMERGED | Não integrar head. Prisma 7 exige migração coordenada de CLI, config, schema e scripts; não misturar com correção de lockfile nem executar migration. |
| #212 | CLOSED / UNMERGED | Não integrar head. Next 16 exige alinhamento de React/React DOM/ESLint/Node; manter versão corrente até plano coordenado e testes. |
| #213 | CLOSED / UNMERGED | Não integrar head. Tipos Node 26 não correspondem ao runtime declarado 22 no snapshot auditado; alinhar types ao runtime real antes de upgrade. |
| #214 | CLOSED / UNMERGED | Não integrar head. ReactDOM/types 19 não pareiam com React/types 18; upgrade deve ser coordenado, nunca isolado. |
| #215 | CLOSED / UNMERGED | Não integrar head. tailwind-merge 3 requer Tailwind 4 no contexto auditado; preservar 2.6.x até upgrade de Tailwind coordenado. |
| #217 | CLOSED / UNMERGED | Preservar delta que remove conteúdo learner-specific/58%/CTA da projeção compartilhada; integrar com familyMode e autorização persistida, não isoladamente. |
| #218 | CLOSED / UNMERGED | Preservar resolver de relação persistida AccountLearnerRelation/G6 e witnesses; exige reimplementação/teste dinâmico de sessão/rota e projeção por studentId. |
| #219 | CLOSED / UNMERGED | Preservar reconciliação aditiva do schema legado e checksum de migration confirmado; não executar DDL nem substituir schema atual pelo histórico. |
| #220 | CLOSED / UNMERGED | Preservar CAS/hash/transação da decisão docente. Exigir testes DB concorrentes, escopo professor→aluno e read-back de PipelineEvent antes de integração. |
| #221 | OPEN / DRAFT | Não mergear pacote documental. Portar seletivamente inventário de 18 frentes/33 branches órfãs e fatos únicos; não duplicar seis documentos #42 já preservados. |
| #223 | OPEN / DRAFT | Linha principal de recuperação #30/#42/#46/#49/#52. Não mergear head antigo: preservar módulos non-lossy/CEFR/ObservationDebt/corpus e workflows, corrigir findings críticos/high e consolidar #224–#226. |
| #224 | CLOSED / UNMERGED | Preservar diferenças de prompt/contrato non-lossy e assertions exclusivas; adjudicar semanticamente com #223 antes de qualquer port. |
| #225 | CLOSED / UNMERGED | Confirmar que os três arquivos G2 duplicados por blob na #223 preservam o requisito formal de avaliação CEFR; não integrar subconjunto duplicado. |
| #226 | CLOSED / UNMERGED | Confirmar que a consolidação preserva os módulos e as assertions adicionais de CEFR do self-test #223; não assumir equivalência pelo simples compartilhamento de blobs. |
| #227 | OPEN / DRAFT | Não integrar head isolado: UI data-driven/familyMode é útil, mas resolução por email não prova AccountLearnerRelation. Combinar #218 e projeção atual autorizada por studentId. |
| #228 | OPEN / DRAFT | Portar fatos únicos do audit Firebase #169 para os registros atuais; não mesclar documentos divergentes como pacote. |
| #229 | OPEN | Preservar a primeira fatia de DB/runtime guard; obter Actions no SHA exato e completar matriz dos 15 critérios Golden Witness. Codex/self-test isolado não fecha runtime. |
| #230 | OPEN / DRAFT | Sucessora da #197, candidata a rebase/revisão; preservar remoção Firebase do dashboard runtime e estados de disponibilidade. Completar mixed, sourceRunId→published ClassReport, falhas parciais e integração G6. Preview rate-limited no snapshot de auditoria. |
| #231 | OPEN / DRAFT | Preservar neutralidade da apresentação #42: learnerName na saudação, retirar barra 58% sem fonte canônica e proteger por self-test. Read-back textual foi visto; Node self-test, TypeScript, build, autorização da rota familiar e segunda configuração de render continuam pendentes. |
| #232 | OPEN / DRAFT | Preservar fonte Drive até prova durável. O patch remove movimento para pasta processada após resposta HTTP 2xx; revisar idempotência/reconciliação e só considerar arquivamento após Transcript/PipelineRun lineage/read-back. |
| #233 | OPEN / DRAFT | Preservar correção factual do freeze na ADR-004: Server Action/admin manual também bloqueados; webhook ACK 204 sem reconciliação; Drive cron e ingest 503; vercel.json agenda Meet, não Drive. O código foi lido na main; decidir port documental sem tratar draft como merged. |

---

## 2. Regra de não perda — invariantes obrigatórios

1. **Nenhum trabalho desaparece por status GitHub.** CLOSED/UNMERGED significa somente que aquele head não foi incorporado pelo GitHub. Antes de encerrar a linha, registrar onde cada requisito, arquivo, teste, dado de proveniência e decisão foi preservado.
2. **Não mesclar branch antiga como pacote quando a auditoria diz não.** Reimplementar seletivamente sobre a main atual, mantendo origem PR/commit/path/blob e razão do não-merge.
3. **Não chamar “absorvido” sem correspondência verificável.** O destino precisa apontar para PR/commit/blob/arquivo/teste atual, e a equivalência deve ser semântica quando houver contrato pedagógico ou de estado.
4. **Não usar “documentado” como sinônimo de implementado.** Código, teste, Preview, Production, runtime e autoridade são provas diferentes.
5. **Não apagar branches, documentos, históricos, snapshots ou dados de aluno nesta recuperação.** A limpeza física não faz parte deste checklist; duplicidade é resolvida com referência e classificação, não com exclusão.
6. **Não abrir PR nova durante a reconciliação do inventário de 82 PRs**, salvo decisão explícita posterior do proprietário. Trabalhar nos itens e branches já existentes; se uma linha precisar de reimplementação, registrar o patch proposto e a necessidade, sem abrir outra PR antes de o backlog atual estar reconciliado.
7. **Não executar mudanças de produção:** `PIPELINE_AUTOMATION_FROZEN=true` permanece; sem migration, DDL, SQL write, source ingestion, retry de aluno real, Drive move/archive, Teacher Authority, OAuth, deployment, merge ou unfreeze sem autorização específica e gates aplicáveis.
8. **Não usar conteúdo de learner como fixture ou material de teste indiscriminado.** Preservar os dados e identidades atuais; testes com alunos reais exigem escopo/autorização próprios.

### 2.1 Vocabulário de estado obrigatório

| Estado | Significado |
|---|---|
| `IDENTIFIED` | Trabalho identificado e origem PR/commit/path registrada. |
| `MAPPED` | Delta/requisito mapeado para destino ou gap explícito. |
| `DECIDED` | Destino justificado: integrar, absorver, portar, preservar, duplicado, supersedido ou rejeitar head. |
| `IMPLEMENTED` | Delta aplicado em código/docs no destino registrado. |
| `CI_VERIFIED` | Gates passaram no SHA exato do artefato final. |
| `PREVIEW_VERIFIED` | Preview testado no SHA exato, quando aplicável. |
| `MERGED` | GitHub confirma merge e main inclui o delta. |
| `PRODUCTION_DEPLOYED` | Deployment de produção no commit que contém o delta, quando aplicável. |
| `RUNTIME_VERIFIED` | Fluxo real ou witness autorizado prova o comportamento esperado. |
| `READ_BACK_VERIFIED` | Fonte persistida e projeções foram relidas e reconciliadas. |
| `CLOSED` | Todas as provas exigidas para aquela natureza de tarefa existem e foram vinculadas. |
| `PRESERVED_NOT_INTEGRATED` | O trabalho foi preservado e mapeado, mas ainda não foi integrado; permanece pendente e não pode ser contado como concluído. |
| `BLOCKED` | Próximo passo impedido por dependência, falha ou ausência de autorização; motivo e primeiro passo para desbloquear são obrigatórios. |

---

## 3. Protocolo único para cada PR ou delta

Não começar uma PR pelo título ou pela memória do agente. Para cada item, executar na ordem:

- [ ] **Identidade:** registrar número da PR, URL, estado GitHub, draft, branch, head SHA atual, base SHA, merge-base e timestamp de leitura.
- [ ] **Escopo:** obter descrição, comentários relevantes, lista completa de arquivos, commits e diff. Separar arquivos novos, modificados, removidos, dados/fixtures e artefatos binários.
- [ ] **Semântica:** traduzir cada mudança em requisitos/testes/contratos observáveis. Não inferir equivalência apenas por nomes, títulos, contagem de commits ou igualdade parcial de arquivos.
- [ ] **Reconciliação:** comparar com main no SHA corrente, sucessoras, PRs merged, documentos canônicos, contratos e ADRs. Identificar o que já entrou, o que entrou parcialmente, o que divergiu e o que nunca entrou.
- [ ] **Proveniência:** para cada delta útil, gravar origem PR+SHA+path e destino pretendido (arquivo atual, teste, documento, nova revisão existente ou backlog). Para dados, registrar IDs e hashes quando disponíveis, sem copiar nem expor payload sensível.
- [ ] **Risco:** registrar perda potencial, regressão, alteração pedagógica, segurança, autorização, privacidade, dependência/toolchain, migration/Production e compatibilidade de runtime.
- [ ] **Decisão por delta:** classificar cada item como `INTEGRATED`, `PARTIALLY_INTEGRATED`, `PORT_REQUIRED`, `PRESERVED_NOT_INTEGRATED`, `DUPLICATE`, `SUPERSEDED`, `HISTORICAL_ONLY` ou `REJECT_HEAD_KEEP_REQUIREMENT`.
- [ ] **Destino executável:** especificar arquivo/commit/PR existente, teste e owner/decisor. “Revisar depois” não é destino suficiente.
- [ ] **Implementação controlada:** aplicar apenas o delta aprovado, sem reintroduzir o restante da branch histórica; manter uma única trilha de recuperação por requisito.
- [ ] **Validação:** executar testes apropriados no SHA exato final; ler logs e artifacts que suportam as conclusões. Registrar os testes que não foram executados e por quê.
- [ ] **Deploy/runtime:** somente se autorizado e aplicável, validar Preview e depois Production; confirmar deployment commit, runtime e read-back. READY/CI/merge isolados não fecham a tarefa.
- [ ] **Fechamento:** atualizar matriz por PR, checklist, Closure Ledger, Audit Register quando aplicável, e sempre o ponto único por último; reler todos os documentos alterados e confirmar SHA/commit/blob.
- [ ] **Estado final:** só usar `CLOSED` com prova completa. Sem integração, manter `PRESERVED_NOT_INTEGRATED`; com bloqueio, `BLOCKED`.

### 3.1 Modelo mínimo de registro por delta

| Campo obrigatório | Conteúdo |
|---|---|
| Lane / requisito | ID estável e resultado que precisa existir |
| Origem | PR, URL, head SHA, commit(s), paths e blob(s) |
| Atual main | SHA consultado e implementação/teste atual |
| Gap | Ausente / parcial / equivalente / conflitante |
| Destino | Arquivo, teste, PR/branch existente ou documento |
| Risco e limite | Regressão, dado, segurança, dependência ou autorização |
| Ação seguinte | Uma ação concreta, verificável |
| Evidência | Run ID/log/artifact/Preview/deployment/read-back |
| Estado | Vocabulário da seção 2.1 |
| Encerramento | Commit/merge SHA, read-back e justificativa final |

---

## 4. Ordem de execução — fila única de trabalho

A ordem abaixo é intencional: primeiro preservar o estado e impedir mutação acidental; depois resolver toolchain/CI; então reconciliar dados/autoridade; somente depois executar testemunhas operacionais, sempre sob autorização.

### REC-00 — Baseline, freeze e salvaguardas

**Estado:** `READ_ONLY_CODE_BASELINE_VERIFIED` para os paths listados abaixo; runtime operacional NÃO executado; freeze continua ON.  
**Prioridade:** P0 / pré-condição de todas as demais lanes.

Leitura direta da main em `dd6f47761cef904dd4c804a4f3327f4b4881e837` confirmou:

| Superfície | Evidência no código main | Resultado read-only |
|---|---|---|
| Constante global | `lib/pipeline-freeze.ts`, blob `76bf178b1cd03dd36e7e1abbf3d3e1f1b95e731f` | `PIPELINE_AUTOMATION_FROZEN = true` |
| Admin Machine POST | `app/api/admin/learning-machine/run/route.ts`, blob `0d436395020481a72156b4169bfe6c8b39f6e712` | 503 antes de ler body/sourceFileId ou adquirir Drive |
| Admin retry POST | `app/api/admin/pipeline/retry/route.ts`, blob `825dda9840afd92d637fd48f9c2fa7b980d813a4` | 503 antes de chamar retry |
| Server Action manual | `app/dashboard/admin/intelligence/machine/actions.ts`, blob `90cd7272e2c93a88e5903021ae7f2004ebfe406f` | checa freeze antes de ler sourceFileId/preparar transcript |
| Admin process-drive | `app/api/admin/process-drive/route.ts`, blob `2afbc350c520445d92341fd9e718050f56740f3a` | 503 enquanto frozen |
| Webhook Drive | `app/api/webhooks/drive-events/route.ts`, blob `151f31422148540af9b09ec2573fe55aac3d3d1a` | ACK autenticado 204 enquanto frozen; não reconcilia nem cria evento durável |
| Drive cron | `app/api/cron/drive-transcripts/route.ts`, blob `d68d823d63a9e42b99ce9a64f858ea14669c3450` | 503 enquanto frozen |
| Ingest | `app/api/pipeline/ingest/route.ts`, blob `1309fda6604c07e0b11b6d024a2d3bd312ba54c8` | 503 antes de parse/runner |
| Vercel Cron | `vercel.json`, blob `25684120f32d9e190c36d2a19038455c0eb8c506` | agenda `/api/cron/meet-attendance`; não agenda Drive transcripts |

**Ações:**
- [x] Ler a constante e as rotas acima no SHA indicado, sem invocá-las.
- [x] Corrigir a leitura documental antiga de que a rota manual bypassaria o freeze: no SHA atual tanto a rota como a Server Action estão bloqueadas.
- [ ] Preservar o freeze durante todas as lanes de recuperação.
- [ ] Antes de qualquer witness real, reconciliar Issue #112 e Gates A/B/C, definir ambiente, ator, learner/source, rota, mutações esperadas, rollback e stop conditions, obter aprovação explícita do proprietário e atualizar o ponto único.
- [ ] Não testar rotas com source real para “confirmar” bloqueio; a prova nesta etapa é leitura de código, não trigger operacional.

**Critério de saída:** baseline code read-back armazenado, freeze continua true e nenhuma chamada de execução foi feita. REC-00 não significa autorização de execução nem prova de Production.

### REC-01 — Correção exclusiva da contagem de Class Reports (#176)

**Estado:** `IMPLEMENTED / CI_PENDING`.
**Dependência:** REC-00 satisfeita em modo read-only; checks completos e revisão ainda pendentes.
**Origem:** #176; os guards de freeze foram absorvidos separadamente pela merged #222.

**Execução atual:** branch `recovery/rec-01-published-count-f2c2791`; base `main` em `f2c27914483a24a5f797162be5b602b3832a48a1`; commit `69c672b5de0c135ec1323ccf588899cd3a2d9d99`; PR [#234](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/234), OPEN / DRAFT / UNMERGED. O delta foi aplicado sem reintroduzir os guards da #222.

**Conteúdo que não pode se perder:** a distinção entre contagem de Class Reports publicados e quantidade histórica de reports no snapshot do aluno. No main atual, `lib/admin-dashboard.ts` ainda contém `Math.max(student.canonicalReportCount ?? 0, publishedReportCount)` e, em fallback, atribui `student.canonicalReportCount ?? 0` a `publishedReportCount`. Isso pode apresentar contagem snapshot/histórica como se fosse contagem publicada.

**Execução:**
- [ ] Especificar a semântica: published count deriva somente de Class Reports que satisfaçam o estado published exigido; canonical snapshot count não pode elevar o published count.
- [x] Escrever self-test que cubra: published count menor que snapshot count; zero published; erro de banco; null/undefined; múltiplos reports não publicados; published real.
- [x] Corrigir somente a função/contrato da contagem, sem reaplicar os guards da #222.
- [x] Executar self-test focado no SHA final; [ ] TypeScript/build/workflows afetados — pendentes porque `node_modules` não estava instalado localmente e os checks remotos ainda estavam em andamento/aguardando read-back.
- [ ] Ler o resultado do dashboard/admin e comprovar que zero published não vira count histórico; pendente de read-back após checks/revisão.
- [x] Registrar o delta #176 como parcialmente absorvido pela #222 e o count como recuperado no commit+teste local; [ ] read-back do dashboard e checks completos ainda necessários antes de `CLOSED`.

**Não fazer:** merge da #176 antiga como pacote; não reintroduzir guards ou rotas históricas; não alterar contagens armazenadas de aluno.

### REC-02 — Baseline Prisma, manifest e lockfile (dependências #195, #205, #207–#215)

**Estado:** `CI_VERIFIED / HUMAN_REVIEW_PENDING`.  
**Integração:** PR #236 MERGED em 26/12/2026 às 20:19:30Z; merge commit `938fb17ec2be25fc769d9dcf206670abb4df7f90`. Código validado em `0a3a9798ed2bbd5e4baac65dce0e762b4e6151c2`; commits subsequentes antes do merge eram somente documentação. No merge commit, Dependency Audit Report e Student Dashboard Contract em push concluíram SUCCESS.  
**Fontes recuperadas:** PR #195 (Lot H overrides) e PR #208 (Firebase Admin 14.7.0); os heads históricos não foram mergeados. A PR #236 integrou as correções recuperadas, mas NÃO removeu Firebase: `firebase-admin@14.7.0` permanece no manifest/lockfile. A remoção do dashboard runtime segue na trilha #230; aposentadoria total exige inventário e decisão arquitetural próprios.

**Conteúdo preservado e executado:**
- [x] Manifest e lockfile reconciliados; Prisma CLI 5.22.0 explícita em devDependencies, client 5.22.0 e `prisma generate` PASS.
- [x] Lot H overrides reaplicados sobre main atual; OIDC 4.0.8 e PostCSS 8.5.23.
- [x] Firebase Admin 14.7.0 e cadeia Firestore 9.4.1 / Storage 8.4.0 / Google GAX 6.18.1; engines >=22 compatíveis com Node 22 declarado.
- [x] Corrigidos semver 7.8.6 e entrada órfã uuid 9.0.1; uuid 11.1.1 sob NextAuth preservada.
- [x] `npm ci`, TypeScript, Student Dashboard v1.0, Canonical strict, G6 authority, Shared Learning Machine, Next build e Vercel Preview Comments: SUCCESS.
- [x] Coordination Runtime Witness: SUCCESS; Prisma Client gerado e witness persistido.
- [x] Golden Runtime Witness: SUCCESS; migrations apenas em Postgres descartável, migration-state, redaction e retry-state validados.
- [x] Dependency Audit de produção no SHA exato: **0 vulnerabilidades** (0 critical/high/moderate/low), artifact `npm-audit-report-52001038283-1`, ID `17932582562`.

**Disposições históricas corrigidas:**
- PR #208: Firebase Admin 14.7.0 e a cadeia Firestore/Storage declaram `>=22`, compatível com Node `22.x` declarado no projeto. Seu conteúdo útil foi recuperado na #236; o head antigo continua sem merge. A atualização de segurança não equivale a decisão de manter Firebase definitivamente.
- PR #207 Lucide major, #209 OIDC 6.0.5 e #210–#215 não foram importadas em lote; permanecem com decisões individuais.
- PR #195 e #208 são `RECOVERED_AS_SOURCE`, não `MERGED`; PR #236 é a integração que trouxe esses deltas para `main`.

**Critério técnico de saída:** ATENDIDO; audit, npm ci, Prisma generate, TypeScript, contratos, Next build e runtime witnesses SUCCESS no HEAD validado `0a3a979`. Revisão humana pendente; merge não autorizado.

**Não fazer:** nenhum merge sem decisão humana; nenhum Prisma db push/migrate em Production, DDL, Neon write, alteração de dados de aluno, trigger, retry, ingestão ou unfreeze.

### REC-03 — Atualização coordenada GitHub Actions (#200–#204)

**Estado (atualizado na verificação de integridade de 26/12/2026):** regeneração Family Edition **CLOSED** — decisão pedagógica explícita concedida, PR #238 merged (`3d80298`), read-back/drift zero (ver seções finais REC-03 CLOSED). Trilha Actions #200–#204 permanece `MAPPED / ACTIONS_VERIFIED`, separada e não executada. Estado anterior `MAPPED / ACTIONS_VERIFIED / FAMILY_EDITION_REVIEW_REQUIRED` superado.  
**Dependências:** REC-02 MERGED / CI_VERIFIED. A decisão humana sobre o conteúdo Family Edition foi concedida pelo proprietário em 26/12/2026; não há bloqueio pedagógico remanescente para a regeneração (já executada e mergeada).  
**Main:** nenhuma atualização de Actions foi aplicada ou mergeada; a Family Edition regenerada já está integrada via PR #238.

#### Matriz de candidatos históricos

| PR | Action | Release SHA conferido | Resultado dos checks no head histórico | Disposição |
|---|---|---|---|---|
| #200 | `actions/upload-artifact@v7` | `cf430e030ddbb5b0abf93d22962f4752f3646cd9` | Student Dashboard, Golden, Coordination e Dependency Audit SUCCESS | Candidato validado; reconstruir em lote e pin SHA em todos os usos |
| #201 | `actions/checkout@v7` | `3d3c42e5aac5ba805825da76410c181273ba90b1` | Agent Coordination, Coordination, Golden, Student Dashboard e Dependency Audit SUCCESS; Family Supervision FAILURE | Action validada; bloqueada exclusivamente pelo drift Family Edition |
| #202 | `actions/download-artifact@v8.0.2` | `9000827ccba6bdab643e8b6fd33ac0654aef8333` | Dependency Audit e demais checks presentes SUCCESS | Candidato validado; manter pin SHA |
| #203 | `actions/setup-node@v7` | `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` | Agent Coordination, Coordination, Golden, Student Dashboard e Dependency Audit SUCCESS; Family Supervision FAILURE | Action validada; bloqueada exclusivamente pelo drift Family Edition |
| #204 | `actions/github-script@v9.0.0` | `3a2844b7e9c422d3c10d287c895573f7108da1b3` (tag anotada `v9.0.0` resolve para este commit) | Dependency Audit e demais checks presentes SUCCESS | Candidato validado; manter pin SHA |

#### Compatibilidade e segurança da supply chain
- As cinco releases foram conferidas contra os refs oficiais; o SHA do #204 foi conferido por dereferência da tag anotada `v9.0.0`.
- Todas as cinco actions usam runtime interno `node24`. Os workflows continuam configurando Node `22` para o projeto via `setup-node`; isso não é upgrade do runtime da aplicação.
- Os logs dos PRs #201/#203 mostram runner hosted `2.338.2`; checkout v7 e setup-node v7 funcionaram nesse runner. Os logs mostram apenas a falha separada do drift gerado.
- As PRs históricas usam tags mutáveis `@v7` em parte dos workflows de upload/checkout/setup-node. O lote final deve substituir **todos** os usos por SHAs completos, com comentários de versão; não basta pin apenas no `dependency-audit-auto.yml`.
- O escopo cobre seis workflows: `agent-coordination-bus.yml`, `coordination-runtime-witness.yml`, `dependency-audit-auto.yml`, `golden-runtime-witness.yml`, `student-dashboard-contract.yml` e `student-family-portfolio-supervision.yml`.

#### Divergência Family Edition — evidência e limite
- A única diferença do gate está em `docs/student-portfolios/family-edition/gustavo-drummond-de-andrade-salgado-family-edition.md`. Em #201 e #203, `npm ci`, regeneração e `Family portfolio supervision gate` passaram; falhou apenas `git diff --exit-code` após regenerar.
- Fonte: `data/students/carolvdrummond-gmail-com.firestore.json`, com seis class reports (18 Aug a 29 Sep), progress tracker e next action `School-English Revision + One New Past Story` marcados `teacher-validated`. Última alteração da fonte: commit `0ec2cca79afc86d78477f297b97edeca4e354284`, 30 Sep 2026 16:32Z.
- Saída gerada: último commit `fff280d6f4941249b27d2c5f65b7b95fa92e3e47`, 30 Sep 2026 04:50Z. A saída foi gerada antes da atualização posterior da fonte; o drift é reproduzível e esperado.
- O diff atualiza resumo, strengths, learning patterns, prioridades, progress tracker, teacher insight da Aula 6 e next action. Não é uma falha de compatibilidade das Actions.
- A fonte contém seis aulas e campos CEFR A1/A2; isso não autoriza confundir esta Family Edition com a Family Learning Journey separada, cujo escopo anterior foi cinco aulas e linguagem familiar sem rótulos CEFR. Não há evidência recuperada de aprovação do usuário para substituir a versão familiar anterior por este conteúdo regenerado. **Atualização (verificação de integridade, 26/12/2026):** a aprovação pedagógica explícita foi concedida pelo proprietário nesta sessão e registrada no ponto único; a regeneração foi executada e mergeada (PR #238).
- **Decisão aplicada:** preservar o arquivo gerado atual; não executar novamente o gerador para sobrescrevê-lo; não remover, silenciar ou alterar o drift gate; não modificar o fixture para forçar green. Exigir aprovação pedagógica explícita antes da regeneração. — **superado quanto à aprovação/regeneração** pela decisão explícita de 26/12/2026 (regeneração executada, PR #238); a vedação a suprimir/alterar o drift gate permanece válida.

#### Execução restante
- [x] Inventário dos seis workflows e ações alteradas.
- [x] Conferência dos cinco SHAs oficiais e dos runtimes Node24.
- [x] Leitura dos checks/logs dos cinco PRs e identificação do único gate impeditivo.
- [x] Decisão humana sobre a divergência Family Edition — concedida pelo proprietário em 26/12/2026; Family Learning Journey mantida separada da edição canônica de seis aulas.
- [x] Após aprovação: regeneração Family Edition executada e mergeada (PR #238, drift zero).
- [ ] (Trilha Actions #200–#204, separada e não executada) Reconstruir um único lote sobre a main atual, pin SHA completo em todos os usos e executar os seis workflows no mesmo SHA.
- [ ] (Trilha Actions) Ler logs/artifacts e read-back final do SHA; somente então considerar integração das Actions. Read-back da Family Edition já concluído na main.

**Critério de saída:** Family Edition — ATENDIDO/`CLOSED` (PR #238 merged, drift zero na main). Actions #200–#204 — ainda NÃO atendido: nenhuma atualização de Actions integrada; bloqueio restante é a execução da trilha separada, não mais pedagógico/editorial.
### REC-04 — Inventário de privacidade/retention (#100, #107, #196)

**Estado:** `INVENTORY_MERGED / POLICY_REVIEW_REQUIRED`. PR #239 mergeada em 2026-12-27T02:43:40Z (merge commit `6708618` sobre `ef03aff`; head `a8ee56a`, checks SUCCESS no SHA exato; read-back 9/9 byte-idêntico; workflows de push no merge commit SUCCESS). Etapa 2 da limpeza segura: #100/#107/#196 fechadas como superseded pela #239. Política permanece proposta — nenhum prazo aprovado; merge não destrava o pipeline.  
**Conteúdo que não pode se perder:** scanner de inventário delimitado, wrappers/scripts utilizáveis, escopo e limites do #100, política de retenção como proposta identificada e separação entre metadados, transcript, áudio e outros objetos.

**Execução:**
- [x] Reexaminar `git ls-files` e o script no SHA atual; confirmar quais caminhos e padrões realmente verifica. (472 arquivos em `ef03aff`; 5 categorias por padrão de caminho; 2 padrões de conteúdo: e-mail-like e URLs Google Docs.)
- [x] Restaurar apenas wrappers úteis de #107, com self-test e output agregado que não exponha valores nem caminhos identificáveis. (PR #239 mergeada: scanner/self-test de #107/#196 — idênticos entre si e superiores a #100, que retinha caminhos —, wrappers npm de #107 e step de CI de #196; self-test PASS local e no CI; read-back byte-idêntico na `main`.)
- [x] Deixar explícito o que NÃO é coberto: DB, blobs/storage remoto, áudio, imagens, PDFs, conteúdo não rastreado, histórico Git, fontes externas e contas de terceiros. (Seção de escopo/limitações da política restaurada + `scanScope.limitations` do scanner, testado pelo self-test.)
- [x] Mapear classes de dado, finalidade, owner, base/retention proposta, dependências e risco; separar proposta de política aprovada. (Mapa de classes adicionado à proposta em `docs/governance/PRIME_DATA_RETENTION_POLICY.md`; owners apenas propostos a confirmar; prazos seguem proposta.)
- [ ] Obter revisão de privacidade/jurídica e decisão do proprietário antes de qualquer retenção efetiva.
- [ ] Somente após aprovação separada desenhar/validar operações de retenção; nenhuma exclusão/anonymization/TTL é parte deste checklist.


### REC-05 — Dashboard availability + Firebase + G6 ( #169, #170, #178, #197, #218, #227, #230)

**Estado:** `CORE_RECOVERY / SEMANTIC_RECONCILIATION_REQUIRED`.  
**Dependências:** REC-00, REC-02 quando afetar build.

**Conteúdo que não pode se perder:**
- remoção de Firebase Admin/Firestore do caminho de leitura do dashboard;
- manutenção/ingest writer e seu script de manutenção até decisão explícita de aposentadoria;
- estados current, mixed, historical e unavailable, sem apresentar snapshot histórico como corrente;
- proveniência por item e vínculo `PortfolioProjection.sourceRunId → published ClassReport`;
- relação persistida AccountLearnerRelation/G6, autorização de responsável/aluno e projeção resolvida pelo studentId da relação;
- tratamento explícito de falha parcial de query; ausência de dados atuais não pode ser convertida em estado current nem esconder histórico.

**Execução:**
- [ ] Fazer matriz de comportamento por estado (current/mixed/historical/unavailable), por fonte e por query; definir como o dashboard exibe cada um sem juízo pedagógico falso.
- [ ] Inspecionar #178 e #230 lado a lado; preservar deltas úteis sem mesclar heads antigos.
- [ ] Confirmar que #230 não remove script de manutenção nem sua dependência Firebase Admin antes da aposentadoria formal.
- [ ] Completar `mixed` e proveniência item a item; validar sourceRunId contra ClassReport publicado/não-placeholder.
- [ ] Distinguir “query parcial falhou” de “histórico disponível” e “sem dado”; não fazer fallback silencioso.
- [ ] Integrar UI data-driven/familyMode de #227 com a relação persistida e o resolver de #218; resolver por email isolado não fecha G6.
- [ ] Testar conta proprietária, estudante autorizado, guardião vinculado e tentativas negativas A→B; incluir ausência de relação, relação revogada, sessão ausente, estudante sem projeção, histórico somente, mistura current+historical e erro parcial.
- [ ] Validar que learner-only prompts não aparecem em familyMode e que o sinal visual de teacher-validated/portfolio-confirmed permaneça reconhecível sem expor nomenclatura interna.
- [ ] Reconciliar #231 depois que o código-base de #227 estiver estável; executar self-test, TypeScript, build, autorização realista de rota e segunda configuração de apresentação antes de considerar qualquer merge.

**Critério de saída:** leitura atual e histórica explicitamente separadas, vínculo de fonte publicado verificável, autorização persistida demonstrada, nenhuma fuga A→B, familyMode correto e CI/runtime tests no SHA exato.

### REC-06 — One-shot witness e autorização manual (#193, #222, #229, #233)

**Estado:** `DESIGN_PRESERVATION / BLOCKED_BY_GATES_AND_OWNER_APPROVAL`.  
**Contexto:** #222 está merged e os guards atuais de freeze foram read-back; #193 está fechada sem merge; #229 é apenas primeira fatia de runtime guard; #233 é draft documental.

**Conteúdo que não pode se perder:** token randômico persistido apenas como hash, vínculo obrigatório a uma source, consumo atômico e único, janela curta/expiração, resistência à concorrência/replay, audit trail e fronteira entre manual witness e automação.

**Execução:**
- [ ] Mapear os 15 critérios Golden Witness da matriz #42 e marcar coberto/parcial/não coberto por teste executável.
- [ ] Revisar constraints DB para token não vazio, expiry máximo, source/owner binding, consumo único, revogação e audit metadata.
- [ ] Cobrir service + rota HTTP + sessão/role + same-origin/CORS + Drive fetch + timeout/falha transient + wrong source + replay + expired + concurrent calls + read-back.
- [ ] Documentar como manual witness se separa de webhook/cron/automatic ingest sem retirar o freeze global.
- [ ] Reconciliar ADR-004 com o read-back exato de 26/12; #233 registra a correção factual, mas draft não é merged.
- [ ] Não criar migration nem tentar adquirir fonte real nesta lane até Gates A/B/C fechados conforme Issue #112 e aprovação específica do proprietário para ambiente, identidade, source, route, expected write, rollback e stop conditions.

**Critério de saída:** testes executáveis cobrem todos os critérios necessários; esquema/migration revisado em ambiente seguro; gates aprovados; autorização específica registrada. Isso ainda NÃO autoriza o primeiro trigger automaticamente: a autorização do trigger deve ser uma decisão separada.

### REC-07 — Neon, migrations e Prisma schema (#194, #219)

**Estado:** `READ_ONLY_RECONCILIATION_REQUIRED`.  
**Conteúdo que não pode se perder:** snapshot #194 com data e proveniência; 20 migrations reportadas em 21/12; 16/20 checksums comprovados naquele snapshot; quatro fontes ainda sem recuperação; quatro tabelas de autoridade e 50 colunas que não estão modeladas no Prisma daquele snapshot; modelos históricos correspondentes como pista de recuperação aditiva.

**Execução:**
- [ ] Tratar #194 como snapshot de 21/12, nunca como leitura de 26/12.
- [ ] Recuperar as fontes/hashes das migrations `20260817000000_init_schema_baseline`, `20260817160000_complete_pipeline_contract`, `20260819070000_reconcile_legacy_schema` e `20260826090000_adopt_pipeline_schema` em Git/PR/artifacts/backups autorizados; não alegar inexistência antes de busca exaustiva.
- [ ] Reconciliar checksum de cada arquivo com `_prisma_migrations` em leitura somente quando acesso seguro e autorizado estiver disponível.
- [ ] Comparar os quatro modelos históricos com schema Prisma atual campo a campo; usar como delta aditivo, nunca como substituto integral do schema atual.
- [ ] Confirmar status atual das tabelas/colunas, dependências e constraints com leitura read-only; registrar limitação se Neon read estiver indisponível.
- [ ] Preparar plano de migration reversível apenas após fontes/checksums e schema terem sido reconciliados e ADR-003/Issue #112 permitirem análise.
- [ ] Nenhum `migrate deploy`, `migrate resolve`, DDL, `db push` ou write em Production.

**Critério de saída:** quatro fontes/hashes identificados ou exceções formalmente registradas, schema diffs revisados, leitura contemporânea disponível e plano aprovado — sem aplicar migration nesta lane.

### REC-08 — Recuperação pedagógica e Portfolio vNext (#30, #42, #46, #49, #52, #223–#226)

**Estado:** `SELECTIVE_RECOVERY / LEARNER_DATA_PROTECTED`.  
**Não mergear #42 nem #223 em bloco.**

**Conteúdo que não pode se perder:**
- seis documentos originais de #42 em `docs/architecture/provenance/pr-42-2026-09-20/`;
- 17 blocos contratuais e 15 critérios Golden Witness da matriz #42;
- extração não-lossy, CEFR formal assessment, self-correction e ObservationDebt;
- provenance/source hashes, distinção source evidence vs memory, e estado candidate vs published/teacher-authorized;
- campos/tracker/objetivos exclusivos que possam ter sido movidos ou renomeados, não removidos;
- fontes Cláudio: 17/08 raw recuperado como candidate; 02/03 raw não recuperado; 13/07 referência existente mas conteúdo raw não recuperado; 28/08 synthetic excluído de evidência pedagógica.

**Execução:**
- [ ] Manter a proveniência dos seis documentos #42 sem copiá-los de novo em caminhos paralelos.
- [ ] Comparar os 12 paths funcionais da #42 com main, #223–#226 e successors; usar diff semântico por contrato/campo/lessonId, não apenas git diff agregado.
- [ ] Criar matriz de requisitos para os 17 blocos e mapa de cobertura dos 15 critérios Golden Witness; cada linha aponta para código/teste/evidência existente ou gap.
- [ ] Consolidar #223 com #224/#225/#226; preservar assertions adicionais de CEFR no self-test #223; verificar prompt/contract changes #224; não duplicar arquivos G2 que têm blobs compartilhados.
- [ ] Tratar os 38 findings de audit do head antigo #223 (15 high, 2 critical, 20 moderate, 1 low, conforme snapshot auditado) como blocker do head; obter audit novo depois do rebase, não assumir que findings atuais continuam iguais.
- [ ] Para Eduarda, preservar sete attendances e sete reports; rastrear concept-vs-language e try-first pela projeção atual/lesson evidence sem duplicar trackers ou alterar JSON.
- [ ] Para Louise, preservar B1 atual, alvo B2 e quatro lesson IDs; mapear trackers/objetivos por lessonId. Não promover B2.
- [ ] Para Cláudio, preservar 17/08 candidate e lacunas 02/03 e 13/07; não fabricar transcript, aula, attendance ou source hash; Teacher Authority permanece pendente.
- [ ] Revisar sinal visual azul de professor confirmado sem expor labels internos; não converter NOT_ASSESSED, UNKNOWN ou historical em avaliação.
- [ ] Validar segundo family config, lifecycle de Awareness e projeção cumulativa somente em testes/fixtures autorizados, sem escrita em aluno real.

**Critério de saída:** cada bloco/critério #42 tem destino rastreável; nenhuma evidência ou estado learner foi sobrescrito; os gaps continuam explícitos; tests non-lossy e pedagógicos passam no SHA final; autoridade humana permanece intacta.

### REC-09 — Golden Witness, Issue #58, 15 critérios e coordenação (#66–#68, #108–#111, #229)

**Estado:** `PARTIAL_COVERAGE / RUNTIME_NOT_CERTIFIED`.  
**Dependências:** REC-02, REC-05, REC-06, REC-08 e Issue #112.

**Execução:**
- [ ] Extrair os 15 critérios da matriz #42 e associar cada um a teste executável, run ID, log e resultado.
- [ ] Marcar RT-01 a RT-15 como coberto, parcial, não coberto ou bloqueado; sem preencher lacuna com narrativa.
- [ ] Reconciliar os witnesses #66/#67/#68 absorvidos e os testes #109/#111 com as implementações atuais; eliminar duplicação sem eliminar assertions únicas.
- [ ] Tratar #110 como core candidato com blockers explícitos; mapear P2/falhas e dependências.
- [ ] Revisar #229 no head exato e completar coverage; ausência de Actions no SHA da auditoria não pode ser substituída por review textual.
- [ ] Para qualquer witness real, exigir gates e autorização específicos; o resultado sintético não equivale a runtime real nem a teacher approval.
- [ ] Read-back final de PipelineRun, provider provenance, Evidence, Learning Signal, Teacher Insight/Authority, CLR, projection, Class Report e Portfolio sob a mesma source/lesson lineage, se e somente se execução real for autorizada.

**Critério de saída:** todos os critérios exigidos com evidência executável e cadeia lineage verificada; Issue #58 e #112 atualizadas; sem declarar E2E completo por CI ou deployment READY.

### REC-10 — Documentação, branches sem PR e continuidade (#171, #198, #199, #221, #228, #233)

**Estado:** `ACTIVE_DOCUMENTATION_RECONCILIATION`.  
**Entrega documental iniciada por este checklist.**

**Execução:**
- [ ] Portar apenas requisitos/fatos de #221 e #228 que ainda não estejam no Audit Register, Checklist, Matrix ou ponto único.
- [ ] Manter 33 branches órfãs como inventário de origem, comparar cada branch contra main e entre branches; ainda não declarar semanticamente analisadas.
- [ ] Fazer map de 18 frentes históricas para lanes estáveis deste documento; não confundir 77/77 caminhos inventariados com 77 patches revisados semanticamente.
- [ ] Confirmar a correção factual proposta por #233 com read-back da constante, rotas, Server Action e vercel.json; atualizar documento canônico sem criar segundo ponto de retorno.
- [ ] Preservar snapshots históricos #198/#199 sem permitir que substituam o current return point.
- [ ] Auditar links/referências cruzadas somente nos documentos autorizados; os 12 artefatos individuais em student-portfolios continuam fora de limpeza/alteração.
- [ ] Não renomear ou remover checklist histórica, matriz de auditoria ou arquivos de proveniência nesta etapa.

**Critério de saída:** todas as 18 frentes têm lane e owner/next action; 33 branches têm decisão por branch; links e documentos atuais read-back; ponto único atualizado por último. D1–D3 seguem com status próprios e não são fechados por esta entrega.

### REC-11 — Preservação de fonte Drive e política de arquivamento (#92, #193, #206, #232, #233)

**Estado:** `SOURCE_PRESERVATION_GUARD / POLICY_NOT_APPROVED`.

**Execução:**
- [ ] Revisar #232 no SHA exato: eliminar o movimento para a pasta processed logo após ingest 2xx.
- [ ] Testar cenários 2xx sem Transcript persistido, duplicate, PipelineRun failed, retry, timeout, Drive permission error, partial write e read-back de source identity.
- [ ] Definir condição durável e verificável para arquivar: sourceFileId/sourceHash vinculados a Transcript persistido; PipelineRun com estado aceito/terminal conforme contrato; provenance e evidência correlacionadas; read-back verificado.
- [ ] Garantir que o arquivamento seja idempotente, reversível quando suportado e não esconda falha parcial.
- [ ] Definir política e owner de retenção/arquivo; não assumir que pasta processed equivale a aceite pedagógico nem que aceitar ingest significa concluir Machine.
- [ ] Não mover fonte Drive real nesta fase.

**Critério de saída:** origem permanece disponível até prova durável; regra de archive está aprovada, testada e reconciliada com política; nenhuma alteração real Drive durante checklist.

---

## 5. Mapa das 18 frentes históricas do Audit Register para as lanes atuais

O mapa preserva o vocabulário de trabalho do registro consolidado. Uma frente pode atravessar mais de uma lane; isto não cria duplicação nem autoriza duas implementações.

| Frente histórica | PRs / origem do trabalho | Lane(s) desta checklist | Item que não pode ser perdido |
|---:|---|---|---|
| 1. Portfolio vNext, Awareness e memória longitudinal | #42, #223 | REC-05, REC-08, REC-09 | contratos, Awareness lifecycle, memória longitudinal e 15 critérios |
| 2. Guardrails pedagógicos CEFR, self-correction e ObservationDebt | #46, #223, #225, #226 | REC-08, REC-09 | formal assessment, não promoção por replay, dívida de observação e auto-correção |
| 3. Extração pedagógica non-lossy | #30, #223, #224 | REC-08 | conteúdo source-grounded, nenhum campo descartado sem equivalência e AI Draft |
| 4. Corpus e proveniência Cláudio | #49, #52, #223 | REC-08 | raw 17/08, gaps 02/03 e 13/07, candidate-only e authority pendente |
| 5. Candidate/Review/Publication Firewall | #18, #19, #219 | REC-07, REC-08, REC-09 | separação Candidate→Review→Canonicalization→Published projection, schema e hashes |
| 6. G6 identidade e autorização conta→learner | #35, #36, #37, #218, #227, #230 | REC-05 | relação persistida, studentId canônico, negativo A→B |
| 7. Governança e constituição da jornada | #39, #40, #42, #221 | REC-08, REC-10 | contratos, audiência e versão/adoption status |
| 8. Auditoria de evidência piloto | #20 | REC-08, REC-09 | limite de evidência e input provenance; não usar replay cego como prova Production |
| 9. Learning Machine, runner, retry e coordenação | #59, #61, #64, #66–#68, #75, #77, #88, #92, #104, #109–#111, #192, #206, #222, #232 | REC-00, REC-06, REC-09, REC-11 | um shared runner, lineage, retry/idempotência, ACK/coordenação e fonte preservada |
| 10. Issue #58 e Gates A/B/C | #108–#111 | REC-06, REC-09 | matriz de aceitação e witnesses; gates não presumidos |
| 11. One-shot witness authorization | #193, #229, #233 | REC-06 | token hash-only, source binding, atomic consume, expiry, owner, audit |
| 12. Neon/Prisma/migrations | #194, #195, #205, #211, #219 | REC-02, REC-07 | CLI/lockfile, 4 source hashes faltantes, 4 authority tables, read-only |
| 13. Privacidade e retenção | #100, #107, #196 | REC-04 | scanner delimitado, política pendente, nenhum deletion/TTL |
| 14. Firebase, snapshots, freeze e disponibilidade | #169, #170, #176–#178, #197, #222, #230, #233 | REC-00, REC-01, REC-05, REC-06 | current/mixed/historical/unavailable, no false current, freeze, writer |
| 15. Segurança e dependências | #168, #177, #195, #200–#215 | REC-02, REC-03 | versions, overrides, Prisma CLI, runtime/peer compatibility, action SHA pins |
| 16. Produto, dashboards, jornadas, transcript drafts, family editions e missão | #1, #35, #40, #42, #53, #55, #60, #73, #175, #217, #227, #231 | REC-01, REC-05, REC-08 | UX por audiência, family drift review, reports publicados, missão, jornada |
| 17. Governança documental e anti-retrabalho | #39, #40, #171, #198, #199, #221, #228, #233 | REC-10 | ponto único, índice, ledger, audit register, histórico e proveniência |
| 18. 33 branches sem PR autoral correspondente | inventário #221 | REC-10 | comparar branch→main e branch→branch, cada arquivo/commit com destino |

---

## 6. Critérios de encerramento por tipo de trabalho

### 6.1 Código / runtime
Não fechar com patch ou commit local. Exigir: diff revisado, teste de contrato, self-tests, TypeScript, build, workflows pertinentes no SHA exato, review de regressão, Preview quando aplicável, merge aprovado, deployment commit quando aplicável e runtime/read-back adequado.

### 6.2 Documentação / contrato
Não fechar porque o texto foi escrito. Exigir: fonte citada, precedência entre docs, link e referências cruzadas, marcação de snapshot/histórico, read-back, blob SHA, commit SHA, atualização do ponto único e sincronização do Ledger/Audit Register quando impactados.

### 6.3 Dados pedagógicos / aluno
Não fechar com arquivo JSON presente ou transcript encontrado. Exigir source identity, source hash, lineage, lessonId, estado Candidate/Review/Published, autoridade do professor, projeção correta, status sem promoção indevida, ausência de cross-learner leakage e read-back compatível. Sem aprovação docente, estado fica candidate/pending.

### 6.4 Infraestrutura / database
Não fechar com conexão estabelecida ou migration listada. Exigir provenance dos arquivos e checksums, schema diff, ambiente identificado, aprovação, plano de rollback, logs e leitura posterior. Nesta fase, todas as atividades ficam read-only.

### 6.5 Dependências / supply chain
Não fechar com Dependabot verde. Exigir compatibilidade de runtime/peer, manifest+lockfile, CLI local e pin, npm ci, testes, audit de artifact lido e workflows no SHA final.

---

## 7. Regras de sincronização documental e leitura de retorno

A cada alteração material:
1. Atualizar primeiro este checklist ou o documento especializado afetado.
2. Atualizar o Closure Ledger com estado, evidência, blocker e próxima ação.
3. Atualizar Audit Register se a mudança afetar a fila documental, as 18 frentes ou D0–D3.
4. Atualizar o índice se surgir um novo documento operacional ou mudança de precedência.
5. Atualizar **por último** `PRIME_CURRENT_RETURN_POINT_2026-11-15.md`, que permanece a única porta de entrada.
6. Reler todos os arquivos alterados via GitHub e registrar commit/blob SHA; nenhuma atualização documental é considerada concluída sem read-back.
7. O handoff de 05/11 é histórico. Não criar handoff corrente concorrente nem atualizar seu conteúdo operacional para substituir o ponto único.
8. Issue #112 continua governando Gates A/B/C; atualizar a Issue apenas quando houver mudança comprovada de aceitação ou gate, sem supor que documentação fecha o gate.

---

## 8. Estado desta entrega — 26/12/2026

**Executado nesta atualização:**
- [x] Consultados os dois lotes da GitHub Pull Requests API e a referência `main`.
- [x] Reconciliados 155 PRs: 73 merged; 82 sem merge; 24 open; 58 closed/unmerged.
- [x] Read-back do freeze e das superfícies administrativas/webhook/cron/ingest/Server Action em main SHA `dd6f47761cef904dd4c804a4f3327f4b4881e837`.
- [x] Confirmado que o webhook faz ACK sem criar reconciliação durável enquanto frozen.
- [x] Confirmado que `vercel.json` agenda Meet attendance, não Drive transcript reconciliation.
- [x] Verificado que #231, #232 e #233 estão OPEN/DRAFT e seu conteúdo está descrito como preservação, não merge.
- [ ] Execução/implementação de REC-01 a REC-11 — NÃO INICIADA nesta entrega.
- [ ] Testes CI/local dos heads de todas as PRs — NÃO EXECUTADOS nesta entrega.
- [ ] Preview/Production/Neon runtime read — NÃO EXECUTADOS nesta entrega.
- [ ] Merge, deploy, migration, SQL/Production write, learner-data write, source ingestion, retry, Drive archival, Teacher Authority ou unfreeze — NÃO EXECUTADOS.

**Próxima ação executável (uma só):** REC-01 — isolar e corrigir a contagem de Class Reports publicados originada pela #176, mantendo os guards de freeze já absorvidos pela #222 fora desse patch. Não abrir PR nova enquanto a regra de não criação de PRs desta fase estiver vigente; primeiro registrar a estratégia no backlog e reutilizar apenas lane/branch existente depois de confirmar que não reintroduz um pacote histórico.

**Ponto de retorno único:** `docs/operations/PRIME_CURRENT_RETURN_POINT_2026-11-15.md`.  
**Critério de encerramento:** `docs/operations/PRIME_EXECUTION_CLOSURE_LEDGER.md`.  
**Fila documental:** `docs/operations/PRIME_DOCUMENTATION_AUDIT_REGISTER_2026-12-21.md`.  
**Contrato da PR #42:** `docs/architecture/PR42_RECOVERY_MATRIX_2026-12-23.md`.  
**Snapshots e decisões das 81 PRs anteriores:** `docs/operations/PRIME_77_UNMERGED_PR_REVIEW_CHECKLIST_2026-12-23.md` e `PRIME_Auditoria_Consolidada_Blocos_1_a_6_REVISAO_2026-12-26.pdf`.

---

**Regra final:** nenhum dos 82 trabalhos poderá ser apagado da memória operacional por fechamento da PR, sucessão, duplicidade, rejeição de head ou mudança de branch. Cada um só sai da fila quando seu conteúdo estiver comprovadamente integrado, absorvido, preservado com destino e próximo passo explícitos, ou formalmente classificado como não necessário com a justificativa e a evidência registradas.


---

## 9. Correção de evidência — read-back dos checks exatos e controles de repositório (26/12/2026)

Esta seção prevalece sobre descrições provisórias de validação das PRs #231–#233 na primeira edição deste checklist. Os resultados foram relidos diretamente em `commits/{head}/check-runs`.

### 9.1 Checks exatos das PRs de recuperação abertas

| PR | HEAD consultado | Checks exatos | O que permanece sem prova |
|---:|---|---|---|
| #231 | `117c8359d5e32c86c0b5e199dd523231cef68e1e` | 4/4 SUCCESS: Golden Runtime Witness run 51906426152; Coordination Runtime Witness run 51906426137; Student Dashboard Contract run 51906426200; Vercel Preview Comments SUCCESS. | Sem review humano; não há prova de autorização dinâmica de responsável/learner com relação persistida nem teste de segunda configuração/renderização; checks sintéticos não fecham a autorização real. |
| #232 | `e3448c065cb9cf5387826f8b7ef915b7688bb49c` | 4/4 SUCCESS: Coordination Runtime Witness run 51932232876; Student Dashboard Contract run 51932232909; Golden Runtime Witness run 51932233053; Vercel Preview Comments SUCCESS. | Sem review humano e sem teste de regressão focado para confirmar que uma resposta HTTP 2xx sem Transcript/PipelineRun durável não move a fonte; CI/Preview não equivale a prova Production. |
| #233 | `c544adb4535b300b882e38c718fd5112bb0c42cc` | 4/4 SUCCESS no SHA atual: Student Dashboard Contract run 51972492895; Coordination Runtime Witness run 51972492814; Golden Runtime Witness run 51972492839; Vercel Preview Comments SUCCESS. | Sem review humano; é mudança documental. Não prova runtime, autorização de trigger ou correção operacional além do read-back do código já realizado. |

**Correção importante:** os quatro checks de #233 agora estão verdes no HEAD `c544adb...`; qualquer referência anterior a workflows QUEUED/PENDING pertencia à fotografia anterior e está supersedida. As três PRs permanecem OPEN/DRAFT/UNMERGED. Nenhuma está autorizada para merge por esta leitura.

### 9.2 REC-00B — proteção da branch main / segurança do repositório

**Estado:** `APPLIED_OPTION_A / VERIFICATION_PARTIAL`. Diagnóstico em sessão autenticada do proprietário (27/12/2026): nenhuma classic branch protection rule e nenhum ruleset; API confirmou `GET /branches/main/protection` = 404 "Branch not protected" e rulesets = `[]` — a `main` estava efetivamente desprotegida. O proprietário confirmou explicitamente a **Opção A** (após pausa de segurança por alerta de potencial prompt injection, sem aplicação antes da confirmação).

O checkpoint anterior da Issue #112 de 26/12 registrava rulesets vazios e branch protection HTTP 403 para a integração (estado NOT VERIFIED). A leitura autenticada de 27/12 supersede essa incerteza: não havia proteção clássica nem ruleset.

**Execução:**
- [x] Proprietário aplica ruleset/proteção apropriada à `main`. (Ruleset ativo `Protect main (REC-00B)`, ID `30600903`, alvo `refs/heads/main`: `deletion`, `non_fast_forward`, `pull_request` com 1 aprovação, dismiss stale, resolução de conversas, métodos merge/squash/rebase; sem required status checks nesta fase; bypass `RepositoryRole` actor_id 5, `bypass_mode=always`.)
- [x] Releitura de rulesets e `GET /branches/main/protection` com acesso autorizado. (Ruleset relido via API com parâmetros completos; proteção clássica permanece 404 por desenho.)
- [ ] Teste controlado de que direct update é rejeitado, sem abrir exceção de bypass. (Pendente com ator não-admin: o admin possui bypass por desenho da Opção A; push de teste com o mesmo SHA retornou "Everything up-to-date", inconclusivo e sem escrita. Efeito colateral observado: PR #240 em `mergeStateStatus=BLOCKED` aguardando 1 aprovação. **Roteiro preparado e não executado** em `/home/ubuntu/prime-hub-portal-REC00B-test-command.sh` (local, fora do repo): exige credencial com escrita sem admin/bypass — somente-leitura provaria falta de permissão, não o ruleset — com pós-condição de `main` inalterada (pré-condição atualizada após o merge: `main=7eb1e725e8135f6196a1e34762ffa46a96d07cc4`). Checks da PR #240 no SHA `696f890`: 5/5 SUCCESS em 27/12/2026. **Fechamento 27/12/2026:** PR #240 mergeada com bypass deliberado de admin (Caminho B), merge commit `7eb1e72`, read-back 3/3 idêntico; o teste não-admin segue pendente e a verificação permanece parcial.)
- [x] Registrar o ID/escopo do ruleset e evidência no ponto único/Issue #112. (Registrado no ponto único, neste checklist e no ledger; comentário publicado na Issue #112 em 27/12/2026: `https://github.com/alexmelloenglish-gif/prime-hub-portal/issues/112#issuecomment-8110404659`.)
- [x] Até essa verificação, tratar branch protection como NOT VERIFIED e evitar qualquer afirmação de proteção efetiva. (Superado em 27/12: estado anterior era desprotegido; estado atual é protegido com bypass de admin, verificação parcial.)

Desenhos não escolhidos: Opção B (estrita, sem bypass e aplicada a administradores) travaria o single-owner, pois o GitHub não permite aprovar a própria PR; Opção C (classic branch protection) é legada e sem bypass granular. Migrar para B quando existir segundo aprovador. REC-00B é parte da salvaguarda P0; a Issue #112 e seus Gates A/B/C permanecem como gate operacional separado.

### 9.3 Limites de operação e acesso
- Issue #112 permanece OPEN; Gates A/B/C permanecem BLOCKED / NOT STARTED.
- Production deployment, alias e runtime seguem NOT VERIFIED segundo o checkpoint ativo da Issue #112.
- Neon privado/Production schema read atual e Vercel Production alias/runtime não foram verificados nesta entrega.
- Nenhuma alteração nestes estados é inferida a partir de GitHub check SUCCESS ou Preview Comments.


### Read-back de checks — REC-01 / PR #234 — 2026-12-26

- HEAD atual: `83a9689acc0d4a598c239499990dcc9d724b4f52`; PR OPEN / DRAFT / UNMERGED.
- `coordination-runtime-witness`: QUEUED.
- `Read-only production dependency audit`: QUEUED.
- `golden-runtime-witness`: QUEUED.
- `Student Dashboard Contract`: QUEUED.
- `Vercel Preview Comments`: SUCCESS.
- `Vercel`: PENDING, em deployment.
- **Estado permanece:** `IMPLEMENTED / CI_PENDING`; não marcar `CI_VERIFIED`, `PREVIEW_VERIFIED`, `RUNTIME_VERIFIED` ou `CLOSED`.


### Validação local adicional — REC-01 — 2026-12-26

- [x] Reproduzir dependências com `npm ci --ignore-scripts`; audit local observado: 38 vulnerabilidades (1 low, 20 moderate, 15 high, 2 critical), sem tratar isso como fechamento.
- [x] Self-test focado da contagem publicada: PASS.
- [ ] TypeScript: FAIL por drift de Prisma/tipos e múltiplos `implicit any`; registrar e encaminhar à REC-02.
- [ ] Build: FAIL no type-check em `app/dashboard/admin/intelligence/actions/page.tsx:14`; compilação inicial ocorreu, mas o build não é verde.
- **Estado permanece:** `IMPLEMENTED / CI_PENDING`; nenhum merge, deploy, migration, Production/Neon write, ingestão, retry ou unfreeze foi executado.


### 2026-12-26 — workflows concluídos no HEAD e64a9db

- PR #234: OPEN / DRAFT / UNMERGED; HEAD `e64a9db2d3762d9fea388da3093e6dfc3d6b661d`.
- `coordination-runtime-witness`: SUCCESS.
- `golden-runtime-witness`: SUCCESS.
- `Student Dashboard Contract`: SUCCESS.
- `Read-only production dependency audit`: FAILURE; job `Upsert high/critical dependency issues`: SKIPPED.
- `Vercel Preview Comments`: SUCCESS; deployment `Vercel`: SUCCESS, com descrição `Deployment has completed`.
- Decisão: checks de runtime/contrato e deployment passaram, mas a falha do Dependency Audit mantém REC-01 em `IMPLEMENTED / CI_PENDING`; não marcar `CI_VERIFIED`/`CLOSED`, não fazer merge e não avançar REC-02 por inferência. O log do audit deve ser lido para determinar o blocker exato.


### 2026-12-26 — diagnóstico do Dependency Audit e correção de falso positivo de escopo

- **Read-back confirmado:** PR #234 HEAD `97d9a582ec89b9e303a1d4ba1563a62dad8f224f`, base `main` `f2c27914483a24a5f797162be5b602b3832a48a1`, OPEN / DRAFT / UNMERGED. No HEAD consultado: Coordination Runtime Witness, Golden Runtime Witness, Student Dashboard Contract, Vercel Preview Comments e Vercel SUCCESS; Dependency Audit FAILURE; upsert de Issues SKIPPED.
- **Causa exata:** instalação, self-test, geração e upload do relatório passaram. O job falhou somente no step `Enforce high/critical findings on dependency-change PRs`, que encerra com `exit 1` quando `npm audit --omit=dev` encontra high/critical e a detecção de escopo considera `package.json` alterado.
- **Escopo real da PR:** o diff em `package.json` adiciona somente o script `admin-dashboard:published-count:self-test`; `package-lock.json` não foi alterado. Não houve mudança de dependência nesta lane.
- **Artifact oficial:** `npm-audit-report-51988912262-1`, relatório `npm audit --omit=dev`: 28 pacotes agregados vulneráveis — 2 critical, 12 high, 13 moderate e 1 low. Achados high/critical são reais e foram preservados como insumo de REC-02; não executar `npm audit fix --force` nem atualizar dependências nesta lane. Pacotes diretos destacados no relatório: `@vercel/oidc` e `postcss`; demais achados incluem transitivos como `cross-spawn`, `websocket-driver`, `node-forge`, `protobufjs`, `@grpc/grpc-js`, `@fastify/busboy`, `source-map-js`, `zod`, `nanoid`, `form-data` e `fast-xml-builder`.
- **Correção aplicada:** commit `99b9ef0` (`fix(ci): scope dependency audit to dependency changes`) atualiza `.github/workflows/dependency-audit-auto.yml` para comparar somente campos de dependência relevantes em `package.json` e qualquer alteração de `package-lock.json`; altera também o self-test do workflow. Nenhuma versão, dependência ou lockfile foi alterada.
- **Validação local:** self-test da contagem publicada PASS; self-test do workflow PASS; `git diff --check` PASS.
- **Estado:** REC-01 permanece `IMPLEMENTED / CI_PENDING`; a correção de CI é portabilidade de gate, não fechamento do produto. Novo HEAD exige checks completos no SHA final antes de `CI_VERIFIED`/`CLOSED`.
- **Próxima ação:** reler os checks no HEAD `99b9ef0` e confirmar que o Dependency Audit deixa de bloquear alteração não dependencial; manter REC-02 separada para classificar/remediar vulnerabilidades reais.


### 2026-12-26 — read-back live após correção do escopo do Dependency Audit (HEAD 94c411e)

- **PR:** #234 continua OPEN / DRAFT / UNMERGED; base `main@f2c27914483a24a5f797162be5b602b3832a48a1`.
- **HEAD verificado:** `94c411ec088f39b56b1c4e49e676544da084de78` (`docs(ops): record dependency audit scope diagnosis`).
- **Correção de CI incorporada:** o commit `99b9ef0a209075210059bc8dcb186addc2a1de94` (`fix(ci): scope dependency audit to dependency changes`) é pai direto do HEAD 94c411e, confirmado pelo compare do GitHub. Portanto, a correção de escopo está contida no HEAD verificado.
- **Regra corrigida:** o Dependency Audit passa a tratar como alteração de dependência qualquer mudança no `package-lock.json` ou mudança real nos campos de dependência do `package.json`; alterações somente em scripts não acionam o gate. O delta da REC-01 no `package.json` adiciona apenas `admin-dashboard:published-count:self-test`; não alterou `package-lock.json` nem versões/dependências.
- **Self-tests informados no commit de correção:** self-test do workflow e self-test focado da REC-01 PASS. Isso ainda não substitui os checks remotos do HEAD final.
- **Artifact anterior oficial, exclusivamente `npm audit --omit=dev`:** 28 pacotes vulneráveis agregados — 2 critical, 12 high, 13 moderate, 1 low. Os achados high/critical são reais e ficam reservados para a lane REC-02; nenhum `npm audit fix --force`, atualização de dependência ou alteração do lockfile foi executado nesta REC-01.
- **Último read-back de checks no HEAD 94c411e (consulta GitHub após 18:26 UTC):**
  - `coordination-runtime-witness`: IN_PROGRESS (run `51989720029`).
  - `golden-runtime-witness`: IN_PROGRESS (run `51989719940`).
  - `Student Dashboard Contract`: IN_PROGRESS (run `51989719977`).
  - `Dependency Audit Report` / `Read-only production dependency audit`: IN_PROGRESS (run `51989719989`).
  - `Vercel Preview Comments`: SUCCESS.
  - Status combinado `Vercel`: PENDING.
  - Nenhum desses estados IN_PROGRESS/PENDING é tratado como aprovação.
- **Decisão operacional:** [SUPERSEDED BY 2026-12-26 RECONCILIATION] Este status é histórico e não representa o estado corrente. A PR #234 foi merged; REC-01 está CLOSED. REC-02 pode prosseguir conforme checklist.
- **Efeito desta sincronização:** este registro será publicado como um novo commit documental na mesma branch da PR #234. Consequentemente, o novo HEAD gerado por esta atualização exigirá novo read-back dos checks; os estados acima pertencem exclusivamente ao HEAD `94c411e` e não serão copiados como se fossem resultados do novo SHA.
- **Segurança/escopo:** nenhuma dependência, lockfile, dado de aluno, banco, migration, rota de pipeline, freeze, ingestão, retry ou ambiente Production foi alterado ou acionado nesta atualização documental.


### 2026-12-26 — confirmação de revisão humana da REC-01 pelo responsável do projeto

- **Correção de interpretação:** a ausência de um objeto de review na API do GitHub não significa ausência de revisão humana. O responsável/revisor humano do PRIME confirmou explicitamente nesta conversa: “eu sou o revisor humano que aprovou tudo”.
- **Decisão humana registrada:** a revisão humana do escopo e das alterações da REC-01 está APROVADA pelo responsável do projeto. Esta confirmação conversacional é a evidência utilizada neste registro; não deve ser descrita como review formal submetido pela API do GitHub.
- **Evidência técnica no commit de código/documentação verificado:** HEAD `8703ad1f995234f608a4735c9f7aa176d957dde6`: Coordination Runtime Witness SUCCESS; Golden Runtime Witness SUCCESS; Student Dashboard Contract SUCCESS; Read-only production dependency audit SUCCESS; Upsert high/critical dependency issues SKIPPED (esperado em evento de PR); Vercel Preview Comments SUCCESS; status combinado Vercel SUCCESS.
- **Estado da PR no read-back:** #234 OPEN / DRAFT / UNMERGED; base `main@f2c27914483a24a5f797162be5b602b3832a48a1`. Não houve merge.
- **Estado operacional correto após aprovação:** REC-01 tem implementação concluída, CI técnico aprovado no SHA `8703ad1`, Preview/Deployment aprovado e revisão humana aprovada. Mantém-se **MERGE_PENDING / OPEN_DRAFT** até decisão explícita sobre retirar o draft e realizar merge. Não confundir aprovação humana com execução de merge.
- **Nota de plataforma:** a consulta anterior à API retornou `reviews: []` e `review_threads: []`. Isso descreve apenas o registro formal da plataforma no momento consultado; não invalida a aprovação humana direta acima.
- **Efeito desta sincronização documental:** este registro será publicado em novo commit na branch da PR. O novo HEAD será exclusivamente documental e exigirá re-read-back dos checks antes de usar qualquer status como evidência do novo SHA; os SUCCESS listados acima pertencem ao SHA `8703ad1`.
- **Proteções mantidas:** sem merge, sem alteração de código funcional, dependências ou lockfile, sem migração, sem alteração de dados de alunos, sem acionamento de Production, sem desativar `PIPELINE_AUTOMATION_FROZEN`.


## 2026-12-26 — FECHAMENTO REC-01 / PR #234 MERGED

- **Estado corrente:** REC-01 `CLOSED` quanto ao delta de recuperação implementado; não confundir com fechamento das demais lanes REC-02–REC-11.
- **Origem:** PR #176, delta exclusivo da contagem de Class Reports publicados; guards de freeze permanecem atribuídos à PR #222 merged.
- **Base:** `main` antes da integração `f2c27914483a24a5f797162be5b602b3832a48a1`.
- **HEAD validado antes do merge:** `47610fc945602d8965eda2fb28c8fa6992b080a0`.
- **PR:** [#234](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/234), Draft removido, revisão humana aprovada e PR merged.
- **Merge commit na main:** `b56c61511163edd35b2bea9a41b84a13050575e3` (`Merge PR #234: REC-01 published count recovery`), confirmado em `origin/main`.
- **Checks no HEAD final:** Coordination Runtime Witness SUCCESS; Golden Runtime Witness SUCCESS; Student Dashboard Contract SUCCESS; Read-only production dependency audit SUCCESS; Vercel Preview Comments SUCCESS; Vercel deployment SUCCESS; upsert de Issues SKIPPED conforme esperado em evento de PR.
- **Conteúdo incorporado:** `lib/admin-dashboard.ts` usa somente `publishedReportCount` derivado de `ClassReportProjection` com `documentStatus: 'published'`; `canonicalReportCount` histórico não eleva a contagem publicada; falha de banco retorna `undefined`. Self-test focado PASS.
- **Limites preservados:** nenhuma dependência foi atualizada; vulnerabilidades reais do audit permanecem destinadas à REC-02; nenhum banco, Neon, Production, fonte real, trigger, migration, ingestão, retry, learner-data write ou unfreeze foi executado.
- **Próxima ação ordenada:** REC-02, conforme checklist mestre, iniciando pela reconciliação de Prisma/toolchain/lockfile; não declarar qualquer outra lane concluída por causa deste merge.




## 2026-12-26 — RECONCILIAÇÃO OBRIGATÓRIA DE ESTADO E INÍCIO REC-02

- **HEAD de referência consultado:** `bb809a2650f2f39f364058b2fc8cbb751d6eb2f1` (main).
- **PR #234:** API GitHub confirma `state=closed`, `merged=true`; merge commit `b56c61511163edd35b2bea9a41b84a13050575e3`. REC-01 está CLOSED. Todos os trechos anteriores que a descrevem como OPEN/DRAFT/CI_PENDING são snapshots históricos superados, não estado atual.
- **PR #235:** continua OPEN e não merged; a política universal para agentes está na branch/PR, não incorporada à main. Não confundir validação dos checks com merge.
- **Proteção da main:** leitura de `/branches/main/protection` devolveu HTTP 403 (permissão administrativa indisponível para esta integração); endpoint de rulesets do repositório retornou lista vazia. Portanto, não há evidência suficiente para afirmar que a proteção clássica está desabilitada. Estado de proteção fica **UNVERIFIED / OWNER CHECK REQUIRED**, e não “false”. Não bloquear leituras/alterações isoladas em branch por uma afirmação não comprovada; não alterar configurações administrativas sem autorização/capacidade.
- **REC-02 — correção confirmada de manifest:** `package.json` declara `@prisma/client: ^5.8.0`, mas não declara a CLI `prisma`; o `package-lock.json` já registra `prisma: ^5.8.0` no bloco raiz e resolve CLI, Client e Engines em `5.22.0`. O schema usa `prisma-client-js`; o script build executa `prisma generate`. Correção mínima: declarar `prisma: ^5.8.0` explicitamente em `dependencies`, mantendo o lockfile existente e o par resolvido 5.22.0. Não há upgrade major nem migration.
- **Node:** `package.json` declara `22.x`; a divergência histórica com runtime Vercel 20.x continua sem read-back atual de Vercel e deve permanecer UNVERIFIED, não tratada como fato vigente.
- **Audit:** workflow de push na main consultado para o SHA acima: `Student Dashboard Contract=success`, `Dependency Audit Report=success`. O sucesso do workflow não significa zero vulnerabilidades; o relatório/artifact precisa ser lido por advisory e fix range.
- **Alterações desta retomada:** branch isolada `recovery/rec-02-prisma-manifest-2026-12-26`; sem alteração em Production, Neon, dados de aluno, migrations, triggers, ingestão, retry ou `PIPELINE_AUTOMATION_FROZEN`.
- **Próxima ação:** validar o manifest corrigido por `npm ci`, `prisma generate`, TypeScript/build, runtime witnesses e Dependency Audit no SHA final; depois avaliar PRs #195/#205/#207/#209 individualmente. Não integrar upgrades major #208/#210–#215 por lote.

### REC-02 — execução incremental em 26/12
- [x] Corrigir os registros históricos contraditórios: trechos antigos de REC-01 foram marcados como superados pela confirmação da PR #234 merged.
- [x] Reconciliar a evidência de proteção da main: 403 significa falta de permissão de leitura, não branch desprotegida; rulesets do repositório retornam lista vazia.
- [x] Identificar drift real do manifest: CLI Prisma existe no lockfile mas não em package.json; client e CLI resolvidos em 5.22.0.
- [ ] Validar npm ci / prisma generate / TypeScript / build / audit no SHA final após declaração explícita da CLI.


## REC-02 — snapshot intermediário de validação (26/12/2026) [SUPERSEDED BY FINAL VALIDATION BELOW]

### PR #236 — resultado no SHA `8b5ae3c57f3da7e76086037ea55dbca6587886e1`
- `npm ci`: SUCCESS; 591 pacotes adicionados; 592 auditados.
- `prisma` e `@prisma/client` declarados/resolvidos no lockfile em 5.22.0; a declaração explícita da CLI eliminou o drift do manifest.
- `coordination-runtime-witness`: SUCCESS.
- `golden-runtime-witness`: SUCCESS.
- `Vercel Preview Comments`: SUCCESS.
- `Student Dashboard Contract`: ainda em execução na última consulta; TypeScript, Student Dashboard v1.0, Canonical strict, G6 authority e Shared Learning Machine gates SUCCESS; Next build em execução. Não classificar job inteiro como sucesso.
- `Read-only production dependency audit`: FAILURE intencional de gate, não falha técnica de npm. `npm audit --omit=dev` reporta 28 vulnerabilidades de produção: 2 critical, 12 high, 13 moderate, 1 low. `npm ci` auditando dependências totais reportou 38 (1 low, 20 moderate, 15 high, 2 critical), métrica diferente; não misturar os dois escopos.
- Relatório JSON guardado como artifact `npm-audit-report-51999391943-1` (ID `17931669638`).

### Principais famílias / decisões preliminares
- Critical: `cross-spawn` (<=7.1.0) e `websocket-driver` (<=0.8.2); correções compatíveis disponíveis via overrides de versões patched.
- High: `@fastify/busboy`, `@grpc/grpc-js`, `@vercel/oidc`, `fast-xml-builder`, `form-data`, `nanoid`, `node-forge`, `postcss`, `protobufjs`, `source-map-js`, `zod` e transitivos associados. Auditoria identifica fix major para `@vercel/oidc` 6.0.8 / `firebase-admin` 14.7.0 / Next 16.5.3 em alguns caminhos; não aplicar majors automaticamente.
- [SUPERSEDED] PR #195 foi posteriormente recuperada como fonte: overrides Lot H, OIDC 4.0.8 e PostCSS 8.5.23 foram reaplicados e validados na PR #236; o head antigo não foi mergeado.
- PR #205 remove a CLI Prisma do lockfile raiz e altera Sharp/PostCSS/Autoprefixer; não importar lockfile sem reconciliar com package.json.
- PR #207 atualiza Lucide 0.344.0 para 1.94.0; isolado e sem evidência de compatibilidade funcional suficiente. Manter DO NOT INTEGRATE por ora; reavaliar só com testes de API/ícones.
- PR #209 atualiza `@vercel/oidc` para 6.0.5, ainda dentro do intervalo vulnerável conforme audit atual (fix indicado 6.0.8); não integra como está.
- [SUPERSEDED] PR #208 foi recuperada como fonte e validada na PR #236; #210–#215 continuam sem integração em lote e exigem análise individual.

### Próxima ação REC-02
1. Ler artifact/advisories e comparar overrides da #195 com versões fixas atuais.
2. Criar correção estreita apenas para transitivos com fix compatível e sem major, com lockfile regenerado e teste.
3. Tratar separadamente `@vercel/oidc` e `firebase-admin` se a correção exigir major; mapear consumidores/API antes de decidir.
4. Fechar validação #236 (incluindo Next build) e reexecutar os gates no SHA final após sincronização documental.

**Estado no snapshot:** REC-02 IN PROGRESS; superseded pela validação final registrada abaixo. Nenhum Production write, Neon, migration, dados de aluno, trigger, retry, ingestão ou alteração de `PIPELINE_AUTOMATION_FROZEN`.


## REC-02 — validação final, recuperação e ponto de retorno (26/12/2026)

### Estado corrente
- **SHA exato validado:** `00b928e33e1e92b5f0921477e2409b9c7f16adba`.
- **Base:** `main@bb809a2650f2f39f364058b2fc8cbb751d6eb2f1`.
- **PR #236:** [fix(deps): recover Lot H and Firebase Admin security remediation for REC-02](https://github.com/alexmelloenglish-gif/prime-hub-portal/pull/236), MERGED; merge commit `938fb17ec2be25fc769d9dcf206670abb4df7f90`.
- **REC-02:** `MERGED / CI_VERIFIED`. Integração confirmada na main; não implica deploy Production nem runtime verification.

### Recuperação de PRs históricas
- **PR #195 — RECOVERED_AS_SOURCE:** os overrides Lot H, `@vercel/oidc` 4.0.8 e PostCSS 8.5.23 foram reaplicados sobre a base atual, com lockfile reconciliado. O head antigo da #195 não foi mergeado.
- **PR #208 — RECOVERED_AS_SOURCE:** a atualização `firebase-admin` 14.7.0 e sua cadeia Google Cloud foram recuperadas no candidato #236. A antiga classificação de incompatibilidade Node 22 estava errada: o pacote e os principais pacotes Firestore/Storage da árvore declaram Node `>=22`; o runtime declarado do projeto é `22.x`. O head antigo da #208 não foi mergeado.
- O código atual usa os entry points modulares `firebase-admin/app` e `firebase-admin/firestore`; `lib/firebase-admin.ts` mantém o Firestore congelado e lança em runtime. O script legado `scripts/upsert-student-firestore.mjs` permanece no repositório, mas não foi executado nem autorizado por esta lane.
- PR #207 (Lucide major), #209 (OIDC 6.0.5), #210–#215 não foram importadas em lote. Suas decisões permanecem individuais; não se presume compatibilidade só por serem bumps Dependabot.

### Alterações confirmadas no candidato
- Prisma CLI `5.22.0` declarada em `devDependencies`, alinhada a `@prisma/client` e ao lockfile; `prisma generate` executado com sucesso.
- Recuperados os 13 overrides Lot H da #195, mantendo as versões patched; `@vercel/oidc` 4.0.8 e PostCSS 8.5.23.
- `firebase-admin` 14.7.0, Firestore 9.4.1, Storage 8.4.0 e Google GAX 6.18.1.
- Últimos achados moderados eliminados: `semver` 7.8.6 para a faixa major 7; entrada órfã `uuid` 9.0.1 removida do lockfile; `uuid` 11.1.1 exigida por NextAuth preservada.
- Read-back do manifest/lockfile confirmou as dependências raiz correspondentes e ausência de divergências.

### Auditoria de produção
- Artifact oficial: `npm-audit-report-52001038283-1`, ID `17932582562`; workflow run `52001038283`.
- Resultado de `npm audit --omit=dev`: **0 vulnerabilidades** — 0 critical, 0 high, 0 moderate, 0 low.
- Evolução comprovada: 28 (baseline) → 8 (Lot H) → 2 (Firebase Admin 14.7) → 0 (semver/uuid).
- A auditoria foi executada no mesmo SHA exato acima; não se transferiu resultado de branches ou heads históricos.

### Gates no SHA exato — todos concluídos
- `npm ci`: SUCCESS.
- `Read-only production dependency audit`: SUCCESS; zero vulnerabilidades.
- `Student Dashboard Contract`: SUCCESS — TypeScript, Student Dashboard v1.0, Canonical strict, G6 authority, Shared Learning Machine e Next build SUCCESS.
- `coordination-runtime-witness`: SUCCESS — Prisma Client gerado, witness executado e persistido.
- `golden-runtime-witness`: SUCCESS — baseline e migrations executados apenas em Postgres descartável; migration-state, Golden witness, redaction e retry-state gates SUCCESS.
- `Vercel Preview Comments`: SUCCESS.
- `Upsert high/critical dependency issues`: SKIPPED porque o relatório não contém high/critical; isso é o resultado esperado, não falha.

### Limites preservados
- Nenhum merge, deploy, Production write, Neon write, migration de Production, alteração de dados de aluno, trigger, retry, ingestão ou alteração de `PIPELINE_AUTOMATION_FROZEN`.
- As migrations citadas pertencem exclusivamente ao Golden Runtime Witness em banco descartável; não houve ação no banco de produção.
- **Próximo passo (snapshot histórico superado):** REC-03 concluída — decisão pedagógica explícita concedida e regeneração mergeada (PR #238, REC-03 `CLOSED`). Firebase permanece no manifest; a remoção é trilha arquitetural separada.


## 2026-12-26 — ATUALIZAÇÃO PÓS-MERGE DA PR #236

- [x] Confirmar via GitHub API `state=closed`, `merged=true`, `merged_at=2026-12-26T20:19:30Z`.
- [x] Registrar merge commit `938fb17ec2be25fc769d9dcf206670abb4df7f90`, identificado como commit mais recente da branch padrão `main`.
- [x] Conferir os cinco arquivos da PR: ponto único, Closure Ledger, checklist, `package.json` e `package-lock.json`.
- [x] Conferir no merge commit os workflows de push `Dependency Audit Report` e `Student Dashboard Contract`: ambos SUCCESS.
- [x] Preservar a prova do SHA de código `0a3a9798ed2bbd5e4baac65dce0e762b4e6151c2`: npm ci, TypeScript, contratos, Canonical strict, G6, Shared Learning Machine, Next build, Coordination/Golden Runtime Witness, Preview e Dependency Audit SUCCESS; audit de produção com zero vulnerabilidades.
- [x] Atualizar a classificação da REC-02 para `MERGED / CI_VERIFIED`; não promover para Production-deployed ou runtime-verified.
- [x] Registrar explicitamente que Firebase NÃO foi removido: `firebase-admin@14.7.0` permanece em `package.json` e `package-lock.json`. A remoção do dashboard runtime é sucessora #230; aposentadoria total do Firebase permanece como trabalho arquitetural separado, sem execução automática.
- [x] REC-03: ~~resolver revisão pedagógica antes de regenerar~~ — decisão pedagógica explícita concedida; regeneração executada e mergeada (PR #238), sem suprimir o drift gate. Ver seção REC-03 CLOSED.


## 2026-12-26 — FB-01 / STATUS DA REMOÇÃO FIREBASE DO DASHBOARD

- [x] Confirmar que PR #236 NÃO removeu Firebase; `firebase-admin@14.7.0` está presente no `package.json` e `package-lock.json`.
- [x] Ler o código da main: `lib/student-data.ts` ainda importa `firebase-admin/firestore` e `@/lib/firebase-admin`, e contém o caminho de consulta Firestore. A remoção do runtime dashboard não está integrada.
- [x] Ler a PR #230: escopo inclui retirar Firestore do caminho do dashboard, remover o adaptador desativado, manter diagnóstico HTTP 410 e adicionar estados current/historical/unavailable + self-test.
- [x] Confirmar que #230 preserva `firebase-admin` e `scripts/upsert-student-firestore.mjs` para script manual de manutenção. Não tratar remoção do dashboard como aposentadoria integral do SDK/serviço.
- [x] Read-back do head #230 `3105b341688821e014526b21be19afeb7708aa43`: Coordination Runtime Witness, Golden Runtime Witness e Student Dashboard Contract SUCCESS.
- [ ] Reconciliar/rebasear #230 sobre a main pós-#236. Base atual da PR ainda é `acc5799ad9676ca42fd0fd92477e9b3be1258a94`; mergeable=false.
- [ ] Rerodar todos os gates no SHA reconciliado e revisar Preview. Não usar checks do head antigo como prova do novo.
- [ ] Só depois da integração do dashboard runtime, avaliar aposentadoria do SDK/script manual e eventual remoção total de Firebase, com inventário de consumidores e substituto aprovado.


## 2026-12-26 — FB-01 / PR #230 RECONCILIATION EXECUTION

- [x] Read current return point first; verify PR #236 remains merged.
- [x] Confirm current base main SHA `ed3746e4159d56fe33d0760a8043fc7d1285edea`.
- [x] Compare PR #230 old head to current main; verify merge-base `acc5799ad9676ca42fd0fd92477e9b3be1258a94`.
- [x] Verify six pre-existing code files are blob-identical between merge-base and current main; no newer edits in those files would be overwritten.
- [x] Reapply functional delta to a new branch based on current main, excluding stale documentation snapshots.
- [x] Preserve old #230 head `3105b341688821e014526b21be19afeb7708aa43` at `archive/pr-230-pre-main-reconciliation-2026-12-26`.
- [x] Update existing PR #230 head branch with force-with-lease to `8bfd71fcc3909c1bb696c491f5335efdb87c5cd6`; no new PR created.
- [x] Sync branch with main documentation commits; current PR head `f4e5420996b1d42f0a8b80d6034156786bc21672`. Preserve `8bfd71f` at `archive/pr-230-ci-verified-pre-doc-sync-2026-12-26`.
- [x] Confirm PR #230 has 9 changed code files, base current main, `mergeable=true`, still OPEN / DRAFT / UNMERGED.
- [x] Exact-head workflows on `8bfd71fcc3909c1bb696c491f5335efdb87c5cd6`: Coordination Runtime Witness SUCCESS (`52004204757`), Golden Runtime Witness SUCCESS (`52004204801`), Student Dashboard Contract SUCCESS (`52004204754`). Do not reuse checks from old head.
- [ ] Review Vercel Preview and learner-facing status/identity behavior; no Production deploy.
- [ ] Request separate merge decision after exact-head gates and functional review.
- [ ] Plan Firebase SDK/script retirement separately; do not remove dependency while `scripts/upsert-student-firestore.mjs` remains in use.

- [ ] Preview review remains pending: Vercel deployment lookup returned 403 for team scope `contato-6706`; no Preview/Production result claimed and no deployment created.

## 2026-12-26 — DECISÃO PEDAGÓGICA REC-03 / REGISTRO DESTA SESSÃO

- [x] Decisão pedagógica explícita do proprietário registrada: Family Edition **APROVADA** para regeneração (26/12/2026, nesta sessão). Estado anterior `FAMILY_EDITION_REVIEW_REQUIRED` superado; não aguardar família adicional.
- [x] FB-01: rebase/reconciliação da PR #230 já executada (base `ed3746e`, head `8bfd71f`, mergeable=true); não duplicar. Gates de CI SUCCESS no SHA exato; Preview Vercel bloqueado por rate-limit de plataforma.
- [x] REC-03: regeneração da Family Edition executada com evidência/read-back e registrada no ponto único (PR #238).
- [ ] FB-01: revisão funcional/Preview da PR #230 quando disponível; merge somente após gates + revisão no SHA final.
- [ ] Aposentadoria integral do Firebase SDK: lane separada, após substituir/aposentar `scripts/upsert-student-firestore.mjs`.

- [ ] Vercel Preview review: access returned 403 for team `contato-6706`; one-time team authorization link issued, awaiting owner approval. No Preview/Production claim.
- [x] Main moved three documentation-only commits after PR base `cd3bf946`; compare shows no source-file overlap and GitHub reports mergeable=true. No code changes from main were omitted.
- [ ] Merge PR #230 only after Preview/functional review and separate owner approval.


## 2026-12-26 — FB-01 / FINAL MAIN BASE SYNCHRONIZATION

- [x] Current code head `f4e5420996b1d42f0a8b80d6034156786bc21672` has exact-head CI 3/3 SUCCESS.
- [x] Confirmed six commits after PR base `cd3bf946` are documentation-only; no changed source-file overlap.
- [ ] Reapply the 9 code files on latest main `10a54b7e5ed4e0b6ffa83f26d49842ce1e621b57`, preserve head `f4e5420`, and update existing PR #230 with force-with-lease.
- [ ] Rerun Coordination Runtime Witness, Golden Runtime Witness, Student Dashboard Contract on final head.
- [ ] Keep PR draft; no merge until Preview/functional review and separate owner approval.


## 2026-12-26 — FB-01 / FINAL BASE AND CI CLOSURE

- [x] Final base `5986d635d970f633a6265c6240033816ca5d637b` synchronized; final head `d813f502e5a45e5578fee08051a5059d7016126c`.
- [x] Exact-head Coordination Runtime Witness SUCCESS (`52005143573`).
- [x] Exact-head Golden Runtime Witness SUCCESS (`52005143524`).
- [x] Exact-head Student Dashboard Contract SUCCESS (`52005143546`), including TypeScript, Student Dashboard v1.0, Learning Data Availability self-test, Canonical strict, G6, Shared Learning Machine and Next build gates.
- [x] Previous candidate heads archived; no new PR created; existing PR #230 updated in place.
- [ ] Preview/functional review after owner approves Vercel team-access consent; current deployment lookup 403, no Preview/Production claim.
- [ ] Merge PR #230 only after Preview/functional review and separate explicit owner approval.
- [ ] Retire Firebase SDK only after manual maintenance script is replaced or formally retired.


## 2026-12-26 — FB-01 / POST-DOCUMENTATION READ-BACK

- [x] Final code head `d813f502e5a45e5578fee08051a5059d7016126c` passed Coordination, Golden Runtime Witness and Student Dashboard Contract (3/3 SUCCESS).
- [x] Canonical point, closure ledger and checklist synchronized with exact-head evidence.
- [x] Compare confirms main's subsequent commits are documentation-only and do not overlap the 9 PR code files.
- [ ] PR #230 base sync remains pending: GitHub currently reports `mergeable=false` because main advanced after base `5986d635`. Do not merge.
- [ ] Vercel Preview remains pending until owner approves the team-access consent link; no Preview/Production claim.
- [ ] After base sync, re-read PR state and exact-head checks; merge only after Preview/functional review and explicit approval.

## 2026-12-26 — REC-03 EXECUTADA / PR #238

- [x] Decisão pedagógica explícita aplicada (proprietário, 26/12/2026; registrada no ponto único).
- [x] `node scripts/generate-family-portfolios.mjs` executado: 9 edições geradas; apenas `gustavo-drummond-de-andrade-salgado-family-edition.md` alterado (22+/23-).
- [x] Gates locais: supervision PASS; student-dashboard:self-test PASS; canonical:validate:strict PASS (0 errors; 2 warnings pré-existentes Rafael).
- [x] PR #238 aberta (head `10f770b`), MERGEABLE; CI no SHA exato SUCCESS nos 4 workflows (Family Portfolio Supervision incl. drift gate, Student Dashboard Contract, Coordination, Golden). Vercel FAIL somente por rate-limit de plataforma.
- [x] ~~Merge da PR #238 + read-back na main (pendente de decisão explícita; não executado nesta sessão)~~ — **concluído posteriormente**: PR #238 merged em 26/12/2026 às 20:53:37Z (`3d80298`), read-back com drift zero (ver seções REC-03 CLOSED abaixo).
- [x] Drift gate preservado (não suprimido/alterado); nenhuma fonte de aluno alterada; `PIPELINE_AUTOMATION_FROZEN=true` intacto.


## REC-03 — FECHAMENTO PÓS-MERGE (26/12/2026)

- [x] Confirmar PR #238 merged=true em 20:53:37Z.
- [x] Confirmar merge commit e HEAD da main: 3d80298114da9bfde06616ae1fd839d49bd51634.
- [x] Fazer read-back da Family Edition de Gustavo na main e comparar com o head da PR: blob SHA idêntico 90e46412ad4b18c91e68c376593fea303fb413a5.
- [x] Confirmar quatro workflows SUCCESS no SHA exato da PR #238: Family Portfolio Supervision, Student Dashboard Contract, Coordination Runtime Witness e Golden Runtime Witness.
- [x] Confirmar no push do merge: Dependency Audit Report SUCCESS e Student Family Portfolio Supervision SUCCESS.
- [x] Confirmar Student Dashboard Contract no push do merge — SUCCESS: check-run do merge commit `3d80298` consta `completed/success` (re-verificado via API na verificação de integridade de 26/12/2026; o run 52007182190 estava IN_PROGRESS no read-back anterior).
- [x] Preservar drift gate; nenhuma fonte de aluno alterada; PIPELINE_AUTOMATION_FROZEN=true mantido.
- [x] Atualizar o ponto único/ledger/checklist após o run pós-merge concluir — executado (seções REC-03 CLOSED e entrega desta sessão; nova atualização na verificação de integridade de 26/12/2026).

## FB-01 — PR #230 / PRÓXIMA EXECUÇÃO

- [x] Reconfirmar PR #230 OPEN / DRAFT / UNMERGED, head d813f502e5a45e5578fee08051a5059d7016126c.
- [x] Confirmar nova base main@3d80298114da9bfde06616ae1fd839d49bd51634 e que a divergência de código se limita aos nove arquivos da FB-01.
- [ ] Sincronizar a branch da PR #230 com a main atual, preservando os heads arquivados.
- [ ] Rerodar Coordination Runtime Witness, Golden Runtime Witness e Student Dashboard Contract no SHA final exato.
- [ ] Concluir revisão funcional/Preview; Vercel não validado por rate-limit/acesso.
- [ ] Manter PR #230 em draft; merge somente após revisão e decisão explícita do proprietário.

## 2026-12-26 — REC-03 CLOSED / PR #238 MERGED

- [x] Merge da PR #238 executado em 26/12/2026 às 20:53:37Z; merge commit `3d80298114da9bfde06616ae1fd839d49bd51634`.
- [x] Read-back na `main`: blob idêntico ao da PR (`90e46412...`), conteúdo regenerado presente, drift zero, supervision PASS.
- [x] Workflows de push no merge commit SUCCESS (Student Dashboard Contract, Dependency Audit, pages build). Vercel FAIL apenas por rate-limit de plataforma.
- [x] REC-03 `CLOSED` (regeneração Family Edition). Actions #200–#204 seguem como trilha separada não executada.
- [x] Drift gate preservado; `PIPELINE_AUTOMATION_FROZEN=true` intacto; nenhuma escrita Production/Neon.


## FB-01 — PR #230 / BASE SYNC E CI EXATO (26/12/2026)

- [x] Reconciliar a PR existente #230 sobre main@306a1e19e676aeb5ce69ab700c374ac9cee56963, pós-merge REC-03.
- [x] Preservar o head anterior d813f502e5a45e5578fee08051a5059d7016126c em archive/pr-230-pre-rec03-main-sync-2026-12-26.
- [x] Reaplicar somente os nove arquivos funcionais da FB-01; compare confirma 9 arquivos e nenhum delta adicional.
- [x] Read-back dos nove caminhos no novo head a114fdb8107302bd229b3b081a415965ea6dcf62; lib/firebase-admin.ts removido do dashboard runtime.
- [x] Confirmar PR #230 OPEN / DRAFT / UNMERGED e mergeable=true.
- [x] Coordination Runtime Witness SUCCESS no SHA exato (run 52007605364).
- [x] Golden Runtime Witness SUCCESS no SHA exato (run 52007605322).
- [x] Student Dashboard Contract SUCCESS no SHA exato (run 52007605298).
- [ ] Obter aprovação do consentimento Vercel para o escopo contato-6706.
- [ ] Inspecionar Preview da branch e revisar status current/historical/unavailable e comportamento de identidade/permissão.
- [ ] Decisão explícita do proprietário sobre merge; manter PR em DRAFT até lá.
- [x] Preservar firebase-admin@14.7.0 e scripts/upsert-student-firestore.mjs; aposentadoria total não faz parte da FB-01.
- [x] PIPELINE_AUTOMATION_FROZEN=true preservado; sem Production/Neon write, migration, learner-data mutation, credencial, trigger, retry, ingestão ou deploy.

## 2026-12-26 — ENTREGA DESTA SESSÃO (MANUS) / CONSOLIDAÇÃO

- [x] Decisão pedagógica explícita registrada no ponto único (`a6f0d58`/`efd4437`/`3e2aac2`).
- [x] REC-03 regenerada, PR #238 merged (`3d80298`), read-back com drift zero; REC-03 `CLOSED`.
- [x] Limpeza da frase residual no snapshot (`95c1e5d`).
- [x] Varredura completa REC-03 no repositório; estado corrente corrigido (`056a3a8`); históricos marcados como superados.
- [x] Esta entrega formal registrada no ponto único, neste checklist e no Closure Ledger.

## 2026-12-26 — VERIFICAÇÃO DE INTEGRIDADE REC-03 (MANUS)

- [x] Varredura recursiva completa no HEAD `dc59aea`: 47 menções REC-03 em 4 arquivos + estados derivados, frases de pendência e itens abertos.
- [x] Resíduos em posição corrente corrigidos nesta atualização: estado/dependências da seção REC-03, decisão aplicada, execução restante, critério de saída, item "Merge da PR #238" e itens pós-merge (Student Dashboard Contract SUCCESS re-verificado via API; atualização documental executada).
- [x] Recontagem pós-correção: `REGENERATION_PENDING` = 0 como estado (restam apenas autorreferências de contagem); `FAMILY_EDITION_REVIEW_REQUIRED` apenas em contextos superados; itens abertos REC-03/PR #238 = 0. Históricos datados preservados com marcador de superação.
- [x] PR #238 re-confirmada merged (`3d80298`, 20:53:37Z); check-runs do merge commit `completed/success` nos workflows de push verificados. Nenhuma escrita Production/Neon; `PIPELINE_AUTOMATION_FROZEN=true` intacto.

## 2026-12-26 — FB-01 / PR #230 SYNC DE BASE PÓS-REC-03 (PASSOS 1–3)

- [x] Re-leitura da PR #230: OPEN / DRAFT / UNMERGED, head `a114fdb` sobre base `306a1e19`, mergeable=true, 7 commits documentais atrás da main, sem sobreposição com os 9 arquivos.
- [x] Head anterior preservado em `archive/pr-230-pre-integrity-sync-2026-12-26`.
- [x] Sync sobre a main `88110870abc1acace5168817ef879bc2b649b679`: 9 arquivos reaplicados, read-back byte-idêntico (8 blobs iguais; `lib/firebase-admin.ts` removido); novo head `42136364467b2d9b0320d5677a51e712302e0716` via force-with-lease, sem PR duplicada.
- [x] Gates no SHA exato `4213636`: Student Dashboard Contract, Coordination Runtime Witness e Golden Runtime Witness SUCCESS; PR mergeable=true/clean; compare main...head ahead 1, behind 0, 9 arquivos.
- [ ] Preview Vercel e revisão funcional (consentimento `contato-6706` aguarda aprovação; nenhum deployment validado).
- [ ] Decisão explícita do proprietário sobre merge; manter PR em DRAFT até lá.
- [x] `firebase-admin@14.7.0` e `scripts/upsert-student-firestore.mjs` preservados; `PIPELINE_AUTOMATION_FROZEN=true` intacto; sem Production/Neon write.

## 2026-12-26 — FB-01 / PR #230 MERGEADA (PASSOS 4–5)

- [x] Preview Vercel para o SHA `4213636`: deployment `8872812782`, environment Preview, status success (URL protegida por SSO; sem acesso anônimo).
- [x] Revisão funcional no head exato: sem Firebase/Firestore no caminho de leitura; estados current/historical/unavailable explícitos; aviso ao aluno; rota legada HTTP 410; self-test de disponibilidade.
- [x] Decisão explícita do proprietário confirmada; PR ready-for-review e mergeada em 2026-12-27T02:00:38Z (merge commit `2814c9eb959ff440be0240d73af55b7622f5ee35`).
- [x] Read-back na main: 9 arquivos byte-idênticos ao head; `lib/firebase-admin.ts` removido; SDK `firebase-admin@14.7.0` e script manual preservados.
- [x] Workflows de push no merge commit SUCCESS (Student Dashboard Contract, Dependency Audit, pages build/deploy).
- [ ] Revisão visual autenticada do Preview (SSO Vercel) — pendente de acesso do proprietário; não bloqueou o merge por decisão explícita.
- [ ] Aposentadoria integral do SDK Firebase: lane separada, após substituir/aposentar `scripts/upsert-student-firestore.mjs`.
- [x] `PIPELINE_AUTOMATION_FROZEN=true` intacto; sem Production/Neon write manual, migration ou unfreeze.


## 2026-12-28 — RECOVERY UPDATE AFTER PR #229 MERGE

- **Integrated PRs:** #243, #233, #232, #231, #221, #223, #227 and #229. Count: **8/17 integrated; 9 remain open** (#235, #228, #178, #170, #169, #111, #110, #109, #108).
- **PR #229:** merged after exact-head CI 4/4 SUCCESS; merge commit `34bb5c4837462365c59746b89107c984a851ba1d`. The runtime witness now fails closed unless both database URLs target the exact disposable local PostgreSQL fixture. Original and intermediate heads were preserved in archive refs. This is CI/runtime-witness safety, not permission to unfreeze Production automation.
- **PR #235:** mandatory agent policy, AGENTS.md, Copilot instructions and provider pointers are still unmerged. Its prior candidate `2556a81c0fd5c91df9db6baa91fa72f1e381ef4f` is preserved in `archive/pr235-pre-pr229-merge-sync-2026-12-28`; the branch is being reapplied to current main@34bb5c. New SHA requires fresh exact-head checks and read-back. Until merged, the policy is not globally present on main.
- **Remaining work:** #235 first; then #178/#169/#170 as one overlapping Firebase/Neon family; then #108–#111 as the Issue 58 family; #228 after #169 disposition. #228, #178, #170, #169, #111, #110, #109 and #108 remain open and must each receive a final decision.
- **Separate automation lane:** manual processing and automatic-run trigger remain with the other agent. This recovery lane does not edit those paths and must not block unfreezing the automation work once its owner-defined gates are met.
- **Guardrails:** `PIPELINE_AUTOMATION_FROZEN=true`; no Production/Neon/Firestore writes, migrations, learner-data mutations, triggers, retries, ingestion or unfreeze were performed.
- **Counting rule:** only merged plus read-back counts. A rebase, green CI or documentation branch is not closure.

---

## 2026-12-28 — LIVE RECOVERY STATE / FULL ACTION TRACE

- [x] #243 MERGED — 0627e60e14bf9d5b2a985847fd1b815bc71c8869.
- [x] #235 MERGED — db12b716aa1da7641a869b529e954761c4111484; política normativa e AGENTS/Copilot pointers confirmados em main.
- [x] #233 MERGED — 86fcc9f0729de7d1dbe2e9705bb5233beee22b5d.
- [x] #232 MERGED — 8bd010082d40b40e73621dde8ecda9c9300dc3b0.
- [x] #231 MERGED — 1665ce6e61e67c451e56af7cc9e1f2f7759114a244.
- [x] #229 MERGED — 34bb5c4837462365c59746b89107c984a851ba1d; original/intermediate heads arquivados; compare 1/0; CI 4/4 no SHA exato.
- [x] #227 MERGED — 652f96ae39066b12813c0813f9ec5f1e9f8b99f9; CI 4/4 no SHA exato.
- [x] #223 MERGED — 26a7e0cc595273c499a9a1715d924f62688ceda4.
- [x] #221 MERGED — 2c60f304240cc4ccbcce6bbc348c1e8e9fff6a06.
- [x] #170 DECISION: DO NOT INTEGRATE; CLOSED/UNMERGED. Archive archive/pr170-superseded-by-current-dashboard-state-2026-12-28 preserves f2aae0ba323085199f4d0c0af9b988a96aabbb4e. GitHub close event actor is account alexmelloenglish-gif; this session did not issue the close action.
- [ ] #228 OPEN/DRAFT; depends on #169 disposition.
- [ ] #178 OPEN; mixed-state / published-report provenance successor.
- [ ] #169 OPEN; Firebase Admin runtime removal to reconcile with #178.
- [ ] #111 OPEN; Issue #58 family.
- [ ] #110 OPEN; Issue #58 family.
- [ ] #109 OPEN; Issue #58 family.
- [ ] #108 OPEN/DRAFT; Issue #58 family; operational acceptance remains blocked.
- **Total:** 9/17 merged; 1/17 final DO NOT INTEGRATE; 7/17 open.
- **Clarification:** #17 was merged on 2026-09-12 (841a190edf4a1a6d35c2564c06ffc3100ebbe2a2), not closed as superseded on 28/12.
- **Audit trail:** full operation trace appended to current return point and Closure Ledger: API/event reads, patch inspection, archive refs, branch/tree replication, exact-SHA CI and post-merge branch correction.
- **Agent identity:** .github/copilot-instructions.md é texto de instrução apenas. A identidade do agente manual/automatic-run não está confirmada; metadado de commit não identifica executor ou ferramenta.
- PIPELINE_AUTOMATION_FROZEN=true; sem Production/Neon/Firestore write, migration, learner-data change, trigger, retry, ingestion ou unfreeze.

## Addendum — read-back da execução observada no aplicativo móvel (2026-12-28, 17:18–17:26 UTC)

Este bloco registra apenas alterações confirmadas por estado remoto do GitHub, compare, commits, comentários e refs. A atividade visual no cliente não é, isoladamente, prova de conclusão. Author/committer alexmelloenglish-gif identifica a conta gravada no GitHub, não identifica qual agente, dispositivo ou ferramenta a operou.

### Operações confirmadas

1. **PR #178 — integrada.** Fechada como merged em 2026-12-28 17:23:29 UTC. Merge commit e novo main: e1293eb3ab8ae85fe259e955d67ac105876d60c7. O commit registra 7 arquivos e consolida estado mixed, distinção de campos históricos versus relatórios Neon publicados e guarda de proveniência que só aceita projeção de Portfolio vinculada a relatório publicado. Não permanece na fila aberta.
2. **PR #169 — escopo reduzido e preservação do original.** Comentário de disposição publicado às 17:24:45 UTC; branch original 090f8e514d50060b9755dec4f490491fdd68e127 preservada em archive/pr169-pre-selective-recovery-2026-12-28. Branch ativa arch/remove-firebase-admin-v2 tem head da7564849cb3360663ef6c503fecbd3508dde52b; compare com main e1293eb3ab8ae85fe259e955d67ac105876d60c7 = 1 ahead / 0 behind, um arquivo alterado. Escopo atual: correção da lista Teacher Students para diferenciar current/mixed/historical/unavailable, contagem de relatórios históricos versus publicados no Neon e linguagem que não presume que um pacote antigo seja estado atual. PR permanece OPEN; CI do exact head ainda é gate de merge.
3. **PR #108 — branch histórica arquivada e branch ativa sincronizada seletivamente.** Head original 06bd1f39ff0b7e9213c93af4e87452b6d81ac8e4 preservado em archive/pr108-pre-current-main-recovery-2026-12-28. Branch ativa chore/issue-58-prime-engine-closure foi reconstruída sobre main e1293eb3ab8ae85fe259e955d67ac105876d60c7; compare = 1 ahead / 0 behind. Novo head 5f6247a30f5bf7e39a70f659849cce58fb6ca461, com seis arquivos de implementação: health endpoint de providers protegido por token; autorização de learner no check-in Gustavo; continuação canônica validando Teacher Authority persistida por ValidationTask; persistência de authorityStatus no manifest; export de ProviderId e módulo provider-health. PR permanece OPEN / DRAFT; não foi mergeada. Exact-head CI ainda deve ser verificado. O corpo descritivo da PR ainda contém SHAs/divergência históricos e precisa ser atualizado antes da conclusão.
4. **PR #170 — não integrar.** Fechada sem merge às 17:18:31 UTC, com comentário de disposição DO NOT INTEGRATE (superseded); branch original preservada em archive/pr170-superseded-by-current-dashboard-state-2026-12-28. O comentário de disposição foi publicado pela conta GitHub alexmelloenglish-gif; isso não prova quem operou a credencial.
5. **PR #17 versus #170.** #17 é histórica e já estava MERGED desde 2026-09-12 (merge 841a190edf4a1a6d35c2564c06ffc3100ebbe2a2). A PR fechada como superseded em 28/12 é #170, não #17.
6. **PR #256 — registro documental em revisão, não incorporado à main.** Branch docs/ops-live-reconciliation-2026-12-28, head 0a0fec281b45a3bce11947a031242b74f6bcd4e9, dois commits, cinco arquivos documentais. Compare com main após #178: 2 commits ahead / 1 behind; a divergência é a integração posterior de #178. Exact-head GitHub Actions observados: Golden Runtime Witness, Coordination Runtime Witness e Student Dashboard Contract = 3/3 SUCCESS. Vercel Preview ainda aparecia BUILDING/PENDING. Codex review foi concluída com findings e unresolved findings; portanto, a PR não está pronta para merge. Este adendo será validado por nova revisão e read-back.
7. **Comentários/integrações automáticas.** Os comentários Vercel nas PRs #108 e #169 tiveram updated_at em 17:25:58 e 17:24:37 UTC, respectivamente. A PR #256 recebeu comentário Vercel às 17:22:57 UTC e comentário de resumo de Codex às 17:23:09, atualizado às 17:25:53 UTC, indicando findings não resolvidos. Esses eventos são atividade dos bots correspondentes, não comentários manuais desta sessão.
8. **Identidade da execução.** Os commits e comentários citados mostram a conta GitHub alexmelloenglish-gif; a API consultada não identifica se a operação veio de ChatGPT Work, Copilot, Codex, outro agente, aplicativo móvel ou credencial manual. Não atribuir execução ao Copilot apenas pela existência de .github/copilot-instructions.md.

### Estado após o read-back

- Main confirmado no SHA e1293eb3ab8ae85fe259e955d67ac105876d60c7 (merge de #178).
- Fila das 17: nove PRs integradas antes deste addendum mais #178 = 10/17 integradas; #170 = 1/17 DO NOT INTEGRATE; permanecem 6/17 abertas: #228, #169, #111, #110, #109 e #108. (A #256 é uma PR documental auxiliar e não pertence à fila das 17.)
- #169 e #108 têm branches ativas seletivamente sincronizadas e branches originais preservadas. #109–#111 ainda não têm archive confirmado neste read-back.
- Nenhuma operação de Production/Neon/Firestore, migração, escrita de learner, trigger, retry, ingestão ou alteração de PIPELINE_AUTOMATION_FROZEN é autorizada ou declarada por este addendum.

## Recuperação seletiva #108 / #169 — read-back 2026-12-28

- Main verificado: `e1293eb3ab8ae85fe259e955d67ac105876d60c7`.
- PR #108: branch ativa `chore/issue-58-prime-engine-closure`, HEAD `5f6247a30f5bf7e39a70f659849cce58fb6ca461`, 1 commit ahead / 0 behind, 6 arquivos (241 adições / 13 remoções). HEAD original `06bd1f39ff0b7e9213c93af4e87452b6d81ac8e4` preservado em `archive/pr108-pre-current-main-recovery-2026-12-28`.
- PR #108 CI exato: 5/5 checks SUCCESS (Student Dashboard Contract, Golden Runtime Witness, Coordination Runtime Witness, Vercel Preview Comments, validação Dependabot). Isso não equivale a deploy: Vercel falhou a implantação Preview por limite `api-deployments-free-per-day` (>100 deploys/24h). PR permanece OPEN / DRAFT / UNMERGED, sem review formal.
- PR #169: branch ativa `arch/remove-firebase-admin-v2`, HEAD `da7564849cb3360663ef6c503fecbd3508dde52b`, 1 commit ahead / 0 behind, 1 arquivo (10 adições / 10 remoções). HEAD original `090f8e514d50060b9755dec4f490491fdd68e127` preservado em `archive/pr169-pre-selective-recovery-2026-12-28`.
- PR #169 CI exato: 5/5 checks SUCCESS. Último comentário Vercel disponível neste read-back ainda mostrava Building; deploy/Preview servido não confirmado. PR permanece OPEN / UNMERGED, sem review formal.
- Decisão corrente: #169 permanece candidata a INTEGRATE seletivo após confirmação do Preview e review; #108 permanece em validação, sem decisão de merge, pois gates de aceitação operacional continuam NOT VERIFIED.
- As descrições das duas PRs foram atualizadas para refletir HEAD, escopo seletivo, checks e limites reais de deployment. Nenhuma PR foi mesclada.
- Fila original das 17: 10/17 INTEGRATE já integradas (#178 elevou o total), 1/17 DO NOT INTEGRATE (#170), 6/17 ainda abertas (#228, #169, #111, #110, #109, #108). PR #256 é documentação auxiliar e não entra nessa contagem.
- Nenhuma ação em Production/Neon/Firestore, migration, learner write, trigger, retry, ingestão ou alteração de `PIPELINE_AUTOMATION_FROZEN` foi executada.


## Recuperação seletiva Issue #58 — #109 / #110 / #111 — 2026-12-28

- Main de referência: `e1293eb3ab8ae85fe259e955d67ac105876d60c7`.
- **#110 = camada de implementação:** Teacher Authority persistida e vinculada a payload hash/reviewer; continuação pós-aprovação da Shared Learning Machine; retry API com contrato explícito; boundary G6 fail-closed; health de Meet/providers; documentação operacional. HEAD `c7b2355702fce7d37026dad7c80bf4484afd8f32`. Checks exatos: 4/4 SUCCESS, inclusive workflow Dependency Security Audit. O sucesso desse workflow comprova geração do relatório, não ausência de advisories.
- **#111 = camada complementar de regressão/witness e governança de dependências:** specs para retry legado/compartilhado, GL-003/Teacher Authority, isolamento G6 e providers; PostgreSQL descartável; audit `npm run audit:prime-engine`; ledger/specs. HEAD `1d331ea9db3d14790575ec95df74bffaedadd63a`. Checks: 3 funcionais SUCCESS; `audit-production-dependencies` FAILURE com 27 advisories de produção (3 critical, 13 high, 10 moderate, 1 low). Nenhuma dependência foi atualizada nem vulnerabilidade declarada corrigida.
- #110 e #111 partem do baseline histórico `c7b63aad7f16b506d5856791dd2a83ce840ece46` e estão 502 commits atrás do main atual. Portanto, não fazer merge integral nem confundir CI verde histórico com compatibilidade atual. Recuperar implementação de #110 seletivamente sobre main atual e trazer a cobertura #111 junto, ajustada ao código efetivamente recuperado.
- **#109 = camada histórica parcialmente sobreposta:** fechada sem merge; HEAD original `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f` preservado em `archive/pr109-superseded-by-pr111-2026-12-28`. Nove caminhos sobrepõem arquivos de #111; cinco são exclusivos de #109 e permanecem preservados para reconciliação, não descarte: `.github/workflows/prime-dependency-audit.yml`, `scripts/prime-dependency-audit.mjs`, `scripts/providers-health-self-test.mjs`, `scripts/providers-health-witness.ts`, `scripts/student-isolation-witness.ts`. #111 tem substitutos de propósito semelhante em novos caminhos, mas equivalência completa de assertions/artifacts ainda não foi provada. Decisão: não integrar #109 como um todo; transferir qualquer cobertura exclusiva ainda não atendida para o pacote combinado #110/#111.
- Estoque original de 17 após fechar #109: **10 INTEGRATE já integradas**, **2 DO NOT INTEGRATE como PR inteira** (#170 e #109), **5 ainda abertas** (#228, #169, #111, #110, #108). A decisão de #109 não autoriza apagar sua branch arquivada nem seus cinco ativos exclusivos.
- Nenhum merge foi realizado em #109/#110/#111. Nenhuma ação em Production/Neon/Firestore, migration, learner write, trigger, retry, ingestão ou alteração de `PIPELINE_AUTOMATION_FROZEN` foi executada.
- Próxima execução: recuperação seletiva conjunta #110 + #111 sobre main atual; importar e comparar os cinco ativos exclusivos de #109 contra os substitutos antes de encerrar sua reconciliação. Não criar nova PR de recuperação antes de reconciliar o estoque existente.


## Correção de estado #109 — 2026-12-28 17:43 UTC

A PR #109 foi reaberta após a identificação de três ativos de teste/witness parcialmente exclusivos. A classificação anterior como fechada/DO NOT INTEGRATE estava prematura. Estado atual: **OPEN / UNMERGED / RECOVERY INCOMPLETE**; HEAD original `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f` preservado em `archive/pr109-superseded-by-pr111-2026-12-28`.

- Os dois ativos de auditoria de dependências (#109 workflow + script) são funcionalmente superados por #111: workflow #111 verifica checkout SHA exato, agenda execução e publica JSON+Markdown; script #111 registra commit/exit code e gera relatório legível e estruturado. A auditoria histórica continua reportando 27 advisories; nenhuma correção de vulnerabilidade é afirmada.
- `scripts/providers-health-self-test.mjs`: cobertura adicional pendente para escopo Meet read-only, separação de scopes do login, proteção de API key, provider skip/failure e persistência de falha na pipeline.
- `scripts/providers-health-witness.ts`: cobertura adicional pendente para artifact próprio, generationStatus e provenance das tentativas.
- `scripts/student-isolation-witness.ts`: cobertura adicional pendente para teacher OTHER_AUTHORIZED, seleção ambígua, relação guardian revogada e assertions de dashboard/rotas.
- Os três últimos arquivos ainda não foram portados nem equivalência integral provada. Não encerrar #109 nem descartar a branch até isso ocorrer.
- **Fila corrigida:** 10/17 INTEGRATE já integradas; 1/17 DO NOT INTEGRATE fechada (#170); 6/17 ainda abertas (#228, #169, #111, #110, #109, #108). Total 17.
- Próxima ação: recuperar seletivamente os três conjuntos de assertions/witness para a implementação reconciliada de #110/#111 sobre main atual; executar CI no HEAD resultante e só então reclassificar #109. Nenhuma ação Production/Neon/Firestore, migration, learner write, retry, trigger, ingestão, deployment ou alteração de `PIPELINE_AUTOMATION_FROZEN` foi executada.


## Estudo técnico completo — reconciliação #109 / #110 / #111 — 2026-12-28

### Estado real do main versus os três ramos históricos

Main de referência: `e1293eb3ab8ae85fe259e955d67ac105876d60c7`. A comparação GitHub mostra #109 (25 commits à frente / 502 atrás), #110 (38 à frente / 502 atrás) e #111 (29 à frente / 502 atrás), com merge-base histórico `c7b63aad7f16b506d5856791dd2a83ce840ece46`. Merge integral de qualquer um é inadequado.

Main já contém versões próprias de `lib/learner-account-resolution.ts`, `lib/learning-machine/canonical-continuation.ts`, `lib/meet-attendance-collector.ts`, `lib/pipeline-freeze.ts`, `app/api/admin/pipeline/retry/route.ts`, `scripts/golden-runtime-witness.ts` e `scripts/pipeline-retry-state-witness.ts`. Esses caminhos devem ser reconciliados por diff funcional, não copiados por cima.

Ativos novos de #110 ainda ausentes do main no read-back: `lib/teacher-authority-decision.ts`, `lib/dashboard-access-boundary.ts`, `app/api/admin/meet-healthcheck/route.ts`, `scripts/dashboard-access-boundary-self-test.mjs` e `scripts/g6-account-learner-authorization-witness.ts`, além de modificações nos arquivos existentes. Ativos novos de #111 ausentes: workflow `prime-engine-dependencies.yml`, `scripts/audit-prime-engine.mjs` e as suítes em `tests/auth`, `tests/integration` e `tests/pipeline`. Os cinco caminhos exclusivos de #109 continuam ausentes: workflow e script de audit antigos, self-test e witness de provider, witness de isolamento.

### Evidência recuperada e lida — #109

Artifacts do workflow 42167415975 foram baixados e seus JSONs foram lidos/parsing com sucesso:
- Golden Runtime Witness PASS.
- Pipeline Retry State Witness PASS: retry legado FAILED → attempt 2; shared retry concorrente preserva a mesma PipelineRun e uma única claim; COMPLETED/PROCESSING são duplicados; Transcript órfão preserva identidade.
- Provider Fallback Witness PASS: Gemini 503 → OpenAI mock 200; esgotamento de provider produz `all_providers_failed`; nenhuma chamada externa.
- Student Isolation Witness PASS em seis cenários: self learner; bloqueio cross-learner; responsável autorizado; responsável com vínculo revogado bloqueado; professor explicitamente autorizado; seleção obrigatória quando professor possui múltiplos learners. Sessões e identidades eram sintéticas; não houve OAuth real ou Production.

Esses seis cenários de isolamento são cobertura útil que não pode desaparecer. A #111 cobre self, cross-learner, responsável autorizado/negado e ausência de relação, mas não reproduz o caso de vínculo revogado nem a ambiguidade de professor. A #109 também preserva verificações estáticas que faltam na #111: persistência de `ModelGenerationFailed`/`MODEL_PROVIDER_FAILED` e detalhe das tentativas; Meet read-only scope `meetings.space.readonly`; códigos de escopo/organizador ausente; falha fail-closed do collector. Esses asserts devem ser transportados/adaptados, não manter um segundo workflow duplicado sem necessidade.

### Evidência recuperada e lida — #110

Artifacts do workflow 42167503609 confirmam execução sintética completa: serviço `shared_teacher_authority_decision_service`, role persistida verificada, reviewer estudante rejeitado, evento de decisão durável, G2/G3/G4/G5 verificados, Class Report publicado, Portfolio/Learning Intelligence projections VERIFIED, PipelineRun `completed`, manifesto final presente e replay idempotente sem aumentar contagens. Limite explícito: `authenticatedTeacherSession=false`; a fixture não prova sessão Google de professor em browser nem requests HTTP autenticadas.

Defeitos/gates encontrados:
1. A rota de retry da #110 não verifica `PIPELINE_AUTOMATION_FROZEN`; a rota de main verifica. Recuperar o classificador 400/401/403/404/409/502/500 sem remover nem enfraquecer o freeze guard do main.
2. O artefato `g6-account-learner-authorization-witness.json` da #110 foi baixado do run 42167503609 e falha `JSON.parse`: o script grava `JSON.stringify(...) + '\\n'`, acrescentando os dois caracteres literais `\\n` depois do objeto. O workflow passou porque executou o script, mas não fez parse/read-back do arquivo G6. Corrigir para newline real e adicionar validação explícita do artefato.
3. Três review threads Codex continuam não resolvidas no HEAD #110: (a) G5 VERIFIED seguido de falha de publicação deixa o run em `failed/communication_projection`, mas a UI esconde o formulário G5 e não expõe botão de retry da finalização; (b) `Stored shared-run identity no longer matches the preserved transcript` não corresponde aos substrings do classificador e cai em 500, não 409; (c) JSON G6 inválido, confirmado pelo artifact. A função de finalização suporta o estado failed/resumePoint, mas o caminho de recuperação não está apresentado na UI quando G5 já é VERIFIED.
4. A pré-checagem G2–G5 usa `Promise.all` de três leituras antes do bloco try/catch da finalização. Uma rejeição de leitura propaga erro antes da claim e da captura de falha. São leituras, portanto não representam escrita parcial; porém, combinadas com a ausência de ação de retry quando G5 já está VERIFIED, podem deixar o operador sem caminho de retomada visível.
5. `checkMeetAttendanceProviderHealth` consulta `/conferenceRecords?pageSize=1` no Google Meet. Obtém token pelo `getMeetAccessToken`, que pode renovar token salvo e atualizar o registro de conta se expirado. Não altera presença/learner, mas o GET de saúde não é estritamente sem efeito: pode renovar credencial OAuth. A rota nova exige sessão admin e retorna 503 em falha; ainda falta teste específico da rota/limite temporal da chamada.
6. A #110 teve 4/4 checks SUCCESS, inclusive Dependency Security Audit. Esse status demonstra que o relatório foi gerado; não demonstra zero advisory nem correção das vulnerabilidades.

### Evidência recuperada e lida — #111

No HEAD `1d331ea9...`, Golden Runtime Witness, Student Dashboard Contract e Coordination Runtime Witness passaram; a suíte `test:prime-engine` foi executada dentro do workflow. O artifact mostra Golden Runtime Witness e Pipeline Retry State Witness PASS. O artefato G6 dedicado da #110 não é criado por #111.

As suítes novas são úteis, mas seus limites são:
- `tests/auth/student-isolation.spec.ts`: banco descartável + fixtures sintéticas; testes de resolver e asserts textuais sobre guards do dashboard/audio/vocabulary/retry/machine; não executa browser/login Google nem endpoints HTTP autenticados. A montagem usa `Promise.all` para criar quatro usuários e só preenche `fixtureUserIds` depois que todos resolvem. Se uma criação falhar, as outras não são canceladas; a limpeza pode não conhecer os IDs parcialmente criados. O banco é descartável no CI, então o risco é higiene/flakiness do teste, não vazamento para Production. Trocar por criação rastreável/limpeza incremental ou `Promise.allSettled`.
- `tests/integration/providers-health.spec.ts`: mocka `globalThis.fetch`, testa Gemini→OpenAI e falha dos quatro providers, restaura env/fetch em `finally`, e faz asserts textuais de auth/status para Gemini e cron Meet. Não é healthcheck real Google nem prova o novo endpoint admin Meet da #110.
- `tests/pipeline/retry-legacy.spec.ts` e `retry-shared.spec.ts`: contratos/regex de implementação somados ao runtime witness de PostgreSQL descartável. Não substituem o witness comportamental; devem ser mantidos juntos.
- `gl003-teacher-authority.spec.ts`: parte dos asserts é baseada em regex sobre witness/continuation; não prova sessão Google autenticada. O runtime finalizador da #110 deve ser incluído no witness executável combinado.
- A auditoria exata de produção no commit #111 terminou com npm exit 1 e artifact de relatório gerado: 27 advisories (3 critical, 13 high, 10 moderate, 1 low). Não houve atualização de dependências nesse ramo.

### Auditoria de dependências: distinção entre baseline histórico e main atual

O relatório 27/3/13/10/1 é do lockfile antigo no baseline `c7b63aad...`, não uma medição do main de 28/12. Main atual apresenta versões diferentes para algumas dependências afetadas no relatório histórico: Next 15.5.29; next-auth 4.24.15; @vercel/oidc 4.0.8; sharp 0.35.5; postcss 8.5.23; firebase-admin 14.7.0. Isso indica que houve evolução do lockfile, mas **não** substitui `npm audit` no main atual. Não afirmar que os 27 permanecem no main nem que foram todos corrigidos sem auditoria nova no SHA atual.

### Decisão de recuperação integrada

- #110: **INTEGRATE seletivamente**, como fonte de implementação Teacher Authority / finalização / health route / retry contract / dashboard boundary, preservando o freeze guard e incorporando as correções de revisão antes da aceitação.
- #111: **INTEGRATE seletivamente** como suite de regressão, especificações e gate de dependências, adaptada ao código realmente recuperado de #110 e atual main.
- #109: **DO NOT INTEGRATE como PR inteira**, mas recuperar obrigatoriamente o conteúdo exclusivo: revogação/ambiguidade nos seis casos de G6, asserts de segurança Meet/provider e evidência de fallback. Workflow/script de audit duplicado deve ser consolidado em um único gate, não copiado em paralelo.
- Não houve merge, write em Neon/Firestore/Production, retry de learner, execução de healthcheck real, migration, token refresh real ou alteração do freeze nesta auditoria.

### Tentativas de execução interrompidas / promises

Uma busca do conector que tentou ler dezenas de arquivos em paralelo foi interrompida pelo limite interno de chamadas por execução; nenhum write foi realizado nessa chamada. A leitura foi retomada em lotes menores e os arquivos/artifacts acima foram recuperados. Não encontrei nos workflows #109–#111 um log de Promise abortada como falha de CI. As questões de Promise confirmadas no código são o `Promise.all` de criação de fixtures em #111 e o `Promise.all` de pré-leituras G2–G5 em #110, com os limites descritos acima.

### Fila original das 17 após a reconciliação de #109

10 integradas; 2 decisões DO NOT INTEGRATE como PR inteira (#170 e #109); 5 abertas (#228, #169, #111, #110, #108). #110/#111 seguem abertas e são o próximo pacote de recuperação seletiva; PR #256 é documentação auxiliar, fora das 17.


## Recuperação seletiva #110 sobre main atual — 2026-12-28 17:48 UTC

- A branch da PR #110 foi reancorada sobre a main atual `e1293eb3ab8ae85fe259e955d67ac105876d60c7`, substituindo a base histórica obsoleta. O HEAD original `c7b2355702fce7d37026dad7c80bf4484afd8f32` continua preservado em `archive/pr110-original-2026-12-28`.
- Novo HEAD candidato: `b8f57c260b66a5d9ea8964f982731fcc5cb89e1d`; 1 commit ahead / 0 behind; 3 arquivos, +239/-22. PR #110 continua OPEN / UNMERGED.
- Implementado: `lib/teacher-authority-decision.ts` com revalidação do papel do revisor no banco, hash do payload exato, transição atômica pending→approved/rejected, replay idempotente e evento durável `TeacherAuthorityDecisionRecorded`.
- A página de ValidationTask usa esse serviço para decisões de autoridade canônica. Depois de G5 VERIFIED, somente uma task canônica já aprovada pode invocar `executeCanonicalContinuation` do main atual, que valida a autoridade persistida, canonicaliza, verifica read-back, projeta Portfolio/Learning Intelligence e persiste o manifesto final.
- A rota HTTP de retry agora valida JSON/body e retorna códigos HTTP distintos para malformed request, not found, conflict, provider failure e erro interno. O guard `PIPELINE_AUTOMATION_FROZEN` existente permanece antes da execução e não foi removido ou alterado.
- Validação exata do novo HEAD: GitHub reportou apenas `Vercel Preview Comments` e `.github/dependabot.yml` SUCCESS. Ainda não há resultados Golden Runtime Witness, Coordination Runtime Witness, Student Dashboard Contract, TypeScript/build ou testes para este SHA. **Não merge-ready.**
- Nenhuma execução de retry, gravação de dados de alunos, migration, trigger, ingestão, operação Production/Neon/Firestore, deployment ou alteração do freeze foi realizada.
- Próximo passo: obter CI/runtime witnesses no novo HEAD; corrigir falhas se surgirem. Depois, portar os witnesses de #109 e a camada de testes da #111 contra esta implementação atual, sem substituir a main.


## Correção de evidência — #110 HEAD b8f57c2 / read-back final — 2026-12-28 17:50 UTC

Este registro **corrige/complementa** a seção anterior de recuperação #110. A branch mudou e os checks terminaram; não se deve repetir o estado pendente de CI descrito no checkpoint 17:48.

### Estado exato atual
- #110 HEAD: `b8f57c260b66a5d9ea8964f982731fcc5cb89e1d`; base/main `e1293eb3ab8ae85fe259e955d67ac105876d60c7`; 1 commit ahead / 0 behind; 3 arquivos (+239/-22): rota retry, página ValidationTask e `lib/teacher-authority-decision.ts`.
- Checks atuais no SHA exato: **5/5 SUCCESS** — Golden Runtime Witness, Coordination Runtime Witness, Student Dashboard Contract, Vercel Preview Comments e Dependabot config.
- Isso não torna #110 merge-ready: os witnesses verdes não exercitam a ação de servidor que foi alterada no commit.

### Falha funcional da nova chamada Teacher Authority → canonical continuation

O novo `app/dashboard/admin/intelligence/validation/[taskId]/page.tsx` carrega uma `ValidationTask` aprovada e chama `executeCanonicalContinuation`, passando `task.id` no campo `reviewTaskId`.

No `main` atual, `executeCanonicalContinuation` chama `assertPersistedPublicationAuthority`, que procura `prisma.reviewTask.findUnique({id: reviewTaskId})` e exige evento `PublicationReviewApproved`. O novo serviço `recordTeacherAuthorityDecision` persiste uma `ValidationTask` e evento `TeacherAuthorityDecisionRecorded`. O contrato de leitura e o contrato de gravação não coincidem. A chamada com o ID da ValidationTask falha na revalidação de autoridade antes da continuação; o ID não pode ser tratado como ReviewTask. A correção precisa aceitar explicitamente ValidationTask + evento + hash + reviewer, mantendo o caminho ReviewTask legado separado.

### Falha independente: callback de publicação ausente

O novo G5 action chama `executeCanonicalContinuation` **sem** `communicationProjection`. A assinatura torna esse callback opcional; a implementação só executa a etapa quando callback existe, mas persiste manifesto `completed` e checkpoint `completed` depois mesmo quando ela foi ignorada. Assim, mesmo após corrigir o mismatch de autoridade, essa chamada pode declarar a Machine concluída sem publicar o Class Report/Portfolio communication projection. Deve ser exigido um callback válido; o status completed só pode ser persistido depois da publicação e read-back `published/proven`. Ausência/falha do callback deve manter estado recuperável, nunca sucesso falso.

### Evidência concreta do novo Golden Runtime Witness — artifact 18073572289

O artifact do run exato `52351076590` foi baixado e seu JSON lido:
- Golden Runtime Witness PASS; G2/G3/G4/G5 read-back/projections estão PASS/VERIFIED.
- PipelineRun permanece `awaiting_teacher_authority`, `resumePoint=awaiting_teacher_authority`, `authorityStatus=non_authoritative`, `completedAt=null`, `finalManifestPresent=false`.
- Class Report permanece `draft`; `legacyPublicationCount=0`.
- `authenticatedTeacherSession=false`; provider é mock/in-process, sem chamada externa.
- O script `scripts/golden-runtime-witness.ts` faz update direto da ValidationTask para approved e executa G2–G5; **não chama** `recordTeacherAuthorityDecision` e **não chama** a ação `executeCanonicalContinuation` da UI. Portanto os cinco checks verdes não validam o serviço adicionado nem a nova ponte UI → continuação → publicação.

### Itens ainda pendentes no HEAD seletivo
- O classificador retry continua sem o texto exato `Stored shared-run identity no longer matches the preserved transcript`; os padrões atuais incluem `normalized identity`, mas não `shared-run identity`. Essa divergência permanece classificada como 500, não 409.
- `scripts/g6-account-learner-authorization-witness.ts` não foi portado para a branch seletiva #110; permanece só no snapshot da branch original arquivada. A versão antiga grava JSON acrescido dos caracteres literais `\\n` e seu artifact falha `JSON.parse`. Portar a testemunha com newline real e teste de parse/read-back.
- Os três Codex review threads históricos seguem não resolvidos/outdated; não foram marcados resolved. A nova implementação não fecha esses achados.
- A UI não oferece uma ação de retomada dedicada quando G5 já está VERIFIED e a etapa de comunicação falha; a seção existente mostra estado G5 verificado, mas não um botão para repetir a publicação.

### Promises e execução parcial
- `executeCanonicalContinuation` usa `Promise.all` para projetar Portfolio e Learning Intelligence em duas operações distintas. `Promise.all` não cancela a operação irmã quando uma rejeita; uma projeção pode ter persistido enquanto a outra falha. As funções são idempotentes por projectionKey e a retomada a partir de `canonical_projections` pode reler/reexecutar, mas o witness precisa provar explicitamente: falha de uma projeção, estado persistido de ambas, retry e conclusão sem duplicar.
- `recordTeacherAuthorityDecision` usa `Promise.all` apenas para ler reviewer + ValidationTask dentro de uma transação antes do update; não é o mesmo risco de duas escritas independentes.
- `tests/auth/student-isolation.spec.ts` ainda cria usuários sintéticos com `Promise.all` e só atribui IDs de cleanup depois de todas as promessas resolverem. Se uma falha, outras podem concluir sem os IDs entrarem no cleanup; ambiente é Postgres descartável do CI, não Production. Recomenda-se criação rastreável/cleanup incremental ou `Promise.allSettled`.
- Não há log nos workflows #109–#111 de uma Promise abortada como falha de CI; esses pontos são riscos de concorrência/recuperabilidade identificados no código, não incidentes já observados em Production.

### Estoque e decisão corrigidos
- A contagem anterior que classificou #109 como encerrada deve ser lida como avaliação de **não integrar a PR inteira**, não como estado remoto fechado. O GitHub confirma #109 **OPEN**, aguardando port dos três assets de teste/witness exclusivos. Não fechá-la enquanto essa recuperação não estiver concluída.
- Fila atual das 17: **10 integradas**, **1 DO NOT INTEGRATE já fechada sem merge (#170)** e **6 abertas (#228, #169, #111, #110, #109, #108)**. #109 fica aberta para rastrear recuperação dos assets; #256 continua fora das 17.
- Decisão técnica: #110 permanece **INTEGRATE seletivamente / NOT MERGE-READY** até compatibilidade ValidationTask/evento, callback de comunicação, recuperação após falha G5, classificador 409, testemunha G6 válida e runtime witness da finalização real. #111 continua sendo a camada de regressão/dependency gate, com cobertura #109 exclusiva preservada/portada.
- Um comentário técnico detalhado foi registrado na conversa da PR #110 (GitHub comment ID `8159116173`) para que o agente que trabalha na branch possa corrigir os dois contratos e os gates adicionais.
- Nenhuma alteração em Production, Neon, Firestore, learner state, migrations, retries, triggers, ingestion, deployment ou `PIPELINE_AUTOMATION_FROZEN`; nenhum merge foi executado.


## Read-back técnico final — recuperação Issue #58 (#109 / #110 / #111) — 2026-12-28

### Estado remoto no último checkpoint

- Main: `e1293eb3ab8ae85fe259e955d67ac105876d60c7`.
- #110 HEAD: `ef6505a8842db7a1e05a0adf589e73fadf15ad6f`; 4 commits ahead / 0 behind; 16 arquivos alterados (+1.303 / -26). PR OPEN / unmerged.
- #109 OPEN / unmerged; cabeça histórica `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f` preservada em `archive/pr109-superseded-by-pr111-2026-12-28`.
- #111 OPEN / unmerged; cabeça histórica `1d331ea9db3d14790575ec95df74bffaedadd63a` preservada em `archive/pr111-original-2026-12-28`.
- PR #256 continua auxiliar de documentação e fora da fila original das 17.

### Recuperação comprovada de conteúdo #109 → #110

Os três arquivos de teste/witness antes exclusivos de #109 foram portados para a branch atual #110; os blobs foram comparados e são idênticos aos originais:
- `scripts/providers-health-self-test.mjs` — SHA `a8fdad292a55b71c771634169c84d0e92ec3800b`.
- `scripts/providers-health-witness.ts` — SHA `71a5de7e736e7450831e871df78b5da5af61cfca`.
- `scripts/student-isolation-witness.ts` — SHA `3b90da2f149b42c374597ad6e5096263efabf997`.

O witness G6 recuperado usa fixtures sintéticas em PostgreSQL descartável, cria usuários serialmente, rastreia IDs imediatamente e limpa em `finally`. Seus seis cenários: learner A→A autorizado; A→B negado; responsável autorizado; vínculo revogado negado; professor OTHER_AUTHORIZED; professor com múltiplos learners sem seleção explícita = NOT_OBSERVABLE. O provider witness usa fetch interceptado; prova Gemini 503 → OpenAI mock 200 e esgotamento com `all_providers_failed`; não contacta provider externo. O self-test também valida escopo Meet read-only, separação entre escopo OAuth do aluno e do organizador, ausência de exposição de API key, persistência `MODEL_PROVIDER_FAILED` e detalhes de tentativas.

Os dois ativos de auditoria históricos #109 (`prime-dependency-audit.yml` e `prime-dependency-audit.mjs`) foram considerados substituídos pelo gate mais completo de #111; não foram simplesmente esquecidos. A PR #109 fica aberta até a equivalência/transferência final dos três witnesses e revisão da descrição. Nenhum ativo original foi apagado.

### Correção da continuação Teacher Authority na #110

O commit `ef6505a...` substituiu a chamada anterior que passava o ID de uma `ValidationTask` como `reviewTaskId` para `executeCanonicalContinuation`. Agora a página chama `finalizeSharedLearningMachineAfterTeacherAuthority({ validationTaskId })`.

O finalizador novo:
1. exige uma ValidationTask canônica aprovada ligada a PipelineRun;
2. revalida reviewer teacher/admin no banco, `TeacherAuthorityDecisionRecorded`, payload hash e decisão aprovada;
3. exige G2 committed e G3/G4/G5 VERIFIED para o mesmo canonical record;
4. adquire claim condicional para a fase `communication_projection`;
5. chama `publishAfterReview` usando a autoridade de ValidationTask;
6. lê o Class Report de volta e exige `published/proven`;
7. só então persiste final manifest, status completed e `TeacherAuthorityDecisionConsumed`.

Isso corrige o mismatch ValidationTask/ReviewTask e repõe o callback/publicação de comunicação que a chamada anterior não fornecia.

### CI exato da #110 — HEAD ef6505a

- Student Dashboard Contract: **SUCCESS**.
- Coordination Runtime Witness: **SUCCESS**.
- Read-only production dependency audit: **SUCCESS**.
- Vercel Preview Comments: SUCCESS somente; não existe deployment Preview vinculado confirmado para esse commit.
- Golden Runtime Witness: **FAILURE** em `npm run test:prime-engine`, antes de materializar schema/migrations.

Causa reproduzida no log do job `161922112306` / run `52352101454`:
- quatro subtestes de `tests/auth/student-isolation.spec.ts` falham no before hook: `public.users` não existe, pois o workflow executa a suíte antes de `prisma db push`, migrations e `prisma generate`;
- teste 16 em `tests/pipeline/retry-shared.spec.ts` falha porque exige uma regex de texto-fonte `sharedRuns[0].normalizedRunIdentity, sharedOptions.normalizedRunIdentity` que não existe no witness atual; assertion obsoleta, não evidência de falha da lógica de retry;
- provider fallback/exhaustion (testes 5–7), GL-003 static specs (8–10), retry legado (11–13) e primeiros testes shared retry (14–15) passam;
- por causa do fail inicial, os passos posteriores de migrations, Golden runtime, retry PostgreSQL e student isolation witness não são executados.

A correção de workflow requerida é separar testes sem DB dos DB-backed ou mover `test:prime-engine` para depois do baseline/migrations/Prisma generate. Corrigir a assertion 16 para validar resultado/witness persistido, não um trecho interno de código que pode mudar.

### Auditoria de dependências atual versus histórica

Artifact atual da auditoria do SHA `ef6505a...`: `18073766569`. Foi baixado, descompactado e lido. `npm audit --omit=dev` contém `vulnerabilities: {}`, total **0 advisories de produção** em 268 dependências de produção (0 critical/high/moderate/low). O `npm ci` imprimiu 6 moderate advisories no install completo; isso não contradiz o relatório `--omit=dev`, mas também não autoriza dizer que todo o grafo de desenvolvimento está limpo.

O resultado histórico de #111 — 27 advisories (3 critical, 13 high, 10 moderate, 1 low) — é do lockfile/base histórico `c7b63aad...`, não deve ser repetido como achado do lockfile atual. Nenhuma versão de dependência foi alterada neste pacote e nenhuma remediação foi executada; a melhora observada deriva do grafo/lockfile atualizado na base atual.

### Pendências funcionais apesar da correção do finalizador

1. **Retomada visível após G5:** o formulário G5 só aparece enquanto `existingG5Projection.projectionStatus !== 'VERIFIED'`. Se comunicação falhar depois de G5 VERIFIED, o estado fica `failed/communication_projection`, mas, ao recarregar, a UI só mostra o resumo G5 VERIFIED e não oferece botão de retomada do finalizador.
2. **Claim stranded:** o finalizador devolve duplicate se o PipelineRun está `finalizing`. Se o processo morrer depois de adquirir claim e antes de manifestar ou cair no catch, o registro pode ficar preso nesse estado. Precisa lease/expiração/reentrada segura sem permitir dois finalizadores simultâneos.
3. **Retry HTTP 409:** o classificador ainda não reconhece a mensagem literal `Stored shared-run identity no longer matches the preserved transcript`; permanece risco de retornar 500 em vez de 409.
4. **G6 spec fixture:** `tests/auth/student-isolation.spec.ts` ainda cria quatro usuários via `Promise.all` e só grava os IDs de cleanup após todas as promessas resolverem. Corrigir para criação serial/rastreável ou `Promise.allSettled` com cleanup incremental. A testemunha standalone recuperada já tem abordagem serial segura.
5. **Wit­ness de finalização real:** os testes atuais não demonstram ainda o caminho de UI/server action completo usando `recordTeacherAuthorityDecision` + finalizador + publicação + Class Report read-back + manifesto, replay idempotente e falha de comunicação retomável.

### Promises e efeitos parciais

- O fail de G6 aconteceu porque o banco ainda não tinha schema, não por Promise abortada. A stack aponta explicitamente para `prisma.user.create` em `before()`.
- `Promise.all` de quatro criações no spec pode não cancelar as criações irmãs depois da primeira rejeição; como IDs só são guardados depois de resolução coletiva, há risco de fixture parcial sem cleanup conhecido. O DB é descartável no CI; não há evidência de vazamento em Production.
- O novo finalizador usa `Promise.all` apenas para três leituras G2/G3/G4/G5, não para writes. Se uma leitura falha, a etapa para antes da claim; não há write parcial nessa parte.
- A função histórica `executeCanonicalContinuation` usa projeções paralelas de Portfolio e Learning Intelligence; se uma gravação resolver e a outra rejeitar, `Promise.all` não cancela a primeira. As operações são idempotentes por projection identity, mas witness de falha parcial + retry/read-back deve ser exigido antes de confiar em reexecução. O novo finalizador específico não usa essa escrita paralela.
- Não foi encontrado no log de CI dos workflows #109–#111 incidente real de Promise abortada em Production; os pontos acima são riscos de concorrência/limpeza identificados no código.

### Decisão corrente e fila

- #110: **INTEGRATE seletivamente / NÃO MERGE-READY**. Finalizador corrigido e código útil preservado, mas Golden Runtime Witness falha por ordem incorreta da suíte + assertion stale; faltam CTA de retomada, recuperação de claim stranded, 409 correto e witness ponta a ponta.
- #111: **INTEGRATE seletivamente** como camada de regressão/spec/gate; manter aberto até compatibilizar cobertura com implementação e corrigir o workflow.
- #109: não integrar como PR inteira; seus três testes/witnesses exclusivos foram copiados para #110 com blobs idênticos; dois arquivos de audit são superseded pela #111. Manter aberto até read-back/CI provar cobertura equivalente e então fechar com disposição documentada.
- Estoque original de 17: **10 integradas**, **1 DO NOT INTEGRATE fechada (#170)**, **6 abertas (#228, #169, #111, #110, #109, #108)**. #256 é auxiliar e fica fora da fila.
- Nenhum merge, deploy, Production/Neon/Firestore write, migration, retry real de learner, trigger, ingestão ou alteração de `PIPELINE_AUTOMATION_FROZEN` foi realizado.


## 2026-12-28 — READ-BACK FINAL G6 / ISSUE #58 / PRs #109–#111 (fonte de estado mais recente)

Este bloco é o checkpoint operacional mais recente destes quatro documentos e **prevalece sobre qualquer snapshot anterior que cite #110 em `ef6505a`, `b8f57c2`, ou marque a testemunha G6 como pendente de port**. A atualização é documental e não declara G6 concluído.

### Estado remoto confirmado no GitHub

- PR #110: **OPEN / UNMERGED**, branch `ops/issue58-closure-checklist-execution-2026-11-06`, HEAD exato `380cc89e9ed6cf9fb6e7032b729d5c310e1c6941`. A PR informa 6 commits ahead / 0 behind no checkpoint atual; sua descrição ainda contém alguns campos históricos e não substitui este read-back.
- PR #109: **OPEN / UNMERGED**, HEAD original `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f`; ref original preservada em `archive/pr109-superseded-by-pr111-2026-12-28`.
- PR #111: **OPEN / UNMERGED**, HEAD original `1d331ea9db3d14790575ec95df74bffaedadd63a`; ref original preservada em `archive/pr111-original-2026-12-28`.
- PR #108: **OPEN / DRAFT / UNMERGED**, HEAD `5f6247a30f5bf7e39a70f659849cce58fb6ca461`.
- PR #169: **OPEN / UNMERGED**, HEAD `da7564849cb3360663ef6c503fecbd3508dde52b`.
- PR #178: **MERGED**, merge commit `e1293eb3ab8ae85fe259e955d67ac105876d60c7`.
- PR #228: **OPEN / DRAFT / UNMERGED**, HEAD `8d2bcfe3a650c01face470411776d7bbb1efffed`.
- Fila original de 17 PRs: **10 integradas** (#243, #235, #233, #232, #231, #229, #227, #223, #221, #178); **1 fechada sem merge / DO NOT INTEGRATE** (#170); **6 abertas** (#228, #169, #111, #110, #109, #108). PR #256 é documentação auxiliar e não entra nessa contagem.
- Main de referência para esta reconciliação: `e1293eb3ab8ae85fe259e955d67ac105876d60c7`. Não inferir SHA de Production a partir desse SHA Git.

### G6 — resultado exato, sem promoção indevida de status

**G6 segue OPEN / NOT COMPLETE / NOT ACCEPTED.** A implementação/testemunha parcial de autorização conta como recuperação de componentes, não como entrega G6 ponta a ponta.

No HEAD #110 `380cc89e9ed6cf9fb6e7032b729d5c310e1c6941`:
- Existe `scripts/g6-account-learner-authorization-witness.ts`, com fixture sintética em PostgreSQL descartável, cobrindo vínculo próprio autorizado, tentativa de acesso a outro learner negada e múltiplos vínculos sem seleção explícita como `NOT_OBSERVABLE / AMBIGUOUS_RELATION`; a escrita do artifact inclui newline real e leitura/parse de volta.
- O witness de isolamento recuperado cobre seis cenários: learner self; cross-learner denied; guardian autorizado; guardian revogado negado; teacher `OTHER_AUTHORIZED`; teacher com múltiplos learners sem seleção explícita.
- O teste estático/resolver G6 no Student Dashboard Contract passou no SHA exato; isso não comprova execução do witness PostgreSQL standalone nem a projeção consumida pelo dashboard.
- GitHub Actions no SHA exato `380cc89...`: Student Dashboard Contract **SUCCESS** (run `52352693590`); Coordination Runtime Witness **SUCCESS** (run `52352693709`); Dependency Audit Report **SUCCESS** (run `52352693488`); Golden Runtime Witness **FAILURE** (run `52352693370`).
- Job Golden `161924151015`: `npm run test:prime-engine` falhou com **10/16 testes PASS e 6/16 FAIL**. Quatro testes de isolamento falharam porque `public.users` não existia: a suíte DB-backed executa antes da criação do schema descartável. O teste 9 de Teacher Authority falhou por assertion incompatível com a forma atual do artefato/contrato. O teste 16 de retry compartilhado falhou por regex de código-fonte obsoleta. Os passos posteriores de baseline/migrations, Golden runtime, retry-state, provider, student-isolation e **G6 authorization witness foram SKIPPED**. Portanto, não houve resultado de execução G6 standalone nesse run.
- A correção de workflow ainda necessária é separar os testes sem DB dos DB-backed ou executar os DB-backed após baseline, migrations e Prisma generate; corrigir as assertions 9 e 16 por comportamento/artefato, não por regex frágil.
- A leitura de `app/dashboard/layout.tsx` no checkpoint anterior ainda mostrava lookup primário baseado em `activeUser.email` / `studentEmail`; o consumidor não foi demonstrado como migrado para a cadeia autorizada account → relation → `studentId` → `canonicalRecordId` → G5 VERIFIED projection → G6 consumer projection → render/read-back.
- Permanecem critérios de aceite: consumo real da relação autorizada sem fallback por e-mail; seleção explícita em relações múltiplas; preservação da linhagem/hash/version do G5; projeção G6 persistida/consumida e read-back/render; idempotência quando aplicável; testes de acesso A→A/A→B e guardian em rota autenticada; witness Gustavo-only quando autorizado; nenhuma reconstrução de autoridade por legado.
- **Conclusão G6:** componente de resolução + witness foram recuperados no branch candidato; o workflow ainda não executou o witness; o dashboard consumer projection não está comprovado. G6 permanece aberto e não merge-ready.

### Issue #58 — decisão de recuperação por PR

- **#110 — INTEGRATE seletivamente / NOT MERGE-READY.** É a camada de implementação atual (Teacher Authority persistida, finalizador após aprovação, retry API hardening, recuperação seletiva dos witnesses #109/#111 e G6 authorization witness). Não integrar a PR inteira enquanto Golden falhar. Pendências de aceite incluem ordem do workflow e assertions, CTA para retomar publicação quando G5 já está VERIFIED, recuperação segura de claim preso em `finalizing`, classificação HTTP 409 para `Stored shared-run identity no longer matches the preserved transcript`, e witness ponta a ponta da ação real Teacher Authority → finalizador → publicação → Class Report `published/proven` read-back → manifesto → replay idempotente → falha/recuperação.
- **#111 — INTEGRATE seletivamente / NOT MERGE-READY.** Camada complementar de regressão, witnesses e dependency governance. Não é substituta da implementação #110 e não deve ser mergeada integralmente a partir de sua base histórica. O audit histórico da #111 reportou 27 advisories (3 critical, 13 high, 10 moderate, 1 low) no lockfile/base daquela branch; isso não deve ser apresentado como resultado atual da main. Nenhuma atualização/remediação de dependências foi feita nesta entrega.
- **#109 — NÃO INTEGRAR COMO PR INTEIRA; manter OPEN até fechamento de proveniência/equivalência.** Dois ativos de auditoria foram considerados superseded pelo gate/report mais forte de #111. Os três assets exclusivos de teste/witness foram portados byte-idênticos para a branch #110 conforme comparação de blob: `scripts/providers-health-self-test.mjs` SHA `a8fdad292a55b71c771634169c84d0e92ec3800b`; `scripts/providers-health-witness.ts` SHA `71a5de7e736e7450831e871df78b5da5af61cfca`; `scripts/student-isolation-witness.ts` SHA `3b90da2f149b42c374597ad6e5096263efabf997`. A PR continua aberta até CI/read-back comprovar cobertura equivalente no branch atual e a descrição/disposição ser reconciliada.
- As branches históricas #109/#110/#111 permanecem preservadas; não executar merge/cherry-pick wholesale. Não encerrar #109 apenas porque a PR inteira foi classificada como não integrável.

### Segurança, não-ação e próxima execução

- Nenhum merge de #109/#110/#111, deploy, write Production/Neon/Firestore, learner-data mutation, migration de Production, retry real, trigger, ingestão, OAuth reauthorization ou mudança de `PIPELINE_AUTOMATION_FROZEN` foi executado nesta atualização.
- O PostgreSQL observado no job é serviço descartável do GitHub Actions. Não é Production.
- Próxima execução única: corrigir a ordem do workflow e os testes 9/16 na branch ativa #110; rodar o workflow completo no novo SHA; só então confirmar se o witness G6 executa. Em paralelo, não marcar G6 como aceito até implementar e provar o consumidor/dashboard projection e a cadeia de linhagem definida nos contratos G6. Atualizar novamente os quatro documentos e o corpo da PR #256 com o SHA e resultados exatos após cada avanço verificável.


## 2026-12-28 — READ-BACK DE EXECUÇÃO #110 / IMPLEMENTAÇÃO DO CONSUMIDOR G6 (checkpoint mais recente)

Este checkpoint **substitui os estados anteriores que descreviam #110 em `380cc89` como Golden FAIL e G6 consumer não implementado**. O resultado de falha anterior permanece no histórico como diagnóstico; não representa o estado do HEAD atual.

### Estado remoto exato

- PR #110: **OPEN / UNMERGED**, branch `ops/issue58-closure-checklist-execution-2026-11-06`, HEAD `f4dd68ca43a74f2e72e0a5ea2f35b2fa37b46fa5`.
- Base main: `e1293eb3ab8ae85fe259e955d67ac105876d60c7`; compare: **31 commits ahead / 0 behind**.
- Corpo da PR #110 atualizado com escopo, CI exato, G6 consumer, limites de aceitação e bloqueio Vercel.
- #109 permanece OPEN/UNMERGED na HEAD histórica `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f`; #111 permanece OPEN/UNMERGED na HEAD histórica `1d331ea9db3d14790575ec95df74bffaedadd63a`. Refs históricas preservadas.
- Fila original das 17 permanece: 10 integradas (#243, #235, #233, #232, #231, #229, #227, #223, #221, #178), 1 DO NOT INTEGRATE (#170), 6 abertas (#228, #169, #111, #110, #109, #108). PR #256 é auxiliar e não conta nas 17.

### CI no HEAD exato #110 — 4/4 SUCCESS

- Student Dashboard Contract: SUCCESS — run `52357130630`, inclui TypeScript gate, G6 authority gate e Next build.
- Golden Runtime Witness: SUCCESS — run `52357130528`.
- Coordination Runtime Witness: SUCCESS — run `52357130656`.
- Dependency Audit Report: SUCCESS — run `52357130637`.
- O Golden workflow executou com sucesso: guard do PostgreSQL descartável, baseline, migrations integradas, verificação de migrations, Prisma generate, `test:prime-engine`, Golden runtime, redaction, retry-state, provider fallback, student isolation, G6 account-to-learner e G6 dashboard consumer witness; artifact foi carregado.
- O erro antigo `public.users does not exist` foi corrigido ao executar a suíte DB-backed somente depois do schema/migrations. As assertions 9 e 16 foram corrigidas para verificar decisão/status e estado persistido, em vez de contratos/regex obsoletos. Os witnesses TS passaram a usar `tsx` para resolver aliases `@/*`.

### G6 — implementação entregue no código e witness sintético aprovado

Arquivos principais no branch #110:
- `lib/g6-dashboard-consumer.ts`: consumer read-only; account session → `AccountLearnerRelation` explícita → `studentId` → G5 VERIFIED → verificação de canonical/G3/hash → consumer hash determinístico.
- `components/dashboard/g6-learning-intelligence-view.tsx`: renderização da projeção, com lineage não visível no DOM.
- `app/dashboard/layout.tsx` e `app/dashboard/page.tsx`: contas com vínculo G6 não usam lookup por email; seleção explícita via `studentId`; pedido explícito não autorizado falha fechado.
- `scripts/g6-dashboard-consumer-self-test.mjs`: structural/privacy/read-only gate incluído no build.
- `scripts/g6-dashboard-consumer-witness.ts`: witness PostgreSQL descartável incluído no Golden Runtime Witness.

Resultado literal do artifact no run Golden `52357130528`:
- `G6 DASHBOARD CONSUMER WITNESS PASS`.
- Account → learner: `AUTHORIZED`.
- Verified G5 read: PASS; canonical + G3 lineage: PASS; G5 projection hash: PASS; G6 consumer hash gerado; deterministic replay: PASS.
- learnerEmail / accountContactEmail / guardianEmail: `NOT_OBSERVABLE`.
- Cross-learner: `ABSENT`; múltiplos vínculos sem seleção: `NOT_OBSERVABLE`.
- O witness também assertou duas opções explícitas de perfil quando existem dois vínculos.
- PostgreSQL usado exclusivamente no serviço descartável do GitHub Actions; somente fixtures sintéticas, removidas em `finally`; `productionTouched=false`; nenhum provider externo contactado.

### Limites de aceite G6 — não promover CI sintético a Production

- O consumer G6 é produzido deterministicamente em memória e é **read-only**; não foi criada tabela G6 nem migration. O consumer hash liga a conta/relação, CLR, G3 e G5.
- A implementação atual seleciona o **G5 VERIFIED mais recente** para o learner; agregação longitudinal de múltiplos G5 em uma timeline cumulativa ainda não foi demonstrada.
- Contas sem relação G6 continuam no caminho de compatibilidade legado já existente; isto não é cutover global. Para contas com relação G6, o dashboard usa o consumer G6 e não cai no lookup email-first.
- Nenhuma relação real de aluno/responsável/professor foi criada ou lida em Production. Nenhum login OAuth/browser real, rota autenticada de Production ou learner witness real foi executado. Portanto: **G6 code-level consumer + CI witness = PASS; Production rollout / real account relation = NOT VERIFIED**.
- Não afirmar que G6 está globalmente aceito/concluído. O rollout depende de relações explícitas autorizadas e evidência real, sob autorização separada.

### Vercel — bloqueio externo no HEAD atual

- Combined commit status do SHA `f4dd68c...`: Vercel **FAILURE**, target informa `api-deployments-free-per-day` / `upgradeToPro=build-rate-limit`.
- Não há Preview deployment, alias ou served runtime SHA verificado neste HEAD. Os quatro workflows GitHub SUCCESS não equivalem a deploy Vercel.

### Pendências remanescentes #110

1. Witness ponta a ponta da ação real Teacher Authority → finalizer → Class Report `published/proven` read-back → manifest → replay idempotente → falha/recuperação de comunicação.
2. CTA/ação de retomar publicação quando G5 já está VERIFIED.
3. Recuperação segura de claim preso em `finalizing`, com lease/expiração sem finalizadores concorrentes.
4. Classificar `Stored shared-run identity no longer matches the preserved transcript` como HTTP 409.
5. Confirmar se o requisito de timeline cumulativa demanda agregar mais de um G5 VERIFIED no G6 consumer.
6. Preview/Production served SHA e rollout real permanecem NOT VERIFIED.

### Segurança

Nenhum merge, deploy bem-sucedido, Production/Neon/Firestore write, migration de Production, learner/attendance/projection mutation, OAuth reauthorization, retry real, trigger, ingestion, dependency remediation ou mudança de `PIPELINE_AUTOMATION_FROZEN` foi executado. Nenhum dado de learner real foi criado/modificado. Todas as escritas do witness foram fixtures sintéticas no PostgreSQL descartável e limpas no `finally`.

### Próxima execução

Prosseguir com as pendências remanescentes #110, começando pelo witness ponta a ponta de Teacher Authority e recuperação da projeção de comunicação. Não fazer merge enquanto Vercel Preview e os gates de autoridade/finalização estiverem pendentes. Atualizar este ponto único, Ledger, Handoff, checklist e corpo da PR #256 com o próximo SHA e resultados exatos.


## 2026-12-28 — Teacher Authority communication recovery (PR #110)

**Execution branch:** `ops/issue58-closure-checklist-execution-2026-11-06`  
**PR #110:** OPEN / UNMERGED / no merge authorization  
**Exact HEAD:** `51814674892dfb4bcdd43c87b7dd1b5e8f325cd9`  
**Base main:** `e1293eb3ab8ae85fe259e955d67ac105876d60c7`  
**Compare:** 36 commits ahead / 0 behind; 25 changed files.  
**Auxiliary documentation PR:** #256 remains OPEN and is not part of the original 17-PR recovery count.

### Implementation and exact-head evidence

- Added a disposable-runtime-only `afterCommunicationProjection` fault-injection seam to `finalizeSharedLearningMachineAfterTeacherAuthority`. It runs only when an internal caller explicitly supplies the optional callback; the production server action does not supply it.
- Extended `scripts/golden-runtime-witness.ts` to persist the Class Report and portfolio communication side effects, hold the first finalizer, prove a concurrent finalizer sees `finalizing` and returns `duplicate`, then force a failure after publication.
- The witness verifies the failed run is `failed` at `resumePoint=communication_projection`, the already-published Class Report remains present exactly once, the same approved Teacher Authority decision can resume finalization, the run reaches `completed`, and a further replay is idempotent.
- The exact artifact `golden-runtime-witness`, GitHub Actions artifact ID `18078400882`, records:
  - `forcedPostPublicationFailure=true`
  - `concurrentFinalizerReturnedDuplicate=true`, observed status `finalizing`
  - failed run status `failed`, resume point `communication_projection`
  - preserved published Class Report count `1`
  - recovery status `completed`
  - idempotent replay `true`
  - final publication event count `1`
- Artifact SHA-256: `1206b95eaf0a93bdc3c523e9d14007d05a2cfbc593a1e16ae09d9e7d7196464c`.
- All writes were synthetic disposable PostgreSQL fixtures; `productionTouched=false`; no external provider was contacted.

### Exact-head CI — 4/4 SUCCESS

All four GitHub Actions workflows completed successfully on `51814674892dfb4bcdd43c87b7dd1b5e8f325cd9`:

- Student Dashboard Contract #52360971882 — SUCCESS, including TypeScript and Next build.
- Golden Runtime Witness #52360971934 — SUCCESS.
- Coordination Runtime Witness #52360971798 — SUCCESS.
- Dependency Audit Report #52360971967 — SUCCESS.

### Corrected gate inventory

The following two items were previously listed as outstanding but are already present in the exact source and were read back:

- G5 VERIFIED validation page already exposes `Publish communication projection / resume finalization` for an approved Teacher Authority task while the linked run is not completed.
- Retry route already classifies `Stored shared-run identity no longer matches the preserved transcript` as HTTP 409.

### Remaining blockers / not verified

1. **Stale `finalizing` after process death:** still OPEN. The conditional claim is now runtime-tested against concurrent callers, but there is no durable lease token, expiry or heartbeat. A time-only reclaim could allow a slow live finalizer and a second finalizer to overlap. Do not add unsafe reclaim or a schema migration without explicit authorization and a complete concurrency design.
2. **Vercel:** exact-head status is FAILURE, description `Deployment rate limited — retry in 24 hours`, target `upgradeToPro=build-rate-limit`. No Preview deployment, alias or served runtime SHA is verified. Do not spend another build attempt before the limit clears.
3. **G6 longitudinal scope:** current consumer reads the latest VERIFIED G5 projection; aggregation across multiple canonical lesson records is not demonstrated.
4. **Real Production relation/session:** real account-to-learner relation, real learner record, authenticated Production browser session and live rollout remain NOT VERIFIED.

### Safety and disposition

No merge, successful Vercel deployment, Production/Neon/Firestore write, Production migration, real learner mutation, OAuth reauthorization, real retry, trigger, ingestion, dependency remediation, or change to `PIPELINE_AUTOMATION_FROZEN` was performed. Original branches and refs remain preserved. The original 17-PR queue is unchanged; #256 is auxiliary documentation only.

### Next execution

Continue with a durable stale-finalization lease design without time-only reclaim, then determine whether G6 needs longitudinal aggregation. Keep #110 OPEN / UNMERGED. Do not create a new PR or feature front. Re-read this point, the Ledger, Handoff and checklist before the next action.


## 2026-12-28 — Finalizer lease recovery validated (PR #110)

**PR #110:** OPEN / UNMERGED — no merge authorization.  
**Branch:** `ops/issue58-closure-checklist-execution-2026-11-06`  
**Exact HEAD:** `532b09d88c5fb4e2247139252323b57a5fd097cc`  
**Base main:** `e1293eb3ab8ae85fe259e955d67ac105876d60c7`  
**Compare:** 44 commits ahead / 0 behind; 25 changed files.

### Teacher Authority recovery and stale-finalization lease

- The finalizer uses a durable lease marker in the existing `PipelineRun.finalManifest` JSON field; no schema migration was added.
- Lease expiry is **35 minutes**, five minutes beyond Vercel's documented maximum 30-minute extended Node.js function duration: https://vercel.com/docs/functions/configuring-functions/duration
- New claims use the run status and observed `updatedAt`. Stale JSONB lease reclaim uses PostgreSQL JSONB exact-marker/token compare-and-set plus the observed `updatedAt`. Legacy stale rows with `finalManifest IS NULL` require the null predicate and exact observed timestamp. This avoids relying on millisecond-only version comparison.
- Failure cleanup updates only the exact JSONB lease marker owned by that worker. Before completed-manifest persistence, the finalizer verifies that the active token still belongs to it.
- The successful path writes the `TeacherAuthorityDecisionConsumed` event before the completed-manifest transaction, leaving the completed manifest as the final durable write.
- The G5 VERIFIED page's `Publish communication projection / resume finalization` action already exists. The retry API already maps `Stored shared-run identity no longer matches the preserved transcript` to HTTP 409; both were confirmed by exact-source read-back.

### Exact-head CI — 4/4 SUCCESS

All four workflows passed on `532b09d88c5fb4e2247139252323b57a5fd097cc`:

- Student Dashboard Contract #52363551096 — SUCCESS (TypeScript + Next build).
- Golden Runtime Witness #52363551006 — SUCCESS.
- Coordination Runtime Witness #52363551016 — SUCCESS.
- Dependency Audit Report #52363551027 — SUCCESS.

Golden artifact ID `18077578327`, SHA-256 `7ce50843825efe0bc6a1eaca88465398d4bc421b22e3eb294b64aa560c29aea1`, records:

- expired new lease reclaimed = `true`;
- legacy stale `finalizing` row with `finalManifest=NULL` reclaimed = `true`;
- legacy replay duplicate = `true`;
- forced failure after communication publication = `true`;
- concurrent finalizer returned duplicate while first held `finalizing` = `true`;
- failed run returned to `resumePoint=communication_projection`;
- published Class Report preserved exactly once;
- recovery completed; idempotent replay = `true`; final publication event count = `1`.

All evidence uses synthetic disposable PostgreSQL. Artifact states `productionTouched=false`; no external provider was contacted.

### G6 and Portfolio scope clarification

- The frozen G6 acceptance contract defines a single-record consumer vertical slice from a VERIFIED G5 projection; it does not require the G6 dashboard consumer itself to aggregate multiple G5 rows.
- The 21 December Unified Lesson & Portfolio Contract separately freezes the complete Portfolio as the confirmed lesson archive plus cumulative learning memory. The dashboard/G6 consumer summary must not replace that complete Portfolio.
- Therefore, do not add multi-G5 aggregation to G6 without a separate scope decision. Cumulative Portfolio banks and the historical PR #42 requirement remain a distinct implementation-reconciliation obligation, not an invented G6 blocker.

### Remaining verification boundaries

1. **Vercel Preview / served SHA:** NOT VERIFIED. Exact-head Vercel status is FAILURE: `Deployment rate limited — retry in 24 hours` (`upgradeToPro=build-rate-limit`). No Preview deployment, alias or served runtime SHA is verified. No further Vercel build attempt before the limit clears.
2. **Real Production account relation/session:** NOT VERIFIED. No Production relation was created; no real learner record, authenticated Production browser session or live rollout was tested. G6 migration remains unapplied.
3. **PR #110 disposition:** remains OPEN / UNMERGED. No merge, migration, Production/Neon/Firestore write, learner mutation, real retry, trigger, ingestion or `PIPELINE_AUTOMATION_FROZEN` change was performed.

The original 17-PR queue is unchanged; PR #256 is auxiliary documentation and is not counted in the 17. Original branches and refs remain preserved.

### Next execution

Proceed with the next named historical PR in the original recovery queue; keep the Vercel Preview/served-SHA gate blocked until the rate limit clears. Re-read this Return Point, Closure Ledger, Handoff and Recovery Checklist before the next action.


## 2026-12-28 — 17-PR recovery delta: #109 and #228 closed

**Queue reconciliation:** original 17-PR recovery queue = **10 INTEGRATED + 3 DO NOT INTEGRATE + 4 OPEN**. Auxiliary PR #256 is excluded from the 17.

### Newly closed, preserved, not merged

- **#109 — DO NOT INTEGRATE separately; CLOSED / UNMERGED.** Original head `f5cf950b3433e346bd8e5f5f5c6f4742bdc09b2f` remains preserved at `archive/pr109-superseded-by-pr111-2026-12-28`. Its three formerly unique test/witness files were verified byte-identical on #110 head `ffd9e4dae1daa00b269ecf8ded88d71d05276687`: provider-health self-test, provider-health witness and student-isolation witness. Shared workflow/runtime/retry paths are represented in #110/#111. Its Issue 58 documentation and stronger redaction assertions remain assigned to #111's recovery lane; its older dependency-audit workflow/report is superseded by #111's consolidated audit. This does **not** claim #111's unique files have merged to main.
- **#228 — DO NOT INTEGRATE; CLOSED / UNMERGED.** Original head `8d2bcfe3a650c01face470411776d7bbb1efffed` remains preserved on `docs/reconcile-pr169-disposition-2026-12-23`. Its three documentation paths already exist on current main with newer blobs and subsequent reconciliation. Current main's audit/index/checklist records #228 as historical documentation on a stale base (6 ahead / 241 behind). Functional successor #230 is already merged.

### Remaining original queue — 4 OPEN

| PR | Current disposition | Evidence / blocker |
|---:|---|---|
| #108 | OPEN / DRAFT — selective implementation candidate | 1 ahead / 0 behind main; 6 files; historical exact-head GitHub checks 5/5 SUCCESS. Vercel deployment was rate-limited; no Preview/served SHA or operational acceptance verified. |
| #110 | OPEN — active Issue 58 implementation lane | Latest observed head `532b09d88c5fb4e2247139252323b57a5fd097cc`; branch changed concurrently. Do not overwrite another agent's work. |
| #111 | OPEN / RECOVERY REQUIRED — do not merge wholesale | Original head `1d331ea9db3d14790575ec95df74bffaedadd63a`; 29 ahead / 502 behind its historical base relation to current main. Three runtime workflows passed; dependency audit failed with 27 production advisories (3 critical, 13 high, 10 moderate, 1 low). Seven unique docs/audit assets still require selective current-main recovery. |
| #169 | OPEN — selective one-file UI correction; hold | 1 ahead / 0 behind; 1 file; exact-head GitHub checks 5/5 SUCCESS. Vercel status is FAILURE; no Preview deployment or maintainer review verified. |

### Next execution

1. Recover #111's unique files without overwriting the active #110 branch: `.github/workflows/prime-engine-dependencies.yml`, four Issue 58 documents, `scripts/audit-prime-engine.mjs`, and the stronger `scripts/golden-runtime-witness-redaction-self-test.mjs`. Reconcile against current main before porting.
2. Resume #110 only after its active branch update stabilizes.
3. Keep #108 and #169 open behind their Vercel/acceptance gates; do not spend another deployment attempt while the account limit is active.
4. No new PRs, blind merges, historical-ref deletion, dependency updates, Production/Neon/Firestore writes, learner-data mutations or changes to `PIPELINE_AUTOMATION_FROZEN`.

**Counting:** #170, #109 and #228 are DO NOT INTEGRATE; #109 and #228 were just closed. They are not counted as integrations. The 17-PR queue is 10 integrated + 3 DO NOT INTEGRATE + 4 OPEN.


## 2026-12-28 — PR #111 current-main recovery and exact-head CI

### PR #111 — selective current-main recovery

- Original branch head `1d331ea9db3d14790575ec95df74bffaedadd63a` preserved at `archive/pr111-original-2026-12-28`.
- Active branch rebuilt from current main with force-with-lease; new head `cb3a4da4c61581d2c2b9ea514adf0434803a0b70`.
- Compare: **1 commit ahead / 0 behind**; 7 changed files.
- Scope now limited to Issue 58 closure criteria/specification, production dependency ledger/audit, audit workflow/script, and a historical append-only ledger record. The regression specs and Golden workflow invocation are assigned to #110; no duplicate test suite is proposed here.
- Exact-head GitHub Actions: **5/5 SUCCESS**:
  - PRIME Engine Dependency Audit #52364976340
  - Dependency Audit Report #52364976338
  - Coordination Runtime Witness #52364976341
  - Golden Runtime Witness #52364976465
  - Student Dashboard Contract #52364976302
- Production dependency audit artifact #18079536490, SHA-256 `3ccbc854097b151ee5da57e332008a81c6308ba6c3bb7e73a720a3afe838d8e0`, was downloaded and read back. It records `npm audit --omit=dev`, npm exit code 0, **0 total production advisories** (0 critical/high/moderate/low). No dependency or lockfile version was changed.
- Vercel exact-head status remains FAILURE due deployment rate limit; no Preview/served SHA verified. Keep #111 OPEN pending owner review and deployment gate.

### PR #110 — active implementation lane

- Current observed head `106d325304ea078e17d1466751057c30b09c08a1`.
- Exact-head GitHub Actions **4/4 SUCCESS**:
  - Student Dashboard Contract #52364777138
  - Golden Runtime Witness #52364777142
  - Dependency Audit Report #52364777236
  - Coordination Runtime Witness #52364777244
- The branch had been updated by the active implementation agent. Do not overwrite it without a fresh head/blob read-back. Vercel Preview/served SHA remains unverified; no merge or Production action is claimed.

### Original 17-PR queue — current count

- **10 INTEGRATED**
- **3 DO NOT INTEGRATE:** #170, #109, #228 (the latter two closed without merge in this recovery)
- **4 OPEN:** #108, #110, #111, #169
- Auxiliary #256 remains outside the original 17.

### Next execution

1. Preserve the current #110 head and exact-head CI evidence; continue only after its active branch stabilizes.
2. Keep #111 as the clean documentation/audit lane; review/merge only after owner review and the deployment gate is resolved or explicitly waived.
3. Keep #108 and #169 open as selective candidates; do not claim Preview or Production acceptance.
4. No new PR, blind merge, dependency upgrade, historical-ref deletion, Production/Neon/Firestore write, learner-data mutation, or `PIPELINE_AUTOMATION_FROZEN` change.


## 2026-12-28 — #110 finalizer lease and redaction proof

### PR #110 — finalizer lease and redaction recovery

- Exact head: `9568d98188836502db3e4562f49d70fa6f553a88`.
- GitHub Actions: **4/4 SUCCESS**:
  - Student Dashboard Contract #52365670329
  - Golden Runtime Witness #52365670306
  - Dependency Audit Report #52365670379
  - Coordination Runtime Witness #52365670299
- Golden artifact #18079012441, SHA-256 `3f3e7847fcf35dbc20fc927c0eb27a53e678b0a0b790e70d7f9982fe62de94a4`, downloaded and read back.
- Recovered redaction assertions: Teacher Authority `status=approved`, `decision=approved`, `reviewerRole=teacher`, `authorityScope=lesson_canonicalization`, 64-character approval hash. Redaction self-test passed.
- Lease witness confirms `staleLeaseReclaimed=true`, `legacyStaleLeaseReclaimed=true`, concurrent finalizer duplicate while status `finalizing`, forced post-publication failure at `communication_projection`, Class Report preserved exactly once, recovery completed, idempotent replay true, publication event count 1.
- Synthetic disposable PostgreSQL only; `productionTouched=false`; no external provider contacted. Real Production account relation/session and rollout remain NOT VERIFIED.
- Vercel Preview/served SHA remains unverified due deployment rate limit. Keep #110 OPEN / UNMERGED.

### Correction to #109 asset destination

The stronger Teacher Authority redaction assertions are now confirmed in **#110**, not #111. The four Issue 58 governance/specification documents, dependency-audit workflow and audit script are in **#111**. This corrects the earlier interim assignment note. #109 remains CLOSED / DO NOT INTEGRATE separately; its original head is preserved.

### PR #111 — final state at this checkpoint

- Head `cb3a4da4c61581d2c2b9ea514adf0434803a0b70`; 1 ahead / 0 behind current main; 7 files.
- Exact-head GitHub Actions **5/5 SUCCESS**.
- Production-only `npm audit --omit=dev`: **0 advisories**; artifact #18079536490 read back.
- Vercel Preview/served SHA remains unverified due deployment rate limit. Keep #111 OPEN / UNMERGED pending owner review and deployment gate.

### Original 17-PR queue

**10 INTEGRATED + 3 DO NOT INTEGRATE (#170, #109, #228) + 4 OPEN (#108, #110, #111, #169).** #256 is auxiliary and excluded from the 17. No merge or Production operation was performed in this checkpoint.


## 2026-12-28 — current blockers on #108 and #169

### PR #108 — concurrent head supersedes previous success

- Previous head `5f6247a30f5bf7e39a70f659849cce58fb6ca461` had 5/5 GitHub checks and Vercel SUCCESS (`Deployment has completed`). This evidence is historical and does not apply to the active head.
- The branch moved concurrently to `6b5f9c40b397a1e015542f7026c2f953c9266d09`; no exact-head workflow run was listed at read-back.
- Vercel status for the new SHA is FAILURE due deployment rate limit. Do not carry forward the old 5/5 or Vercel success. Preserve the concurrent branch update; revalidate after it stabilizes.

### PR #169 — exact-head hold

- Head remains `da7564849cb3360663ef6c503fecbd3508dde52b`; 1 ahead / 0 behind, one UI file, GitHub checks 5/5 SUCCESS.
- Exact-head Vercel status is FAILURE (deployment `2DgHcCbJuk7eiSYZF6GCay5UdWps`); no Preview URL, alias or served SHA. No maintainer review recorded. Keep OPEN / UNMERGED.

### Other original open PRs unchanged

- #110: `9568d98188836502db3e4562f49d70fa6f553a88`, GitHub Actions 4/4 SUCCESS; Golden artifact #18079012441 confirms Teacher Authority role/scope redaction and stale/legacy finalizer lease recovery. Vercel/Production runtime remain unverified.
- #111: `cb3a4da4c61581d2c2b9ea514adf0434803a0b70`, GitHub Actions 5/5 SUCCESS; production-only dependency audit 0 advisories. Vercel/Preview remains unverified.
- #109 and #228 remain CLOSED / UNMERGED / DO NOT INTEGRATE, with original refs preserved.

Original 17-PR queue remains **10 INTEGRATED + 3 DO NOT INTEGRATE + 4 OPEN**. #256 remains auxiliary.


## 2026-12-28 — exact-head refresh for #108 and #111

### PR #108 — latest exact-head result

- Current head `39b69e72d5e337656a1f864bde972e0313c9990f`; compare 11 ahead / 0 behind; 10 files.
- Exact-head GitHub Actions **5/5 SUCCESS**:
  - Student Dashboard Contract #52366632280
  - Golden Runtime Witness #52366632362
  - Coordination Runtime Witness #52366632420
  - Agent Coordination Bus #52366632364
  - Dependency Audit Report #52366632305
- Exact-head Vercel status **FAILURE** due deployment rate limit. No Preview URL, alias, served SHA or authenticated runtime read-back. Keep #108 OPEN / DRAFT / UNMERGED; prior Vercel SUCCESS on superseded SHA `5f6247a` does not carry forward.

### PR #111 — latest exact-head result

- Current head `ea11f70c327288c3b0c1e4cbff85c023b18c43bd`; compare 2 ahead / 0 behind; 7 files.
- Exact-head GitHub Actions **5/5 SUCCESS**:
  - Dependency Audit Report #52366813015
  - Student Dashboard Contract #52366813040
  - Golden Runtime Witness #52366813050
  - Coordination Runtime Witness #52366813043
  - PRIME Engine Dependency Audit #52366812996
- Production-only audit artifact #18079059394 (SHA-256 `faa0c769d34ace1bfa795a7c089d64bb95e0f603dc2bb4393a11e14324da4df3`) downloaded/read back: `npm audit --omit=dev`, npm exit code 0, **0 production advisories**. The Dependency Ledger now records this exact result; historical 27-advisory result remains historical.
- Vercel exact-head status **FAILURE** due deployment rate limit; no Preview/served SHA. Keep #111 OPEN pending owner review/deployment gate.

### Remaining two original open PRs

- #110: head `9568d98188836502db3e4562f49d70fa6f553a88`, GitHub Actions 4/4 SUCCESS; Golden artifact #18079012441 read back confirms teacher role/scope, redaction pass, stale + legacy lease reclaim, concurrent exclusion, post-publication recovery and idempotent replay. Vercel/Production runtime remain unverified.
- #169: head `da7564849cb3360663ef6c503fecbd3508dde52b`, GitHub checks 5/5 SUCCESS, Vercel FAILURE, no Preview/alias/served SHA or maintainer review.

#109 and #228 remain CLOSED / UNMERGED / DO NOT INTEGRATE with original refs preserved. Original 17-PR queue: **10 INTEGRATED + 3 DO NOT INTEGRATE + 4 OPEN**. #256 remains auxiliary.


## 2026-12-28 — exact-head refresh #108/#111

### PR #108 — selective recovery verified

- Exact head `39b69e72d5e337656a1f864bde972e0313c9990f`; 11 ahead / 0 behind; 10 files; OPEN / DRAFT / UNMERGED.
- Broad umbrella DO NOT INTEGRATE. Active branch retains only Gustavo check-in account/learner relation guard and token-protected provider-health endpoint, plus minimal type export, env documentation and tests. Uncalled ValidationTask overload and manifest authorityStatus extension were removed.
- Provider health: Gemini default model aligned, 5-second abort timeout, stable sanitized error codes, unconfigured providers excluded from pool health calculation. Synthetic runtime test covers healthy/degraded/unhealthy/not_configured, timeout, sanitization and credential redaction.
- Exact-head GitHub Actions **5/5 SUCCESS**: Student Dashboard #52366632280 (provider health runtime PASS, check-in access test, TypeScript, Next build), Golden #52366632362, Coordination #52366632420, Agent Coordination #52366632364, Dependency Audit #52366632305.
- Vercel status FAILURE: daily deployment limit. No Preview/served SHA. Real Gustavo/guardian Production relation NOT VERIFIED; route correctly denies until an authorized relation exists. No relation/learner/Production write.
 
### PR #111 — exact-head validation refreshed

- Exact head `ea11f70c327288c3b0c1e4cbff85c023b18c43bd`; 2 ahead / 0 behind; 7 files; OPEN / UNMERGED.
- Exact-head workflows **5/5 SUCCESS**: #52366813015, #52366813040, #52366813050, #52366813043, #52366812996.
- Production-only npm audit artifact #18079059394; SHA-256 `faa0c769d34ace1bfa795a7c089d64bb95e0f603dc2bb4393a11e14324da4df3`; npm exit 0; **0 advisories**. The earlier 27-advisory result belongs to stale historical head only.
- Vercel status FAILURE due deployment rate limit; no Preview/served SHA.

### Current original queue

- #110: `9568d98188836502db3e4562f49d70fa6f553a88`, 4/4 SUCCESS, Golden artifact #18079012441 confirms teacher authority redaction and lease recovery; Vercel/Production runtime not verified.
- #169: `da7564849cb3360663ef6c503fecbd3508dde52b`, 5/5 GitHub check-runs SUCCESS; Vercel FAILURE, empty Preview URL, no served SHA or maintainer review.
- #109, #170, #228: CLOSED / DO NOT INTEGRATE. Original refs preserved.
- Queue remains 10 INTEGRATED + 3 DO NOT INTEGRATE + 4 OPEN (#108, #110, #111, #169). #256 is auxiliary, not part of 17.
- No merge, deployment, Production writes/migrations, learner mutation, relation creation, real retry, trigger, ingestion or change to `PIPELINE_AUTOMATION_FROZEN`.


## 2026-12-28 — PR #42 current-main recovery status

### PR #42 — explicit remaining work, separate from the original 17-PR queue

- PR #223 merged (head eae66c7d687fab5246627a730d5f6e5343561f6f, merge 26a7e0cc595273c499a9a1715d924f62688ceda4): six historical provenance documents are now on main.
- PR #227 merged (head a7806d3adf1471969112580550b5af8d877f036f, merge 652f96ae39066b12813c0813f9ec5f1e9f8b99f9): data-driven young-learner journey correction is in main.
- PR #42 itself remains closed without merge; never restore its old UI/runtime snapshot or two learner JSONs wholesale.
- **Unresolved requirement:** Portfolio = Lesson Archive + Cumulative Learning Memory. G6 currently consumes the latest VERIFIED G5 projection; this is not the cumulative Portfolio bank.
- **Unresolved requirement:** persisted Family Awareness lifecycle (VIEWED/ACKNOWLEDGED), independent of canonical learner state.
- #110 synthetic Golden witness now covers idempotent replay, same-approved-decision communication recovery, concurrent finalizer exclusion and stale/legacy lease reclaim. It does not close all 15 PR #42 Golden criteria.
- Remaining deterministic witnesses: rejected-interpretation propagation; correction/version/derived projection; late-arriving lesson chronology; stale proposal reconciliation; planned-vs-completed activity; independent Teacher/Learner/Family projections; persisted awareness lifecycle; communication/canonical-state isolation; Next verification transport and audience badge language.
- Preserve current Eduarda and Louise JSON records; no reprocessing, replacement or status promotion.
- PR #42 recovery is a separate requirement track, not part of the original 17-PR count. Do not create a new PR while the four original PRs remain unresolved.



## 2027-01-01 — EXECUTION SUPERVISOR #2 — LIVE RECONCILIATION / SELECTIVE RECOVERY

**Live main at checkpoint:** `0229da14dba9764a6bc1edd7224ef2e9b16157b6`. The 17 original PRs were individually read from GitHub: **10 MERGED** (#243, #235, #233, #232, #231, #229, #227, #223, #221, #178); **3 CLOSED / UNMERGED** (#228, #170, #109); **4 OPEN / UNMERGED** (#169, #111, #110, #108). Auxiliary PR #256 is not part of the 17.

### Verified delta work
- **#232 — ABSORBED.** Branch `recovery/pr-232-preserve-drive-source-main-2026-12-27`, head `16047570afce023f3715578dda1266812315ac78`. Its `lib/drive-reconciliation.ts` blob exactly matches current main: `528e169a22f5720ba2f833a9009476a706982d0e`. No cherry-pick/reapplication is needed.
- **#169 — selectively rebased onto current main.** Old head `f1c747ea49b55b72bd7b20759e812d2c0a389f00` preserved at `archive/pr169-pre-main-sync-2027-01-01`. New head `33b14e0f94ea6bc787a58f3168c4ffe6ae2e22a5`, parent current main, 1 ahead / 0 behind, exactly two changed files. Read-back confirms provenance-safe admin wording and negative self-test assertion. Exact-head check state at checkpoint: Coordination Runtime Witness IN_PROGRESS; Golden Runtime Witness IN_PROGRESS; Student Dashboard Contract IN_PROGRESS; Vercel Preview Comments SUCCESS. No review recorded; PR remains OPEN / UNMERGED. Do not transfer old-SHA CI.
- **#169 acceptance boundary:** wording/data-availability correction does not prove real authenticated learner runtime, current Neon state, or Production behavior. Await exact-head checks and human review.

### Branch crosswalk — current batch
- `recovery/pr-232-preserve-drive-source-main-2026-12-27`: ABSORBED (exact blob match).
- `obs/coordination-dispatch-logging-2026-12-27`: PENDING_SECURITY_REVIEW; unique route logging currently records raw exception messages. Do not integrate before safe error-code redaction and payload review.
- `fix/issue-58-dependency-audit`: DO NOT INTEGRATE as written; push-triggered workflows grant `contents: write`, run `npm audit fix`, allow `npm ci || npm install`, and auto-commit/push dependency changes.
- `arch/remove-firebase-admin`: DO NOT INTEGRATE as a whole; six commits / 493 behind main, historical Lot H/dependency work, package and lockfile differ from current main. Preserve source history.
- `docs/pr42-status-reconciliation-2026-12-23`: PENDING_SEMANTIC_CROSSWALK; dated snapshot 2026-12-23 and 141 commits behind. Compare unique requirement evidence against the current PR42 matrix before adoption.
- `feat/teacher-intelligence-eduarda-v2-candidate`: PRESERVED_NOT_INTEGRATED / LEARNER_DATA_PROTECTED. No rewrite, promotion, exposure or merge without teacher-authority and source-lineage review.
- `docs/perplexity-complaint`: PRESERVED_OUTSIDE_PRODUCT_SCOPE; do not merge complaint/support material into PRIME product runtime.
- `railway-migration`: DO NOT INTEGRATE; unapproved hosting/platform migration and administrator-level PowerShell command center, unrelated to current Vercel architecture.
- `landing-asset-audit`: PENDING_ASSET_PROVENANCE; three unreferenced `tmp/` assets require source/rights/destination validation. No deletion.
- No branches deleted. GitHub API cannot reveal uncommitted local working-tree changes.

### Next executable actions
1. Finish #169 exact-head checks and obtain human review; no bypass.
2. Continue exact-head diff/review/dependency analysis for #111, #110 and #108.
3. Finish remaining no-PR branch crosswalks, especially safe logging, PR42 requirements, asset provenance and protected learner artifacts.
4. Update counts only from live API results.

### Guardrails
`PIPELINE_AUTOMATION_FROZEN=true`. No Production/Neon/Firestore writes, migrations, learner-data writes, Drive operations, triggers, retries, ingestion, deployment or unfreeze. REC-00B unchanged; no bypass used.



## 2027-01-01 — SELECTIVE REBASE OF ISSUE 58 PRS

Current main `0229da14dba9764a6bc1edd7224ef2e9b16157b6` changed only the operations Return Point after the original Issue 58 branch base `e1293eb3ab8ae85fe259e955d67ac105876d60c7`. The three Issue 58 branches had no overlap with that main-only file delta, so each was selectively rebased without changing its patch content. Original heads were archived before ref updates.

| PR | Archived original head | New exact head | Files | Compare | Exact-head checks at checkpoint |
|---|---|---|---:|---|---|
| #111 | `ea11f70c327288c3b0c1e4cbff85c023b18c43bd` | `7581d86a94b5d4af7323846e84fe667445e48c2a` | 7 | 1 ahead / 0 behind | 5 Actions checks in progress; Vercel Preview Comments SUCCESS |
| #110 | `9568d98188836502db3e4562f49d70fa6f553a88` | `0ffc2f8945bade4f9b35d7114b810ebee0b0de29` | 26 | 1 ahead / 0 behind | 4 Actions checks in progress/queued; Vercel Preview Comments SUCCESS |
| #108 | `39b69e72d5e337656a1f864bde972e0313c9990f` | `d2ca5032fc989a4f6e202e1357a9793f6f93ae60` | 10 | 1 ahead / 0 behind | 5 Actions checks in progress; Vercel Preview Comments SUCCESS |

Archive refs:
- #111: `archive/pr111-pre-main-sync-2027-01-01`
- #110: `archive/pr110-pre-main-sync-2027-01-01`
- #108: `archive/pr108-pre-main-sync-2027-01-01`

These are rebases, not integrations. No old-SHA CI was reused. All three PRs remain OPEN / UNMERGED; no human approval or merge was recorded. Wait for every new exact-head check to complete, inspect artifacts/annotations, and obtain the required human review. No bypass.


## 2027-01-01 — PR #170 COMPLETE 22-PATH DELTA RECONCILIATION

**PR:** #170, CLOSED / UNMERGED; original head `f2aae0ba323085199f4d0c0af9b988a96aabbb4e`; source preserved at `archive/pr170-superseded-by-current-dashboard-state-2026-12-28`. Decision: **DO NOT INTEGRATE as a whole**. All 22 changed paths are now assigned a disposition and destination. This is not a claim that every old line is still needed.

| # | PR #170 path | Disposition | Destination / evidence |
|---:|---|---|---|
| 1 | `.env.example` | DO NOT ADOPT credential/config deletion | Current main retains Firebase variables for the separately preserved manual-maintenance scripts; they are not dashboard runtime dependencies. |
| 2 | `README.md` | SELECTIVE RECOVERY | The inaccurate Firestore-dashboard statements were corrected in the existing #256 branch (blob `a7dae660863541221009e5ec233c6e1881c9ab4d`, commit `2c8085602a11af7dc2f7a065bf9c7efbfbc5d0b9`). Historical seeding instructions are explicitly labeled non-runtime/reference only. |
| 3 | `app/api/admin/firestore-auth-check/route.ts` | KEEP COMPATIBILITY TOMBSTONE | Current main keeps the authenticated diagnostic endpoint at HTTP 410; do not delete the safe tombstone or re-enable Firestore. |
| 4 | `app/dashboard/admin/page.tsx` | SUPERSEDED | Current main (#178 lineage) distinguishes current/mixed/historical/unavailable and uses published vs historical report counts; PR #170's current/historical-only display is incomplete. |
| 5 | `app/dashboard/layout.tsx` | SUPERSEDED | Current main still mounts `DataAvailabilityNotice` (blob `a515886d6d6d4d42234e44ec876d0602169af938`) with the current status contract. |
| 6 | `components/dashboard/data-availability-notice.tsx` | SUPERSEDED | Current main blob `796766915b65da9b8ca0506ed8ceed58b61890cb` adds a dedicated mixed-state explanation; do not replace with the older two-state notice. |
| 7 | `docs/PRIME_PRODUCTION_OPERATIONS_RUNBOOK.md` | DO NOT INTEGRATE TRUNCATED REWRITE | PR #170 removes 489 lines and substitutes an 84-line summary. Preserve the current main runbook and its operating history; do not adopt the reduced file as a replacement. |
| 8 | `docs/access-recovery.md` | DO NOT INTEGRATE TRUNCATED REWRITE | PR #170 removes 103 lines. Keep the current main recovery content and the specialized current access/Neon/Drive runbooks; historical Firestore references are not authority to change external infrastructure. |
| 9 | `docs/audits/FIREBASE-REMOVAL-V2-VALIDATION-2026-11-10.md` | HISTORICAL EVIDENCE ONLY | Unique audit is retained on the archived PR #170 source. Its Nov 10 base/branch results are not current-main, Preview, Production or runtime proof; no need to duplicate it as an active audit. |
| 10 | `docs/vercel-gcp-wif-setup.md` | SELECTIVE RECOVERY; PRESERVE ACTIVE WIF | The Firebase-dashboard scope is now explicitly historical while the Drive/Docs OIDC→WIF path is preserved (blob `f690886cda8c768c196e3fd222dff95c1c61a4cd`, commit `7ffb5d6caf458e18ef05480494f8e5f4cb41956f`). Do not replace this file with the PR's 13-line removal note or delete WIF resources. |
| 11 | `lib/admin-dashboard.ts` | SUPERSEDED | Current main blob `a1c877a433500bbd75ea94ffc7036fc6950c71f0` has mixed-state classification, separate published/historical counts and unavailable handling. |
| 12 | `lib/firebase-admin.ts` | ABSORBED | File is absent on current main following the dashboard runtime removal in PR #230; no second deletion needed. |
| 13 | `lib/student-data-status.ts` | SUPERSEDED | Current main blob `bb499e99c1c2fb39ba2724da95225419d32a7344` includes mixed status and published-report provenance, beyond PR #170's three-state implementation. |
| 14 | `lib/student-data.ts` | PARTIALLY ABSORBED / REMAINDER SUPERSEDED | The Firebase Admin dashboard read path is already gone via #230. Current main's published-run lineage filtering and status bridge are newer; do not copy the old wholesale rewrite. |
| 15 | `package-lock.json` | DO NOT INTEGRATE | PR #170 removes Firebase Admin and Prisma CLI dependency lineage. Current main retains `firebase-admin@14.7.0` for manual maintenance and Prisma CLI `5.22.0`; the old lockfile is not a safe current-main lockfile. |
| 16 | `package.json` | DO NOT INTEGRATE | Preserve the current explicit Prisma CLI and Firebase Admin dependency used by the retained manual maintenance scripts; the dashboard runtime removal does not authorize deleting the SDK/project. |
| 17 | `scripts/canonical-dashboard-projection-self-test.mjs` | SUPERSEDED | Current main has a newer dashboard/projection contract; do not import an old test-loader change without a failing current test. |
| 18 | `scripts/golden-runtime-witness.ts` | NO FUNCTIONAL PATCH REQUIRED | The three environment cleanup deletions do not recover a missing dashboard behavior; keep the current Golden witness and validate it on its exact SHA. |
| 19 | `scripts/student-dashboard-contract-self-test.mjs` | SUPERSEDED | Current main contains a stronger contract and exact-head checks; do not replace it with the older assertions. |
| 20 | `scripts/student-data-availability-self-test.mjs` | SUPERSEDED | Current main test covers mixed data, published-report/run provenance and negative cases; PR #170's six assertions are a narrower predecessor. |
| 21 | `scripts/upsert-student-firestore.mjs` | REJECT DELETION / KEEP | Current main retains the manual writer for controlled maintenance. Not a dashboard runtime path; do not run or remove it as part of this PR recovery. |
| 22 | `scripts/upsert-students-gcloud.mjs` | REJECT DELETION / KEEP | Current main retains the manual GCloud writer for controlled maintenance. Not a dashboard runtime path; do not run or remove it as part of this PR recovery. |

**Closure:** 22/22 changed paths assigned; 1 source file removal already absorbed by #230; two documentation corrections selectively recovered in #256; UI/data/status/test deltas superseded by #178/#230 current main; truncated runbooks and obsolete package changes rejected; manual writer deletion rejected; historical audit preserved as historical. No branch, archive ref, student artifact, external Firebase resource or credential was deleted or changed. The whole #170 PR remains CLOSED / UNMERGED and is not integrated.



## 2027-01-01 — FINAL STATUS OF THE 10-OPEN-PR RECOVERY MISSION

**Live `main`:** `0229da14dba9764a6bc1edd7224ef2e9b16157b6`. All ten PRs open at mission entry now have individual dispositions. The active stock is five open; five Dependency PRs are closed/deferred without merge.

### Ten PRs — final mission disposition

| PR | Final state | Current exact head / preserved source | Evidence and disposition |
|---|---|---|---|
| #244 | CLOSED / DEFERRED — DO NOT INTEGRATE AS SUBMITTED | Original `fda9593259f98a8219abdd56e8ee56a0b3f056eb`; invalid attempt archived at `archive/pr244-invalid-rebase-attempt-2027-01-01` | Stale package-lock transplant removed current main's `runtime-witness:db-guard:self-test`; Golden Runtime failed. Original branch restored and archived. No dependency changes to main. |
| #246 | CLOSED / DEFERRED — DO NOT INTEGRATE AS SUBMITTED | Archive `archive/pr246-deferred-major-google-auth-2027-01-01` | Google Auth 10→11 major migration; dedicated auth/OAuth/Preview compatibility witness required. |
| #247 | CLOSED / DEFERRED — DO NOT INTEGRATE AS SUBMITTED | Archive `archive/pr247-deferred-major-recharts-2027-01-01` | Recharts 2→3 major migration; dedicated chart/API/visual regression required. |
| #250 | CLOSED / DEFERRED — DO NOT INTEGRATE AS SUBMITTED | Archive `archive/pr250-deferred-major-lucide-2027-01-01` | Lucide 0.x→1.x major migration; current icon imports and visual coverage require dedicated compatibility work. |
| #253 | CLOSED / DEFERRED — DO NOT INTEGRATE AS SUBMITTED | Archive `archive/pr253-deferred-major-vercel-oidc-2027-01-01` | Vercel OIDC 4→6 major auth/runtime migration; callback, Google sign-in and WIF Preview witness required. |
| #169 | OPEN / CI-VERIFIED / HUMAN REVIEW PENDING | `33b14e0f94ea6bc787a58f3168c4ffe6ae2e22a5` | 1 ahead / 0 behind; 2 files; 4/4 checks SUCCESS. Prior head archived. No human review; no linked Vercel Preview deployment. |
| #108 | OPEN / DRAFT / CI-VERIFIED / OPERATIONAL ACCEPTANCE PENDING | `d2ca5032fc989a4f6e202e1357a9793f6f93ae60` | 1 ahead / 0 behind; 10 files; 5 Actions SUCCESS plus Vercel Preview Comments SUCCESS. DRAFT intentionally retained. No actual Preview deployment, served SHA, authenticated learner/Production witness or operational closure. |
| #110 | OPEN / CI-VERIFIED / HUMAN REVIEW PENDING | `d087879ccb39488dc5d7b91b42d329439ed5572d` | 3 ahead / 0 behind; 26 files; Golden Runtime, Coordination Runtime, Student Dashboard Contract and Dependency Audit Report SUCCESS. Eight automated review threads were individually replied to and resolved against exact-head source evidence. Vercel deployment unavailable/not linked; no human approval. Codex review service setup failed on retry; no bot approval claimed. |
| #111 | OPEN / PRODUCTION AUDIT ZERO / FINAL HEAD CHECKS PENDING | `4b3f2af5847da096e2a22ab18fce96076f354553` | 3 ahead / 0 behind; 8 files. On preceding code SHA `97bcf5e4d8307e58861f744d2f9b213b3f5d42ea`, production audit zero after @grpc/grpc-js 1.14.6; on ledger-bearing SHA `5d15f89555c0cbdeef09df7442bd8b34e4792d80`, 5/5 Actions SUCCESS and artifact `18387866229`. The newest commit `4b3f2af` only appends that exact artifact record, so its own exact-head checks must complete before closure. |
| #256 | OPEN / DOCS CI-VERIFIED / HUMAN REVIEW PENDING | `29f630c605b03c531b2b754e1f6335f866e88743` | 18 ahead / 0 behind; 10 docs files; 4/4 checks SUCCESS. Six inline review findings resolved with evidence. #170 22-path map completed; README and WIF scope corrected; live Return Point/Handoff synchronized. Its next docs commit will require fresh exact-head checks. |

### Recovery work that is complete
- Original heads for #169, #108, #110, #111 and #256 were archived before selective rebase/ref updates. #244's invalid transplant was separately preserved, then active branch restored to original head.
- All active branches are based on current main and show zero behind at their recorded heads.
- #110's eight review findings were answered/resolved. Current code has: safe retry conflict 409, DB baseline before DB tests, finalizer lease expiry/reclaim, TeacherAuthority event backfill on idempotent replay, and correct Next.js redirect handling.
- #111's first candidate exposed two LOW production advisories through @grpc/grpc-js 1.14.5. The existing override/lockfile was updated to 1.14.6; exact main-based production-only audit then returned zero advisories. Full npm install still reported 7 dev-inclusive advisories (6 moderate, 1 high); this is not a zero-vulnerability full install claim.
- #170's 22/22 changed paths have explicit destinations in the Closure Ledger and Recovery Checklist. Whole old bundle is DO NOT INTEGRATE; two useful doc clarifications were recovered; #230 absorbed the Firebase runtime removal; manual Firestore/GCloud writers remain preserved.
- #256 corrected legacy README and WIF claims: Firebase Admin/Firestore no longer serve the dashboard, but Drive/Docs OIDC→WIF remains preserved.
- #232 Drive source-preservation delta was confirmed byte-identical on current main.

### Remaining release gates (not silently waived)
- No submitted human review on any of the five still-open PRs. Do not merge until human/owner review is complete. No bypass has been used.
- No Vercel Preview deployment/served SHA is linked to the five current PR commits in the Vercel connector; Vercel Preview Comments SUCCESS is not a deploy.
- #108 remains DRAFT and operational acceptance pending.
- #111's newest ledger-bearing exact SHA `4b3f2af` needs a new round of checks.
- #256's next documentation head needs a new round of checks.
- No Production runtime, live learner, Google OAuth session, Neon write, migration, or real Drive processing was executed by this recovery.

### Safety
`PIPELINE_AUTOMATION_FROZEN=true`. No Production/Neon/Firestore writes, migrations, learner-data writes, Drive operations, triggers, retries, ingestion, deployment or unfreeze. REC-00B unchanged; no bypass.



## 2027-01-01 — POST-REVIEW FINAL DELTA UPDATE

**Current main remains:** `0229da14dba9764a6bc1edd7224ef2e9b16157b6`.

### Exact-head updates superseding earlier rows above
- **#169:** latest head `2a3b688a4a1e50ef1b79ff863c0471fdd2050b6c`, 3 ahead / 0 behind, 2 files; exact-head Coordination Runtime Witness, Golden Runtime Witness, Student Dashboard Contract and Vercel Preview Comments **4/4 SUCCESS**. Latest Codex finding required an explicit `Attendance:` label; code and self-test fixed, review thread replied/resolved. No unresolved review threads. Human approval/merge pending.
- **#108:** latest head `0340f5322aacdf7f4bdd9d0d03e7ce4c6c844644`, 5 ahead / 0 behind, 10 files; exact-head Read-only Production Dependency Audit, Coordination Runtime Witness, Agent Coordination Bus, Golden Runtime Witness, Student Dashboard Contract and Vercel Preview Comments **6/6 SUCCESS** (Upsert high/critical issue job skipped by condition). New Codex findings fixed: self-perception write now requires `relationType === 'LEARNER_SELF'`, and Perplexity/Meta health returns `not_configured` until required generation model is present. Both findings answered/resolved; no unresolved threads. PR remains DRAFT pending human/operational acceptance.
- **#111:** latest head `4b3f2af5847da096e2a22ab18fce96076f354553`, 4 ahead / 0 behind, 8 files; exact-head Golden Runtime, Coordination Runtime, Student Dashboard Contract, Dependency Audit Report, PRIME Engine Dependency Audit and read-only audit **all SUCCESS**. Production-only `npm audit --omit=dev` exit code 0, zero advisories. Latest workflow run `53104606570`, artifact `18388055272`, digest `sha256:c495bdc1d959bde16abfdeebd9860345eeda8bca615f9948f0bb916e8cf355ef`. Full `npm ci` still reports 7 dev-inclusive advisories (6 moderate, 1 high); do not call the full install tree clean. Human review pending.
- **#110:** latest head remains `d087879ccb39488dc5d7b91b42d329439ed5572d`, 3 ahead / 0 behind, 26 files; Golden Runtime, Coordination Runtime, Student Dashboard Contract and Dependency Audit Report **4/4 SUCCESS**. Eight review threads answered/resolved. No human approval; automated Codex review setup reported an infrastructure error on retry. No Vercel Preview deployment/served SHA.
- **#256:** latest checked docs head `d382ba5a15963463f0530ab98476c9941384dca9`, 24 ahead / 0 behind, 10 docs files; Golden Runtime, Coordination Runtime, Student Dashboard Contract and Vercel Preview Comments **4/4 SUCCESS**. Six Codex documentation threads replied/resolved; Return Point, Handoff, Closure Ledger, Checklist, Index and Audit Register synchronized. This file is on the same live PR branch; this final delta itself will produce a new branch head and must be rechecked.
- **#244/#246/#247/#250/#253:** remain CLOSED / DEFERRED without merge, original heads preserved, no updates on main.

### Review boundary
The automated review re-ran on #169/#108 after targeted corrections; the three newly surfaced findings were fixed and the threads resolved. #110's earlier eight findings are resolved; its Codex review setup failed on retry. No human submitted approval is recorded for any of the five open PRs. The Vercel connector reports no Vercel project linked to these repository commits; Vercel Preview Comments is not proof of a deployed Preview or served SHA.

### Final mission count
10 original open PRs reconciled: **5 CLOSED / DEFERRED / NO MERGE + 5 OPEN / RECOVERED ON CURRENT MAIN-BASED BRANCHES / REVIEW PENDING**. No PR merged; no bypass used. The owner must approve/review before merge; #108 additionally remains DRAFT and requires Preview/operational acceptance.


## 2027-01-01 — OWNER-AUTHORIZED BYPASS AND MERGE READ-BACK

**Live main after two integrations:** `9214faf5102d639799ff9978b67e24b7336ba51e`.

### Explicit authorization and scope
On 2027-01-01, the repository owner explicitly authorized bypass of the REC-00B required-review gate **only for PRs #169, #111 and #256**. The repository ruleset `Protect main (REC-00B)` remains active and unchanged; its one-approval requirement was not edited or disabled. The available bypass permission was exercised only within the owner's stated three-PR scope. No bypass authorization is inferred for #108 or #110.

### Merges completed
- **PR #169 — MERGED (squash).** Source head: `2a3b688a4a1e50ef1b79ff863c0471fdd2050b6c`. Merge commit: `65a0a408b69940235f3330477bcccb3dfb4d58e6`. Exact-head Coordination Runtime Witness, Golden Runtime Witness, Student Dashboard Contract and Vercel status were SUCCESS. The attendance-label review thread was resolved before merge.
- **PR #111 — MERGED (squash).** Source head: `4b3f2af5847da096e2a22ab18fce96076f354553`. Merge commit: `9214faf5102d639799ff9978b67e24b7336ba51e`. Exact-head Student Dashboard Contract, Coordination Runtime Witness, PRIME Engine Dependency Audit, Dependency Audit Report, Golden Runtime Witness and Vercel status were SUCCESS. The production-only `npm audit --omit=dev` returned zero advisories; the full dev-inclusive install still had 7 advisories (6 moderate, 1 high), so the entire dependency tree is not described as clean.

Both merge responses returned `merged: true`; subsequent GitHub pull-request read-back showed #169 and #111 CLOSED / MERGED with the merge SHAs above. Current `main` was read back as `9214faf5102d639799ff9978b67e24b7336ba51e`.

### Remaining mission state
- **#256:** remains OPEN / UNMERGED while this appendix synchronizes the Return Point, Handoff, Closure Ledger and Recovery Checklist. Its exact-head checks and deployment state must be re-read after these documentation commits. Owner authorization for its bypass remains in scope.
- **#108:** OPEN / DRAFT; not authorized for bypass. Latest Codex review left a P1 operational-documentation finding and a P2 OpenAI configured-model validation finding unresolved. Do not merge until both are resolved, the PR is ready for review, and its exact-head checks are revalidated.
- **#110:** OPEN / UNMERGED; not authorized for bypass. Its Vercel deployment status was FAILURE at the latest read-back. Do not merge until deployment is repaired and exact-head validation is repeated.
- **#244, #246, #247, #250 and #253:** remain CLOSED / DEFERRED / NOT MERGED, with preserved branches/archives; no package changes from these PRs were integrated by this mission.

### Safety and operational boundary
`PIPELINE_AUTOMATION_FROZEN=true`. These merges did not authorize Production/Neon/Firestore writes, migrations, learner-data writes, Drive operations, ingestion, triggers, retries, deployment promotion or unfreeze. REC-00B remains active. The bypass is an owner-authorized review-gate exception for the named PRs, not a general policy change.


## 2027-01-01 — FINAL POST-MERGE READ-BACK (PR #256)

**PR #256 — MERGED (squash).** Source head: `767d322f41327075a15ee293dd78426daeeff643`. Merge commit: `76c768b901109e0e1c8edf38ae0d7ebcb511e132`. GitHub returned `merged: true`; subsequent PR read-back must remain CLOSED / MERGED. The final documentation commit carried the #169/#111 merge record, the PR #170 22-path destination reconciliation, README/WIF clarifications, and the historical Issue 58 evidence retained from merged #111.

### Final original 10-PR recovery count
- **3 MERGED:** #169 (`65a0a408b69940235f3330477bcccb3dfb4d58e6`), #111 (`9214faf5102d639799ff9978b67e24b7336ba51e`), #256 (`76c768b901109e0e1c8edf38ae0d7ebcb511e132`).
- **2 OPEN / NOT MERGED:** #108 (DRAFT; P1 operational-documentation and P2 OpenAI configured-model review findings remain unresolved; not authorized for bypass), and #110 (latest Vercel deployment status FAILURE; not authorized for bypass).
- **5 CLOSED / DEFERRED / NOT MERGED:** #244, #246, #247, #250 and #253, with the preservation/archive decisions recorded above.

The owner-approved REC-00B bypass was used only for #169, #111 and #256. The ruleset itself remains active and unchanged. On the rebased final PR #256 head, Coordination Runtime Witness, Golden Runtime Witness and Student Dashboard Contract all completed SUCCESS; the PR had zero unresolved review threads, no merge conflict, and was one commit ahead / zero behind `main` before merge. Vercel status was still pending and Vercel's authenticated connector could not inspect a deployment for this SHA because the required team scope was not authorized and no project link was found; **no Preview/served-SHA validation is claimed**. This was a documentation-only PR; Vercel was not a required REC-00B status rule.

### Final safety boundary
`PIPELINE_AUTOMATION_FROZEN=true`. No Production/Neon/Firestore writes, migrations, learner-data mutations, Drive processing, ingestion, triggers, retries, deployment promotion or unfreeze were performed or authorized by these merges. No bypass authorization extends to #108 or #110.


## 2027-01-01 — PR #108 provider-health closure correction

- Scope: /api/health/providers is a protected, read-only diagnostic endpoint. It requires the independent PRIME_HEALTH_TOKEN; missing configuration returns 503 and invalid token returns 401. No token was generated, committed, or configured by this work.
- OpenAI model correctness: the health probe now uses the same configured/default model as generation (PRIME_OPENAI_MODEL or gpt-5.6) and verifies that exact model ID is present in the authenticated /models catalog. A 2xx catalog response without the selected model is unhealthy with stable model_not_available; malformed catalogs fail closed. This avoids reporting the OpenAI provider healthy solely because the API key can list models.
- Synthetic verification: scripts/provider-health-self-test.ts now covers a matching model catalog and a 2xx catalog that omits the configured model. Run with npm run model-provider:self-test; all fetches are injected synthetic responses and do not contact external providers.
- Operational status: no provider credentials were read into logs or changed; no secret was created; no Production request, data write, deployment, or unfreeze occurred. Vercel Preview remains NOT VERIFIED for this repository/commit. This entry records code and test intent; it is not a claim of passing CI until the exact new SHA completes its workflows.


## 2027-01-01 — PR #110 merged; PR #108 re-anchored

- PR #110 was merged by squash after rebase to current main, exact-head CI 5/5 SUCCESS, 8/8 review threads resolved, clean mergeability and owner authorization. Merge commit: e55ad5128cc4caf72a0b3cc3e52b22be5b1853c5. Its preserved pre-rebase head is archive/pr110-pre-main-merge-rebase-2027-01-01.
- PR #108 was then reconstructed on top of that merge commit to preserve both PRs' Student Dashboard workflow gates and package scripts. Its original pre-PR110-rebase head is preserved at archive/pr108-pre-pr110-merge-rebase-2027-01-01. The main-branch @grpc/grpc-js 1.14.6 override is retained.
- PR #108 now includes the protected provider-health endpoint, exact OpenAI model-catalog validation, Gustavo learner-self relation guard, synthetic regression tests and operational documentation. Final exact-head CI is pending; do not carry forward checks from earlier SHAs.
- No Vercel Preview is available: the Vercel connector reports no project linked to this repository/commit. Real Production learner relation/session remains NOT VERIFIED. No Production/Neon/Firestore writes, migration, learner mutation, deployment promotion or unfreeze occurred.


## 2027-01-01 — PR #108 exact-head execution read-back (supersedes prior pending-CI note)

- Live main: `e55ad5128cc4caf72a0b3cc3e52b22be5b1853c5`. PR #108 is OPEN / READY FOR REVIEW / UNMERGED (not draft); branch `chore/issue-58-prime-engine-closure`; exact reviewed head before this documentation synchronization: `52d0268be83a629e9d7f32e6395454526e135b25`; compare: 2 commits ahead / 0 behind, 14 changed files, mergeable.
- Exact-head GitHub Actions on `52d0268be83a629e9d7f32e6395454526e135b25`: 6 checks SUCCESS (Read-only production dependency audit, audit-production-dependencies, Coordination Runtime Witness, Agent Coordination Bus, Golden Runtime Witness, Student Dashboard Contract); the conditional “Upsert high/critical dependency issues” job was SKIPPED. Do not describe this as 7/7 success.
- Exact-head Vercel status: FAILURE due to deployment rate limit (“retry in 24 hours”); no Preview URL, deployment detail, alias, or served SHA is verified. This is an infrastructure/build-quota failure, not evidence of an application test failure.
- Automated Codex review was explicitly requested for exact HEAD `52d0268be83a629e9d7f32e6395454526e135b25` in PR comment `8276689740`; its response is pending. Four earlier review threads exist; findings from superseded heads must not be silently treated as fresh-head approval.
- The current exact-head diff contains the provider-health endpoint, OpenAI configured-model catalog validation, Gustavo LEARNER_SELF-only self-perception guard, synthetic tests, and synchronized updates to this Return Point, Handoff, Closure Ledger and Recovery Checklist.
- No human APPROVED review is recorded. REC-00B remains active; no bypass was used or authorized for #108. Do not merge until the required human approval is recorded and the final exact-head checks are re-read. Owner authorization to validate/merge is not an approval event and does not itself bypass the ruleset.
- Operational acceptance remains separate: real authenticated learner/guardian session, Production relation verification, GL-003, Gustavo historical-source witness and any live provider/Meet evidence remain NOT VERIFIED. `PIPELINE_AUTOMATION_FROZEN=true`; no Production/Neon/Firestore writes, learner-data changes, migrations, Drive operations, deployment promotion, triggers, retries or unfreeze.
- This synchronization changes the PR branch head. The above CI and Vercel results apply only to `52d0268be83a629e9d7f32e6395454526e135b25`; all required checks must rerun on the new documentation commit before merge consideration.


## 2027-01-01 — CONSOLIDATED RETURN-POINT READ-THROUGH / UNRESOLVED WORK REGISTER

**Source baseline read:** `main@dc456cea4406748bc894d91d251b727fc76f2e00`. The complete Return Point was read in sequential line ranges. The supporting Audit Register, Documentation Index, Closure Ledger, active PR Recovery Checklist, `AGENTS.md` and execution/preservation policy were cross-read for precedence and latest recorded evidence. This appendix consolidates omissions and corrects stale summaries; it does not claim that the underlying engineering or operational gaps have been closed.

### Authoritative PR counts — keep scopes separate
- **10-PR mission that began with ten open PRs:** CLOSED as a mission. Five merged (#169, #111, #110, #108 and auxiliary docs #256); five closed without merge/deferred (#244, #246, #247, #250, #253). The five dependency deltas were not integrated as submitted.
- **Original 17-PR Issue 58 recovery queue:** the last recorded state before the final four merges was 10 integrated + 3 closed without merge (#170, #109, #228) + 4 open (#108, #110, #111, #169). Those four subsequently merged. Derived disposition: 14 merged + 3 closed without merge; #256 is auxiliary and outside the 17.
- **Repository-wide inventory:** the last explicit full API snapshot in the Return Point is 82 unmerged PRs = 24 open + 58 closed without merge (26 Dec 2026). This is a historical baseline, not a fresh 1 Jan repository-wide recount. The old 77-PR checklist is superseded by the 82-PR recovery checklist and must not be reported as the live denominator. Refresh the full PR API inventory before publishing a current repository-wide count or claiming all 58 closed PRs resolved.

### Confirmed remaining work — not found as completed in the Return Point
1. **Historical PR and branch recovery:** per-PR semantic reconciliation of the 58 closed-without-merge inventory is not certified complete. The 82-item checklist records destinations, but the latest mission closure only closes the ten-PR mission and the 22-path #170 map. The orphan/no-PR branch census remains incomplete; the 33 branches previously identified without a PR were not semantically compared in full. GitHub cannot reveal uncommitted local working-tree changes.
2. **PR #42 / Golden Witness:** preserve its six provenance documents and the merged #223/#227 recovery. Do not merge the historical branch wholesale. Still open: the remaining Golden Witness criteria, independent Family Journey portability, persisted Family Awareness lifecycle, separate Teacher/Learner/Family projections, cumulative Portfolio memory, rejected-interpretation propagation, correction/version/derived-projection behavior, late lesson chronology, stale proposal reconciliation, planned-versus-completed activity, Next verification transport and audience badge language. Existing Eduarda seven-lesson and Louise approved canonical records must not be reprocessed or overwritten; their remaining tracker/lessonId equivalence needs evidence.
3. **Production acceptance / Issue #112:** Gates A/B/C remain BLOCKED / NOT STARTED in the latest recorded gate review. The Preview Google login was reported successful by the owner; that is not proof of Machine execution. G6 Process click and G7 Neon Preview persistence were NOT EXECUTED. Real authenticated learner/guardian relation, real teacher session, GL-003, Gustavo historical-source witness, live provider/Meet evidence, and Production served-SHA/runtime remain NOT VERIFIED.
4. **Neon / migrations / schema:** Production ledger has 20 completed migrations; 16/20 hashes were verified in the recorded read-only check. Five migration names were absent from main; one source was recovered from a historical branch and matched its ledger checksum, while four sources remained unrecovered. Do not fabricate SQL or run migrations. Reconcile live nullable `pipeline_runs.transcriptId` versus required Prisma field, `transcripts.pipelineRunId` lineage, and the authority-table/model drift before proposing any schema action.
5. **Automation and external access:** `PIPELINE_AUTOMATION_FROZEN=true` remains. Drive/Meet automation, manual source execution, retry and ingestion are not authorized by CI or documentation. Meet organizer OAuth/refresh-token scope and the archival boundary of `moveToProcessed()` remain unresolved. The manual Firebase/GCloud writer scripts are preserved; SDK/script retirement is not complete.
6. **Documentation audit:** D1 is CLOSED only for internal navigation in its stated 112-document scope; external HTTP/authentication was not tested. D2 remains IN PROGRESS (three overlap passes, not a completed full authority matrix). D3 remains NOT STARTED. Do not call the documentation audit complete.
7. **REC lanes:** REC-01 CLOSED; REC-02 MERGED / CI_VERIFIED; REC-03 CLOSED; REC-04's bounded privacy inventory is merged, but retention policy remains POLICY_REVIEW_REQUIRED and is not approved/operational. REC-05–REC-11 must be read from the lane register and individually evidenced; no blanket closure is established here.
8. **Branch protection:** REC-00B ruleset is recorded active with one approval and owner/admin bypass. The non-admin direct-push rejection test was not performed; the verification remains partial. The explicitly scoped bypass authorization was for #169, #111 and #256 only; do not extend it by inference.
9. **Vercel / current documentation commit:** on `dc456cea4406748bc894d91d251b727fc76f2e00`, GitHub Actions Dependency Audit Report and Student Dashboard Contract completed SUCCESS (runs 53113242817 and 53113242841). Combined Vercel status is FAILURE due to deployment rate limit. No Preview/Production served SHA or Production alias is proven by this result.

### Corrections to previous summaries
- The 10-PR mission is complete, but the wider 82-PR historic inventory is not thereby complete.
- PR #42 has recovered provenance and selected implementation, not complete product/acceptance closure.
- The 58 closed-without-merge count is from the 26 Dec inventory snapshot, not a fresh current count.
- Commit `dc456cea` updated the Closure Ledger only; it did not synchronize the Return Point, Handoff and Ledger together. This branch is the corrective synchronized documentation pass. Its commits are not yet merged into main and no PR is created by this appendix.

### Next single control sequence
1. Reconcile the live repository-wide PR/branch inventory against the 82-item checklist, with one disposition per PR and one destination per unique delta; include all closed PRs and orphan branches.
2. Continue #42 requirement-to-code-to-test reconciliation, without new features or wholesale historical merges.
3. Keep Production acceptance, migration/schema reconciliation and automation activation blocked until their own gates and explicit authorizations are satisfied.
4. Re-read all affected canonical documents after this branch update; only then decide whether a documentation PR is appropriate. Do not merge this branch or alter Production as part of this read-through.

**Safety:** no Production/Neon/Firestore writes, migrations, learner-data changes, Drive operations, triggers, retries, ingestion, deployment promotion, secret/OAuth change or unfreeze was performed by this documentation pass.
