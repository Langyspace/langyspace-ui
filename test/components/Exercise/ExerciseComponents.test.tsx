import { render, screen, fireEvent } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { describe, it, expect, vi } from 'vitest'
import { ExercisePanel } from '../../../src/components/Exercise/ExercisePanel'
import { VocabularyGrid } from '../../../src/components/Exercise/VocabularyGrid'
import { LearningDialogue } from '../../../src/components/Exercise/LearningDialogue'
import { RevealCard } from '../../../src/components/Exercise/RevealCard'
import { MatchPairs } from '../../../src/components/Exercise/MatchPairs'
import { RightOrWrong } from '../../../src/components/Exercise/RightOrWrong'
const items = [
  {
    id: 'happy',
    word: 'happy',
    translation: 'feliz',
    imageUrl: '/happy.png',
    imageAlt: 'Rosto sorrindo',
  },
]
describe('shared exercise contracts', () => {
  it.each(['monitor', 'workstation'] as const)(
    'places editable %s content inside the shared laptop',
    (variant) => {
      render(
        <ExercisePanel title="Registration" variant={variant}>
          <input aria-label="First name" />
        </ExercisePanel>,
      )
      const frame = screen
        .getByRole('heading', { name: 'Registration' })
        .closest('[data-device-frame="laptop"]')
      const field = screen.getByRole('textbox', { name: 'First name' })
      expect(frame).toContainElement(field)
      fireEvent.change(field, { target: { value: 'Ana' } })
      expect(field).toHaveValue('Ana')
    },
  )
  it.each(['isolated', 'scene'] as const)(
    'delegates vocabulary ids and retains controlled reveals with %s images',
    (imageVariant) => {
      const onReveal = vi.fn(),
        onPlay = vi.fn()
      const { rerender } = render(
        <VocabularyGrid
          imageVariant={imageVariant}
          items={items}
          revealedIds={[]}
          onReveal={onReveal}
          onPlay={onPlay}
        />,
      )
      expect(screen.getByText('feliz')).not.toBeVisible()
      fireEvent.click(screen.getByRole('button'))
      expect(onReveal).toHaveBeenCalledWith('happy')
      expect(onPlay).toHaveBeenCalledWith('happy')
      rerender(
        <VocabularyGrid
          imageVariant={imageVariant}
          items={items}
          revealedIds={['happy']}
          onReveal={onReveal}
        />,
      )
      expect(screen.getByText('feliz')).toBeVisible()
      expect(
        screen.getByRole('button', { name: 'happy: feliz' }),
      ).toHaveAttribute('aria-expanded', 'true')
    },
  )
  it('exposes translations and playback through independent stable line callbacks', () => {
    const onTranslate = vi.fn(),
      onPlay = vi.fn()
    const lines = [
      {
        id: 'kim',
        speaker: 'Kim',
        side: 'start' as const,
        content: 'Hi!',
        translation: 'Oi!',
        audioLabel: 'Ouvir Kim',
      },
    ]
    const { rerender } = render(
      <LearningDialogue
        lines={lines}
        onTranslate={onTranslate}
        onPlay={onPlay}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Hi!' }))
    expect(onTranslate).toHaveBeenCalledWith('kim')
    fireEvent.click(screen.getByRole('button', { name: 'Ouvir Kim' }))
    expect(onPlay).toHaveBeenCalledWith('kim')
    expect(screen.getByText('Oi!')).not.toBeVisible()
    rerender(<LearningDialogue lines={lines} translatedIds={['kim']} />)
    expect(screen.getByText('Oi!')).toBeVisible()
  })
  it('keeps a controlled answer hidden until revealed and preserves native disabled semantics', () => {
    const onClick = vi.fn()
    const { rerender } = render(
      <RevealCard
        marker="1"
        revealed={false}
        answer="Are you tired?"
        onClick={onClick}
      >
        You are tired.
      </RevealCard>,
    )
    expect(screen.queryByText('Are you tired?')).toBeNull()
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
    rerender(
      <RevealCard
        marker="1"
        revealed
        answer="Are you tired?"
        disabled
        onClick={onClick}
      >
        You are tired.
      </RevealCard>,
    )
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
  it('never grades a pair inside the library and disables only supplied completed matches', () => {
    const onQuestionSelect = vi.fn(),
      onAnswerSelect = vi.fn()
    const props = {
      questions: [{ id: 'q', label: 'What’s your name?', marker: 1 }],
      answers: [
        { id: 'a', label: 'I’m Ana.', marker: 'A' },
        { id: 'b', label: 'I’m from Brazil.', marker: 'B' },
      ],
      onQuestionSelect,
      onAnswerSelect,
      questionLabel: 'Perguntas',
      answerLabel: 'Respostas',
    }
    const { rerender } = render(<MatchPairs {...props} matches={{}} />)
    fireEvent.click(screen.getByRole('button', { name: /What’s your name/ }))
    expect(onQuestionSelect).toHaveBeenCalledWith('q')
    fireEvent.click(screen.getByRole('button', { name: /I’m from Brazil/ }))
    expect(onAnswerSelect).toHaveBeenCalledWith('b')
    expect(
      screen.getByRole('button', { name: /I’m from Brazil/ }),
    ).not.toBeDisabled()
    rerender(<MatchPairs {...props} matches={{ q: 'a' }} status="Correto!" />)
    expect(
      screen.getByRole('button', { name: /What’s your name/ }),
    ).toBeDisabled()
    expect(screen.getByRole('button', { name: /I’m Ana/ })).toBeDisabled()
    expect(screen.getByRole('status')).toHaveTextContent('Correto!')
  })
  it('delegates right-or-wrong judgements and reveals the model only when the product marks it solved', () => {
    const onChoose = vi.fn()
    const onPlay = vi.fn()
    const items = [
      {
        id: 'from',
        sentence: 'I from Brazil.',
        correctChoice: 'wrong' as const,
        correction: 'I’m from Brazil.',
        reason: 'Faltou o verbo.',
        audioLabel: 'Listen: I’m from Brazil.',
      },
    ]
    const { rerender } = render(
      <RightOrWrong
        items={items}
        choices={{}}
        onChoose={onChoose}
        onPlay={onPlay}
      />,
    )
    const right = screen.getByRole('button', { name: /Right/ })
    const wrong = screen.getByRole('button', { name: /Wrong/ })
    expect(screen.queryByText('I’m from Brazil.')).not.toBeInTheDocument()
    fireEvent.click(right)
    expect(onChoose).toHaveBeenCalledWith('from', 'right')
    expect(screen.queryByText('I’m from Brazil.')).not.toBeInTheDocument()
    rerender(
      <RightOrWrong
        items={items}
        choices={{ from: 'right' }}
        onChoose={onChoose}
        onPlay={onPlay}
      />,
    )
    expect(screen.getByRole('status')).toHaveTextContent('Try again.')
    expect(right).toHaveAttribute('aria-pressed', 'true')
    expect(wrong).not.toBeDisabled()
    rerender(
      <RightOrWrong
        items={items}
        choices={{ from: 'wrong' }}
        onChoose={onChoose}
        onPlay={onPlay}
        playingId="from"
      />,
    )
    expect(screen.getByText('I’m from Brazil.')).toBeInTheDocument()
    expect(screen.getByText('Faltou o verbo.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Right/ })).toBeDisabled()
    expect(screen.getByRole('button', { name: /Wrong/ })).toBeDisabled()
    const play = screen.getByRole('button', {
      name: 'Listen: I’m from Brazil.',
    })
    expect(play).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(play)
    expect(onPlay).toHaveBeenCalledWith('from')
  })
  it('renders all five contracts on the server without browser services', () => {
    const html = renderToString(
      <ExercisePanel title="Example">
        <VocabularyGrid items={items} revealedIds={[]} onReveal={() => {}} />
        <LearningDialogue lines={[]} />
        <RevealCard answer="Answer" revealed={false}>
          Prompt
        </RevealCard>
        <MatchPairs
          questions={[]}
          answers={[]}
          matches={{}}
          questionLabel="Q"
          answerLabel="A"
          onQuestionSelect={() => {}}
          onAnswerSelect={() => {}}
        />
        <RightOrWrong
          items={[{ id: 'a', sentence: 'I’m cold.', correctChoice: 'right' }]}
          choices={{}}
          onChoose={() => {}}
        />
      </ExercisePanel>,
    )
    for (const marker of [
      'exercise-panel',
      'vocabulary-grid',
      'learning-dialogue',
      'reveal-card',
      'match-pairs',
      'right-or-wrong',
    ])
      expect(html).toContain(`lsui-sc-${marker}`)
  })
})

it('keeps a controlled vocabulary tooltip active and marks reviewed cards without changing defaults', () => {
  const items = [
    {
      id: 'one',
      word: 'a map',
      translation: 'um mapa',
      imageUrl: '/map.webp',
      imageAlt: 'Mapa',
      badge: 'B1',
    },
    {
      id: 'two',
      word: 'a key',
      translation: 'uma chave',
      imageUrl: '/key.webp',
      imageAlt: 'Chave',
    },
  ]
  const { rerender } = render(
    <VocabularyGrid
      items={items}
      revealedIds={['one']}
      activeId="one"
      imageFit="contain"
      markRevealed
      revealVariant="tooltip"
      revealOnHover={false}
      onReveal={() => {}}
    />,
  )
  expect(screen.getByText('B1')).toBeInTheDocument()
  expect(screen.getByText('✓')).toBeInTheDocument()
  expect(screen.queryByText('?')).not.toBeInTheDocument()
  expect(screen.getByText('um mapa')).toBeVisible()
  fireEvent.mouseLeave(screen.getByRole('button', { name: 'a map: um mapa' }))
  expect(screen.getByText('um mapa')).toBeVisible()
  rerender(
    <VocabularyGrid
      items={items}
      revealedIds={['one', 'two']}
      activeId="two"
      markRevealed
      revealVariant="tooltip"
      revealOnHover={false}
      onReveal={() => {}}
    />,
  )
  expect(screen.getByText('um mapa')).not.toBeVisible()
  expect(
    screen.getByRole('button', { name: 'a map: um mapa' }),
  ).toHaveAttribute('aria-expanded', 'false')
  expect(screen.getByText('uma chave')).toBeVisible()
})
