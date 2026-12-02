# requirements

Reutilizar o MeetingFrame; imagem gerada consistente com estados de boca e piscar. Sincronizar animação com reprodução, pausa e fim do áudio, respeitando movimento reduzido. Iniciar automaticamente e usar VAD local para segmentar fala, com permissão de microfone e recuperação de autoplay bloqueado. Não enviar silêncio, não captar a própria resposta da IA, não manter microfone após sair/encerrar, não duplicar sessão/gasto em StrictMode/reload. Manter cotas do servidor, retry explícito, contexto e transcrição. Testar desktop/mobile, sessão automática, áudio bloqueado, permissão negada, silêncio, fala e encerramento.

## Refinamento de naturalidade

Evelyn usa estilo canonico1.8 literal, sem imagem de entrada; manter identidade editorial e voz do registro. Sem gerando/preparando resposta visivel no topo. Respostas contextuais, sem elogio ou pergunta obrigatoria em todo turno. Apoio PT/EN e respostas curtas continuam. Validar pergunta curta, relato pessoal e pedido de ajuda.

## Aceitacao de retrato e elenco

- Durante a fala, cabelo, fundo e iluminacao permanecem pixel-estaveis: animar somente uma pequena regiao de boca sobre base fixa. Nao trocar o retrato inteiro para piscar.
- Limitar o tamanho do retrato pela resolucao nativa e DPR real; nitidez deve ser conferida em desktop DPR1/DPR2 e mobile. Movimento reduzido mostra a base.
- Menu de personagem dentro dos controles do frame, com nomes acessiveis, teclado e estado selecionado. Troca em escuta/pausa; nao interromper resposta ou gravacao em andamento. Preservar sessao e cotas ao trocar personagem.
- Priya/Kim/Ana usam identidades registradas e IDs de voz controlados pelo servidor. A escolha de personagem e uma chave enumerada; nunca aceitar voiceId do cliente. Respostas/cache vinculados a chave escolhida. Priya mantem sotaque indiano; Ana/Kim e Evelyn piloto usam americano.
- Saudacao local corresponde ao perfil da resposta. Sem nova geracao no carregamento de sala. Revisao humana da imagem/menu e audios antes de merge.
