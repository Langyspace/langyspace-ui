export interface LessonExposureMission {
  title: string
  instruction: string
  support?: { text: string; lang?: string }
  illustration: {
    src: string
    alt: string
    width: number
    height: number
  }
}
