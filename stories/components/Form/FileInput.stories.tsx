import type { Meta, StoryObj } from '@storybook/react-vite'
import { FileInput } from '../../../src/components/Form/FileInput'

const meta = {
  title: 'Form/FileInput',
  component: FileInput,
  tags: ['visual-review'],
  args: { 'aria-label': 'Anexo', accept: '.pdf,.xml' },
} satisfies Meta<typeof FileInput>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Disabled: Story = { args: { disabled: true } }

export const Dropzone: Story = {
  args: {
    variant: 'dropzone',
    prompt: 'Arraste a nota fiscal em PDF ou XML aqui ou clique para anexar.',
    onFilesSelected: () => {},
  },
}
export const Selected: Story = {
  args: { ...Dropzone.args, selectedFileName: 'nota-fiscal.xml' },
}
export const LongFileName: Story = {
  args: {
    ...Dropzone.args,
    selectedFileName:
      'nota-fiscal-de-servicos-com-nome-muito-longo-sem-espacos-2026-12-03.xml',
  },
}
export const Invalid: Story = {
  args: { ...Dropzone.args, 'aria-invalid': true },
}
export const DropzoneDisabled: Story = {
  args: { ...Selected.args, disabled: true },
}
