# PRIME — Manifesto de arquivos das 77 PRs não mergeadas

Data do snapshot: 2026-12-23. Foram consultados os endpoints de arquivos de cada PR listada abaixo. Isto confirma o manifesto de caminhos e contagens por arquivo, mas **não** equivale a leitura semântica integral de todos os patches nem comparação de commits com main.

## Cobertura de leitura

- PRs não mergeadas totais: 77.
- Manifestos de arquivos consultados: 77/77.
- PRs autorais consultadas: 62.
- PRs Dependabot consultadas: 15.
- Manifestos completos por PR (paths e adições/remoções) estão disponíveis na fonte GitHub e devem ser reconciliados no CSV de índice.
- Estado seguinte: ler patches completos, identificar commits exclusivos, comparar cada branch contra main, relacionar PRs sucessoras e deduplicar por alteração semântica.

## PRs com manifesto consultado

223, 224, 225, 226, 221, 222, 220, 219, 218, 217, 215, 214, 213, 212, 211, 210, 209, 208, 207, 205, 204, 203, 202, 201, 200, 199, 198, 197, 196, 195, 194, 193, 192, 178, 177, 176, 175, 171, 170, 169, 168, 111, 110, 109, 108, 107, 104, 100, 96, 92, 88, 77, 75, 73, 68, 67, 66, 64, 61, 60, 59, 55, 53, 52, 49, 46, 42, 40, 39, 37, 36, 35, 30, 20, 19, 18, 1

## Grupos de arquivo identificados

- Dependabot #200–#215 (exceto #206): predominantemente `package.json`, `package-lock.json` e workflows GitHub Actions. #203 e #201 alteram seis workflows; #204/#202 alteram workflow de dependências; #200 mexe em três workflows. Exigem análise de compatibilidade/segurança por conjunto, não merge em lote.
- Documentação e evidência: #221, #199, #198, #194, #175, #171, #96, #20, #40, #39.
- Portfolio, corpus e pedagogia: #223–#226, #52, #49, #46, #42, #30.
- Learning Machine, retry, runner e witnesses: #222, #193, #192, #111–#108, #104, #92, #68/#67/#66, #64, #61, #60, #59.
- Identidade, acesso e autoridade: #220, #218, #217, #37, #36, #35, #19, #18.
- Neon/Prisma/schema: #219, #193, #64, #61, #59, #18.
- Privacidade/retention: #196, #107, #100.
- Firebase/snapshots/proveniência: #197, #178, #176, #170, #169.
- Segurança/dependências: #195, #177, #168 e Dependabot.

## Limites e próximos passos

1. Manifesto de caminhos consultado para 77/77.
2. Comparação semântica integral ainda não concluída para 77/77.
3. Comparação de commits exclusivos e sucessoras ainda pendente.
4. Os 33 branches sem PR correspondente têm nomes e SHAs registrados no relatório de órfãs, mas sua relação ancestry/delta com main ainda precisa ser verificada.
5. Nenhum destino de merge/fechamento é atribuído apenas por título, estado ou lista de arquivos.

