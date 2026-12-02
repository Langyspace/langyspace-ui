# A1.01 — Name the pictures

A referência do Antes é `74986d254453a595cf8ecfa571e55dddc6bc2af7`. O Depois registra os arquivos alterados no commit que inclui esta matriz. As capturas usam a aula Standalone, o tema escuro padrão e Chromium, com viewport de 1366 × 768, 684 × 775 (painel do Codex) ou 390 × 844.

| Slide | ID | Estados capturados em cada largura |
| --- | --- | --- |
| Greetings | `s_greetings` | Inicial, dica, uma resposta, todas |
| Feelings | `s4` | Inicial, dica, uma resposta, todas |
| Countries | `s1` | Inicial, dica, uma resposta, todas |

O commit `7443c8069163e1a8df93f76825c610b4a935fe40` passou a inserir a legenda no fluxo abaixo da imagem. A altura de uma linha muda quando uma legenda entra, e o slide recentraliza seu conteúdo. Em janelas com pouca altura, o ajuste de escala do slide também recalcula o tamanho renderizado. Para isolar a causa, os dois arquivos de implementação do `VocabularyGrid` foram trocados pelos da revisão imediatamente anterior (`d8f5f14d7ed0790d96a04c67090bdd2790b4bbac`) na mesma aula Standalone. Nessa comparação as legendas eram sobrepostas e as imagens ficaram no mesmo lugar ao revelar.

Em 390 × 844 a primeira imagem de Countries subia de 269,7 px para 222,6 px ao abrir todas. O diagnóstico em 1280 × 480 também registrou a largura da primeira imagem de Countries mudar de 171,6 px para 166,4 px ao abrir a dica.

A implementação reserva o espaço real da legenda e de sua dica desde a primeira renderização. A resposta oculta fica invisível e inerte. A revisão após testar no painel retirou a rolagem interna do exercício. Em telas estreitas e de pouca altura, limita-se primeiro a altura da ilustração, preservando sua proporção, para dar espaço às legendas.

A checagem no Chromium verificou as seis imagens e o título de cada slide nas três dimensões documentadas, com as mesmas coordenadas e dimensões nos estados inicial, dica, revelação individual, todas e reset. A altura de rolagem ficou igual à altura visível da grade e a última legenda ficou inteira. A checagem adicional em 390 × 600, 320 × 568 e 1280 × 480 confirmou que a grade permanece estável e sem rolagem interna sob o ajuste de escala do slide. O reset retorna ao estado inicial documentado. O contrato público da revisão anterior segue válido.

A revisão seguinte remove o controle coletivo do vocabulário de toda a trilha. A grade compartilhada, a referência de números, o mapa e os materiais com vocabulário próprio mantêm a revelação individual. A cena de vocabulário recebe a mesma regra para os materiais que a adotarem. As dicas e os exemplos já existentes continuam vinculados à atividade. Nos três slides A1.01, as seis respostas foram abertas uma por uma, mantendo posição, tamanho e ausência de rolagem da grade.

A matriz cobre os três exercícios A1.01 nas três larguras anteriores. Em 1366 × 768 e 390 × 844, também cobre a referência de números A1.02, frutas e vegetais A1.05, hotel A1.08, mapa A1.09, Dev Interviews, Dev Study, Dev Support, Dev One-on-One, Dev Change Review, Experimental B2 e a atividade Frontend. Frontend foi montado com o exercício original dentro do slide canônico, pois a capa da aula histórica está ausente no catálogo. As demais capturas usam as rotas Standalone publicáveis.

Os oito testes focados de vocabulário e contato passaram. Os dois testes do Experimental B2 sobre a sequência de páginas e o mock de reprodução do diálogo também falham na baseline da main, com os mesmos sintomas.

A revisão atual leva o balão ancorado de Countries aos cartões com imagem. Arte, resposta e dica ocupam a mesma célula de grade, com uma faixa compacta sob a arte. Um balão longo usa a parte inferior da própria imagem. A resposta continua inteira com a geometria preservada; a legenda oculta fica inerte. Os exemplos de Hotel A1.08 e Dev Support ficam no próprio balão. Diagramas nativos, mapas e referências numéricas usam a apresentação de suas atividades.

As capturas atualizadas confirmam a posição das imagens ao revelar nos vocabulários ilustrados em desktop e celular, com a largura do painel também conferida no A1.01. No registro quadro a quadro, todas as seis fotos permaneceram presentes e com a mesma geometria em Countries (1366 × 768, 684 × 775, 390 × 844 e 390 × 600) e Hotel (390 × 844). Todas as legendas ficaram dentro de seus cartões. A contenção do texto longo sobre a imagem foi conferida em Countries nas três larguras da matriz. O contrato público voltou ao mesmo snapshot da main.

Passaram 22 testes na execução focada. O teste independente de gramática do B1.01 que espera a remoção de uma célula de resposta oculta falha da mesma forma na main; a célula continua oculta e inerte em ambas as revisões.

Greetings e Feelings passaram a usar a superfície simples de Countries. Antes da revelação, a imagem fica diretamente sobre o fundo do slide com uma faixa livre abaixo. A legenda mantém a apresentação e a posição do balão de Countries. A comparação foi atualizada nos estados inicial, dica, uma legenda e seis legendas, em 1366 × 768, 684 × 775 e 390 × 844. Nos dois slides, as seis imagens conservaram posição e tamanho sem rolagem da grade.
