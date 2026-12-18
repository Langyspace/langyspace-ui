import type { Meta, StoryObj } from '@storybook/react-vite'
import FriendsA201Lesson from './FriendsA201Lesson'

const meta = {
  title: 'Materials/Extras/Friends A2.01',
  component: FriendsA201Lesson,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof FriendsA201Lesson>
export default meta
type Story = StoryObj<typeof meta>
export const Christmas: Story = {}
export const Vocabulary: Story = { args: { initialPageId: 'vocabulary' } }
export const WarmUp: Story = { args: { initialPageId: 'lights' } }
export const Video: Story = { args: { initialPageId: 'video' } }
export const Questions: Story = { args: { initialPageId: 'questions' } }
export const Retell: Story = { args: { initialPageId: 'retell' } }
export const Personal: Story = { args: { initialPageId: 'personal' } }
