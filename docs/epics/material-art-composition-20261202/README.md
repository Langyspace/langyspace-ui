# Composição das artes de 2 de dezembro

A revisão da Sofia no grupo Melhoria Material orienta as correções. A referência em produção é o leitor de [Teacher](https://teacher.langy.space/interactive-materials/manifest.json), que serviu a revisão UI `b9a3b788332db4d51e004b7d4c769e45d8067d7d`. Os hashes das imagens observadas estão registrados na evidência. A capa de C1.03 alimenta também o catálogo.

## Cenas

| Material e referência | Problema observado e correção |
| --- | --- |
| B1.02, Speaking Practice 2/6, 19h29 | Cabeça muito girada sobre o ombro. Tronco e cabeça agora compartilham a direção do caminho pelo canal. |
| B2.01, Vocabulary 1, 19h36 | A personagem olha para o aparelho, enquanto o mapa fica ao lado. O mapa agora está apoiado, com o rosto e o dedo voltados à rota e o celular menor ao lado, com a bateria baixa visível na face ativa. A rodada Speaking Practice 1/6 também passou a mostrar o mapa na direção do olhar. |
| B2.02, Speaking Practice 5/6, 19h50 | Cronograma visível para a turma e voltado para fora da linha de visão da personagem. A folha agora está aberta na mesa, com as barras legíveis pela mesma perspectiva. |
| C1.01, Speaking Practice 2/6, 3/6 e 5/6, 20h04–20h05 | A perspectiva e as feições destoavam na tomada de notas. Na análise da mensagem, teclado e tela estavam voltados para a turma e a mão terminava longe do balão. No café, o folheto ficava de frente para a câmera. As novas artes alinham o estilo da apresentação e mostram as cenas de consulta pelo lado de quem lê, com o dedo na pista. |
| C1.02, Speaking Practice 5/6, 20h12 | O envelope aparecia do lado externo da tampa. Agora ocupa a tela de um notebook apoiado e voltado à personagem. Em 6/6, o checklist tem o mesmo problema de leitura pelos personagens e passa a ficar apoiado entre os dois. |
| C1.03, capa e Speaking Practice 5/6, 20h17 | O desenho da fachada e a planta da extensão estavam de frente para a câmera. Ambos ficam apoiados, de frente para quem consulta. Na comparação do mesmo percurso, o jornal de 2/6 e a comparação entre impresso e celular de 6/6 também passaram a compartilhar a perspectiva de leitura. |
| DEV.01, Vocabulary 1 e 2, 20h35 | Os notebooks do tutorial e o livro de documentação estavam voltados à câmera. Os leitores agora veem a tela de um único notebook e a face impressa do livro apoiado. |
| DEV.04, Speaking Practice 3/6 e 6/6, 20h46–20h47 | Braços sobrepostos na inspeção. A passagem do plantão mostrava a prancheta azul ora sustentada, ora entregue. A inspeção tem um braço por ombro e um dedo junto ao aviso. Na passagem, os olhares convergem para a pendência na prancheta apoiada. |
| DEV.06, Speaking Practice 1/6, 20h53 | Mão de indicação ambígua. As mãos ficam ligadas aos respectivos braços e continuam visíveis os cinco campos anteriores e os dois atuais. O dimensionamento da superfície pertence à frente de layout. |

A auditoria comparou as sequências ilustradas das três primeiras aulas de A1, A2, B1, B2 e C1, com atenção ao mesmo uso de aparelhos, folhas e mãos. Uma folha exibida à turma foi avaliada como apresentação quando o gesto e a direção da face impressa sustentavam essa ação, como o calendário de B2.02 6/6. A1.03 Vocabulary já está na revisão de produção consultada.

## Fonte e publicação

As artes são WebPs exportados de originais do ImageGen com prompt Langy v1.8 literal, identidade e composição descritas por cena. O [registro de proveniência](image-provenance.json) contém os caminhos dos originais e os hashes. Os recortes que ainda usam atlas nos vocabulários seguem o mesmo caminho. Os flashcards de B2.01 e DEV.01 usam derivados publicados por hash. Para receber as novas cenas no Portal do Aluno, essas atividades precisam de uma atualização própria dos vínculos de mídia.

A verificação comparou 17 páginas em 1440 × 900 e 390 × 844 no leitor, usando a versão servida como Antes e a revisão local como Depois. Foram 40 pares de capturas ao incluir Vocabulary revelado e a questão de C1.01 respondida. O [registro da verificação](../../../.github/evidence/material-art-composition-20261202/verification.json) guarda os hashes dos arquivos servidos em cada página e largura. A capa distribuída para o catálogo do Teacher tinha o mesmo hash da capa anterior exibida no leitor. O teste de Classroom Choices passou com 2 testes de vínculo, dimensões, hashes e exclusividade das imagens.

O PR da UI aguarda aprovação visual da revisão exata antes do merge. A simulação de merge do arquivo compartilhado de DEV.01 com a revisão de layout `5444c52c` preservou as artes de Vocabulary e a reserva de espaço da prática oral. A exportação do Teacher deve partir da revisão integrada que reúna as frentes de materiais aceitas, inclusive as mudanças de layout e deveres que entrarem no mesmo pacote. A capa do catálogo é copiada do mesmo WebP utilizado no leitor. Na promoção para o Teacher, registrar os hashes do novo export servido e encaminhar as telas para a validação posterior da professora.
