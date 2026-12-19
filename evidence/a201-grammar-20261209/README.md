# Revisão de A2.01

As imagens do Antes usam a revisão `27b43c57ab367f0a55180d76b8b991fc43364a34`. As imagens do Depois foram capturadas com o código e o conteúdo desta revisão.

| Tela no Storybook               | Estado                                          | Viewports em temas claro e escuro |
| ------------------------------- | ----------------------------------------------- | --------------------------------- |
| `materials-a2-01--vocabulary-1` | Seis respostas ocultas                          | 1440 × 900 e 390 × 844            |
| `materials-a2-01--vocabulary-1` | Seis respostas reveladas                        | 1440 × 900 e 390 × 844            |
| `materials-a2-01--grammar-1`    | Tabela afirmativa                               | 1440 × 900 e 390 × 844            |
| `materials-a2-01--grammar-2`    | Comparações, perguntas e negativas. Página nova | 1440 × 900 e 390 × 844            |

No Chrome, a grade 3 × 2 manteve as dimensões dos seis cards durante a revelação, com as legendas abaixo da área das imagens. O primeiro card também abriu pelo teclado. A reprodução foi iniciada para as seis gravações esperadas. A navegação passou pela tabela afirmativa, pela página “See the difference” e pela primeira prática.

Passaram 10 testes focados de gramática, vocabulário e recortes. O teste preexistente `A201Revision.test.tsx` conta as falas de todo o material e espera seis. O conteúdo da base já traz 12, seis no diálogo e seis na atividade de lacunas.
