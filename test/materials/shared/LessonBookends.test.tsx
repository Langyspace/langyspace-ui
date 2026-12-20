import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import {
  LessonOpening,
  LessonPracticePlan,
  TrialNextSteps,
} from '../../../stories/materials/shared/LessonBookends'
import catalog from '../../../stories/materials/Standalone/catalog.json'

afterEach(cleanup)

it.each(catalog)(
  'resolves the cover and title for $key without inventing an opening activity',
  (entry) => {
    render(<LessonOpening materialKey={entry.key} />)
    expect(
      screen.getByRole('heading', { name: entry.title }),
    ).toBeInTheDocument()
    expect(screen.getByRole('img')).toHaveAttribute(
      'src',
      expect.stringContaining(entry.coverSource.split('/').at(-1)!),
    )
    expect(
      screen
        .getByRole('heading', { name: entry.title })
        .compareDocumentPosition(screen.getByRole('img')) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByText(/^Review:/)).not.toBeInTheDocument()
  },
)

it('presents genuine tasks and the optional example without inventing practice destinations', () => {
  render(
    <LessonPracticePlan
      tasks={[{ title: 'Speaking', description: 'Introduce two people' }]}
      example="This is my sister"
    />,
  )
  const phone = screen.getByRole('region', {
    name: 'Your practice before the next class',
  })
  expect(phone).toHaveAttribute('data-device-frame', 'mobile')
  expect(phone).toContainElement(screen.getByText('Introduce two people'))
  expect(phone).toContainElement(screen.getByText('This is my sister'))
  expect(screen.queryByRole('link')).not.toBeInTheDocument()
  expect(screen.queryByRole('button')).not.toBeInTheDocument()
})

it.each(['trial-a1-a2', 'trial-b1', 'trial-b2'])(
  'closes %s with one outgoing message, the cover split and no fake sending',
  (materialKey) => {
    render(<TrialNextSteps materialKey={materialKey} />)
    expect(
      screen.getByRole('heading', {
        name: 'Sua aula experimental chegou ao fim!',
      }),
    ).toBeInTheDocument()
    const actionHeading = screen.getByRole('heading', {
      name: 'WhatsApp · Langy',
    })
    expect(actionHeading).toHaveStyle({ textAlign: 'center' })
    const phone = screen.getByRole('region', {
      name: 'Exemplo de mensagem para a Langy',
    })
    expect(actionHeading.parentElement).toContainElement(phone)
    expect(phone).toContainElement(screen.getByText('Langy'))
    const logo = phone.querySelector('img')!
    expect(logo).toHaveAttribute(
      'src',
      expect.stringContaining('/brand/profile.png'),
    )
    expect(logo.parentElement).toHaveClass('lsui-sc-avatar')
    const message = screen.getByText(
      'Oi! Quero fechar o curso de inglês com vocês 😊',
    )
    expect(phone).toContainElement(message)
    expect(message.closest('article')).toHaveAttribute('data-side', 'outgoing')
    expect(message.parentElement).toHaveStyle({
      background: '#D9FDD3',
      color: '#0A0A0A',
    })
    const introduction = document.querySelector('[data-slide-introduction]')!
    expect(introduction).toContainElement(
      screen.getByRole('heading', {
        name: 'Sua aula experimental chegou ao fim!',
      }),
    )
    expect(introduction.querySelector('img')).toHaveAttribute(
      'src',
      expect.stringContaining('catalog-cover40.webp'),
    )
    expect(
      screen
        .getByRole('heading', { name: 'Sua aula experimental chegou ao fim!' })
        .compareDocumentPosition(introduction.querySelector('img')!) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(introduction).not.toContainElement(phone)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(document.querySelector('input, textarea, audio')).toBeNull()
  },
)

it('requires a matching archived preview and leaves the published catalog authoritative', () => {
  const unknown = 'missing-preview'
  const previewCover = {
    key: 'another-lesson',
    code: 'B1 Tech',
    title: 'Archived',
    levels: ['B1'],
    coverSource: 'stories/materials/Frontend/assets/catalog-cover40.webp',
  }
  expect(() =>
    render(<LessonOpening materialKey={unknown} previewCover={previewCover} />),
  ).toThrow('Missing lesson cover: missing-preview')
  const first = catalog[0]!
  render(
    <LessonOpening
      materialKey={first.key}
      previewCover={{ ...previewCover, key: first.key }}
    />,
  )
  expect(screen.getByRole('heading', { name: first.title })).toBeInTheDocument()
})
