# tasks

- [x] Inspecionar frame e alternativas técnicas.
- [x] Preparar personagem e contrato compartilhado.
- [x] Implementar áudio com tempos e início idempotente.
- [x] Implementar VAD e tela automática.
- [ ] Verificar funções, interação e visual.
- [ ] Publicar staging e entregar teste.

## Refinamento de naturalidade

- [x] Gerar atlas no estilo canonico e registrar prompt/hash.
- [ ] Refinar respostas, voz, VAD e retirar status tecnico.
- [ ] Verificar visual e conversa, publicar em staging e registrar evidencias.

## Animacao estavel e elenco

- [x] Diagnosticar diferencas fora da boca e resolver identidades/vozes.
- [ ] Preparar bases/poses e compositor compartilhado estavel.
- [ ] Integrar personagem enumerado, saudacoes e selecao sem nova sessao.
- [ ] Verificar pixels, escala e ciclo de audio; capturar evidencias.
- [ ] Abrir PRs para revisao humana da nova superficie.

## Verificacao da revisao de personagens (2 de dezembro)

- Compositor fixo implementado no UI; apenas a boca recebe uma mascara com borda suave.
- Densidade de pixels controla o tamanho nativo do retrato e do frame; sem espaco vazio extra acima da imagem.
- API opcional preparada em 4.6.0-voice.3; fotos/atlas existentes mantidos. Teste focado: 9 casos; build/types/API e lint dos arquivos alterados aprovados.
- Proximo: evidencias finais e PR; publicacao e aceite visual desta nova revisao ainda pendentes.
