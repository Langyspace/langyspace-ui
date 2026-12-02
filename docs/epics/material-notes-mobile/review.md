# Notes em viewports compactos

O cabeçalho compartilhado dos materiais omite a seleção de aluna até 700 px ou com toque como ponteiro principal. O botão Notes usa o painel na mesma página nessas condições. O rascunho local abre mesmo se a consulta da aula vinculada no desktop ainda estiver pendente.

O editor aceita um título opcional, preservando o título padrão para os consumidores existentes. A mensagem do portal encaminha o título e o subtítulo para o mesmo editor compartilhado. O Teacher define o destino de armazenamento e mantém rascunhos do painel móvel isolados de anotações de aula.

## Validação

Base UI `74986d254453a595cf8ecfa571e55dddc6bc2af7`. O ensaio comparou os mesmos componentes da A1.01 e da A1.02, em um bundle local focado, com o Teacher de base `f74f1e14` e o Teacher da revisão. Autenticação, agenda e armazenamento de aula são simulados. A base mostrava a seleção, a anotação vinculada e o texto “Salvo na aula”. Depois, a seleção desaparece e o mesmo painel abre o rascunho local com título e destino explícitos.

- Capturas pareadas da A1.01 em Apresentar a 320 e 390 px, da A1.02 no visualizador a 390 px e da janela do desktop.
- O seletor desaparece em 700 px e retorna em 701 px com ponteiro fino, sem recarregar a aula. Tablet de 820 px com ponteiro principal por toque mantém o rascunho mesmo enquanto a seleção de aula do desktop está pendente.
- O texto foi editado, salvo e reaberto no mesmo material. O teste confirmou zero gravações na anotação de aula a partir do painel móvel. No desktop, a edição foi salva na aula vinculada.
- Oito testes focados de audiência, Notes e mudança de viewport passaram. A declaração TypeScript e o relatório de API passaram. A alteração da API é aditiva.

## Integração

O artefato neutro coordenado do Teacher precisa incluir esta revisão da UI junto com o portal do PR Teacher #242. O bundle de teste contém apenas os materiais da amostra e serve às evidências. A revisão atual depende de aprovação visual.
