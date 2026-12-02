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
