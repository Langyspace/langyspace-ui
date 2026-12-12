import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../../../src/components/Button/Button'
import { DetailRow } from '../../../src/components/Details/DetailRow'

const meta = {
  title: 'Details/DetailRow',
  component: DetailRow,
  tags: ['visual-review'],
  args: { label: 'Contato', value: 'Valor fornecido pelo produto' },
} satisfies Meta<typeof DetailRow>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithAction: Story = {
  args: {
    action: (
      <Button size="sm" variant="text">
        Editar
      </Button>
    ),
    value: 'endereco.deliberadamente.longo@subdominio.example.test',
  },
}

export const CompactWithAction: Story = {
  ...WithAction,
  args: { ...WithAction.args, density: 'compact' },
}
