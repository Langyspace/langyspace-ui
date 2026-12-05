import { createRef } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { it, expect, vi } from 'vitest'
import { FileInput } from '../../../src/components/Form/FileInput'

it('preserves native file selection and ref without uploading or storing a file', () => {
  const change = vi.fn(),
    ref = createRef<HTMLInputElement>()

  render(
    <FileInput
      ref={ref}
      aria-label="Anexo"
      accept=".pdf,.xml"
      onChange={change}
    />,
  )

  const input = screen.getByLabelText('Anexo')

  expect(ref.current).toBe(input)
  expect(input.getAttribute('type')).toBe('file')
  expect(input.getAttribute('accept')).toBe('.pdf,.xml')

  fireEvent.change(input, {
    target: {
      files: [
        new File(['fixture'], 'fixture.pdf', { type: 'application/pdf' }),
      ],
    },
  })

  expect(change).toHaveBeenCalledOnce()
})

it('supports dropzone selection, FieldRoot feedback and a native ref', async () => {
  const { FieldRoot } = await import('../../../src/components/Form/FieldRoot')
  const files = vi.fn(),
    ref = createRef<HTMLInputElement>()
  render(
    <FieldRoot label="Nota" controlId="invoice" error="Confira o arquivo.">
      <FileInput
        variant="dropzone"
        ref={ref}
        onFilesSelected={files}
        selectedFileName="nota.xml"
      />
    </FieldRoot>,
  )
  const input = screen.getByLabelText('Nota')
  expect(ref.current).toBe(input)
  expect(input).toHaveAttribute('aria-invalid', 'true')
  expect(input).toHaveAccessibleDescription(
    expect.stringContaining('Confira o arquivo.'),
  )
  expect(screen.getByText('nota.xml')).toBeInTheDocument()
  expect(screen.queryByText('Trocar arquivo')).not.toBeInTheDocument()
  const file = new File(['xml'], 'nova.xml', { type: 'application/xml' })
  fireEvent.change(input, { target: { files: [file] } })
  expect(files).toHaveBeenLastCalledWith([file])
})

it('shows drag feedback and reports all dropped files once for consumer validation', () => {
  const files = vi.fn()
  render(
    <FileInput variant="dropzone" aria-label="Anexo" onFilesSelected={files} />,
  )
  const root = screen.getByLabelText('Anexo').parentElement!
  const dataTransfer = {
    types: ['Files'],
    files: [new File(['a'], 'a.pdf'), new File(['b'], 'b.xml')],
  }
  fireEvent.dragEnter(root, { dataTransfer })
  expect(root).toHaveAttribute('data-dragging', 'true')
  fireEvent.drop(root, { dataTransfer })
  expect(root).not.toHaveAttribute('data-dragging')
  expect(files).toHaveBeenCalledExactlyOnceWith(dataTransfer.files)
})

it('ignores disabled or non-file drops and clears nested drag state on leave', () => {
  const files = vi.fn()
  const view = render(
    <FileInput variant="dropzone" aria-label="Anexo" onFilesSelected={files} />,
  )
  const root = screen.getByLabelText('Anexo').parentElement!
  fireEvent.dragEnter(root, { dataTransfer: { types: ['text/plain'] } })
  expect(root).not.toHaveAttribute('data-dragging')
  fireEvent.drop(root, { dataTransfer: { files: [] } })
  fireEvent.dragEnter(root, { dataTransfer: { types: ['Files'] } })
  fireEvent.dragLeave(root, { dataTransfer: { types: ['Files'] } })
  expect(root).not.toHaveAttribute('data-dragging')
  view.rerender(
    <FileInput
      variant="dropzone"
      aria-label="Anexo"
      disabled
      onFilesSelected={files}
    />,
  )
  fireEvent.dragEnter(root, { dataTransfer: { types: ['Files'] } })
  fireEvent.drop(root, { dataTransfer: { files: [new File(['x'], 'x.pdf')] } })
  expect(files).not.toHaveBeenCalled()
  expect(screen.getByLabelText('Anexo')).toBeDisabled()
})
