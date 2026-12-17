import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import fluentLicense from './assets/FLUENT-EMOJI-LICENSE.txt?raw'
import flagsLicense from './assets/FLAG-ICONS-LICENSE.txt?raw'
import { MaterialSlideDeck } from '../shared/MaterialSlideDeck'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { WarmUpSection } from './A101.sections'
import { warmUps } from './A101.data'
import { A101Lesson } from './A101Lesson'
const meta = {
  title: 'Materials/A1.01',
  component: A101Lesson,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A1.01: Greetings, seis sentimentos com prática visual, seis países com bandeiras e prática visual, conversa, gramática, escuta, vídeo e apresentação pessoal.\n\n' +
          fluentLicense +
          '\n\nBandeiras: flag-icons 7.5.0\n\n' +
          flagsLicense,
      },
    },
  },
  args: { initialPageId: 'cover', learnerName: '' },
} satisfies Meta<typeof A101Lesson>
export default meta
type Story = StoryObj<typeof meta>
export const CompleteLesson: Story = { tags: ['visual-review'] }
export const Greetings: Story = {
  args: { initialPageId: 's_greetings' },
  tags: ['visual-review', 'audio-review'],
}
export const UndoGreeting: Story = {
  ...Greetings,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvasElement }) => {
    const slide = within(
      canvasElement.querySelector<HTMLElement>(
        '[data-slide-id="s_greetings"]',
      )!,
    )
    await userEvent.click(
      slide.getByRole('button', { name: /as Ana goes to bed/ }),
    )
    await userEvent.click(
      slide.getByRole('button', { name: /shaking right hands/ }),
    )
    await userEvent.click(slide.getByRole('button', { name: 'Hide last word' }))
    await expect(slide.getByText('Good night!')).toBeVisible()
    await expect(slide.getByText('Nice to meet you!')).not.toBeVisible()
  },
}
export const Countries: Story = { args: { initialPageId: 's1' } }
export const RevealCountryCaptions: Story = {
  ...Countries,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  tags: ['visual-review'],
  play: async ({ canvasElement }) => {
    const slide = canvasElement.querySelector<HTMLElement>(
      '[data-slide-id="s1"]',
    )!
    const words = within(slide)
    const pictures = [
      ...slide.querySelectorAll<HTMLImageElement>('button[aria-expanded] img'),
    ]
    const example = words.getByText('I’m from the United States')
    await Promise.all(pictures.map((picture) => picture.decode()))
    await slide.ownerDocument.fonts.ready
    const positions = async () => {
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      )
      return pictures.map((picture) => picture.getBoundingClientRect().toJSON())
    }

    await expect(pictures).toHaveLength(6)
    const grid = pictures[0]!.closest('button')!.parentElement!
    const before = await positions()
    await expect(grid.scrollHeight).toBe(grid.clientHeight)
    await expect(example).not.toBeVisible()
    await userEvent.click(
      words.getByRole('button', { name: 'Hint: first letter' }),
    )
    await expect(example).not.toBeVisible()
    await expect(await positions()).toEqual(before)
    await userEvent.click(pictures[0]!)
    await expect(words.getByText('I’m from Brazil')).toBeVisible()
    await expect(await positions()).toEqual(before)
    await expect(
      words.queryByRole('button', { name: 'Show all words' }),
    ).toBeNull()
    for (const card of words.getAllByRole('button', { expanded: false })) {
      await userEvent.click(card)
    }
    await expect(example).toBeVisible()
    const examplePicture = example.closest('button')!.querySelector('img')!
    await expect(
      example.parentElement!.getBoundingClientRect().top,
    ).toBeLessThan(examplePicture.getBoundingClientRect().bottom)
    await expect(await positions()).toEqual(before)
    await expect(grid.scrollHeight).toBe(grid.clientHeight)
    await userEvent.click(
      words.getByRole('button', { name: 'Reset vocabulary' }),
    )
    await expect(example).not.toBeVisible()
    await expect(await positions()).toEqual(before)
  },
}
export const Feelings: Story = { args: { initialPageId: 's4' } }
export const FeelingsWarmup: Story = {
  args: { initialPageId: 's_visual1' },
  tags: ['visual-review'],
}
export const CountriesWarmup: Story = {
  args: { initialPageId: 's_country107_1' },
  tags: ['visual-review'],
}
export const GreetingsNarrow: Story = {
  ...Greetings,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
}
export const WarmUpWithAnswerSounds: Story = {
  render: () => (
    <MaterialSlideDeck
      label="Optional warm-up reference"
      pageId="warm-up"
      pages={[
        {
          id: 'warm-up',
          label: 'Optional warm-up',
          content: (
            <SlidePage
              columns={1}
              eyebrow="Optional reference"
              title={warmUps[0]!.t}
              instruction="Choose the correct answer"
            >
              <WarmUpSection item={warmUps[0]!} />
            </SlidePage>
          ),
        },
      ]}
    />
  ),
  tags: ['visual-review', 'audio-review'],
}
export const Dialogue: Story = { args: { initialPageId: 's6' } }
export const DialogueInProgress: Story = {
  ...Dialogue,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  tags: ['visual-review'],
  play: async ({ canvasElement }) => {
    const slide = within(
      canvasElement.querySelector<HTMLElement>('[data-current="true"]')!,
    )
    await userEvent.click(
      slide.getByRole('button', {
        name: /^Good morning! What's your name\?$/,
      }),
    )
    await waitFor(() =>
      expect(slide.getByText('Bom dia! Qual é seu nome?')).toBeVisible(),
    )
  },
}
export const PresentBe: Story = {
  args: { initialPageId: 's_be169' },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  tags: ['visual-review'],
}
export const Listening: Story = {
  args: { initialPageId: 's9', learnerName: 'Carla' },
}
const checkActivitySwitch: Story['play'] = async ({ canvasElement, args }) => {
  const page = canvasElement.querySelector<HTMLElement>(
    `[data-slide-id="${args.initialPageId}"]`,
  )!
  const activity = within(page)
  const media = page.querySelector<HTMLElement>('[data-reference-panel]')!
  const questions = page.querySelector<HTMLElement>('[data-question-panel]')!
  const tabs = activity.queryByRole('group', { name: 'Exercise view' })
  if (!tabs) {
    await expect(media).toBeVisible()
    await expect(questions).toBeVisible()
    return
  }
  await document.fonts.ready
  const settle = () =>
    new Promise<void>((done) =>
      requestAnimationFrame(() => requestAnimationFrame(() => done())),
    )
  await settle()
  const origin = tabs.getBoundingClientRect()
  const heading = page.querySelector('h2, h1')!
  const top = heading.getBoundingClientRect().top
  for (const name of ['Questions', /^(Audio|Video|Dialogue)$/]) {
    const button = within(tabs).getByRole('button', { name })
    await userEvent.click(button)
    await settle()
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await expect(name === 'Questions' ? questions : media).toBeVisible()
    await expect(name === 'Questions' ? media : questions).not.toBeVisible()
    const current = tabs.getBoundingClientRect()
    await expect(Math.abs(current.top - origin.top)).toBeLessThan(1)
    await expect(Math.abs(current.height - origin.height)).toBeLessThan(1)
    await expect(
      Math.abs(heading.getBoundingClientRect().top - top),
    ).toBeLessThan(1)
  }
}
export const DialogueOnPhone: Story = {
  ...Dialogue,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: checkActivitySwitch,
}
export const DialogueGapsOnPhone: Story = {
  args: { initialPageId: 's8' },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: async ({ canvasElement }) => {
    const page = canvasElement.querySelector<HTMLElement>(
      '[data-slide-id="s8"]',
    )!
    const gaps = page.querySelectorAll<HTMLButtonElement>('[data-dialogue-gap]')
    await expect(gaps).toHaveLength(6)
    await document.fonts.ready
    const heading = page.querySelector('h2')!
    const width = page.getBoundingClientRect().width
    if (width <= 600) {
      await waitFor(() =>
        expect(heading.getBoundingClientRect().width).toBeGreaterThan(
          width * 0.85,
        ),
      )
    }
    const translations = within(page).getAllByRole('button', {
      name: /^Translation for /,
    })
    await expect(translations).toHaveLength(6)
    const translation = translations[0]!
    const firstGap = gaps[0]!
    await expect(
      firstGap.parentElement?.closest('button, [role="button"]'),
    ).toBeNull()
    await expect(translation).toHaveAttribute('aria-expanded', 'false')
    translation.focus()
    await userEvent.tab()
    await expect(firstGap).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(firstGap).toHaveAttribute('aria-expanded', 'true')
    await expect(translation).toHaveAttribute('aria-expanded', 'false')

    translation.focus()
    await userEvent.keyboard(' ')
    await expect(translation).toHaveAttribute('aria-expanded', 'true')
    const translatedLine = page.ownerDocument.getElementById(
      translation.getAttribute('aria-controls')!,
    )
    await waitFor(() => expect(translatedLine).toBeVisible())
    await expect(firstGap).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(translation)
    await expect(translation).toHaveAttribute('aria-expanded', 'false')

    const height = firstGap.getBoundingClientRect().height
    for (const gap of Array.from(gaps).slice(1)) {
      gap.scrollIntoView({ block: 'nearest' })
      await userEvent.click(gap)
      await expect(gap).toHaveAttribute('aria-expanded', 'true')
      await expect(gap.getBoundingClientRect().height).toBeCloseTo(height, 0)
    }
  },
}
export const ListeningOnPhone: Story = {
  ...Listening,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: checkActivitySwitch,
}
export const WatchAndTalkOnPhone: Story = {
  args: { initialPageId: 's_video_intro' },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  play: checkActivitySwitch,
}
export const Homework: Story = {
  name: 'Use YouTube in English',
  args: { initialPageId: 's13' },
  tags: ['visual-review'],
}
