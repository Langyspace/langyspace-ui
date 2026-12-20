# @langyspace/ui

Componentes React compartilhados pelos cinco produtos Langy.space. Cada componente tem uma responsabilidade de apresentação ou interação; o produto fornece conteúdo, dados e ações.

A versão **4.4.0** acrescenta a aula B1.01, cartões de revelação progressiva e variantes compartilhadas para os exercícios, preservando os contratos de tema, React 19 e props da major 4. Ela padroniza a autoria com styled-components e acrescenta a auditoria de estilos. Consulte a [migração para 4.0](docs/components/migration-v4.md). O histórico de organização por responsabilidade e retirada de APIs está na [migração para 3.0](docs/components/migration-v3.md); para adoções anteriores à major 2, consulte a [migração para 2.0](docs/components/migration-v2.md).

## Instalação

O exemplo abaixo usa a versão histórica 4.4.0 e cobre a entrada principal. Para uma instalação atual, verifique a versão fixada no produto e o checksum da publicação correspondente. A versão 4.4.0 não contém a entrada de autoria das lições.

```bash
pnpm add styled-components@^6.4.0 '@langyspace/ui@https://github.com/Langyspace/langyspace-ui/releases/download/v4.4.0/langyspace-ui-4.4.0.tgz'
```

Durante a preparação, valide pelo candidato imutável identificado na entrega, com sua integridade registrada. Os produtos mantêm a dependência oficial anterior até a nova release existir e seu checksum ser conferido. Não usar uma branch móvel ou um link local na dependência entregue.

React/React DOM19 e styled-components6 são peers; react-hook-form7 é peer opcional, usado só por `@langyspace/ui/form`. Não há import obrigatório de CSS nem ThemeProvider externo. As ações leem o tema do ThemeProvider quando fornecido e usam o `theme` exportado como fallback. Os produtos usam o mesmo `theme` e o `GlobalStyles` da UI no próprio ThemeProvider. A tipografia herda a fonte do produto. Algumas famílias têm composição própria documentada, como FlashcardFrame e seus filhos.

## Como o código deve ser lido

```tsx
import { ActionLink, Button } from '@langyspace/ui'

interface RecordActionsProps {
  listHref: string
  onSave: () => void
  saving: boolean
}

export function RecordActions({
  listHref,
  onSave,
  saving,
}: RecordActionsProps) {
  return (
    <>
      <Button loading={saving} onClick={onSave}>
        Salvar
      </Button>
      <ActionLink href={listHref} variant="secondary">
        Voltar
      </ActionLink>
    </>
  )
}
```

Comandos usam Button; navegação usa ActionLink ou um link semântico da família. Props nativas, refs e nomes acessíveis continuam no elemento correspondente. O exemplo não depende de um schema de renderização ou de flags por projeto.

Use children para conteúdo aberto e slots para regiões estáveis. Coleções de opções, ações, linhas e barras continuam como dados quando essa é a responsabilidade do componente. A biblioteca não implementa roteamento, fetching, permissões, billing, calendário de negócio ou persistência.

## Catálogo

O [índice de componentes](docs/components/index.md) liga cada export ao guia, à implementação e aos tipos. Os guias mostram propósito, contrato, composição e cuidados específicos.

| Família                                  | Guia                                                                 |
| ---------------------------------------- | -------------------------------------------------------------------- |
| Ações, campos e formulários              | [Escolha e composição](docs/components/controls.md)                  |
| Autenticação, identidade e documentos    | [Fluxos e anatomia](docs/components/auth-brand-documents.md)         |
| Estados, superfícies, listas e métricas  | [Composição de dados](docs/components/data-feedback.md)              |
| Navegação, menus, modais e mensagens     | [Interação e foco](docs/components/navigation-overlays-messaging.md) |
| Calendário e disponibilidade             | [Datas preparadas pelo produto](docs/components/calendar.md)         |
| Flashcards, quiz, shadowing e resultados | [Composição de prática](docs/components/practice.md)                 |

Não unifique contratos só porque se parecem. MetricSummary e StatCard, por exemplo, têm hierarquias diferentes. Não mantenha um export sem responsabilidade ou uso comprovado; remoções e mudanças incompatíveis têm migração e SemVer explícitos.

