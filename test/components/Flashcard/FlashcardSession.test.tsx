import { createRef } from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { FlashcardSession } from '../../../src/components/Flashcard/FlashcardSession'
import type { FlashcardSessionProps } from '../../../src/components/Flashcard/FlashcardSession.types'

const base: FlashcardSessionProps = {
  'aria-label': 'Flashcard session',
  progress: { label: '1 of 2', current: 1, total: 2 },
  backAction: { label: 'Back', onClick: vi.fn() },
  card: {
    id: 'wake',
    word: 'wake up',
    translation: 'acordar',
    image: { src: '/wake.webp' },
    example: 'I wake up early',
    backExample: 'Eu acordo cedo',
  },
  labels: {
    flip: 'Flip',
    flipHint: 'Tap to flip',
    rateQuestion: 'Remembered?',
  },
  ratings: [
    { grade: 'again', label: 'Again', interval: '1 min' },
    { grade: 'easy', label: 'Easy', interval: '4 days' },
  ],
}

it('displays each digit directly on the card even when old image artwork exists', () => {
  const { rerender, container } = render(<FlashcardSession {...base} />)
  for (const symbol of '0123456789') {
    rerender(
      <FlashcardSession
        {...base}
        card={{ ...base.card!, symbol, hideFrontText: true }}
      />,
    )
    const front = container.querySelector<HTMLElement>(
      '[data-ui-flashcard-face="front"]',
    )!
    expect(within(front).getByText(symbol, { exact: true })).toBeVisible()
    expect(front.querySelector('.lsui-sc-flashcardword-rule')).toBeNull()
    expect(container.querySelector('img')).toBeNull()
    expect(screen.queryByText('💬')).toBeNull()
  }
})

it('keeps the target and phonetic out of an authored retrieval cue until reveal', () => {
  const card = {
    ...base.card!,
    phonetic: '/weɪk ʌp/',
    frontPrompt: 'My alarm rings at seven. I ___ and open my eyes.',
  }
  const view = render(<FlashcardSession {...base} card={card} />)
  expect(screen.getByText(card.frontPrompt)).toBeVisible()
  expect(screen.queryByText('wake up')).not.toBeInTheDocument()
  expect(screen.queryByText('/weɪk ʌp/')).not.toBeInTheDocument()
  expect(screen.queryByText('I wake up early')).not.toBeInTheDocument()
  expect(view.container.querySelector('img')).toBeNull()
  view.rerender(<FlashcardSession {...base} card={card} flipped />)
  expect(screen.getByText('wake up')).toBeVisible()
  expect(screen.getByText('/weɪk ʌp/')).toBeVisible()
  expect(screen.getByText('acordar')).toBeVisible()
})

it('pairs reviewed art with a cue and keeps text and audio if the picture fails', () => {
  const play = vi.fn()
  const card = {
    ...base.card!,
    frontPrompt: 'My phone is at 1%. It is about to ___.',
    imageSupportsPrompt: true,
  }
  const view = render(
    <FlashcardSession
      {...base}
      card={card}
      audio={{ label: 'Listen', onFrontPlay: play, onBackPlay: vi.fn() }}
    />,
  )
  expect(screen.getByText(card.frontPrompt)).toBeVisible()
  const picture = view.container.querySelector('img')
  expect(picture).toHaveAttribute('src', card.image!.src)
  fireEvent.error(picture!)
  expect(view.container.querySelector('img')).toBeNull()
  expect(screen.queryByText('💬')).not.toBeInTheDocument()
  expect(screen.getByText(card.frontPrompt)).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'Listen' }))
  expect(play).toHaveBeenCalledOnce()
})

