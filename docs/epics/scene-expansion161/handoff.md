# Expansão visual161 — entrega local

Quatro aulas, sete atividades revisadas, quatro imagens novas. `CourseActivity.scene-choice` e `SceneExplorer` foram reutilizados sem mudança no código compartilhado ou na API pública. A aluna observa e fala; a professora seleciona uma pessoa/objeto e, se necessário, revela dica → modelo → esconder.

| Aula  | O que mudou                                                                                                                         | Prévia local                                                                                                                                                                                                                 |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B2.06 | Balcão de assistência com aparelho, acordo e telefone temporário. A mesma cena volta após a escuta com os dois arranjos separados   | [Missão](http://127.0.0.1:8851/?studentPortalOrigin=https%3A%2F%2Fstudent.langy.space&page=s_mission#b2-06) · [Atualização](http://127.0.0.1:8851/?studentPortalOrigin=https%3A%2F%2Fstudent.langy.space&page=s_reply#b2-06) |
| C1.04 | Duas necessidades legítimas em casa, cômodo menor e fones como alternativas. O acordo posterior inclui horários, urgência e revisão | [Missão](http://127.0.0.1:8851/?studentPortalOrigin=https%3A%2F%2Fstudent.langy.space&page=s_mission#c1-04) · [Atualização](http://127.0.0.1:8851/?studentPortalOrigin=https%3A%2F%2Fstudent.langy.space&page=s_reply#c1-04) |
| A1.08 | Recepcionista, chuveiro, luz e duas toalhas na mesma composição. Pedidos curtos, quarto204 e ajuda progressiva                      | [Missão](http://127.0.0.1:8851/?studentPortalOrigin=https%3A%2F%2Fstudent.langy.space&page=s_mission#a1-08)                                                                                                                  |
| B2.10 | Quartos junto/longe do elevador e recepcionista visível. Negociar a solução e depois confirmar a manutenção antes da mudança        | [Missão](http://127.0.0.1:8851/?studentPortalOrigin=https%3A%2F%2Fstudent.langy.space&page=s_mission#b2-10) · [Oferta](http://127.0.0.1:8851/?studentPortalOrigin=https%3A%2F%2Fstudent.langy.space&page=s_reply#b2-10)      |

## Mídia e autoria

Built-in `image_gen`, exatamente uma chamada por imagem, quatro no total, sem referências ou variantes. PNGs originais copiados byte a byte para o projeto, sem recorte nem edição semântica. O estilo1.8 foi prefixado integralmente, SHA256 `fb257d5a454e97e9e811d1b9f714b8e6f1c1a462058fe3962af01ec0d3d72489`, seguido apenas da identidade e composição. Requests exatos e hashes estão nesta pasta/manifesto.

| Aula  | Asset salvo                                                                       | Prompt completo                      |
| ----- | --------------------------------------------------------------------------------- | ------------------------------------ |
| B2.06 | [b2-06-scene161.png](../../../stories/materials/Course/assets/b2-06-scene161.png) | [b2-06.prompt.txt](b2-06.prompt.txt) |
| C1.04 | [c1-04-scene161.png](../../../stories/materials/Course/assets/c1-04-scene161.png) | [c1-04.prompt.txt](c1-04.prompt.txt) |
| A1.08 | [a1-08-scene161.png](../../../stories/materials/Course/assets/a1-08-scene161.png) | [a1-08.prompt.txt](a1-08.prompt.txt) |
| B2.10 | [b2-10-scene161.png](../../../stories/materials/Course/assets/b2-10-scene161.png) | [b2-10.prompt.txt](b2-10.prompt.txt) |

Ana/Kim conservam o visual; funções de atendente, hóspede ou convivência são simulações do caso, não novas biografias. Algumas pernas/mala chegam à borda inferior; os objetos necessários, rostos e mãos em uso permanecem visíveis. A composição A1 é um corte didático de recepção/quarto, não uma planta real do hotel.

## Evidências e limites

- Autoria: IDs/ordem preservados, só os sete alvos mudaram; fontes, outras páginas/atividades e todos os arquivos/gravações anteriores permaneceram intactos. Dados anteriores não antecipam os horários/ofertas da escuta. Mesmas áreas selecionáveis antes/depois da atualização.
- Onze casos de interação cobertos em dois arquivos: seleção, fatos persistentes, dica/modelo e reset ao mudar/fechar o alvo. Primeira execução9passaram e2antigos atingiram5000ms; os dois passaram sem concorrência, com o mesmo limite. Após compactar a copy de C1.04/B2.10, os quatro casos correspondentes passaram novamente.
- TypeScript `tsc --noEmit -p tsconfig.json` exit0. A copy posterior não alterou tipos/estrutura. Nenhuma API pública mudou.
- Browser local1280×720: sete estados de página com seleção/dica/modelo, imagem estável, base/largura da ficha constantes, crescimento para cima e título livre. O primeiro clique por locator causou auto-scroll da automação; clique direto manteve a página no lugar, sem mudança no controlador de navegação. C1.04 também foi conferida no tema claro; tema escuro restaurado.
- PNG/JPEG/JSON de evidência em `outputs/scene-expansion161` do chat; os valores consolidados estão em `verification.json`. Não há claim de encaixe universal em resoluções estreitas nem de QA de todas as áreas em todos os tamanhos.

Sete stories do UX Lab usam os mesmos dados da aula. Guideline atualizada para cenas antes/depois da escuta, com distinção de estimativa/oferta/confirmação; documento de personagens atualizado. Sem geração/escuta de áudio, build de pacote, export, adoção no Teacher, push, CI ou deploy. As próximas prioridades159 são caféA1.10, mudançaA2.05 e transporteC1.09.

Visual gate review: pending human
