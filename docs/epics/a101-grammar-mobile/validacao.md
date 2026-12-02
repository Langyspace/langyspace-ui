# A1.01 · Use am, is and are

Impacto visual direto. O ajuste está no cabeçalho e nas células da coluna de forma verbal do `GrammarTable`.

A página de slide permite quebrar palavras em qualquer letra. A tabela herdava essa regra e calculava a largura mínima da coluna de forma verbal considerando que uma letra por linha bastava. A coluna agora considera palavras inteiras no cálculo e continua permitindo quebra entre palavras para formas mais longas.

As capturas usam a aula A1.01 no Standalone, página `s_be169`, com as notas fechadas. O antes corresponde a `74986d254453a595cf8ecfa571e55dddc6bc2af7` e o depois a `58da88c914abf3f42885a6fb22f2161f8612234e`.

| Viewport | Tema   | Resultado                                                                              |
| -------- | ------ | -------------------------------------------------------------------------------------- |
| 320×640  | Escuro | Cabeçalho e verbos inteiros, exemplos e nota legíveis, sem corte ou rolagem horizontal |
| 390×844  | Escuro | Cabeçalho e verbos inteiros, exemplos e nota legíveis, sem corte ou rolagem horizontal |
| 1366×768 | Escuro | Capturas idênticas e sem rolagem horizontal                                            |
| 320×640  | Claro  | Cabeçalho e verbos inteiros, exemplos e nota legíveis, sem corte ou rolagem horizontal |

O teste de regressão em Chromium, no arquivo `test/browser/styled-only.browser.tsx`, falhou com a regra original e passou com a correção. A story `Materials/A1.01 › Present Be` abre diretamente o slide para revisão.
