import type { ComponentPropsWithRef } from 'react'

type NativeFileInputProps = Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'size' | 'value' | 'defaultValue' | 'children' | 'multiple'
>

export type FileInputProps = NativeFileInputProps & {
  multiple?: boolean
  selectedFileName?: string
  prompt?: string
} & (
    | { variant?: 'native'; onFilesSelected?: never }
    | {
        variant: 'dropzone'
        onFilesSelected: (files: readonly File[]) => void
      }
  )