## Estilos e contexto

A apresentação autoral usa definições tagged de styled-components. `pnpm run test:styling-system` verifica também as stories e os fixtures vivos do catálogo: CSS/Sass/Less autoral, style em JSX/HTML, attrs de estilo e escritas diretas de CSS no DOM bloqueiam a entrega. Imports de folhas de fontes do pacote Fontsource são permitidos. HTML gerado pelo styled-components exige manifesto com origem, commit e hashes conferidos; marcar uma pasta como vendor não é uma exceção.

Nos produtos, execute `langyspace-styling-audit scripts/styling-system.audit.config.mjs` como parte da qualidade de código. A ferramenta usa TypeScript >=5.9 e <7 como peer opcional; o runtime dos componentes não carrega TypeScript. O CSS final gerado pelo styled-components continua sendo entregue ao navegador normalmente.

Tokens e receitas existentes concentram valores compartilhados. Geometria contextual pode permanecer local quando padronizá-la mudaria a interface. Não aproximar cores, trocar px por rem ou acrescentar uma prop para cada diferença de layout.

FieldRoot fornece associação de identificação/feedback; CompoundControl possui a superfície composta. FlashcardFrame fornece as variáveis da família e FlashcardFlip controla a face acessível. Dialog/Drawer compartilham ModalLayer privado. Esses contratos estão nos respectivos guias.

O produto adapta seu Router e mantém a geometria de página quando necessário. Ele não importa styles internos da biblioteca, monta classes privadas de anatomia ou depende da ordem de importação de CSS.

## SSR e hidratação

Em Vite, inclua a biblioteca e styled-components na mesma coleta de estilos do servidor:

```ts
export default defineConfig({
  ssr: { noExternal: ['styled-components', '@langyspace/ui'] },
})
```

Mantenha versões únicas dos peers no consumidor. A modalidade de Dialog/Drawer também é ativada quando uma camada inicialmente aberta é hidratada; abrir o portal não basta para provar foco, inércia e bloqueio de rolagem.

## Encontrar um componente no checkout

O código usa nomes de componentes React e famílias de responsabilidade:

```text
src/
  components/
    Button/Button.tsx
    Calendar/ScheduleCalendar.tsx
    Calendar/MonthView.tsx
    Auth/AuthFrame.tsx
    Form/TextInput.tsx
    Form/CardDetailsFields.tsx
    MetricSummary/MetricSummary.tsx
    StatCard/StatCard.tsx
    PracticeResultPanel/PracticeResultPanel.tsx
  foundations/    tema, receitas e contratos compartilhados
  internal/       hooks, contextos e infraestrutura privada
  index.ts        API pública
  form.ts         entrada com react-hook-form
stories/          exemplos e estados do catálogo
test/             comportamento, contratos de tipos e setup
```

Cada componente separa responsabilidades: `Button.tsx` contém só React,
`Button.types.ts` os tipos públicos e `Button.styles.ts` os estilos styled-components,
que leem o `theme` de `foundations/theme`. O ESLint impõe essa divisão; a dívida
restante fica em `eslint-suppressions.json` e só pode diminuir.
Exemplos ficam em stories e testes em test, separados da implementação.
Componentes simples podem usar um único arquivo. Não há classificação atomic nem
uma pasta para cada detalhe. A major retira adaptadores já substituídos; os componentes completos possuem sua anatomia privada.

```tsx
<MetricSummary value={correctAnswers} label="Acertos" />
<StatCard value={activeStudents} label="Alunos ativos" tone="brand" />
<PracticeResultPanel heading="Resultado" description={summary} actions={actions}>
  {metrics}
</PracticeResultPanel>
```

As mudanças de contrato estão no [guia da v4](docs/components/migration-v4.md); o guia da major 3 continua como histórico. O guia [de estrutura](docs/epics/ui-library-component-simplification/structure-plan.md)
registra o escopo e os limites desta reorganização.

O manifest em quality/component-manifest.ts liga export, owner, props, guia, story, teste e exemplos de consumidores. O comando é uma ferramenta do repositório:

