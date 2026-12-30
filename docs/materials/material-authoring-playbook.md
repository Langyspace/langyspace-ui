# Criar e lançar um material Langy

Roteiro consolidado em 25/11/2026, a partir da revisão de Your first day on the team e dos materiais anteriores. Usar junto da [guideline central](content-planning-guidelines.md). Este documento registra as decisões atuais; relatos de tentativas intermediárias ficam nos históricos de revisão.

## 1. Definir a situação antes das páginas

Escolher nível, duração, tema e o que a aluna precisa conseguir comunicar no final. A história precisa de fatos concretos: quem participa, o que está acontecendo, qual informação a aluna tem e o que precisa perguntar ou explicar. Conhecimento técnico fornece contexto; a avaliação é da comunicação em inglês.

Antes de fechar o roteiro, faça a [checagem de continuidade](content-planning-guidelines.md#checagem-de-continuidade) com a [ficha de personagens](../characters/characters.md#continuidade-entre-aulas). Teste a troca de identidade e confirme que um papel fictício não virou profissão. Retome a mesma linha do plano antes de gerar mídia e ao comparar a cena, a gravação, o gabarito e a prática final.

Na trilha dev, nomear o produto e o trabalho de cada pessoa antes de pedir uma apresentação. Exemplo: portal do cliente; cadastro, Login, recuperação de senha e APIs. Um nome como “Save draft” sozinho não explica a tarefa. Personagens diferentes precisam de retratos reconhecivelmente diferentes; atribuições de uma simulação não viram biografia permanente.

Na apresentação habitual, a aluna acompanha a tela compartilhada da professora. Durante a aula, ela fala, escuta, explica, pede ações e negocia. A professora opera os exemplos visuais; não planejar uma tarefa que dependa de a aluna digitar no computador compartilhado.

**Teste do jogo por chamada.** Na investigação B1 do guia, confira se a professora vê apenas o jogo. Com a pista da mochila por escrito, ensaie a leitura com apoio de pronúncia e a opção de seguir sem ler. Depois, simule a rodada só por voz, em que a aluna apenas ouve a mesma pista. Em todos os casos, ela escolhe a jogada e justifica sua hipótese em inglês? Se escolher a janela, que outra hipótese pode defender? Se a professora abre a mochila por conta própria e pergunta “Did the bottle leak?”, basta concordar. Devolva à aluna a escolha e a explicação.

**Teste de reaproveitamento.** Na investigação B1, mudar a cor da mochila permite repetir a mesma explicação para a poça. Reutilize a rodada. Para variar, imagine que a luz da sala se apagou. A aluna escolhe entre testar o abajur e olhar o corredor. Que pista muda a justificativa em inglês? Se encontrar o corredor escuro, ela pode dizer “I think the power is out because the hall is dark too”.

Campos de resposta usam `materialInputAttributes` para desativar o preenchimento automático e a correção do teclado. O `SlideDeck` mostra a posição da página com base na sequência final da aula, já com a revisão e a conversa livre. Flashcards que pedem a leitura de um número usam o próprio algarismo como pista visual, sobre o degradê do card.

Antes de aprovar o roteiro, [ensaie a conversa com duas respostas diferentes](content-planning-guidelines.md#revisar-a-conversa-com-a-tela-compartilhada), incluindo uma negativa. Confira se a professora consegue continuar a partir do que vê naquela página.

Na [entrevista em duplas](content-planning-guidelines.md#entrevista-em-duplas), confira a missão e as notas antes de criar outra atividade. Ensaie a troca após uma instrução curta. Cada aluno consegue entrevistar, fazer uma pergunta de seguimento ligada ao que ouviu e também responder como candidato, sem a professora conduzir cada turno? Se usar STAR, aponte na resposta o que aconteceu (situação), o que cabia à pessoa fazer (tarefa), o que fez (ação) e o que mudou (resultado).

Com a ajuda fechada, peça a primeira fala e confirme de quem é a voz na atividade. Ao revisar duas práticas seguidas, descreva o que muda na tarefa da aluna. Use os [exemplos de papel e progressão do A1.03](content-planning-guidelines.md#quem-fala-e-de-quem-se-fala) para conferir as instruções antes de gravar.

**Teste do [primeiro uso oral de uma palavra nova](content-planning-guidelines.md#primeiro-uso-oral-de-uma-palavra-nova).** Com o modelo oculto e sem ouvir a resposta, dá para entender o que comunicar? Na prática independente, confira também a dica e a tradução. A foto com “I’d like a ___, please” ainda pede para completar uma frase. Se a aluna pedir ajuda, retome a situação em que ela pediu café sem ditar a frase.

## 2. Escrever um plano que dê para imaginar

Planejar página por página, com o texto exato e a interação, antes de gerar mídia. Usar este formato curto:

| Campo          | Exemplo de uma tarefa oral                                                                                     |
| -------------- | -------------------------------------------------------------------------------------------------------------- |
| Título         | Get access to the project                                                                                      |
| Subtítulo      | You’ve joined the team, but the repository is private. Ask your teammate (your teacher) for access             |
| Visual         | Monitor claro com cadeado, Access denied, customer-portal e e-mail de trabalho                                 |
| Professora     | Can you open the customer-portal repository?                                                                   |
| Aluna          | Explain the error and ask for access using your work email                                                     |
| Papel          | A aluna é a nova integrante e pede acesso ao colega. A professora faz o papel do colega.                       |
| Progressão     | A aluna identifica a mensagem de erro e depois explica o bloqueio ao colega sem ler uma fala pronta.           |
| Dica           | I can’t open… / Could you give…?                                                                               |
| Segundo clique | I can’t open the customer-portal repository — could you give dev@example.com access?                           |
| Ação           | Uma lâmpada no rodapé da coluna: dica → exemplo completo → orientação inicial                                  |
| Composição     | Monitor à esquerda; conversa no topo da coluna direita; ajuda fora dos balões, centralizada no final da coluna |

Para cada página, declarar também o componente/variação, os arquivos de imagem/áudio necessários e o tempo previsto. Em pergunta factual, indicar de onde vem a resposta. Em conversa pessoal, registrar a intenção esperada, sem inventar uma resposta correta para a aluna.

Cada bloco de perguntas tem no mínimo três perguntas pertinentes. Na compreensão, usar `QuestionList`: rótulo Questions com estrela, lista numerada com borda e respostas em frases completas. Leitura, diálogo e listening usam uma lâmpada à direita de cada pergunta com dica. No vídeo, use esse espaço para um botão quando o segundo da resposta estiver verificado. O botão toca a partir desse ponto no próprio player e abre **Video** se a atividade usar abas. Dica e resposta alternam na mesma área, abaixo do enunciado. Abrir uma delas recolhe o apoio que estiver aberto na lista. Não usar balões de participantes para perguntas factuais. Conversas pessoais mantêm seus balões e pelo menos três trocas, com apoio opcional. Um comando isolado não vira um bloco de perguntas por conveniência.

Revisões pessoais e réplicas orais também usam Teacher/You com ajuda progressiva no primeiro clique. Listas ficam para compreender ou analisar uma fonte. Planejar o avanço de cada conversa para não repetir apenas nome, país e sentimentos. Preservar exercícios visuais e lacunas úteis quando mudar o renderer; manter seletores junto à ficha que alteram.

Quando a aula anterior atribuiu um dever, reserve o segundo slide para a [revisão desse dever](content-planning-guidelines.md#revisão-do-dever-na-aula-seguinte), logo após a capa. Em seguida entram o vocabulário contextual, a conversa guiada, a prática apoiada e a aplicação mais livre. Encerre com a conversa livre sobre o tema e o dever de casa. Não impor a mesma quantidade de páginas ou cada tipo de exercício a todas as aulas. Gramática e prática avaliada ficam em páginas diferentes; tabelas entram depois de haver contexto.

## 3. Escolher o componente existente

A UI Library revisada tem prioridade sobre cópias antigas e protótipos do Claude. Procurar o dono canônico antes de desenhar outra interface. Variações semânticas entram como props; a aula fornece conteúdo, estado e ações. Não criar CSS, moldura, player ou balão exclusivo por material.

| Necessidade                                      | Dono e composição atuais                                                                                                                                                             |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Título, instrução e conteúdo com a mesma largura | `SlidePage`; uma coluna para um conteúdo, composição pareada para visual + conversa, grade maior apenas quando o conteúdo exigir                                                     |
| Uma cena                                         | `SlidePage.width={{ mediaAspectRatio: largura / altura }}` + `SceneExplorer imageSizing="presentation"`; imagem inteira e cabeçalho com os mesmos limites                            |
| Vocabulário de um mesmo ambiente                 | `SceneExplorer presentation="vocabulary"` com pontos descobríveis ou rótulos visíveis na cena. Exemplo e áudio no balão ancorado.                                                    |
| Balões                                           | `LearningDialogue` / `MaterialLearningDialogue` com intervalo curto entre balões, largura natural e estados de áudio, tradução e lacunas.                                            |
| Conversa ao lado de imagem, monitor ou board     | `SlidePage columnAlignment="stretch"` + `LearningDialogue.footerAction`; balões no topo, lâmpada fora deles e centralizada no rodapé da coluna                                       |
| Áudio recebido + resposta oral                   | `VoiceMessageExercise layout="side-by-side"` quando áudio e **Questions** precisarem ficar visíveis juntos, inclusive em telas estreitas                                             |
| Computador                                       | `ExercisePanel variant="monitor"`; aplicação clara no fundo escuro, proporção legível e conteúdo sem cortes. `screenTextAlign` alinha o conteúdo interno sem mover a barra da janela |
| Board                                            | `TaskBoard` dentro do laptop com dois ou três status lado a lado em telas estreitas, títulos curtos e avatar circular do responsável.                                                |
| Chamada guiada                                   | `InterviewSimulation` / `MeetingFrame` + `AudioSequenceControls`; legenda do participante e intenção silenciosa da aluna dentro do frame                                             |
| Apresentação de uma tela                         | `MeetingFrame.sharedContent` e `sharedContentLabel`; apresentador identificado, aplicação legível e retratos na coluna lateral                                                       |
| Dever e revisão na aula seguinte                 | `LessonHomeworkClosing` apresenta a galeria do portal ou a missão de imersão. A revisão usa a chave da aula anterior e `mode="review"`.                                              |

Nos exercícios de vocabulário, use a cor de destaque do tema na tradução em português e a cor de texto do cartão no termo em inglês. Nas legendas translúcidas claras, o `VocabularyGrid` usa o rosa escuro da paleta para manter o contraste.

Quando o material precisar alternar referência e prática em telas estreitas, o seletor de abas fica centralizado acima do painel ativo. O rótulo **Questions** usa o tom de destaque do tema Langy.

As props acima foram conferidas na fonte atual. Antes da adoção em outro produto, confirmar que a versão consumida contém o contrato e seguir o fluxo do repositório. A existência de uma prop nesta branch não comprova publicação de pacote ou Hosting.

## 4. Manter a conversa simples e apoiada

Escolher o título pela dinâmica e pelo objetivo em [exercise-title-patterns.md](exercise-title-patterns.md), usando as expressões de `stories/materials/shared/exerciseHeadings.json`. O mesmo tipo de tarefa repete a mesma instrução, para que a professora e a aluna reconheçam o formato. Na guided conversation padrão, ambas interpretam os personagens, praticam entre si, trocam os papéis e depois respondem às perguntas: Practise the conversation. O áudio é apoio opcional, não a tarefa principal. Lacunas com respostas do modelo = Complete the conversation; áudio recebido com compreensão = Listen and answer; vídeo com perguntas = Watch and answer. Personagens e assunto entram no subtítulo. Não confundir uso do mesmo componente com a mesma tarefa: apresentar alguém, dar direções e adivinhar uma identidade mantêm ações próprias. Não mudar transcrições nem o nome original de vídeos para adequar um cabeçalho.

- O título diz a ação e o contexto; o subtítulo explica a dinâmica em uma instrução. Não repetir “Team call / First team call”, “Now you”, papéis já visíveis ou “Listen, then reply aloud” abaixo do conteúdo.
- A professora recebe sua pergunta completa. A aluna vê uma intenção curta; uma lâmpada revela dica e, no segundo clique, uma frase completa de exemplo. A etapa substitui o texto anterior. Com várias respostas, concluir dica/modelo de uma antes de seguir à próxima; ao repetir ou trocar a fala, reiniciar o apoio.
- Em colunas pareadas, manter os balões no topo e a lâmpada centralizada no fim da coluna. Em reuniões, a lâmpada fica ao lado de Next, com o mesmo ícone preenchido e fundo cinza dos controles. Não colocar o controle dentro do balão.
- Manter simultaneamente a fala do participante e a intenção da aluna, em posições distintas dentro da reunião. O texto não deve aumentar a imagem nem aparecer como uma conversa destacada abaixo dela.
- A resposta da aluna é ao vivo, sem gravação dela, temporizador obrigatório ou avanço automático. O áudio seguinte não pode fingir saber qual foi a resposta livre anterior.
- Modelos de diálogo e conversação guiada completos têm pelo menos seis falas significativas. Prática pessoal completa tem pelo menos três pares pertinentes. Não inflar uma apresentação ou uma tarefa aberta para cumprir uma contagem de diálogo.
- Perguntas de compreensão usam lista numerada/revelação factual, não uma segunda conversa de balões. Modelo, compreensão e transferência não competem na mesma tela quando isso deixa a tarefa confusa.
- Nome e foto usam a identidade canônica. Professora: usar `useMaterialTeacher()` diretamente; o contexto já resolve primeiro nome/foto ou `Teacher`, sem cortar nomes nem repetir fallbacks na aula. `identified` permite apresentar somente um nome real. Aluna: primeiro nome/foto válidos vindos do produto; na ausência de ambos, You. Não presumir aula, pessoa ou foto por um nome no roteiro.
- Textos autorados em balões não terminam com ponto final; manter pontuação interna e interrogações. Preservar separadamente o texto exato da gravação. Não remover pontuação em tempo de renderização.

## 5. Usar imagens que expliquem a tarefa

Antes de aprovar cada cena, [confira mãos, apoios e orientação dos objetos](content-planning-guidelines.md#o-que-cada-personagem-consegue-ver-e-fazer) no arquivo original e no slide. Quem olha um mapa ou aponta uma rota precisa conseguir ver o que está indicando.

Para [identificar quem faz a ação na cena](content-planning-guidelines.md#quem-faz-a-ação-na-cena), confira no celular se só uma pessoa faz o gesto. Mantenha nomes, roupas, posições e opções. Troque a ação entre duas pessoas e verifique se a resposta muda.

No vocabulário de objetos e lugares, ilustrar primeiro a palavra, não a frase de exemplo. O alvo deve ser reconhecível sem ler a legenda. Não adicionar uma personagem pensando, olhando a hora ou segurando outro objeto quando isso transformar “grill”, “pool” ou “bike” numa ação ambígua. Pessoas entram quando a relação ou a ação for o alvo real. Preservar o prompt canônico literal; mudar apenas o brief de assunto/composição.

Priorizar uma cena contextual a ícones abstratos quando as palavras pertencerem a um mesmo ambiente. Um POV de mesa pode reunir tarefa, acesso, bloqueio, prazo, atualização e feedback; o exemplo explica o conceito de trabalho, sem transformar “laptop” em sinônimo de “blocker”. Cada ponto deve ter uma evidência reconhecível, não uma posição arbitrária.

Simplificar preservando o suporte necessário: moldura de computador, fatos consultáveis, pergunta inicial e dica quando forem úteis. Tirar rótulos repetidos e metadados não significa remover tudo que permite entender a tarefa. Um erro pode usar uma única imagem de cadeado e texto curto. Um feedback recebido pode usar só o áudio e uma resposta oral, sem repetir o protótipo da página anterior.

Planning sem apresentação de trabalho é uma reunião de pessoas; não mostrar uma tela compartilhada sem função. Na review, mostrar trabalhos concretos dos colegas e depois dar a apresentação à aluna. Nome do apresentador na barra; legendas em uma área livre dentro da janela, sem cobrir campos/ações. Manter retratos inteiros e centralizados, com o badge de nome original; conferir que janelas maiores não mostram só os olhos.

Usar o [prompt canônico de imagem](prompts/langy-illustration-v1.8.txt) integralmente, sem reescrever ou “melhorar” cabelo/rosto. Acrescentar apenas identidade factual e composição necessária. Guardar prompt exato, origem, hash, original e asset utilizado. A ilustração fornece a cena; textos e controles funcionais pertencem à UI. Objetos isolados de vocabulário usam transparência; cenas contextuais têm ambiente ou fundo apropriado. Preservar proporções, rostos, anatomia e alvos importantes, evitando cortes e pontos em regiões íntimas.

**Geração interrompida.** Consulte primeiro o histórico da ferramenta e os arquivos salvos. Enquanto o resultado for incerto, não repita o pedido. Use o aviso exato para distinguir saldo insuficiente, limite de requisições, excesso de gerações simultâneas e indisponibilidade do serviço. Nas cenas de aula, compare o original com o plano. Nos flashcards, confira também a assinatura da imagem na mesma execução.

**Teste de retomada.** Simule cinco cenas sem gerar imagens. Preserve as três primeiras, já conferidas. Houve uma interrupção no quarto pedido e a quinta cena ainda não foi solicitada. Se recuperar a quarta imagem, confira o personagem e o prompt exato. Se ambos corresponderem ao plano, falta apenas a quinta. Se houver divergência, separe a imagem para revisão. Se a ferramenta confirmar que a quarta não foi gerada, faltam a quarta e a quinta.

## 6. Preparar os deveres junto com a aula

Uma missão de imersão pode ser compartilhada entre o material principal e as trilhas específicas quando cada aluna faz apenas uma das aulas. Escolha a missão pela qualidade da prática de inglês e pelo que a aluna pode trazer à próxima aula. A missão pode ser independente do tema da aula.

Para o dever de imersão, mostre a missão que a aluna vai experimentar durante a semana. Para o dever do portal, use a galeria de três celulares com duas práticas ligadas ao conteúdo e uma orientação de áudio à professora. A galeria usa os mesmos componentes do Student e da simulação. O título informa que a aula acabou e o subtítulo orienta a prática. Experimentais mantêm seu encerramento de matrícula.

- **Flashcards:** pelo menos 20 palavras ou expressões distintas e úteis; tradução, exemplo natural e mídia correspondente. Quando houver áudio de frente/verso, a frente toca a palavra e o verso o exemplo, não o mesmo arquivo de palavra nos dois lados. Não aumentar a quantidade com plurais, flexões ou exemplos quase iguais. A introdução de vocabulário da aula mantém seu mínimo próprio de 6 itens.
- **Reuso:** procurar primeiro conjuntos temáticos de TI, países, frutas, roupas e outros já existentes. Reutilizar apenas quando significado, nível, imagem e áudio corresponderem. Não vincular um deck B2 como substituto de uma prática B1 removendo a trava de nível.
- **Shadowing:** frases úteis para a situação, tradução e personagem com nome, retrato e sotaque real da gravação. Preservar a distribuição 70% americano / 30% outros sotaques do curso regular, por atividade; extras podem reutilizar gravações válidas sem forçar uma porcentagem artificial em cada aula.
- **Quiz, quando pertinente:** praticar a gramática ensinada, variar lacunas/julgamentos/escolhas e narrar os enunciados relevantes. [Teste as duas opções do quiz](content-planning-guidelines.md#feedback-de-gramática-com-duas-opções) com e sem som. No acerto, ligue a pista à regra. No erro, explique o que a escolha mudaria. No A1, traduza a pista e use um contraste curto. Confira o exemplo também nos quizzes livres da mesma regra e nas duas larguras de tela. Não oferecer a resposta pronta no enunciado nem fazer todas as questões com a mesma mecânica.
- **Vocabulário no Portal.** [Teste a pista antes da resposta](content-planning-guidelines.md#escuta-e-escolha-de-vocabulário-no-portal). Quando o formato permitir nomear de ouvido, teste a repetição antes de revelar a palavra. No quiz comum, confira se as opções estão visíveis desde o início. O clique não avalia a fala. Na escolha de adjetivos, mude um único fato e verifique se o gabarito se inverte com as mesmas opções.
- **Áudio à professora:** pedir uma produção útil sobre o tema; orientar duração e começos de fala. A tela de WhatsApp é uma orientação, não um envio ou uma terceira atividade salva no portal.

Para deveres do portal, planejar os IDs e os destinos antes da entrega. Escrever `homeworkCopy` com três tarefas curtas em português; o encerramento usa uma única ação Copy homework, com dois links resolvidos desses IDs e a orientação de áudio para a teacher. Uma prévia funcionando localmente não significa atividade cadastrada. O [plano de ampliação dos conjuntos antigos](../epics/dev-first-day95/homework/expansion-plan20.md) registra separadamente o que ainda falta cumprir no mínimo de 20.

## 7. Reutilizar e conferir a mídia certa

Nos quizzes com áudio, [teste a passagem de uma questão para a seguinte](content-planning-guidelines.md#narração-ao-avançar-no-quiz) pelo botão **Próxima**. Inclua A1.10 Q2 e A1.12 Q5 com rede lenta e falha transitória. Confira o que se ouve antes e depois da escolha, a reprodução manual e o cancelamento de falas atrasadas. Registre a escuta e os eventos separadamente.

Quando uma arte mudar, [confira onde a cena e seus recortes são usados](content-planning-guidelines.md#a-mesma-imagem-em-várias-aulas). Compare a imagem no slide, nos flashcards vinculados e nos recortes vizinhos antes de aprovar a troca.

Nas falas curtas, [compare a gravação, o primeiro clique e a repetição](content-planning-guidelines.md#palavras-curtas-no-primeiro-clique) antes de decidir entre corrigir o player e substituir a gravação.

Ao mudar o player, use a [verificação de interrupção de rede durante a fala](content-planning-guidelines.md#interrupção-de-rede-durante-a-fala) no diálogo e em outro consumidor do mesmo fluxo. Confira também um primeiro clique e uma repetição em rede normal. Na prévia, percorra a entrada relatada no Teacher e registre separadamente a escuta quando a aula for compartilhada. No iframe, troque de slide durante a reprodução e durante a retomada em rede interrompida. Registre quando a faixa anterior para, o silêncio antes do próximo acionamento, o fim da gravação seguinte e os eventos que chegaram ao Teacher.

Congelar texto exibido, texto exato de áudio, personagem e ID antes de gerar. Procurar reuso por texto, provider, voz e arquivo válido. Preservar gravações boas; não regenerar para ajustar pontuação, layout ou quantidade de páginas. Nova geração registra parâmetros reais e proveniência; montagens registram suas fontes, sem request-id fictício.

Quando houver português falado, marque a palavra ou frase conforme a [regra de idiomas de voz](audio-review.md#português-falado-nos-materiais). Defina a voz e o modelo a partir das verificações de idioma da ElevenLabs e confirme a frase inteira por escuta antes de reaproveitar a gravação.

No clique do vocabulário, tocar palavra e exemplo com espaço natural. Manter um único playback por atividade, destaque na fala certa, interrupção ao sair e erro útil. Para um defeito repetido de pronúncia, comparar o arquivo servido e o binding com a fonte; investigar o trecho antes de gerar a mesma sequência outra vez. Hash comprova identidade, não qualidade perceptiva; não declarar pronúncia ou recorte perfeitos sem a revisão correspondente.

Cada áudio novo, substituído ou vinculado a outro conteúdo passa pela [triagem de áudio](audio-review.md) antes do export publicável. Escutar o arquivo e o uso real na aula, registrar a revisão humana vinculada ao hash e repetir a triagem se o áudio ou o vínculo mudar.

## 8. Revisar localmente e lançar uma entrega coerente

Em atividades com áudio ou vídeo, [alterne entre a mídia e as perguntas](content-planning-guidelines.md#posição-das-abas-de-mídia-e-perguntas) em um celular alto e outro baixo. Confira se o dedo pode voltar ao mesmo botão sem procurar o seletor de novo. Nos [diálogos com perguntas ou lacunas](content-planning-guidelines.md#diálogos-com-perguntas-ou-lacunas-no-celular), revele as respostas e abra as traduções. Confira o tamanho das letras e o acesso à última fala. Quando houver lacunas dentro da fala, use a mesma revisão para testar foco, toque e ações independentes da tradução e da resposta.

Teste a abertura do material [a partir da aula agendada e do catálogo](content-planning-guidelines.md#teste-do-percurso-da-professora). Registre onde ele abriu, se a sessão foi mantida e como a professora voltou à aula. Ao corrigir um problema repetível, [atualize a regra e seu teste](content-planning-guidelines.md#como-manter-este-guia) na mesma entrega.

Durante a revisão página por página, aplicar o feedback e manter um resumo atual do resultado, separado do histórico de tentativas. [Atualizar o status no relato original](content-planning-guidelines.md#como-registrar-o-resultado-da-revisão) ao confirmar a publicação e novamente quando a pessoa testar a alteração em aula. Se o relato reúne vários pontos, conferir cada um antes de avançar o status. Não repetir build, export, publicação ou auditoria de todo o catálogo a cada comentário.

Antes de lançar, verificar o escopo alterado: instrução compreensível, fonte da resposta disponível, conteúdo suficiente para o nível, estados de dica/modelo abertos, imagem inteira, nomes/retratos corretos, áudio certo e ausência de scroll excedente. Corrigir o conteúdo/composição antes de reduzir a fonte. Usar testes focados que cubram o risco e reaproveitar evidências válidas; a dona do produto faz a revisão visual. Falhas concretas ficam registradas, sem enfraquecer a verificação para obter um resultado verde.

Para cadastrar exercícios, usar a API oficial, preservar IDs e progressos e confirmar o payload salvo e as mídias exatas. Considerar normalizações documentadas do backend no payload esperado; diante de uma escrita incerta, reconciliar por leitura antes de repetir. Só habilitar o link do ambiente confirmado. Staging não habilita produção.

Para o material, seguir o export/adoção e o coordenador de publicação do repositório. [Compare o pacote final com o catálogo em uso](content-planning-guidelines.md#a-mesma-imagem-em-várias-aulas) por identificador e conteúdo dos arquivos. Liste as alterações esperadas e confira as demais antes de publicar. Uma entrega consolidada evita publicar versões intermediárias. Separar os estados:

| Estado               | Evidência necessária                                                                                            |
| -------------------- | --------------------------------------------------------------------------------------------------------------- |
| Planejado            | Páginas, textos, interação, componentes e mídia especificados                                                   |
| Prévia local         | Fonte renderizada e revisão do escopo alterado                                                                  |
| Exercício no Student | ID, payload e mídia confirmados no ambiente correto                                                             |
| Material em staging  | Export/adoção e recibo real da publicação                                                                       |
| Produção             | Todos os PRs do lote incorporados à `main` dos respectivos repositórios e versão confirmada no ambiente público |

Antes de dar a publicação por concluída, conferir os merges da fonte e das adoções envolvidas. A próxima compilação do catálogo deve partir da fonte integrada à `main`.

Entregar um resumo curto com o que mudou, o link correto, verificações relevantes e pendências reais. Nunca confundir proposta, mídia pronta, preview, cadastro de atividade e material publicado.
