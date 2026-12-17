# Triagem de áudio dos materiais

Cada gravação nova, substituída ou associada a outro conteúdo passa por esta etapa antes de integrar a revisão publicável. Para reutilizar uma gravação já escutada, confirmar a associação no novo contexto. Ao revisar uma série ou diálogo, ouvir também os clipes vizinhos para detectar regressões de volume, voz e continuidade.

1. **Conferir a fonte.** Comparar o arquivo com o texto, a pronúncia e a personagem previstos. Conferir se decodifica inteiro, se há silêncio inesperado, corte, clipping ou fala extra. Usar transcrição e análise acústica para localizar suspeitas. Em letras isoladas, comparar homófonos e ouvir a série completa. Em soletrações compostas, conferir as fontes e a sequência final.
2. **Escutar no material.** Uma pessoa registra a escuta do arquivo final e confirma que o botão da página certa toca a gravação no primeiro clique e na repetição. Escutar palavras e exemplos juntos e diálogos ou sequências em ordem, com volume suficiente para uso em aula. Se o problema foi observado em outro navegador, repetir lá.
3. **Vincular o registro à revisão.** Gerar os alvos a partir do commit que contém o candidato, registrar quem escutou, a data e as páginas testadas. Comitar o registro junto à entrega. Mudanças de arquivo ou de vínculo geram outro hash, que precisa corresponder ao que foi escutado.

## Quando a palavra toca, mas soa estranha

Separe a reprodução da pronúncia. Anote se o áudio começou no primeiro clique e se foi até o fim. Depois, compare a palavra isolada com a mesma palavra na frase. Em A1.07, escute “bus” e depois “The bus is outside”. Localize qual ocorrência soa estranha e descreva o que ouviu. Uma palavra dita rapidamente dentro da frase pode soar diferente da forma isolada.

Se a dúvida persistir, peça a uma professora que escute as duas ocorrências e confira os sons, o ritmo e a naturalidade para o nível da turma. Registre separadamente o resultado técnico e a avaliação da fala. A conclusão de uma reprodução pelo navegador não comprova a qualidade da pronúncia. Se precisar refazer o trecho, confira também a frase completa e as outras atividades que usam a gravação.

## Português falado nos materiais

Antes de escolher a voz, indique as palavras faladas em português. Cadastre nomes e termos recorrentes em [portuguese-audio-terms.json](portuguese-audio-terms.json). Para uma fala com português que o glossário ainda não cobre, registre `audioLocales: ["en", "pt-BR"]` nos dados ou na proveniência da gravação antes de gerar. Para uma gravação inteira em português brasileiro, use `audioLocales: ["pt-BR"]`. A indicação descreve o áudio e preserva o texto exibido para a aluna.

Escolha uma combinação de voz e modelo que tenha, na ElevenLabs, verificação para cada idioma declarado. O export e a CI conferem essa combinação nas gravações e nos vínculos novos ou alterados. Um termo do glossário em uma fala presume inglês e pt-BR quando a autora ainda não declarou os idiomas. A confirmação vem dos registros `verified_languages` do modelo exato. Antes de gerar, consulte o cadastro com `node scripts/check-material-voice-languages.mjs <voice-id> <model-id> en pt-BR`, ajustando a lista de idiomas à fala.

Salve nome, categoria, idioma e sotaque declarados, data da consulta e idiomas verificados por modelo no [cadastro da ElevenLabs](../characters/elevenlabs-voices.json). Atualize o cadastro ao adotar ou trocar uma voz com `node scripts/refresh-material-voice-metadata.mjs`, usando a variável `ELEVENLABS_API_KEY` no processo. A regra se aplica à produção futura e às novas associações. Em um catálogo existente, revise gravações legadas quando forem substituídas ou reutilizadas em outro contexto.

Escute a frase inteira no ritmo da aula e confirme a continuidade da personagem. Se for preciso trocar a voz, aplique a nova voz em todas as falas da personagem na aula e nas práticas que as reutilizam. Registre a escuta do lote no fluxo abaixo.

## Registro versionado

Liste os alvos ainda na branch, depois de comitar o candidato:

```sh
node scripts/check-material-audio-review.mjs --base origin/main --inventory
```

O comando sem `--base` lista os alvos desde a introdução da triagem no catálogo, a mesma base que o export publicável usa. Para validar a revisão atual, execute o mesmo comando sem `--inventory`. Se a base estiver ausente em um checkout raso, recupere o commit informado pelo Git antes de exportar.

Crie `docs/materials/audio-reviews/<material>-<revisao>.json` com os alvos conferidos. Preencha o nome de quem de fato escutou e descreva o uso real da gravação.

```json
{
  "reviewer": "Nome de quem escutou",
  "date": "2026-12-02",
  "contexts": ["A1.02, Say the letters, letra N, primeiro clique e repetição"],
  "checks": ["arquivo", "primeiro-clique", "repeticao", "contexto"],
  "targets": [
    {
      "kind": "arquivo",
      "path": "stories/materials/A102/assets/audio/A.N.mp3",
      "sha256": "<copiar do inventário>"
    }
  ]
}
```

Copie também os alvos com `kind: "vinculo"`, quando existirem. A verificação cobre arquivos de áudio versionados, referências estáticas em TS e TSX e campos de áudio em dados JSON do catálogo. Alterações em associações montadas em runtime ou em áudio externo também exigem a escuta no contexto. Registre o vínculo, a versão do áudio externo quando aplicável e as páginas no registro de revisão. Use `"targets": []` quando a revisão for só de um vínculo dinâmico que o inventário não lista. Cadastros de áudio feitos diretamente fora deste repositório seguem a mesma etapa de escuta no ambiente em que serão publicados.

A CI compara a revisão com a base da mudança. O export publicável recusa alvos sem registro para o hash exato. A prévia local serve para escutar o candidato antes do registro. A verificação automática confere o vínculo do registro com a revisão. A pessoa que escutou confirma a pronúncia, a naturalidade e a continuidade.