```bash
node scripts/query-component-reference.mjs ScheduleRow
node scripts/query-component-reference.mjs ScheduleRow --workspace /caminho/dos/checkouts
```

O diretório informado contém os checkouts com os nomes dos repositórios. A verificação segue imports, reexports e composição React/styled até o JSX. Ela verifica uma relação de fonte; não prova que uma rota foi exercitada ou publicada.

## Desenvolvimento e revisão

Use pnpm e o Node definido em package.json. Faça a menor verificação que detecta o risco da alteração e consulte o AGENTS.md antes da entrega. CI mantém os gates amplos.

Toda mudança pública atualiza tipos, exemplos, manifest e snapshot de API. Novos componentes precisam de responsabilidade e reutilização demonstradas, stories de estados pertinentes e cobertura de comportamento. Pacotes têm build, budgets e smoke ESM/SSR/browser reais; nenhum orçamento é relaxado para acomodar uma refatoração.

Mudanças visuais têm PR com imagens Antes/Depois lado a lado e aprovação humana da revisão atual. Os planos e decisões desta evolução ficam em docs/epics/ui-library-react-craftsmanship.

### Dados do cartão

CardDetailsFields mantém valores numéricos sem pontuação em value/onChange e aplica máscara ao
telefone brasileiro, com ou sem +55. O slot opcional phoneField substitui apenas esse controle para
consumidores que já conhecem país/telefone do cadastro. O consumidor controla esse valor, valida o
formulário e fornece o campo com nome, rótulo e required. A biblioteca não persiste dados nem chama
o provedor de pagamentos.

## Contratos de tema 4.2

A versão `4.2.0` corrige as receitas existentes de Button, ActionLink e IconButton para
respeitarem `buttons`, `typography`, `radius` e demais tokens já públicos do ThemeProvider. A API de
props/exports continua a mesma; o tema padrão é usado sem provider. As capturas e a origem do candidato estão em `docs/epics/themed-action-recipes/`. Esta versão incorpora a migração de autoria da UI 4.1.

O tema acrescenta `theme.dialog` para apresentação suportada do Dialog e completa as
receitas de ações, incluindo borda, hover, texto e foco. Use `createTheme` para criar um tema completo;
ThemeProvider transmite seus valores também aos portais React. CSS de página, conteúdo, rotas e
estado do domínio ficam no produto. Não sobrescreva classes privadas da biblioteca para alterar pele,
fontes ou medidas de seus componentes. As chaves são aditivas; props existentes são preservadas e `closeIcon` é um slot opcional.

# Interactive slide layout

`SlideDeck` provides a scoped viewport with vertical page snapping and navigation. `SlidePage`
provides the common heading, instructions, tools and content column. Both retain exercise state
when navigating and leave lesson loading and persistence to the teacher/student applications.
See [the slide contracts and example](docs/components/slides.md).

`SlidePage` accepts `columns={1}`, `columns={2}` or `columns={3}` for the exercise span, with a common width and axis for
the heading and body. One column is the focused conversation width; paired content uses two;
expanded exercises use three. `questions` selects two automatically and stacks on narrow screens.
`LearningDialogue` stays within one focused column, including its support controls, even inside
a larger composition. An exercise still owns its internal card/field grid. Legacy `width` presets
remain compatible; use media-aspect fitting for single illustrations and covers.

`VoiceMessageExercise` composes into `SlidePage`: realistic phone frame, native voice-note
playback, second-listen transcript and controlled listening questions. See
[the voice-message contract](docs/components/voice-message.md). Media URLs, answer evaluation and
recording actions belong to the teacher/student consumers.

`Materials/A1.01` demonstrates the complete 26-screen lesson using shared vocabulary,
dialogue, matching and reveal contracts. Lesson content stays in catalog fixtures; see
[exercise components](docs/components/exercises.md) and the
[delivery plan](docs/epics/a101-material/epic.md). Portal adoption follows visual approval and
the official package release.

`Materials/B1.01` adds the 17-screen “What have you been doing?” catalog composition, contextual scenes and progressive clue cards. Its content, speech and controlled exercise state remain outside the package. See [the B1.01 review handoff](docs/epics/b101-material/release.md). This feature requires a new approved library release before consumer adoption.

