# Verificação de idiomas nas vozes dos materiais

A revisão de Recife no A1.03 mostrou a necessidade de qualificar a voz por idioma e por modelo. A ElevenLabs identifica combinações em `verified_languages`. A regra usa esses dados para selecionar a voz antes da síntese e para validar a revisão publicável.

- O [cadastro versionado](../../characters/elevenlabs-voices.json) registra a consulta da ElevenLabs por ID de voz. Atualize-o quando uma voz entrar no elenco. Os rótulos de idioma, sotaque e uso ficam disponíveis para a escolha editorial.
- O [fluxo de autoria e escuta](../../materials/audio-review.md#português-falado-nos-materiais) registra os idiomas realmente falados. O glossário detecta termos conhecidos em texto falado. A autoria declara `audioLocales` para termos novos, trechos bilíngues e alternativas que não estejam cobertas pelo glossário.
- A CI e o export publicável exigem verificação para os idiomas falados na mesma combinação de voz e modelo, com proveniência do áudio usado. O catálogo anterior à regra permanece elegível enquanto a gravação e o vínculo forem mantidos. A prévia continua disponível para qualificar candidatos.
- A troca de voz de uma personagem é tratada como uma única mudança de elenco na aula e nas práticas que reutilizam suas falas. A revisão inclui a escuta da frase completa, continuidade nos diálogos e execução no controle da aula.

O [PR de Recife](https://github.com/Langyspace/langyspace-ui/pull/125) fica sujeito à regra ao integrar a revisão com `main`. A Jessica não tem `pt-BR` verificado no cadastro consultado. A substituição da gravação de Recife segue como entrega de áudio, após seleção de voz e escuta no material.
