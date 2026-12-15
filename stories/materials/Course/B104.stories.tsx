import type { Meta, StoryObj } from '@storybook/react-vite'
import { CourseLesson } from './CourseLesson'

const meta = {
  title: 'Materials/B1.04',
  component: CourseLesson,
  parameters: { layout: 'fullscreen' },
  args: { materialKey: 'b1-04', initialPageId: 's1' },
  tags: ['visual-review'],
} satisfies Meta<typeof CourseLesson>
export default meta
type Story = StoryObj<typeof meta>
export const CompleteLesson: Story = {}
export const Warmup: Story = { args: { initialPageId: 's_warmup1' } }
export const LongSituation: Story = { args: { initialPageId: 's_warmup6' } }
export const WeekendTrip: Story = { args: { initialPageId: 's_dialogue1' } }
export const TravelPlans: Story = { args: { initialPageId: 's_dialogue2' } }
export const Comprehension: Story = { args: { initialPageId: 's_dialogue3' } }
export const Abilities: Story = { args: { initialPageId: 's_personal' } }
export const MustAndMight: Story = { args: { initialPageId: 's_grammar' } }
export const CanAndCant: Story = { args: { initialPageId: 's_can' } }
export const Deductions: Story = { args: { initialPageId: 's_phone' } }
export const CorrectTheForm: Story = { args: { initialPageId: 's_form' } }
export const Compare: Story = { args: { initialPageId: 's_compare' } }
export const FirstDay: Story = { args: { initialPageId: 's_work1' } }
export const FirstDayAlternatives: Story = {
  args: { initialPageId: 's_work2' },
}
export const YourWorkOrSchool: Story = { args: { initialPageId: 's_mission' } }
export const Rules: Story = { args: { initialPageId: 's_rules' } }
export const Possibilities: Story = { args: { initialPageId: 's_plans' } }
export const MakeAGuess: Story = { args: { initialPageId: 's_deductions' } }
export const FreeConversation: Story = {
  args: { initialPageId: 'free-conversation' },
}
