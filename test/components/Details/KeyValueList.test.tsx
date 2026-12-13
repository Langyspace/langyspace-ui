import { render, screen } from '@testing-library/react'
import { it, expect } from 'vitest'
import { KeyValueList } from '../../../src/components/Details/KeyValueList'
import { StatusChip } from '../../../src/components/StatusChip/StatusChip'

it('preserves the presentation of a public component supplied as rich label content', () => {
  render(
    <KeyValueList
      items={[
        {
          id: 'active',
          label: <StatusChip tone="success">Ativo</StatusChip>,
          value: '42',
        },
      ]}
    />,
  )

  expect(screen.getByText('Ativo')).toHaveStyle({ color: '#166534' })
})

it('retains caller formatted values', () => {
  render(
    <KeyValueList
      items={[{ id: 'a', label: 'Origem', value: <a href="#detail">123</a> }]}
    />,
  )

  expect(screen.getByRole('link').textContent).toBe('123')
})

it('allows long inline values to move below a readable label and wrap opaque references', () => {
  const code = 'registro_de_exemplo_0123456789_0123456789_0123456789'
  render(
    <KeyValueList
      density="compact"
      items={[{ id: 'id', label: 'Identificador', value: code }]}
    />,
  )
  const value = screen.getByText(code)
  expect(value.parentElement).toHaveStyle({ flexWrap: 'wrap' })
  expect(value).toHaveStyle({ maxWidth: '100%', overflowWrap: 'anywhere' })
})
