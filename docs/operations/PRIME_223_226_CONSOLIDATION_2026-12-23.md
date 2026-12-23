# PRIME — Consolidação das PRs #223, #224, #225 e #226

Snapshot: 2026-12-23. Base main observada: 5a2626109c615cb6e5679024e587552345e2662a. Esta análise é de diff/arquivos; não é autorização para merge.

## Resultado objetivo

| PR | Escopo observado | Sobreposição | Disposição provisória |
|---|---|---|---|
| #223 | Recuperação #42/#46/#30/#52; corpus/documentos; CEFR; ObservationDebt; self-correction; non-lossy extraction | Sobrepõe #224, #225 e #226 | Linha principal de recuperação, mas ampla; Draft |
| #224 | Amplia campos do contrato/prompt não-lossy e self-test Teacher Intelligence | Três arquivos de #223 | Preservar delta exclusivo e consolidar; não descartar |
| #225 | CEFR formal-assessment guardrail; contrato, canonicalization, workflow e self-test G2 | Mesmo conjunto de arquivos e alterações CEFR da #223 | Subconjunto aparente de #223; confirmar igualdade de patch/commits antes de fechar |
| #226 | ObservationDebt/self-correction, workflow/package e guardrail self-test | Módulos e parte da integração já presentes em #223 | Sobreposição substancial; preservar assertions exclusivas e consolidar |

## Arquivos por linha

### #223
- `.github/workflows/student-dashboard-contract.yml`
- `lib/canonical-learning-record-contract.ts`
- `lib/canonicalization.ts`
- `scripts/canonicalization-g2-self-test.mjs`
- `lib/narrative/observation-debt.ts`
- `lib/narrative/self-correction.ts`
- `scripts/pedagogical-guardrails-self-test.mjs`
- `package.json`
- `lib/pipeline/contracts.ts`
- `lib/pipeline/prompts.ts`
- `scripts/teacher-intelligence-self-test.mjs`
- artefatos históricos de Portfolio, Gustavo, Eduarda, Louise e Cláudio.

### #224
- `.github/workflows/student-dashboard-contract.yml`
- `lib/pipeline/contracts.ts`
- `lib/pipeline/prompts.ts`
- `scripts/teacher-intelligence-self-test.mjs`

### #225
- `.github/workflows/student-dashboard-contract.yml`
- `lib/canonical-learning-record-contract.ts`
- `lib/canonicalization.ts`
- `scripts/canonicalization-g2-self-test.mjs`

### #226
- `.github/workflows/student-dashboard-contract.yml`
- `lib/narrative/observation-debt.ts`
- `lib/narrative/self-correction.ts`
- `package.json`
- `scripts/pedagogical-guardrails-self-test.mjs`

## Achados semânticos

1. **CEFR:** #223 e #225 adicionam um guardrail que exige referência a avaliação formal, autoridade pedagógica e atualização explícita de perfil para primeira atribuição/transição de nível. A #225 repete os mesmos caminhos e o mesmo bloco de implementação observado na #223. Confirmar o diff integral antes de decidir qual PR sobrevive.
2. **ObservationDebt:** #223 e #226 contêm a mesma implementação de reconciliação de oportunidade/evidência e o módulo de self-correction. O teste na #223 tem 195 linhas no patch observado; o teste na #226 tem 164 linhas. Não assumir igualdade dos testes: comparar assertions e manter a união sem duplicatas.
3. **Non-lossy extraction:** #223 e #224 tocam os mesmos três arquivos, mas #224 traz adições específicas ao contrato, prompts e assertions. A #224 deve ser comparada semanticamente com a #223, não encerrada como duplicata total.
4. **Workflow:** a #223 adiciona gates para canonical contract/G2 e narrative guardrails; #224/#225/#226 também adicionam linhas de workflow. O resultado final deve ter cada gate uma vez, com comandos existentes e executáveis.
5. **CI:** checks em PRs diferentes não equivalem à validação do commit consolidado. A branch consolidada deve rodar a suíte exata novamente.

## Plano de consolidação recomendado (sem executar ainda)

1. Usar #223 como base de recuperação, pois contém o maior conjunto de artefatos históricos e já reúne os guardrails.
2. Fazer cherry-pick lógico, não merge de branches, apenas do delta exclusivo da #224 (campos e instruções não-lossy + assertions que ainda não existam).
3. Comparar #225 com #223 por patch-id/conteúdo. Se for idêntico, documentar #225 como duplicata/subconjunto; se houver delta, portar somente o delta não presente.
4. Comparar #226 com #223 por arquivo e assertions. Manter o teste mais completo ou a união de assertions não redundantes.
5. Revisar o workflow consolidado para não duplicar gates.
6. Rodar checks no SHA final; manter Draft até a revisão.
7. Não mergear sem autorização explícita, mesmo que CI passe.

