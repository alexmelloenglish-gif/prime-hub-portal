# PRIME — recuperação da execução Perplexity / Blind Replay v2.1

**Data do registro:** 21 de dezembro de 2026  
**Escopo:** recuperação documental dos seis produtos finais da execução Perplexity e correção da proveniência no ponto único de retomada.

## 1. Fonte e identidade da execução

A execução recuperada está arquivada na conversa como `Perplexity_Blind-Replay_Execution.pdf` (125 páginas). O texto consolidado dos produtos finais foi recuperado como `PRIME-LM-v2.1_Final-Replay-Outputs.md`.

O pacote registra:
- Máquina: `PRIME-LM-v2.1`.
- Modo: `BLIND_TRANSCRIPT_ONLY` / `REFERENCE CERTIFICATION`.
- Aluno: Gustavo Salgado Drummond de Andrade.
- Student ID e Teacher: `UNKNOWN`.
- Baseline verificada antes da Lesson 1: `NONE`.
- Fontes: transcripts `ASR_LIMITED` em 18/08, 25/08, 01/09, 08/09 e 15/09/2026.
- Decisões docentes registradas: `APPROVE EXACT PAYLOAD` nas cinco aulas.

## 2. Produtos finais recuperados

O protocolo prevê e o Markdown consolidado recuperado contém os seis produtos:

1. **Final Replay Dashboard** — participação recente em comunicação pessoal em inglês com apoio variável; evidências recentes, incertezas, prioridades e limites; não declara domínio geral, fluência, pronúncia ou CEFR.
2. **Final Replay Portfolio** — memórias candidatas e úteis longitudinalmente, com revisão docente requerida; mantém lista explícita de itens não persistidos.
3. **Final Learning Narrative** — narrativa cronológica das cinco aulas sem transformar ausência de oportunidade em regressão nem eventos isolados em domínio.
4. **Final Progress / State Model** — dimensões classificadas como RECENT, DEVELOPING, UNKNOWN ou NOT_ASSESSED, sem promoção automática a ESTABLISHED e sem mudança de CEFR.
5. **Final Next Lesson Brief** — oportunidades observáveis para testar narrativa no passado, contraste do/did, recuperação atrasada de vocabulário científico, superlativos, rotina, escrita e pronúncia com áudio.
6. **Final Audit Manifest** — fontes, baseline, decisões, controles, estágios executados e não executados, incertezas e limites de certificação.

## 3. Limites que acompanham os resultados

- O Golden Witness não foi fornecido para **este replay cego**; a comparação dentro desta execução é `NOT EXECUTED`.
- Essa condição pertence ao escopo deste replay Perplexity. Ela não apaga nem contradiz a comparação cruzada Manus/Perplexity contra Golden Witness documentada separadamente na trilha histórica do PR #42. São registros distintos e não devem ser fundidos.
- A execução não fez escrita canônica, atualização de dashboard ou Portfolio em Production, publicação, deploy, migração, execução G3/G4/G5/G6 nem cálculo de hash do payload aprovado.
- As aprovações autorizaram a continuidade do replay de referência, não mutações ou publicação em produção.
- O resultado é `REFERENCE CERTIFICATION`, não `PERSISTED RUNTIME EXECUTION`.

## 4. Correção de proveniência do PR #42

PR #42 — *Architecture: Unified Lesson & Portfolio vNext + Awareness Layer* — possui 23 commits, branch `architecture/unified-lesson-portfolio-vnext-2026-09-20`, head `520e22d836ffe719a413c0a4213efbf6f0f8bff2`, foi fechado em 25/09/2026 e não foi mergeado.

O commit `08295335f5eb810698711d17e648dc572880ebf1` altera somente `GUSTAVO-GOLDEN-WITNESS-COMPARISON-2026-09-20.md`. Não representa o PR inteiro nem todos os artefatos da branch. A branch contém trabalho arquitetural e resultados históricos reais, mas não deve ser mergeada integralmente porque também contém alterações obsoletas de UI/runtime e a própria PR foi marcada para não mergear.

## 5. Relação com a autoridade atual de main

A arquitetura histórica de setembro (PR #42) e o freeze semântico independente de 21/12 em `main` são duas etapas distintas. O freeze de 21/12 é a autoridade semântica atual; o PR #42 permanece fonte de proveniência histórica. Nenhum dos dois, isoladamente, prova que todas as telas, projeções e caminhos de código estejam conformes ou prontos em Production.

## 6. Arquivos exportados nesta recuperação

O pacote entregue na conversa contém:
- cópia preservada do PDF original Perplexity de 125 páginas;
- cópia do Markdown consolidado recuperado;
- PDF combinado dos seis produtos;
- seis PDFs individuais exportados a partir do Markdown consolidado;
- seis arquivos Markdown individuais;
- relatório de retificação e manifesto SHA-256 dos arquivos exportados.

Os seis PDFs individuais são exportações criadas nesta recuperação para facilitar consulta; não são apresentados como seis anexos binários originais independentes da Perplexity.

## 7. Fronteira operacional

Esta recuperação é documental. Nenhuma escrita em Production, alteração de learner data, migração, deploy, comunicação a famílias ou ativação de automação foi executada. `PIPELINE_AUTOMATION_FROZEN=true` permanece preservado. PR #42 não foi mergeada.

**Estado:** artefatos de referência recuperados e inventariados; implementação/runtime permanecem sujeitos às lacunas e gates já descritos no ponto único de retomada.


## 8. Arquivamento dos seis produtos em `main`

Além do registro de recuperação, o conteúdo integral foi preservado no repositório em Markdown:

- Consolidado: `docs/operations/PRIME-LM-v2.1_FINAL_REPLAY_OUTPUTS_2026-09-20.md` — commit `84983aca505eeae425fa04449ff9b67f0363fe2c`.
- Pasta de produtos: `docs/operations/prime-lm-v2.1-replay-outputs-2026-09-20/`
  - `01_Final_Replay_Dashboard.md` — `c044ddb9ebc0e404962e39f4cef7249cc36b18ba`
  - `02_Final_Replay_Portfolio.md` — `c1868e9417d1a74d2d159453112f5875424be1fb`
  - `03_Final_Learning_Narrative.md` — `ecf97cfd321598d43cd08f830502dd31500be5df`
  - `04_Final_Progress_State_Model.md` — `b231081521c4f25d1a77351958a691362bcddbc0`
  - `05_Final_Next_Lesson_Brief.md` — `d67e5463df509b73ad8d0522d900fd05878999b3`
  - `06_Final_Audit_Manifest.md` — `f8d1115cc7e9adf45cd69b56b75d910fec32f2ea`

Esses arquivos são preservações textuais recuperadas do consolidado Perplexity. A execução original PDF permanece separadamente preservada no pacote de entrega ao usuário. O arquivamento dos Markdown não altera o status `REFERENCE CERTIFICATION` nem autoriza qualquer operação de Production.
