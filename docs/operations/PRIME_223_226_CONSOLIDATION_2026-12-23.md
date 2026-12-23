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
