import type { Meta, StoryObj } from '@storybook/react-vite'
import { BoardingPassViagem01Lesson } from './BoardingPassViagem01Lesson'

const meta = {
  title: 'Materials/Boarding Pass/Viagem 01 · Check-in, please!',
  component: BoardingPassViagem01Lesson,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof BoardingPassViagem01Lesson>
export default meta
export const Lesson: StoryObj<typeof meta> = {}
export const Warmup: StoryObj<typeof meta> = {
  args: { initialPageId: 'warmup' },
}
export const Vocabulary: StoryObj<typeof meta> = {
  args: { initialPageId: 'vocabulary' },
}
export const Listening: StoryObj<typeof meta> = {
  args: { initialPageId: 'listening' },
}
export const GuidedConversation: StoryObj<typeof meta> = {
  args: { initialPageId: 'guided' },
}
export const Grammar: StoryObj<typeof meta> = {
  args: { initialPageId: 'grammar' },
}
export const Mission: StoryObj<typeof meta> = {
  args: { initialPageId: 'mission' },
}
export const Video: StoryObj<typeof meta> = { args: { initialPageId: 'video' } }
export const Homework: StoryObj<typeof meta> = {
  args: { initialPageId: 'homework' },
}
