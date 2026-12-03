import { useId, useRef, useState } from 'react'
import { useFieldControlAttributes } from '../../internal/FieldControlContext'
import type { FileInputProps } from './FileInput.types'
import * as Styled from './FileInput.styles'

export function FileInput({
  variant = 'native',
  selectedFileName,
  prompt = 'Arraste um arquivo aqui ou clique para selecionar.',
  onFilesSelected,
  onChange,
  ...props
}: FileInputProps) {
  const field = useFieldControlAttributes(props)
  const invalid =
    field['aria-invalid'] === true || field['aria-invalid'] === 'true'
  const [dragging, setDragging] = useState(false)
  const depthRef = useRef(0)
  const descriptionId = useId()
  const control = (
    <Styled.Root
      {...props}
      {...field}
      type="file"
      $invalid={invalid}
      $size="md"
      $overlay={variant === 'dropzone'}
      data-ui-field="true"
      aria-describedby={
        variant === 'dropzone'
          ? [field['aria-describedby'], descriptionId].filter(Boolean).join(' ')
          : field['aria-describedby']
      }
      onChange={(event) => {
        onChange?.(event)
        if (variant === 'dropzone') {
          const files = Array.from(event.currentTarget.files ?? [])
          if (files.length && !props.disabled) onFilesSelected?.(files)
          // The selected name is controlled separately; allow choosing the same file again.
          event.currentTarget.value = ''
        }
      }}
    />
  )
  if (variant !== 'dropzone') return control

  return (
    <Styled.Dropzone
      $invalid={invalid}
      $disabled={Boolean(props.disabled)}
      $dragging={dragging && !props.disabled}
      data-dragging={(dragging && !props.disabled) || undefined}
      onDragEnter={(event) => {
        if (props.disabled || !event.dataTransfer.types.includes('Files'))
          return
        event.preventDefault()
        depthRef.current += 1
        setDragging(true)
      }}
      onDragOver={(event) => {
        if (!event.dataTransfer.types.includes('Files')) return
        event.preventDefault()
        event.dataTransfer.dropEffect = props.disabled ? 'none' : 'copy'
      }}
      onDragLeave={(event) => {
        event.preventDefault()
        depthRef.current = Math.max(0, depthRef.current - 1)
        if (!depthRef.current) setDragging(false)
      }}
      onDrop={(event) => {
        event.preventDefault()
        depthRef.current = 0
        setDragging(false)
        if (props.disabled) return
        const files = Array.from(event.dataTransfer.files)
        if (files.length) onFilesSelected?.(files)
      }}
    >
      {control}
      <Styled.Description id={descriptionId}>
        <Styled.Title
          $selected={Boolean(selectedFileName)}
          title={selectedFileName}
        >
          {selectedFileName || prompt}
        </Styled.Title>
      </Styled.Description>
    </Styled.Dropzone>
  )
}