it('delegates audio, flip, exit and rating without scheduling or duplicating calls', () => {
  const onFlip = vi.fn(),
    onRate = vi.fn(),
    front = vi.fn(),
    back = vi.fn()
  const flipRef = createRef<HTMLButtonElement>(),
    rateRef = createRef<HTMLButtonElement>()
  const props = {
    ...base,
    onFlip,
    onRate,
    flipButtonRef: flipRef,
    firstRatingRef: rateRef,
    audio: { label: 'Listen', onFrontPlay: front, onBackPlay: back },
  }
  const view = render(<FlashcardSession {...props} />)
  fireEvent.click(screen.getByRole('button', { name: 'Listen' }))
  fireEvent.click(screen.getByRole('button', { name: 'Flip' }))
  fireEvent.click(screen.getByRole('button', { name: 'Back' }))
  expect(front).toHaveBeenCalledTimes(1)
  expect(onFlip).toHaveBeenCalledTimes(1)
  expect(base.backAction.onClick).toHaveBeenCalledTimes(1)
  expect(flipRef.current).toBe(screen.getByRole('button', { name: 'Flip' }))
  expect(
    screen.queryByRole('button', { name: /Again/ }),
  ).not.toBeInTheDocument()
  view.rerender(<FlashcardSession {...props} flipped />)
  expect(
    view.container.querySelector('[data-ui-flashcard-face="front"]'),
  ).toHaveAttribute('inert')
  fireEvent.click(screen.getByRole('button', { name: 'Listen' }))
  fireEvent.click(screen.getByRole('button', { name: /Again/ }))
  expect(back).toHaveBeenCalledTimes(1)
  expect(onRate).toHaveBeenCalledExactlyOnceWith('again')
  expect(rateRef.current).toBe(screen.getByRole('button', { name: /Again/ }))
})

it('locks controls during feedback and leaves completion content consumer-owned', () => {
  const onRate = vi.fn()
  const view = render(
    <FlashcardSession
      {...base}
      flipped
      disabled
      onRate={onRate}
      feedback={<p role="status">Saving</p>}
    />,
  )
  expect(screen.getByRole('button', { name: /Easy/ })).toBeDisabled()
  fireEvent.click(screen.getByRole('button', { name: /Easy/ }))
  expect(onRate).not.toHaveBeenCalled()
  expect(screen.getByRole('status')).toHaveTextContent('Saving')
  view.rerender(
    <FlashcardSession {...base} card={undefined}>
      <h2>Complete</h2>
    </FlashcardSession>,
  )
  expect(screen.getByRole('heading', { name: 'Complete' })).toBeInTheDocument()
  expect(view.container.querySelector('[data-ui-flashcard-stage]')).toBeNull()
})

it('falls back only for a failed card image, not the next image', () => {
  const view = render(<FlashcardSession {...base} />)
  fireEvent.error(view.container.querySelector('img')!)
  expect(view.container.querySelector('img')).toBeNull()
  view.rerender(
    <FlashcardSession
      {...base}
      card={{ ...base.card!, id: 'sleep', image: { src: '/sleep.webp' } }}
    />,
  )
  expect(view.container.querySelector('img')).toHaveAttribute(
    'src',
    '/sleep.webp',
  )
})

it('keeps an active media error inside the shared frame', () => {
  const view = render(
    <FlashcardSession {...base}>
      <p role="alert">Audio could not play</p>
    </FlashcardSession>,
  )
  expect(
    view.container.querySelector('[data-ui-flashcard-session]'),
  ).toContainElement(screen.getByRole('alert'))
})

it('keeps atlas art and the full example through front/back interaction', () => {
  const onFlip = vi.fn(),
    onRate = vi.fn()
  const props: FlashcardSessionProps = {
    ...base,
    onFlip,
    onRate,
    card: {
      ...base.card!,
      image: {
        src: '/six-actions.webp',
        alt: 'A woman carrying a box',
        region: {
          columns: 3,
          rows: 2,
          column: 0,
          row: 0,
          sourceAspectRatio: 1.5,
        },
      },
    },
  }
  const view = render(<FlashcardSession {...props} />)
  expect(
    screen.getByRole('img', { name: 'A woman carrying a box' }),
  ).toBeVisible()
  expect(view.container.querySelector('img')).toBeNull()
  expect(screen.getByText('I wake up early')).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'Flip' }))
  expect(onFlip).toHaveBeenCalledTimes(1)
  view.rerender(<FlashcardSession {...props} flipped />)
  expect(screen.getByText('Eu acordo cedo')).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: /Easy/ }))
  expect(onRate).toHaveBeenCalledExactlyOnceWith('easy')
})

it('keeps an image retrieval target on the back when explicitly requested', () => {
  const props = { ...base, card: { ...base.card!, hideFrontText: true } }
  const { rerender } = render(<FlashcardSession {...props} />)
  expect(screen.queryByText('wake up')).not.toBeInTheDocument()
  expect(screen.queryByText('I wake up early')).not.toBeInTheDocument()
  rerender(<FlashcardSession {...props} flipped />)
  expect(screen.getByText('wake up')).toBeVisible()
})
