# Solução e fontes oficiais

Fontes confirmadas remotamente: Student staging/main e6420e23; Teacher staging 4c021c08 e main cb2a4bce; UI origin/main 056ef06f. O main local da UI83b70fb7 diverge da fonte remota e foi preservado. Worktrees isolados partem dos heads de PR63 (Student 5d7c3ef9), PR199 (Teacher 1cf32989) e PR85 (UI 400019e3), que já incorporam as respectivas bases. Não se promove staging/main nesta entrega nem se resolve a divergência geral Teacher main/staging.

Student contém a autoria dos 400 itens temáticos em content/quizzes/thematic-reviewed.json. O manifesto compilado de71 quizzes reúne essa fonte com os 186 itens congelados da revisão174. A fonte oficial dessas186 questões continua na UI.39 novos prompts prontos com leitura neutra das alternativas foram sincronizados nos módulos e na proveniência da UI; os demais ficam explicitamente pendentes no candidato.

O publicador exige recibo editorial, identidade/gabarito, frases completas, alternativas distintas, roteiro derivado da tela, hash dos MP3 e silêncio comprovado. Faz preflight antes de obter segredo ou escrever. Quando futuramente autorizado, só usa o writer oficial, verifica sua geração imutável e o contrato de ordem/validação, sobe objetos com ifGenerationMatch=0 e confere MD5/tamanho/tipo, depois lê os dados salvos. A execução remota não foi exercitada nem autorizada nesta preparação.

O backfill antigo preserva o contexto nos planos, mas não pode gravar: não comprova pausas digitais nem revisão editorial. O writer Teacher aplica validação estrutural em todos os comandos e exige áudio associado para publicação escolar; versões2+ conservam ordem e vinculam os caminhos à questão.

A semântica não é provada por regex. As decisões editoriais constam por questão e ficam vinculadas ao conteúdo revisado. As guardas detectam mudanças e omissões, mas não substituem julgamento editorial ou aprovação visual humana.

Superfície: /licoes?tab=quiz, início, acerto/erro e resumo; celular390px e exemplos1440px. Fixture fictícia do próprio portal. A captura usa o player real; os testes sem som simulam apenas reprodução. A reprodução nativa usa MP3 reais. A1/A2/B1 tiveram ambos arquivos concluídos no primeiro ensaio; B2/C1 foram concluídos no ensaio seguinte, com os sons de acerto/erro desligados para contornar encerramento travado do Chrome. As gravações de fala são nativas em ambos.

## Retomada de áudio em30 de novembro

A cota foi restabelecida. Todos os1172 vínculos passaram no gate; os62 prompts de curso foram
sincronizados na UI e os372 vínculos autorais comparados ao catálogo nativo. O plano de produção
foi autorizado, mas a publicação aguarda CI e qualificação oficial de staging. Não foi realizada
nenhuma mutação em dados remotos nesta retomada. Ver progress.md para fontes e próximo passo.
