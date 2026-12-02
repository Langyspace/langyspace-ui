export interface MaterialNotesEditorProps {
  materialKey: string
}
export interface MaterialNotesEditorModel {
  contextId: string
  value: string
  editRevision: number
  title?: string
  contextLabel: string
  statusLabel: string
  placeholder?: string
  error?: string
  readOnly: boolean
  saving: boolean
  canSave: boolean
  showSave?: boolean
  canReload: boolean
  choices: { id: string; label: string }[]
}
