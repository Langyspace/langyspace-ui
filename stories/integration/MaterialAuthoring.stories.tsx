import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  CalendarDay,
  CalendarMonthGrid,
  VocabularyControls,
  ConnectionSignal,
  SimulationIcon,
  SlideAudioAction,
  SlideTitle,
  PictureImage,
  materialProfile,
} from '@langyspace/ui/materials'

function AuthoringExample({ onPlay }: { onPlay: () => void }) {
  return (
    <>
      <SlideTitle
        title="Listening"
        action={
          <SlideAudioAction context="Sample" status="idle" onClick={onPlay} />
        }
      />
      <ConnectionSignal />
      <SimulationIcon name="mic" />
      <PictureImage src={materialProfile} alt="Sample profile" />
      <VocabularyControls showInitial={false} onToggleInitial={() => {}} />
      <CalendarMonthGrid>
        <CalendarDay day="7">Wednesday</CalendarDay>
      </CalendarMonthGrid>
    </>
  )
}
const meta = {
  title: 'Materials/Authoring contracts',
  component: AuthoringExample,
  args: { onPlay: fn() },
} satisfies Meta<typeof AuthoringExample>
export default meta
export const LessonParts: StoryObj<typeof meta> = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Play dialogue: Sample' }),
    )
    await expect(args.onPlay).toHaveBeenCalledTimes(1)
  },
}
