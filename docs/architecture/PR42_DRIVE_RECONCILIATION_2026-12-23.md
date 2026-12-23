# Reconciliação PR #42 × Google Drive

**Consulta:** Google Drive, conta `alexandre@primedigitalhub.com.br`  
**Data:** 23/12/2026  
**Referência Git:** PR #42, head `520e22d836ffe719a413c0a4213efbf6f0f8bff2`  
**Conclusão:** os seis arquivos preservados do Git são cópias exatas dos seis caminhos da PR #42. Os documentos encontrados no Drive não são cópias 1:1 desses seis arquivos. São artefatos relacionados, de outra camada e, em alguns casos, de uma etapa posterior.

## Prova dos arquivos preservados no Git

Os seis arquivos abaixo foram copiados com `git show pr-42:<path>` e tiveram seus SHA-256 comparados com a origem histórica:

| Arquivo preservado | SHA-256 |
|---|---|
| `UNIFIED-LESSON-PORTFOLIO-CONTRACT-vNEXT.md` | `fa957550e521dbd008b6e244719ed04e0498ad8c4d532e5553099ffe12fb7997` |
| `HANDOFF-2026-09-20-AWARENESS-GOLDEN-WITNESS.md` | `83bb9031372b3d50d1fa93f2134c04f374e183fc40fb6d0f22ee077ca98f679c` |
| `GUSTAVO-GOLDEN-WITNESS-COMPARISON-2026-09-20.md` | `cef7e2634d647fda283e54f25d9a508d06bffaa0d5538d2f489b84f409c60c0d` |
| `EDUARDA-EXISTING-SEVEN-LESSON-VALIDATION-2026-09-21.md` | `dcb6e0a896fab7b741407f9c5f7099ce0f4542ae4f9d0577384bc388b97cbffc` |
| `GUSTAVO-LATENT-LEARNING-THREAD-RECOVERY-2026-09-21.md` | `9ef69e4a6413b54178fd68b662b3cc554d2732e68d166360ecfde3491649ad71` |
| `LOUISE-NEW-MACHINE-SOURCE-REPLAY-2026-09-21.md` | `63599699a56a1336f84ad88c6cbf7b9932935e7b645233daa5686e38cc4ce539` |

Esses hashes provam a fidelidade ao commit histórico da PR. Não provam que os arquivos correspondem aos documentos do Drive.

## Artefatos relacionados encontrados no Drive

| Caso | Documento do Drive | O que é | Comparação com o Git |
|---|---|---|---|
| Gustavo | [Síntese de Progresso — 5 aulas](https://docs.google.com/document/d/1eRVmoO2iTcm_XKjDjnGmgre7kt4AdZEavO08gP4OWuM/edit) | Resumo de progresso para família/learner | Não é a comparação Golden Witness. Declara `CEFR A1 — em progressão para A2`, enquanto o replay cego do arquivo Git separa baseline autorizado de evidência transcript-only. |
| Gustavo | [My English Progress Tracker](https://docs.google.com/document/d/1SYwOyfQT6QIW18dQfzmm25Xp2f4mqQidGJwhN0r3B1Y/edit) | Projeção learner-facing | Não é o resultado de `Latent Learning Thread`. Usa rótulos `STRONG`, `IMPROVING` e `NEEDS FOCUS` para a experiência do aluno. |
| Eduarda | [Final Teacher Validation Record](https://docs.google.com/document/d/10pXKsJo3jLT8OS5OtD4j33C-p-ApZjyurTLp_cnvAI0/edit) | Registro final de aprovação docente | Não é a validação de recuperação do machine-run. É uma decisão de autoridade posterior/operacional sobre a síntese de sete aulas. |
| Eduarda | [Final Projection](https://docs.google.com/document/d/1LoxyNEc5LP8gnnUYLHF1H5aLwWigTDaI0TAXdqyfPCc/edit) | Projeção longitudinal aprovada para portfólio | Não é o arquivo de auditoria do Git. É um produto derivado que separa `LANGUAGE_FOCUS` de `SUBJECT_THROUGH_ENGLISH`. |
| Louise | [Learning Journey](https://docs.google.com/document/d/1CcS585myYIlDaL4_jIgcKiy53ZaTCp_r3AO7choIiN0/edit) | Jornada learner-facing | Não é o replay de novas fontes. O texto traduz a evidência para narrativa de aprendizagem e não expõe o status técnico do machine-run. |
| Louise | [Teacher Review Gate vNext](https://docs.google.com/document/d/1DH4aYd_vtBNnG_JDPd_pKcpR6g302QfrG_SaHpJqbKA/edit) | Gate de autoridade docente | Relaciona-se diretamente ao replay do Git, mas registra `Teacher approval confirmed on 2026-09-21` e conclusão do gate. O arquivo Git ainda está rotulado `candidate only until teacher review`. Esse é um descompasso de estado que precisa ser reconciliado, não apagado. |

O documento `LOUISE — Canonicalization Authority Payload — READY FOR G2` foi exportado pelo Drive como texto vazio. Ele não foi usado como prova de conteúdo.

## Por que os textos não batem

Os nomes usados pela PR #42 descrevem artefatos internos de arquitetura e processamento. Os documentos do Drive usam nomes orientados ao produto e à autoridade humana. A cadeia observada é:

`fonte / machine run → síntese ou candidato → teacher review → projeção learner/family → publicação`

O Git preserva principalmente a primeira e a segunda camadas. O Drive contém documentos das camadas de síntese, revisão e projeção. Comparar os textos literalmente produziria um falso positivo de divergência.

Há também uma diferença semântica real em Louise. O Git registra a condição anterior à revisão docente. O Drive registra a decisão de aprovação. A correção necessária é um vínculo de transição com data, fonte e autoridade, não substituir silenciosamente um status pelo outro.

## O que permanece não localizado

A busca por título não localizou no Drive cópias com os nomes exatos:

- `UNIFIED-LESSON-PORTFOLIO-CONTRACT-vNEXT.md`;
- `HANDOFF-2026-09-20-AWARENESS-GOLDEN-WITNESS.md`;
- `GUSTAVO-GOLDEN-WITNESS-COMPARISON-2026-09-20.md`;
- `GUSTAVO-LATENT-LEARNING-THREAD-RECOVERY-2026-09-21.md`;
- `EDUARDA-EXISTING-SEVEN-LESSON-VALIDATION-2026-09-21.md`;
- `LOUISE-NEW-MACHINE-SOURCE-REPLAY-2026-09-21.md`.

Portanto, não há base para afirmar que o Drive contenha uma cópia canônica desses seis arquivos. Há base para afirmar que contém artefatos derivados e relacionados.

## Correção da classificação

A classificação anterior deve ser lida assim:

- os seis arquivos arquivados são fiéis à PR #42;
- eles não devem ser apresentados como “os seis documentos do Drive”;
- os documentos do Drive devem ser adicionados como evidências externas relacionadas, com seus IDs e status próprios;
- a matriz PR #42 precisa manter duas colunas separadas: `artefato histórico Git` e `artefato relacionado Drive`;
- a aprovação de Louise deve ser reconciliada com o status candidato do machine-run antes de qualquer declaração de canonicalização ou publicação.

Nenhum arquivo do Drive foi alterado. Nenhum dado foi reprocessado. Nenhuma publicação ou escrita em Production foi executada.
