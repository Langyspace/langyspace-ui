# Expansão visual162 — entrega local

As últimas três prioridades159 foram implementadas. As nove prioridades agora abrangem13 atividades em dez aulas na prévia local; a segunda rodada continua como proposta. Esta entrega não inclui publicação.

| Aula / página     | Dinâmica                                                                                                                                                                                                                   | Prévia                                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| A1.10 `s_mission` | Escolher bebida/comida, pedir à barista e comparar com a bandeja visível. Tea$2, coffee$3, cake$4, sandwich$5; bandeja com café+bolo=$7. Quem escolhe a mesma combinação pode confirmar; quem pede outra corrige oralmente | [Café](http://127.0.0.1:8851/?studentPortalOrigin=https%3A%2F%2Fstudent.langy.space&page=s_mission#a1-10)    |
| A2.05 `s_mission` | Oferecer ajuda com caixa, porta ou cadeira e combinar a sequência. A maçaneta é o alvo funcional da porta; unpack hoje e paint amanhã permanecem fatos nativos                                                             | [Mudança](http://127.0.0.1:8851/?studentPortalOrigin=https%3A%2F%2Fstudent.langy.space&page=s_mission#a2-05) |
| C1.09 `s_reply`   | Comparar manhã/tarde após ouvir a limitação do serviço. Separar cobertura confirmada e informação ainda necessária; propor gatilho de revisão. Gráfico100/120/140, missão anterior, duas fontes e áudio preservados        | [Terminal](http://127.0.0.1:8851/?studentPortalOrigin=https%3A%2F%2Fstudent.langy.space&page=s_reply#c1-09)  |

## Mídias e prompts

Três chamadas built-in `image_gen`, exatamente uma por arquivo, sem referências, edição ou variantes. Estilo1.8 prefixado integralmente e sem alteração, SHA256 `fb257d5a454e97e9e811d1b9f714b8e6f1c1a462058fe3962af01ec0d3d72489`. Apenas identidade e composição foram anexadas. PNGs originais copiados byte a byte; o atlas C1.09 continua intacto e `PictureImage` mostra cada metade por CSS nativo.

| Aula  | Asset salvo                                                                       | Prompt exato                         |
| ----- | --------------------------------------------------------------------------------- | ------------------------------------ |
| A1.10 | [a1-10-scene162.png](../../../stories/materials/Course/assets/a1-10-scene162.png) | [a1-10.prompt.txt](a1-10.prompt.txt) |
| A2.05 | [a2-05-scene162.png](../../../stories/materials/Course/assets/a2-05-scene162.png) | [a2-05.prompt.txt](a2-05.prompt.txt) |
| C1.09 | [c1-09-scene162.png](../../../stories/materials/Course/assets/c1-09-scene162.png) | [c1-09.prompt.txt](c1-09.prompt.txt) |

Ana/Kim são os personagens dos contextos, sem nova profissão ou biografia permanente. O grupo e o motorista do terminal são genéricos. Filas, iluminação e ônibus são ilustrações de momentos, sem contagem estatística nem prova de falta de transporte à tarde. Os horários são identificados por legendas nativas. No atlas, pernas e frente do ônibus chegam às bordas; abrigo, pessoas e área de embarque permanecem reconhecíveis.

## Componentes, autoria e revisão

`SceneExplorer` e `PictureStrip` existentes, três stories do UX Lab com dados reais. Nenhuma API pública alterada. O helper `CourseActivity` deixou de repetir abaixo da comparação os fatos da primeira opção já presentes na legenda. O ajuste também beneficia comparações A2.01/A2.10; B1.02 tem fatos vazios e mantém a mesma apresentação. Não foram alterados dados dessas aulas.

IDs/ordem de páginas, demais atividades/páginas, gravações e fontes preservados, comparados com a base `e7083897`. Os quatro preços do menu são os mesmos; dados da mensagem de Kim e o orçamento$6 continuam intactos. A cena do café é referência para fala, não um carrinho; o modelo oferece formas de confirmar ou corrigir sem impor um pedido pessoal.

Os dois casos de seleção/apoio de café e mudança passaram, assim como a regressão da comparação A2.01. O primeiro teste de C1 identificou a duplicação real de fatos, corrigida no helper. Rodadas posteriores excederam5000ms durante a lentidão local; a asserção de resposta foi mantida, com consultas mais diretas a ARIA/inert e sem ampliar o timeout. Resultado final: três casos únicos passaram e o caso da resposta C1 permaneceu com timeout de5000ms, sem uma nova falha de asserção relatada. A interação da resposta foi observada no browser. A checagem não foi marcada como aprovada; detalhes em `verification.json`.

Prévia1280×720 observada: café com bandeja/dica/modelo, mudança com ajuda progressiva, C1 com duas regiões iguais e resposta independente. Imagem da mudança manteve a geometria ao revelar ajuda; cabeçalho e alvo selecionado permaneceram livres. As fichas flutuantes podem encobrir outras partes do contexto enquanto abertas; fechar restitui a cena. C1 também conferido no tema claro, com retorno ao escuro. Sem alegação de fit universal em telas estreitas.

Evidências JPEG e resumo de browser em `outputs/scene-expansion162` do chat. `verification.json` registra os resultados de autoria e as checagens executadas. A prévia e os comandos ficaram lentos durante a execução; a checagem completa de tipos foi interrompida, sem resultado, para reduzir trabalho concorrente. Isso não equivale a um typecheck aprovado. Nenhuma rodada de testes ampla, escuta, package build, export, adoção Teacher, push, CI ou deploy foi executada.

Guideline e documento de personagens atualizados. Revisão humana da apresentação continua pendente.

Visual gate review: pending human
