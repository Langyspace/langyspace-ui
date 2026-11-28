import { ReviewedLesson } from '../shared/ReviewedLesson'
import type { ReviewedPage } from '../shared/ReviewedLesson.types'
import { CountryFeelingRoleplay } from './CountryFeelingRoleplay'
import { MaterialPersonalDialogue } from '../shared/MaterialPersonalDialogue'
import type { MaterialPersonalDialogueTurn } from '../shared/MaterialPersonalDialogue.types'
import personalConversations from './A101.personal-conversations.json'
import type { A101LessonProps } from './A101.types'
import data from './A101.review.json'
import provenance from './audio-provenance.json'
import additions from './audio-provenance80.json'
import restored from './audio-provenance94.json'
import greetings from './audio-provenance107.json'
import conversation from './audio-provenance110.json'

const images = import.meta.glob('./assets/*.{webp,png,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>
const audio = import.meta.glob('./assets/**/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>
const recordings = [
  ...provenance.items,
  ...additions.items,
  ...restored.items,
  ...greetings.items,
  ...conversation.items,
].map((clip) => {
  const src = audio['./' + clip.file]
  if (!src) throw new Error(`Missing prepared A1.01 audio: ${clip.id}`)
  return { id: clip.id, text: clip.text, src }
})
const preparedImage = (name: string) => {
  const src = images[`./assets/${name}.webp`] ?? images[`./assets/${name}.svg`]
  if (!src) throw new Error(`Missing prepared A1.01 picture: ${name}`)
  return src
}
const pages = (data.pages as readonly ReviewedPage[]).map((page) =>
  page.kind === 'vocabulary'
    ? {
        ...page,
        items: page.items.map((item) => {
          const id = item.imageUrl ?? ''
          return { ...item, imageUrl: preparedImage(id) }
        }),
      }
    : page.kind === 'image-choice'
      ? {
          ...page,
          image: {
            ...page.image,
            src: preparedImage(page.image.src),
          },
          imageBadge: page.imageBadge
            ? { ...page.imageBadge, src: preparedImage(page.imageBadge.src) }
            : undefined,
        }
      : page,
)
export function A101Lesson({ initialPageId, learnerName }: A101LessonProps) {
  return (
    <ReviewedLesson
      code={data.code}
      title={data.title}
      pages={pages}
      recordings={recordings}
      initialPageId={initialPageId}
      learnerName={learnerName}
      notesStorageKey="langy-notes:a1-01"
      exposureMission={{
        title: 'Use YouTube in English',
        instruction:
          'Set YouTube to English and watch a short greeting video.',
        steps: {
          lang: 'pt-BR',
          items: [
            'Abra o perfil e toque em Configurações.',
            'Em Idiomas, abra Idioma do app e selecione English.',
            'Veja um vídeo curto em que alguém diga hello.',
          ],
        },
        mediaFrame: 'youtube',
        illustration: {
          src: preparedImage('scene-youtube-greeting'),
          alt: 'Ana watches Kim wave hello in a video on her phone',
          width: 1152,
          height: 864,
        },
      }}
      activities={{
        s_personal111: (
          <MaterialPersonalDialogue
            lines={
              personalConversations.aboutYou as readonly MaterialPersonalDialogueTurn[]
            }
          />
        ),
        s_introducing111: (
          <MaterialPersonalDialogue
            lines={
              personalConversations.someone as readonly MaterialPersonalDialogueTurn[]
            }
          />
        ),
        s10: <CountryFeelingRoleplay />,
        s_roleplay_challenge110: ({ active }) => (
          <CountryFeelingRoleplay challenge active={active} />
        ),
      }}
      freeConversationInstruction="Get to know each other: introduce yourself"
    />
  )
}
