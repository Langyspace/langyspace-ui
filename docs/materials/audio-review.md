# Triagem de áudio dos materiais

Cada gravação nova, substituída ou associada a outro conteúdo passa por esta etapa antes de integrar a revisão publicável. Para reutilizar uma gravação já escutada, confirmar a associação no novo contexto. Ao revisar uma série ou diálogo, ouvir também os clipes vizinhos para detectar regressões de volume, voz e continuidade.

1. **Conferir a fonte.** Comparar o arquivo com o texto, a pronúncia e a personagem previstos. Conferir se decodifica inteiro, se há silêncio inesperado, corte, clipping ou fala extra. Usar transcrição e análise acústica para localizar suspeitas. Em letras isoladas, comparar homófonos e ouvir a série completa. Em soletrações compostas, conferir as fontes e a sequência final.
2. **Escutar no material.** Uma pessoa registra a escuta do arquivo final e confirma que o botão da página certa toca a gravação no primeiro clique e na repetição. Escutar palavras e exemplos juntos e diálogos ou sequências em ordem, com volume suficiente para uso em aula. Se o problema foi observado em outro navegador, repetir lá.
3. **Vincular o registro à revisão.** Gerar os alvos a partir do commit que contém o candidato, registrar quem escutou, a data e as páginas testadas. Comitar o registro junto à entrega. Mudanças de arquivo ou de vínculo geram outro hash, que precisa corresponder ao que foi escutado.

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

Nas aulas com termos em [recording-contracts.json](recording-contracts.json), a verificação também confere o elenco declarado, a forma de síntese e os arquivos associados a cada ocorrência do termo. Para validar a correção por escuta, diga que som mudou e em que posição, ouça a palavra dentro da fala e confira todas as ocorrências com seus controles reais. Faça o mesmo nas práticas que reutilizam essas gravações.
