# Progresso

MeetingFrame ampliado com imageFrame e controls opcionais; variantes estáticas preservadas. Atlas original gerado com seis estados consistentes e derivado WebP mantido na story. Testes do componente8/8; build, lint focado e snapshot de API passaram. Pacote preparado privado4.6.0-voice.2; sem release pública ou merge. Evidência integrada em captura do portal será anexada ao PR. Revisão visual humana pendente.

Comparativos desktop960 e mobile390 capturados com o componente anterior de7c714c4 e o contrato preparado em a2f41bd. Harness isolado,0 erros de pagina; sem dados reais. Retrato e controles opcionais demonstrados, defaults preservados nos testes. Evidencias completas no PR; revisao humana pendente.

## Refinamento de naturalidade

Novo refinamento autorizado. Impacto direto em /conversacao-ia, estados de espera/fala/escuta, desktop1440 e mobile390. Fontes: registro de personagens e estilo1.8 do UI dc7e289c; Evelyn e Alice educator sao a dupla existente. Proxima tarefa: atlas no padrao canonico.

Atlas de Evelyn pronto em2x4 com o prefixo1.8 literal verificado por hash. O original foi preservado; novo WebP e prompt no repositorio. VoicePortrait demonstra o mesmo MeetingFrame, sem alteracao de API/pacote. Capturas nativas desktop/mobile sem perfil real. Proxima tarefa: revisar e publicar a integracao no portal de staging.

## Publicacao de producao autorizada em 01 dezembro

A usuaria pediu “sobe para produção também já” apos a revisao com todas as abas em icones e apenas o MeetingFrame. A aprovacao atual autoriza merge e publicacao destas alteracoes, preservando a restricao exclusiva para Sofia Tresse. Integracao das branches atuais em andamento; nao alterar cadastro, telefone ou regras de autenticacao de alunas. API Vertex AI necessaria sera habilitada no projeto de producao; nenhum outro provedor/politica global sera ativado. Proxima tarefa: resolver integracao, verificar gates e promover pelos workflows oficiais de staging para main, backend antes do frontend.

## Nova revisao — animacao estavel e elenco

Pedido atual: remover brilho das trocas, melhorar nitidez no computador e adicionar Priya, Kim e Ana dos materiais. Baseline funcional publicado: Teacher e3b059bd e Student74502fea; registro documental bb1aa19a. Reutilizados os tres worktrees de voz, sem novos clones. Disco baixo: builds sequenciais e pequenos; originais preservados. Identidades/vozes conferidas no registro character-media do UI. Proxima tarefa unica: preparar bases/poses e compositor de boca sobre retrato fixo. Nova revisao nao publicada; visual gate pendente.

## Verificacao da revisao de personagens (2 de dezembro)

- Compositor fixo implementado no UI; apenas a boca recebe uma mascara com borda suave.
- Densidade de pixels controla o tamanho nativo do retrato e do frame; sem espaco vazio extra acima da imagem.
- API opcional preparada em 4.6.0-voice.3; fotos/atlas existentes mantidos. Teste focado: 9 casos; build/types/API e lint dos arquivos alterados aprovados.
- Proximo: evidencias finais e PR; publicacao e aceite visual desta nova revisao ainda pendentes.

Evidencias finais em evidence/cast: antes/depois em repouso e falando, 390/1440 e desktop DPR2. Verificador nativo confirma nenhuma mudanca fora da boca em desktop/DPR2; em390, apenas1pixel da borda fracionaria do inset varia1/255 em cada canal (antialias do Chromium). Nenhuma variacao superior a1/255 fora da regiao. Script reproduzivel: node scripts/check-meeting-motion.mjs, com Storybook na6018. Fontes PNG/WebP originais e poses ja existentes preservados. Visual gate permanece pendente de revisao humana.
