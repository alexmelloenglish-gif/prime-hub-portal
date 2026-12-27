# PRIME Data Retention and Controlled Deletion Policy v1

**Status:** proposta implementável para revisão  
**Escopo:** snapshots, transcripts, evidências, sinais, insights, reports, áudio e eventos operacionais do PRIME Digital Hub.

## Objetivo

Reduzir exposição desnecessária de dados pessoais e pedagógicos, preservando a autoridade histórica necessária para auditoria e continuidade da aprendizagem. Nenhum dado histórico deve ser apagado, anonimizado ou reescrito automaticamente sem uma decisão registrada e uma referência de origem.

## Classificação e retenção padrão

| Classe | Exemplos | Retenção padrão | Regra |
|---|---|---:|---|
| Identidade e autorização | e-mail, relação conta→learner, eventos de vínculo | Enquanto a relação estiver ativa + 12 meses | Excluir ou anonimizar após encerramento, salvo obrigação/decisão documentada |
| Fonte de aula | transcript, sourceFileId, provenance, hash | 24 meses após a última decisão pedagógica relacionada | Manter o mínimo necessário para reproduzir a decisão |
| Evidência pedagógica | Evidence Candidate, Signal, Insight, review decision | Vida da relação educacional + 24 meses | Não apagar evidência aceita sem preservar decisão de retenção |
| Projeção do aluno | dashboard, portfolio projection, class report | Vida da relação educacional + 24 meses | Excluir/anonimizar somente por processo controlado |
| Áudio | submission de voz e metadados | 90 dias após review ou rejeição | Storage privado, TTL e exclusão verificável |
| Eventos técnicos | PipelineRun, PipelineEvent, logs de execução | 180 dias | Remover payloads sensíveis antes de estender retenção |
| Backups e snapshots de desenvolvimento | JSONs, fixtures e exports | Não permitido por padrão | Manter apenas itens aprovados, anonimizados ou necessários para teste |

Os prazos são defaults de produto e não substituem orientação jurídica, contratual ou regulatória. Permanecem propostas e dependem de aprovação do proprietário.

## Mapa de classes — proposta para revisão

Este mapa separa **proposta** de **política aprovada**. Nenhuma retenção, exclusão, anonimização ou TTL decorre deste documento antes de revisão de privacidade/jurídica e decisão explícita do proprietário. Owners abaixo são papéis propostos a confirmar, não designações confirmadas.

| Classe | Finalidade | Owner proposto (a confirmar) | Base / retenção proposta | Dependências | Risco principal |
|---|---|---|---|---|---|
| Identidade e autorização | Vincular conta a aluno/responsável e controlar acesso | Proprietário PRIME | Base a confirmar juridicamente; relação ativa + 12 meses | Contas Google/NextAuth, relação conta→learner | Exposição de e-mails e vínculos; acesso indevido entre alunos |
| Fonte de aula | Reproduzir a decisão pedagógica a partir da origem | Professor responsável / Proprietário PRIME | Base a confirmar juridicamente; 24 meses após a última decisão relacionada | Drive/Meet, transcript, proveniência e hash | Transcript com dados pessoais fora do repositório; perda de proveniência |
| Evidência pedagógica | Sustentar sinais, insights e decisões de ensino revisadas | Professor responsável | Base a confirmar juridicamente; vida da relação + 24 meses | Teacher Authority, revisão humana | Promoção indevida de evidência não validada a memória persistente |
| Projeção do aluno | Dashboard, portfólio e relatórios exibidos ao aluno/responsável | Proprietário PRIME | Base a confirmar juridicamente; vida da relação + 24 meses | Snapshots versionados, `PortfolioProjection.sourceRunId` | Snapshot histórico apresentado como corrente; vazamento entre alunos |
| Áudio | Revisão de submissões de voz | Professor responsável | Base a confirmar juridicamente; 90 dias após review/rejeição | Storage privado de áudio | Retenção excessiva de voz de menores |
| Eventos técnicos | Operação, auditoria e diagnóstico do pipeline | Proprietário PRIME / operação | Base a confirmar juridicamente; 180 dias | `PipelineRun`, `PipelineEvent`, logs | Payloads sensíveis em logs de execução |
| Backups e snapshots de desenvolvimento | Teste e recuperação controlada | Proprietário PRIME | Não permitido por padrão; só itens aprovados/anonimizados | Repositório Git, fixtures e exports | Dado real de aluno versionado como fixture |

## Regras de exclusão

1. **Sem exclusão automática de histórico pedagógico.** A aplicação deve exigir uma solicitação identificada, escopo explícito, motivo e revisão administrativa.
2. **Sem alteração de presença ou relatório para “limpar” dados.** Correção exige evidência de origem e registro de reconciliação.
3. **Áudio deve ser excluído primeiro.** A retenção de áudio não deve ser usada como substituto para retenção de evidência textual já revisada.
4. **Anonimização é preferível à remoção quando a evidência histórica ainda for necessária.** O vínculo entre identidade e registro deve ser removido de forma irreversível, preservando somente o que for justificável.
5. **Snapshots versionados são tratados como dados de produção.** Não adicionar novos exports reais ao repositório sem aprovação explícita e classificação no inventário.
6. **Toda execução de exclusão precisa produzir um recibo.** O recibo deve registrar operador, escopo, contagem, horário, resultado e referência da solicitação, sem conter conteúdo pessoal desnecessário.

## Fluxo controlado

```text
solicitação identificada
→ classificação do escopo
→ revisão administrativa
→ dry-run com contagens
→ confirmação explícita
→ execução idempotente
→ recibo sem PII
→ verificação de ausência
```

## Inventário atual: escopo e limitações

O comando `npm run privacy:inventory` é um **inventário limitado**, não um scanner abrangente de PII/DLP. Ele:
- recebe somente arquivos retornados por `git ls-files` no checkout atual;
- classifica caminhos por padrões conhecidos;
- procura somente dois padrões no conteúdo: strings semelhantes a e-mails e URLs de Google Docs;
- emite contagens e categorias, sem imprimir caminhos ou valores encontrados.

Não inspeciona semanticamente transcripts, áudio, imagens, PDFs, payloads do banco, storage remoto, arquivos não rastreados, histórico Git ou conteúdo externo. Arquivos binários/ilegíveis podem ser ignorados na leitura UTF-8. Não valida se um padrão encontrado representa dado pessoal real. Um resultado negativo significa apenas que os dois padrões implementados não foram encontrados nos arquivos legíveis dentro do escopo rastreado.

Detecção abrangente exige controles adicionais de allowlist/policy, inspeção dos sistemas de armazenamento e testes específicos; não é fornecida por este inventário.

## Fora do escopo desta versão

- Apagar snapshots existentes automaticamente.
- Reescrever dados históricos de estudantes.
- Executar migrations em produção.
- Decidir prazos legais finais.
- Migrar imediatamente todo o áudio para um provedor externo.

## Critério de aceite

- Inventário limitado roda localmente e no CI.
- O escopo real e suas limitações são explícitos e testados.
- Qualquer exclusão futura exige dry-run, confirmação e recibo.
- O owner do produto aprova os prazos definitivos antes de qualquer política operacional.
