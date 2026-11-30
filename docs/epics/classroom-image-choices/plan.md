# Múltipla escolha durante a aula

Baseline `9e2d54879edc67da2d09c444ea6f5e932ed27767`. O catálogo tem 60 aulas regulares e dez materiais extras, incluindo três experimentais.

## Cobertura existente

- A1.01 tem 12 perguntas. Revisar as composições compartilhadas e preservar os dois grupos e as bandeiras oficiais.
- A1.03 e A1.09 têm seis perguntas cada. Substituir recortes e revisar as tarefas para recuperar o objetivo de fala.
- O extra de rotina de influencer tem quatro grupos de seis perguntas e 24 imagens próprias.

## Novos blocos

1. Ler o objetivo e as páginas da aula. Escolher o ponto anterior à aplicação livre, depois do primeiro modelo útil de vocabulário, fala ou gramática.
2. Escrever seis situações e continuações orais. Definir fatos na instrução quando a imagem sozinha não permite saber uma relação, data ou intenção.
3. Gerar uma imagem original por pergunta com o prompt visual Langy V1.8, conferir a cena e salvar o WebP inteiro e a proveniência.
4. Conectar ao componente existente de escolha com imagem. Preservar IDs e ordem relativa dos slides existentes.
5. Verificar cobertura do catálogo, mídia, layout desktop/celular e tentativa incorreta seguida de correção. Registrar a evidência comparável e manter a revisão humana no PR visual.

A entrega reúne o material autorado e as ilustrações no repositório de UI. A adoção via export de materiais segue o processo existente do portal Teacher.

## Entrega e validação local

- 396 perguntas adicionadas em 66 materiais. A1.01, A1.03 e A1.09 receberam 24 imagens novas no total, nas quantidades anteriores. O extra de rotina de influencer mantém seus quatro blocos de seis.
- O material usa 444 imagens individuais. Cada uma das 420 novas foi gerada com ImageGen e exportada inteira em 1200 × 800. Os arquivos de proveniência trazem o prompt exato e os hashes do original e do WebP usado.
- O teste de catálogo valida posições de resposta, quantidade, vínculo, hashes, resolução declarada e ausência de recortes nos novos blocos. As 24 ilustrações da aula de influencer foram revistas nas folhas de contato.
- A prévia do material conferiu 420 perguntas em 1440 × 900 e 390 × 844. Cada verificação decodifica a ilustração inteira, localiza as alternativas, testa uma escolha incorreta e confirma a correção. Para os blocos intermediários, avançou entre as perguntas também com o teclado.
- A evidência comparável do PR mostra A1.02, A1.03 e A1.09. O PR permanece em rascunho na etapa de revisão visual humana.
- A suíte histórica de A1.01 tem dois casos baseados em conteúdo anterior. Um procura o slide s91, ausente na baseline, e outro espera 50 minutos, enquanto os dados da baseline totalizam 63. A entrega atual preserva os minutos autorados de A1.01.