`QuestionRoulette` draws oral prompts without repeats, with a topic wheel and optional speaking support. Consumers own the question bank and level; see [the contract](docs/components/question-roulette.md).

## Manutenção e verificação local

O [ponto de entrada principal](src/index.ts) atende aos portais.
O [contrato das lições](src/materials.ts) reúne os recursos de autoria em
`@langyspace/ui/materials`. Ele só estará disponível externamente em uma versão
que contenha essa entrada. A ordem de registro dos estilos importa. Preserve
os módulos de áudio e o tratamento de erros compartilhados.

- `node scripts/check-material-imports.mjs` identifica caminhos que impedem
  separar as lições. O inventário deve permanecer vazio.
- `node --test scripts/check-material-imports.node-test.mjs` verifica as formas
  de importação e os limites entre pacotes.
- Para conferir a API, gere o pacote isoladamente com `pnpm run build` e
  use `pnpm run check:api`. Compare o relatório anterior antes de aceitar
  declarações novas.
- `pnpm run test:package` verifica as declarações compiladas nas lições e, em
  seguida, instala o pacote em um consumidor temporário. Para verificar apenas
  a separação, execute `node scripts/check-material-consumer.mjs` após o build.
  O verificador recusa dependências transitivas dos fontes privados da biblioteca.
- Para comparar os catálogos, gere uma prévia local com
  `node scripts/build-materials.mjs --preview --out .local/reader-check`.
  Use uma pasta exclusiva, pois o gerador esvazia o destino. A prévia tem
  origem marcada como local e não serve para publicação.

Consulte [o histórico da separação](docs/epics/material-package-boundary/README.md)
para identificar os consumidores e as verificações de compatibilidade.

### Ações, áudio e tamanho do pacote

- As [receitas de ações dos materiais](src/foundations/actions/materialActions.ts)
  concentram os estilos pedagógicos que complementam `Button` e `IconButton`.
  Preserve os contêineres de posição nos componentes. Execute
  `pnpm run test:button-system` e confira a data das classificações de movimento
  em [configuração da auditoria](scripts/button-system.audit.config.mjs).
  Revise os dois movimentos de revelação até 14/04/2027. Verifique a duração
  finita e a alternativa de movimento reduzido antes de renovar a classificação.
- O [controle de áudio](src/internal/feedbackSounds.ts) compartilha contexto,
  volume, cancelamento e interrupção durante gravações. A dica usa apenas
  [uma nota](src/foundations/audio/feedbackSoundDesign.ts) com dois harmônicos.
  Confirme a desconexão após o último harmônico. Valide o estado mudo,
  a interação deliberada e o cancelamento com
  `pnpm exec vitest run --project unit test/internal/hintFeedbackSound.test.tsx`.
- Gere `dist` com `pnpm run build` antes de `pnpm run test:bundle`.
  A entrada `actions` tem só cinco bytes de folga em gzip na revisão
  `54dc36bd`. Em caso de regressão, compare primeiro as versões de Node e
  as dependências fixadas, depois o código e a saída do minificador.
  O relatório `.local/quality/bundle-report.json` mede a entrada principal
  e as entradas de consumidores declaradas em [limites](quality/budgets.json).
  Registre bytes originais e gzip. Para conferir o peso total, execute também
  `node scripts/measure-package-graph.mjs` em cada revisão, com o mesmo Node.
  Conte cada arquivo compartilhado uma vez. Uma entrada menor pode depender
  de arquivos adicionais.
- Com o pacote compilado e todas as imagens no destino, execute
  `node scripts/check-compiled-consumers.mjs`. O consumidor só de controles
  deve excluir as imagens de marca e do dispositivo. O consumidor ilustrado
  deve continuar incluindo SVG e WebP. O teste detecta uma diferença que a
  medição direta dos fontes não cobre.
- A lição Frontend retirada do catálogo mantém uma capa apenas para a
  [prévia do Storybook](stories/materials/Frontend/Frontend.stories.tsx).
  A abertura publicada continua dependente de uma chave válida no catálogo.
  Confira os dois caminhos em [testes das aberturas](test/materials/shared/LessonBookends.test.tsx).

Veja também [as orientações para agentes](AGENTS.md).
