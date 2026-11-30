# Revisão de vocabulário e flashcards — 29/11/2026

Preparação local em três branches isoladas. Nenhum deploy, upload de mídia, mudança de atribuição ou escrita de progresso foi executado.

## Inventário publicado

54 baralhos, 1.896 cards: 29 cadastros da trilha (582), 19 temáticos (1.185) e 6 extras ativos (129). Há ainda dois extras DEV de 20 itens apenas na fonte. Os níveis abaixo descrevem os cadastros da trilha; níveis de catálogo cumulativos dos extras estão no JSON, sem tratá-los como autorização pedagógica.

| Conteúdo | Baralhos | Cards | Com 20 alvos distintos |
| --- | ---: | ---: | ---: |
| A1 | 10 | 202 | 9/10 |
| A2 | 5 | 100 | 5/5 |
| B1 | 5 | 100 | 5/5 |
| B2 | 4 | 80 | 4/4 |
| C1 | 5 | 100 | 5/5 |

O único cadastro com menos de 20 é o legado A1.01, com 6. A tarefa efetivamente renderizada da A1.01 é **Use YouTube in English**, retomada na A1.02. O Countries auxiliar não seleciona esse dever. A proposta A1.01 tem 20 alvos ensinados na aula, preserva os seis IDs existentes e continua separada, sem atribuição ou publicação.

## Correções preparadas

- 533 pistas na fonte (493 correspondem a cards publicados; 40 pertencem aos dois extras DEV em rascunho). Contextos em inglês com lacuna, sem o termo-alvo, para família, relações, clima, estados, ações e conceitos abstratos.
- 536 cards publicados com proposta de alteração preservando ID e termo: 493 recebem contexto; 42 trocam o atlas legado pela imagem individual já existente na UI; o restante inclui correções de texto. O JSON registra cada antes/depois.
- 142 cards publicados sem imagem: 36 letras/números A1.02 passam a usar o símbolo correto; os outros 106 têm balão proposto. Não tratar símbolo como foto ausente.
- Frente de recuperação: imagem/símbolo/balão sem termo, IPA ou frase que entrega a resposta. Verso: termo, significado e exemplos EN/PT. Áudio continua disponível por ação explícita. Avaliações, fila e agendador preservados nesta frente.
- “I read a book.” → “Eu leio um livro.”; ticket no contexto de viagem → passagem; friend → amigo(a); ownership → posse/direito de propriedade; rótulos de diálogo coerentes. A2.06 tired usa gravação inglesa no controle de pronúncia.
- A1.04 mantém “a cook” e acrescenta **cook dinner**, ID novo, gravação existente, total 21. Nenhuma palavra foi trocada sob o ID antigo.
- 43 arquivos preparados para eventual publicação: 42 imagens nativas e um áudio reutilizado. Nenhum upload executado.

## Evidência e alcance

A fonte oficial publicada do Teacher foi confirmada por HTTP: UI **056ef06f**. Student base **e6420e23**, Teacher da correção **4c021c08**. O manifest local antigo do Teacher não foi tratado como publicação atual. O portal real usa FlashcardsV2, motivo da prévia específica desse componente.

Foram capturadas as frentes do material compilado da UI (37 conjuntos, 793 cards antes; 794 após a adição), incluindo os extras DEV produzidos em TypeScript. O conjunto Countries de 48 é auxiliar da galeria, por isso esses totais não substituem o inventário de 1.896 publicado. As folhas de contato congeladas ficam em auditoria-visual. A captura inicial de depois não inclui os últimos 23 contextos; o manifesto de correções e os testes de autoria representam a versão final.

Os 19 temáticos da fonte (1.199 itens) tiveram renderização técnica capturada. Paris tem **54 na fonte e 40 em produção**, com IDs divergentes. Os 35 caminhos ausentes derivados da fonte não foram classificados como 35 imagens quebradas em produção. A reconciliação de Paris continua necessária antes de regenerar o catálogo.

2.059 arquivos únicos referenciados no catálogo publicado completaram reprodução em Chromium, a 4× e com saída silenciada, sem falhas. A fonte compilada teve 1.167 arquivos tecnicamente reproduzidos. Isso comprova leitura/decodificação/reprodução, **não a pronúncia, sotaque ou uma escuta humana integral**. Textos e vínculos das gravações foram conferidos na fonte; a aceitação fonética humana continua pendente. O rascunho A1.01 reaproveita gravações da aula; How are you inclui a fala completa Nice to meet you too. How are you?.

A prévia portátil oferece dez amostras do componente real do portal, antes/depois, frente/verso e reprodução dos arquivos. As capturas a 390×844 e 1440×1000 usam fixtures escolares sem dados pessoais ou persistência. A matriz diferencia baseline publicado e candidato local; não é uma sessão autenticada em produção. Cobertura de rotas /licoes e /vocabulario é por composição do componente comum, sem afirmar E2E autenticado.

Os extras estão classificados por utilidade e nível recomendado no arquivo extras-para-progressao.json. Vocabulário especializado, fandom, destinos e termos menos frequentes permanecem extras; nenhuma atribuição foi ajustada. A revisão perceptual e fonética completa dos 19 conjuntos temáticos não está certificada por esta entrega.

## Validação e integração

UI: testes de autoria, mínimo, preservação histórica, mídia e rascunho A1.01; interação da sessão; TypeScript; contrato público. Student: propagação DTO/gerador, símbolos A1.02, frente recuperável e áudio explícito; TypeScript. Teacher: contrato opcional de até 170 caracteres e teste de validação. Os baselines históricos continuam comparados após restaurar **somente** os deltas editoriais documentados, com asserção do valor novo antes da restauração.

Ordem de integração: UI compartilhada → contratos Teacher → Student → homologação da carga de conteúdo/mídias → revisão humana. Publicar só o código não grava os novos contextos nas atividades existentes. Usar verificação de snapshot/antes de qualquer carga e alterar só os campos documentados. O rascunho A1.01 e a reconciliação de Paris são decisões separadas. Não integrar os SHAs antigos do chat de repetição; preservar seus handlers de sessão ao unir FlashcardsV2.

Pendências explícitas: revisão visual humana; aceitação fonética humana; revisão perceptual completa dos temáticos; teste autenticado em homologação; validação da carga de mídia/conteúdo e eventual release pelos responsáveis. CI e produção serão registradas separadamente no arquivo entrega-tecnica.json.

Visual gate review: pending human
