# technical-plan

UI library: estender MeetingFrame com slots opcionais de mídia e controles reais, preservando padrões estáticos dos materiais; adicionar retrato animado reutilizável e story. Portal mantém VAD, reprodução, permissões e ciclo da sessão. Voz ElevenLabs passa a retornar timestamps na mesma solicitação; animação aproxima visemas pelos caracteres e tempos, sem alegar precisão fonética. Saudação comum pré-gerada para evitar cobrança em cada entrada. Silero VAD executa localmente; pausa durante a professora/solicitação e retoma ao final, evitando loop de eco. WAV PCM16 mono16k até30s com validação exata no backend. Início recupera sessão ativa em staging, sem gastar uma nova cota por remontagem. Publicação oficial workflow_dispatch apenas em staging, com PRs em rascunho e revisão visual humana pendente.


## Refinamento de naturalidade

Reusar MeetingFrame existente e pacote4.6.0-voice.2. Conteudo do produto: atlas2x4 de Evelyn, saudacao curta com a voz Xb7hH8MSUJpSbSDYk0k2, prompt contextual e parametros de voz v4 suportados. Limiares VAD menores para respostas curtas. Remover h2 dinamico de status, mantendo tempo, legenda, erros e recuperacao. Testes focados e fluxo real em staging; sem merge automatico.