## Limites da conclusão
- Os quatro PRs permanecem não mergeados.
- Esta comparação confirma sobreposição de caminhos e de blocos de implementação, mas não certifica igualdade de todos os commits nem comportamento runtime.
- ObservationDebt continua sem prova de persistência/integracão ao shared runner.
- Nenhuma alteração em main, Production, Neon, dados de alunos ou freeze foi feita.


## 2026-12-23 — comparação de branches e blobs #223–#226 (read-only)

Comparação GitHub `main...branch` (branches divergentes; `behind_by=167` em todos os quatro snapshots):
- #223 `restore/pedagogical-guardrails-2026-12-23`: 43 commits ahead; 26 caminhos no diff da branch contra main. Head confirmado por workflows: `4d449527dcde60c202b3da8b90977a30956fb12c`.
- #224 `repair/non-lossy-pedagogical-extraction-2026-12-23`: 4 commits ahead; 4 caminhos.
- #225 `repair/cefr-transition-authority-guardrail-2026-12-23`: 6 commits ahead; 4 caminhos.
- #226 `repair/observation-debt-evidence-guardrails-2026-12-23`: 10 commits ahead; 5 caminhos.

Comparação exata de blob SHA (não apenas nome de arquivo):
- #223 e #225 têm blobs idênticos para `lib/canonical-learning-record-contract.ts`, `lib/canonicalization.ts` e `scripts/canonicalization-g2-self-test.mjs`. Isso confirma igualdade do conteúdo atual desses três arquivos, não prova que todos os commits/efeitos de #225 sejam redundantes.
- #223 e #226 têm blobs idênticos para `lib/narrative/observation-debt.ts` e `lib/narrative/self-correction.ts`. Ambos não existem em `main` no snapshot comparado.
- #223 e #224 têm blob idêntico em `scripts/teacher-intelligence-self-test.mjs`; os arquivos `lib/pipeline/contracts.ts` e `lib/pipeline/prompts.ts` têm blobs diferentes nas duas branches. Portanto, o self-test não contém delta exclusivo de #224 no head comparado; o contrato/prompt exige revisão semântica, não descarte por contagem de linhas.
- #223 e #226 diferem no self-test `scripts/pedagogical-guardrails-self-test.mjs` (195 linhas em #223 versus 164 em #226, conforme manifestos). O delta de assertions precisa ser enumerado antes de classificar #226 como superseded.
- #223 também tem integração adicional em workflow e alteração de `package.json`; verificar linha a linha para separar gate/test wiring de alteração de dependências/scripts. Não inferir equivalência total de #226 apenas porque os dois módulos de domínio coincidem.

Conclusão desta rodada: há evidência objetiva de sobreposição integral em arquivos específicos, mas não há base para fechar #224–#226 como duplicatas completas. #223 é a linha consolidada candidata; os deltas de prompts/contratos e assertions ainda precisam de adjudicação. Nenhum merge/close executado.

## Próximo lote F0
1. Enumerar por diff de conteúdo as assertions exclusivas de #226 versus #223 e a semântica das diferenças de prompt/contract #224.
2. Reconciliar os demais 58 patches autorais e 15 Dependabot individualmente contra main, sucessoras e commits exclusivos.
3. Para as 33 branches sem PR head correspondente, recuperar SHA, compare main...branch e agrupar por commits/tree/blobs equivalentes.
4. Só então atualizar a matriz de requisito para status final; não converter os 20 itens-semente em inventário completo.


## 2026-12-23 — assertions exclusivas identificadas em #223 vs #226

Leitura do self-test `scripts/pedagogical-guardrails-self-test.mjs` confirmou que a versão #223 tem três assertions de CEFR ausentes na versão #226: (1) `lesson_accumulation` não autoriza transição mesmo com assessmentReference, autorização pedagógica e update explícito; (2) `lesson_replay` sem avaliação formal deve retornar erro de formal assessment; (3) somente o caso `formal_assessment` com processo identificado, autorização pedagógica e update explícito passa. As demais seções de ObservationDebt/self-correction foram observadas em ambas; os dois módulos de domínio têm blobs idênticos. Portanto, o self-test #226 é um subconjunto do #223 no recorte verificado, e essas três assertions adicionais da #223 devem ser preservadas. Isso fecha a dúvida sobre esse delta específico, não prova persistência/shared-runner nem encerra a auditoria total.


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
