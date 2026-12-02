import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { DevInterviews131Lesson } from './DevInterviews131Lesson'

const meta = {
  title: 'Materials/Developer English/Interviews',
  component: DevInterviews131Lesson,
  parameters: { layout: 'fullscreen' },
  args: { initialPageId: 'vocabulary' },
} satisfies Meta<typeof DevInterviews131Lesson>
export default meta
type Story = StoryObj<typeof meta>

export const CodingTaskRevealAndReplay: Story = {
  tags: ['visual-review', 'audio-review'],
  play: async ({ canvasElement }) => {
    const slide = within(
      canvasElement.querySelector<HTMLElement>('[data-slide-id="vocabulary"]')!,
    )
    const card = slide.getByRole('button', {
      name: /Interview scene representing a coding task/,
    })
    await userEvent.click(within(card).getByText('?'))
    await expect(
      within(card).getByText('The coding task is to improve a login form.'),
    ).toBeVisible()
    await userEvent.click(card.querySelector('[data-vocabulary-replay]')!)
    await expect(card).toHaveAttribute('aria-expanded', 'true')
    await expect(
      slide.queryByRole('button', { name: 'Show all words' }),
    ).toBeNull()
    for (const unopened of slide.getAllByRole('button', { expanded: false })) {
      await userEvent.click(unopened)
    }
    await userEvent.click(slide.getByRole('button', { name: 'Hide last word' }))
    await expect(slide.getAllByRole('button', { expanded: true })).toHaveLength(
      5,
    )
  },
}
