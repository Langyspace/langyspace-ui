import { fireEvent, render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { QuizSession } from '../../../src/components/Quiz/QuizSession'
const header = {
  name: 'Introductions',
  counter: '1/6',
  progress: 0.1,
  backLabel: 'Voltar',
  onBack: () => {},
}
describe('QuizSession controlled Student surface', () => {
  it('delegates answer and next actions without owning scoring or persistence', () => {
    const select = vi.fn(),
      next = vi.fn()
    const question = {
      level: 'A1',
      counter: 'Questão 1 de 6',
      detail: 'Gramática · 6 min',
      prompt: 'Choose the correct sentence',
      context: 'Talking about your home country',
      options: [
        { id: 'a', label: 'I’m from Brazil' },
        { id: 'b', label: 'I from Brazil' },
      ],
      onSelect: select,
    }
    const { rerender } = render(
      <QuizSession aria-label="Quiz" header={header} question={question} />,
    )
    fireEvent.click(screen.getByRole('button', { name: /I’m from Brazil/ }))
    expect(select).toHaveBeenCalledExactlyOnceWith('a')
    expect(screen.queryByText('Isso mesmo!')).not.toBeInTheDocument()
    rerender(
      <QuizSession
        header={header}
        question={{
          ...question,
          options: question.options.map((option) => ({
            ...option,
            disabled: true,
          })),
          feedback: { tone: 'correct', content: 'Isso mesmo!' },
          nextAction: { label: 'Próxima', onClick: next },
        }}
      />,
    )
    expect(screen.getByText('Isso mesmo!')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Próxima' }))
    expect(next).toHaveBeenCalledOnce()
    fireEvent.click(screen.getByRole('button', { name: /I’m from Brazil/ }))
    expect(select).toHaveBeenCalledOnce()
  })
  it('keeps replay independent of choosing or advancing and supports result content', () => {
    const replay = vi.fn(),
      select = vi.fn()
    const { rerender } = render(
      <QuizSession
        header={header}
        question={{
          level: 'B1',
          counter: '1/6',
          detail: 'Gramática',
          prompt: 'Complete the sentence',
          narrationAction: <button onClick={replay}>Ouvir o enunciado</button>,
          options: [
            { id: 'a', label: 'have' },
            { id: 'b', label: 'has' },
          ],
          onSelect: select,
        }}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Ouvir o enunciado' }))
    expect(replay).toHaveBeenCalledOnce()
    expect(select).not.toHaveBeenCalled()
    rerender(
      <QuizSession header={{ ...header, counter: '6/6', progress: 1 }}>
        <p>Resultado da atividade</p>
      </QuizSession>,
    )
    expect(screen.getByText('Resultado da atividade')).toBeVisible()
    expect(screen.queryByText('Complete the sentence')).not.toBeInTheDocument()
  })
  it('server-renders the shared header and question without browser media APIs', () => {
    const html = renderToString(
      <QuizSession
        header={header}
        question={{
          level: 'C1',
          counter: '1/6',
          detail: 'Grammar',
          prompt: 'Which form fits?',
          options: [{ id: 'a', label: 'Had I known' }],
          onSelect: () => {},
        }}
      />,
    )
    expect(html).toContain('lsui-sc-quiz-session')
    expect(html).toContain('Had I known')
    expect(html).not.toContain('<audio')
  })
  it('preserves the preview scroll during feedback and returns to the question start when advancing', () => {
    const question = {
      level: 'A2',
      counter: '1/6',
      detail: 'Gramática',
      prompt: 'Choose the correct question',
      options: [
        { id: 'a', label: 'Do you going?' },
        { id: 'b', label: 'Are you going?' },
      ],
      onSelect: vi.fn(),
    }
    const { container, rerender } = render(
      <QuizSession
        presentation="preview"
        header={header}
        question={question}
      />,
    )
    const root = container.querySelector('[data-ui-quiz-session]')!
    root.scrollTop = 90
    rerender(
      <QuizSession
        presentation="preview"
        header={header}
        question={{
          ...question,
          feedback: { tone: 'correct', content: 'Use are antes de you.' },
        }}
      />,
    )
    expect(container.querySelector('[data-ui-quiz-session]')).toBe(root)
    expect(root.scrollTop).toBe(90)
    rerender(
      <QuizSession
        presentation="preview"
        header={header}
        question={{
          ...question,
          counter: '2/6',
          prompt: 'Complete the sentence',
        }}
      />,
    )
    expect(container.querySelector('[data-ui-quiz-session]')!.scrollTop).toBe(0)
    expect(screen.getByText('Complete the sentence')).toBeVisible()
  })
  it.each(['correct', 'wrong'] as const)(
    'keeps the question and both choices available after a %s preview answer',
    (outcome) => {
      const next = vi.fn()
      const options = [
        {
          id: 'a',
          label: 'go',
          state:
            outcome === 'correct' ? ('correct' as const) : ('dim' as const),
          disabled: true,
        },
        {
          id: 'b',
          label: 'going',
          state: outcome === 'wrong' ? ('wrong' as const) : ('dim' as const),
          disabled: true,
        },
      ]
      const question = {
        level: 'A1',
        counter: 'Questão 1 de 6',
        detail: 'Gramática',
        prompt: 'Complete the sentence',
        context: 'Let’s ___ to the park',
        options,
        onSelect: vi.fn(),
      }
      const { rerender } = render(
        <QuizSession
          presentation="preview"
          header={header}
          question={question}
        />,
      )
      expect(screen.getByRole('button', { name: /^A go$/ })).toBeInTheDocument()
      expect(
        screen.getByRole('button', { name: /^B going$/ }),
      ).toBeInTheDocument()
      const answered = {
        ...question,
        feedback: {
          tone: outcome,
          content: 'Depois de let’s, usamos go',
        },
        nextAction: { label: 'Próxima', onClick: next },
      }
      rerender(
        <QuizSession
          presentation="preview"
          header={header}
          question={answered}
        />,
      )
      expect(screen.getByRole('button', { name: /^A go$/ })).toBeDisabled()
      expect(screen.getByRole('button', { name: /^B going$/ })).toBeDisabled()
      expect(screen.getByText('Complete the sentence')).toBeVisible()
      expect(screen.getByText('Let’s ___ to the park')).toBeVisible()
      expect(screen.getByText('Depois de let’s, usamos go')).toBeVisible()
      fireEvent.click(screen.getByRole('button', { name: 'Próxima' }))
      expect(next).toHaveBeenCalledOnce()
      rerender(<QuizSession header={header} question={answered} />)
      expect(screen.getByRole('button', { name: /^A go$/ })).toBeInTheDocument()
      expect(
        screen.getByRole('button', { name: /^B going$/ }),
      ).toBeInTheDocument()
    },
  )
})
