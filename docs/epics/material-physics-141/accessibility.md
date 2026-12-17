# A1.01, tradução e lacunas independentes

A revisão `8e012d3f` do [PR 141](https://github.com/Langyspace/langyspace-ui/pull/141) expôs no Storybook seis botões de lacuna dentro de elementos com papel de botão na página 20. A inspeção do pacote anterior do Teacher reproduziu a mesma estrutura. A revisão `bbfc8c0d` coloca o botão nativo de tradução ao lado do conteúdo da fala. O alvo cobre o texto. As lacunas mantêm o próprio alvo, com foco e comportamento nativos. A tradução tem nome acessível, `aria-expanded` e `aria-controls`. Campos editáveis continuam aceitando a resposta e a fala pode ser traduzida pelo toque fora da lacuna.

## Contrato de tipos

`CompactQuestionView.styles.d.ts` variava porque o PR alterava o literal exportado `compactDialogue` e exportava dois auxiliares para o layout responsivo. O seletor existente foi preservado. Os seletores novos ficam privados no componente que os usa, e as regras de rolagem da página continuam restritas aos painéis de diálogo. `SlidePage.styles.d.ts` variava pelo comentário JSDoc do `Conversation`, que voltou ao texto da referência. As declarações dos controles e as assinaturas públicas ficaram iguais. `pnpm run check:api` passou com 185 valores, 313 tipos e 670 declarações, sem atualizar `quality/public-api.json`.

## Evidência e estado

- Quatro stories da A1.01 passaram, incluindo a execução normal da auditoria `nested-interactive`. Os 22 testes focados passaram. A evidência de teclado cobre Tab, Enter e Espaço, além de digitação em um campo que tem tradução.
- A prévia local do Teacher foi compilada em modo de homologação. O pacote de referência `00ab8d91` e o novo `d7ed9b37` preservam o catálogo de produção `0d6e4a89`. O novo pacote passou em 24 cenários Chromium nas páginas 17, 20, 25 e 27 em seis tamanhos. O comparativo anterior tem 12 cenários equivalentes.
- As medições de posição e escala coincidiram nos 12 cenários comparáveis. Na página 20, todos os seis botões de lacuna passaram a ter zero ancestrais interativos. Toque ou clique no texto abre a tradução. O toque na lacuna revela a resposta independentemente. Na tela de 320 × 568, a última tradução rolou até `503,3 px` e o rodapé começou em `524 px`. O áudio gravado das páginas 17 e 25 emitiu `playing` para os mesmos arquivos nas duas versões. O estado pronto do vídeo foi simulado para medir a troca de painel.
- A comparação de manifestos preservou as 70 entradas, os 4.288 arquivos de mídia e todos os 4.298 arquivos fora dos bundles JavaScript e da entrada do material. O candidato aplica apenas o delta de layout e acessibilidade sobre o catálogo publicado. O guia conserva as alterações de `36d9644d` e `6bd933fc`. Nenhuma alteração veio do PR 133.

Os 21 pares novos usam a revisão anterior do mesmo pacote, com o mesmo iframe, tema e viewport. As imagens do comparativo de layout original continuam registradas no PR. [Antes](../../../.github/evidence/material-phone-panels-a11y-20261217/before-measurements.json) · [Depois](../../../.github/evidence/material-phone-panels-a11y-20261217/after-measurements.json) · [Paridade](../../../.github/evidence/material-phone-panels-a11y-20261217/catalog-parity.json).

A revisão delegada anterior permanece vinculada a `8e012d3f`. A nova interação aguarda revisão delegada dos pares desta revisão. A prévia do Teacher fica local. A integração e a publicação permanecem pendentes.
