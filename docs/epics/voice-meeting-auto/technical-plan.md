# technical-plan

UI library: estender MeetingFrame com slots opcionais de mídia e controles reais, preservando padrões estáticos dos materiais; adicionar retrato animado reutilizável e story. Portal mantém VAD, reprodução, permissões e ciclo da sessão. Voz ElevenLabs passa a retornar timestamps na mesma solicitação; animação aproxima visemas pelos caracteres e tempos, sem alegar precisão fonética. Saudação comum pré-gerada para evitar cobrança em cada entrada. Silero VAD executa localmente; pausa durante a professora/solicitação e retoma ao final, evitando loop de eco. WAV PCM16 mono16k até30s com validação exata no backend. Início recupera sessão ativa em staging, sem gastar uma nova cota por remontagem. Publicação oficial workflow_dispatch apenas em staging, com PRs em rascunho e revisão visual humana pendente.

## Refinamento de naturalidade

Reusar MeetingFrame existente e pacote4.6.0-voice.2. Conteudo do produto: atlas2x4 de Evelyn, saudacao curta com a voz Xb7hH8MSUJpSbSDYk0k2, prompt contextual e parametros de voz v4 suportados. Limiares VAD menores para respostas curtas. Remover h2 dinamico de status, mantendo tempo, legenda, erros e recuperacao. Testes focados e fluxo real em staging; sem merge automatico.

## Solucao de animacao e personagens

Diagnostico: as poses de Evelyn apresentam diferencas na metade superior, fora da boca:2.26 a4.50 de erro medio por canal e1.82 a4.82% de canais com diferenca>10. A troca completa torna essas alteracoes visiveis. Retratos de materiais sao512/768px; nao ampliar esses bitmaps no desktop.

Estender MeetingParticipant/MeetingPortrait no UI com movimento por regiao, base estatica, mascara suave somente sobre a boca e dimensoes nativas para limitar ampliacao considerando DPR. A renderizacao compoe as imagens sem editar bitmaps; consumidor controla tempo/visemas e carregamento. Reusar o frame e ActionMenu. Preparar imagens de fala a partir das identidades aprovadas por imagegen e salvar originais/prompts/hashes. Evitar novos desenhos de identidade e manter o estilo1.8.

Student mantem a escolha, saudacoes e assets. A troca pausa captura/reproduz a apresentacao curta/retoma a mesma sessao, sem remontagem nem nova cota. Comandos incluem characterId enumerado; backend resolve nome/voz/estilo e inclui o ID no hash de idempotencia e no resultado persistido. Historico permanece o da conversa; resultado antigo de outra voz nao deve ser repetido ao abrir com outra escolha. Novos contratos precisam do backend antes do frontend.

Validacao focada: pixel diff fora da mascara no navegador real em varias poses; escala efetiva por DPR; fluxo teclado/selecionado e troca sem start extra; autorizacao/enum/cache; streaming e fallback ja qualificados preservados. Antes/depois nativos em390/1440 e DPR2. Sem full suites locais; CI amplo assincrono.

Revisao critica: um pequeno compositor generico no UI evita nova pagina/widget; nao redesenhar MeetingFrame nem duplicar mecanismo de audio. Sem timers de troca de personagem, retratos globais substituidos ou ampliacao artificial para fingir resolucao.
