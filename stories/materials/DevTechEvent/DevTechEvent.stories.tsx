import type { Meta, StoryObj } from '@storybook/react-vite'
import { DevTechEventLesson } from './DevTechEventLesson'

const meta = {
  title: 'Materials/Developer English/Tech event',
  component: DevTechEventLesson,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof DevTechEventLesson>

export default meta
type Story = StoryObj<typeof meta>

export const Cover: Story = {}
export const Vocabulary: Story = { args: { initialPageId: 'vocabulary' } }
export const GuidedConversation: Story = { args: { initialPageId: 'dialogue' } }
export const RolePlay: Story = { args: { initialPageId: 'role-play' } }
