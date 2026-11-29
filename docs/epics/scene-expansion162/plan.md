# Expansão visual162 — últimas três prioridades

Impacto direto, prévia local na feature branch existente. Completar prioridades7–9 da proposta159, sem gerar áudio nem alterar outras páginas. Reutilizar `SceneExplorer` e a comparação `PictureStrip` já existente; nenhuma nova API pública.

| Aula  | Alvo                       | Proposta                                                                                                                                                                          |
| ----- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A1.10 | `s_mission`                | Café com barista, quatro escolhas/preços nativos e bandeja com café+bolo. A aluna faz o pedido oralmente e confere se a bandeja corresponde; não há carrinho ou checkout simulado |
| A2.05 | `s_mission`                | Cena integrada: caixa ocupando as mãos, porta fechada, cadeira no caminho. Oferecer ajuda/agrupar ações; manter unpack hoje e paint amanhã                                        |
| C1.09 | `s_reply`, depois do áudio | Dois horários do mesmo terminal, lado a lado. Diferenciar capacidade total e cobertura. Gráfico100/120/140, missão original e duas fontes ficam preservados                       |

C1 vem depois da escuta para não revelar antes o limite de cobertura da manhã. As filas são ilustrações de momentos, não medições nem prova de ausência de transporte à tarde. Não inferir previsão ou causa por contagem visual.

## Sequência

- [x] Fonte, componentes, fatos e riscos de antecipação conferidos
- [x] Prompts com prefixo1.8 literal congelados
- [x] Gerar três assets, uma chamada por asset, e inspecionar composição
- [x] Adotar três atividades; registrar bounds/crops, preços e fatos preservados
- [x] Stories e verificações focadas; prévia local para revisão
- [x] Commit local e entrega; sem CI/deploy

Limites e resultados reais em [handoff.md](handoff.md). A comparação revelou uma duplicação antiga no helper: fatos da primeira opção apareciam tanto na legenda quanto abaixo do conjunto. A condição agora preserva apenas as legendas nas comparações; demais tipos continuam com os próprios fatos. Há teste representativo com a comparação A2.01 existente.

Visual gate review: pending human
