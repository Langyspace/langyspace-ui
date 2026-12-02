import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { CourseLesson } from './CourseLesson'
import goals from './course-goals81.json'
const meta = {
  title: 'Materials/Course · A1–C1',
  component: CourseLesson,
  parameters: { layout: 'fullscreen' },
  args: { materialKey: 'a2-02', initialPageId: 's1' },
  argTypes: { materialKey: { control: 'select', options: Object.keys(goals) } },
} satisfies Meta<typeof CourseLesson>
export default meta
type Story = StoryObj<typeof meta>
export const CompleteLesson: Story = { tags: ['visual-review'] }
export const VisualStory: Story = {
  args: { materialKey: 'a2-02', initialPageId: 's_mission' },
  tags: ['visual-review'],
}
export const OrderPictures: Story = {
  args: { materialKey: 'a2-03', initialPageId: 's_mission' },
  tags: ['visual-review', 'layout-boundary'],
}
export const CompareApartments: Story = {
  args: { materialKey: 'a2-10', initialPageId: 's_mission' },
  tags: ['visual-review'],
}
export const ChangesOnTheMap: Story = {
  args: { materialKey: 'b1-02', initialPageId: 's_mission' },
  tags: ['visual-review'],
}
export const ConflictingSources: Story = {
  args: { materialKey: 'c1-12', initialPageId: 's_source0' },
  tags: ['visual-review', 'layout-boundary'],
}
export const Listening: Story = {
  args: { materialKey: 'c1-12', initialPageId: 's_listening' },
  tags: ['visual-review'],
}
export const FreeConversation: Story = {
  args: { materialKey: 'b2-12', initialPageId: 'free-conversation' },
  tags: ['visual-review'],
}

/** Open one answer, open all, then close all in the real second half of the hybrid-work dialogue. */
export const StableQuestionReveals: Story = {
  args: { materialKey: 'b1-12', initialPageId: 's_dialogue2' },
  tags: ['interaction-regression', 'layout-boundary'],
  play: async ({ canvasElement }) => {
    const slide = await within(canvasElement).findByRole('region', {
      name: 'Guided conversation · 2/2 · Practise the conversation',
    })
    const canvas = within(slide)
    const page = canvas.getByRole('heading', {
      name: /^Practise the conversation/,
    })
    await canvasElement.ownerDocument.fonts.ready
    const toggle = canvas.queryByRole('button', {
      name: 'Questions',
    })
    if (toggle) await userEvent.click(toggle)
    const first = canvas.getByRole('button', {
      name: 'What needs to be agreed for hybrid work to help?',
      exact: true,
    })
    const second = canvas.getByRole('button', {
      name: 'How many shared team days does Kim suggest?',
      exact: true,
    })
    const third = canvas.getByRole('button', {
      name: 'What should they check as well as team contact?',
      exact: true,
    })
    const fit = slide.querySelector<HTMLElement>('[data-slide-fit]')!
    const nextLayout = () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      })
    await nextLayout()
    const titleY = page.getBoundingClientRect().top
    const transform = getComputedStyle(fit).transform
    for (const button of [first, second, third, third, second, first]) {
      const wasOpen = button.getAttribute('aria-expanded') === 'true'
      await userEvent.click(button)
      await nextLayout()
      await expect(button).toHaveAttribute('aria-expanded', String(!wasOpen))
      await expect(getComputedStyle(fit).transform).toBe(transform)
      await expect(
        Math.abs(page.getBoundingClientRect().top - titleY),
      ).toBeLessThan(1)
    }
  },
}

export const ShopWithASpendingLimit: Story = {
  args: { materialKey: 'a1-11', initialPageId: 's_shoppers' },
  tags: ['visual-review', 'layout-boundary'],
}
export const DiscussClues: Story = {
  args: { materialKey: 'b2-04', initialPageId: 'free-conversation' },
  tags: ['visual-review', 'layout-boundary'],
}
export const WeighSources: Story = {
  args: { materialKey: 'c1-03', initialPageId: 'free-conversation' },
  tags: ['visual-review', 'layout-boundary'],
}
