import { ThemeProvider } from 'styled-components'
import { materialDarkTheme } from '../../../src/foundations/theme/materialDarkTheme'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { KeyValueList } from '../../../src/components/Details/KeyValueList'

const meta = {
  title: 'Details/KeyValueList',
  component: KeyValueList,
  tags: ['visual-review'],
  args: { items: [{ id: 'a', label: 'Origem', value: '123' }] },
} satisfies Meta<typeof KeyValueList>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const StackedDescription: Story = {
  args: {
    tone: 'material',
    density: 'compact',
    layout: 'stacked',
    items: [
      {
        id: 'observation',
        label: 'What you observed',
        value: 'The last two updates arrived after the meetings.',
      },
      {
        id: 'effect',
        label: 'The effect',
        value: 'The team had to reopen decisions.',
      },
      {
        id: 'goal',
        label: 'A workable change',
        value: 'Send confirmed figures early and flag missing ones.',
      },
    ],
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={materialDarkTheme}>
        <Story />
      </ThemeProvider>
    ),
  ],
}
export const CompactFacts: Story = {
  args: {
    tone: 'material',
    density: 'compact',
    items: [
      { id: 'activity', label: 'Activity', value: 'playing soccer' },
      { id: 'duration', label: 'How long', value: 'an hour' },
      { id: 'partner', label: 'With whom', value: 'my friends' },
    ],
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={materialDarkTheme}>
        <Story />
      </ThemeProvider>
    ),
  ],
}

export const MaterialContact: Story = {
  args: {
    tone: 'material',
    layout: 'reference',
    density: 'compact',
    items: [
      { id: 'first', label: 'First name', value: 'Ana' },
      { id: 'last', label: 'Last name', value: 'Souza' },
      { id: 'phone', label: 'Phone number', value: '984 221 507' },
    ],
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={materialDarkTheme}>
        <Story />
      </ThemeProvider>
    ),
  ],
}

export const LongInlineValues: Story = {
  args: {
    density: 'compact',
    items: [
      { id: 'nome', label: 'Aluno', value: 'Heitor Samuel Ribeiro dos Santos' },
      { id: 'valor', label: 'Valor', value: 'R$ 320,00' },
      {
        id: 'verificacao',
        label: 'Última verificação',
        value: 'Banco de exemplo · 12:30',
      },
      {
        id: 'observacao',
        label: 'Observação',
        value:
          'O pagamento ainda está em análise. Consulte o histórico para ver os detalhes.',
      },
      {
        id: 'id',
        label: 'Identificador',
        value: 'registro_de_exemplo_0123456789_0123456789_0123456789',
      },
    ],
  },
}
