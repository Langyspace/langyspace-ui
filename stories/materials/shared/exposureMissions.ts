import { lazy, type ComponentType } from 'react'

interface ExposureMission {
  title: string
  instruction: string
  reviewInstruction: string
  steps: { lang: string; items: readonly string[] }
  Visual: ComponentType
}

const missions: Partial<Record<string, ExposureMission>> = {
  'a1-01': {
    title: 'Use YouTube in English',
    instruction:
      'Set YouTube to English and find a creator who makes videos you like.',
    reviewInstruction:
      'Did you try YouTube in English? Talk about a video you found or one you’d like to watch',
    steps: {
      lang: 'pt-BR',
      items: [
        'Abra o perfil e toque em Configurações.',
        'Em Idiomas, abra Idioma do app e selecione English.',
        'Procure um criador que faça em inglês o tipo de vídeo que você já gosta de ver.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('../A101/YouTubeVideoPreview'))
        .YouTubeVideoPreview,
    })),
  },
  'a1-04': {
    title: 'Follow three English-speaking creators',
    instruction:
      'Find three channels in English about things you like. Watch one short video a day this week',
    reviewInstruction:
      'What kind of videos did you find? Tell your teacher about one you watched or would like to watch',
    steps: {
      lang: 'pt-BR',
      items: [
        'Pesquise em inglês um assunto que você já gosta de acompanhar. Exemplo: morning routine.',
        'Inscreva-se em três canais que publicam vídeos em inglês.',
        'Nesta semana, assista a um vídeo curto por dia de um desses canais.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('../A104/CreatorMissionVisual'))
        .CreatorMissionVisual,
    })),
  },
  'extra-dev-study': {
    title: 'Try a coding tutorial in English',
    instruction:
      'Set YouTube to English, then try one step from a tutorial for your practice project',
    reviewInstruction:
      'Talk about the tutorial you watched or the one you’d like to try. What step did you try or would you try first?',
    steps: {
      lang: 'en',
      items: [
        'Open YouTube’s language settings and choose English.',
        'Find a tutorial in English for something you want to build.',
        'Watch the first five minutes and try one step.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('./DevImmersionVisuals')).CodingTutorialVisual,
    })),
  },
  'extra-dev-first-day': {
    title: 'Listen to a stand-up in English',
    instruction:
      'Listen to a short developer update in English and practise giving your own',
    reviewInstruction:
      'Share one thing you heard if you watched a stand-up. Then use the board to give your own update',
    steps: {
      lang: 'en',
      items: [
        'Search for “developer daily stand-up example”.',
        'Listen for what’s done, what’s next and what’s blocked.',
        'Say your own update aloud using the same structure.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('./DevImmersionVisuals')).StandupVisual,
    })),
  },
  'extra-dev-change-review': {
    title: 'Read a real code review',
    instruction:
      'Read one review comment in English on a public pull request and practise replying aloud',
    reviewInstruction:
      'What change did the reviewer ask for? Use your comment or the example on screen, then reply as the author',
    steps: {
      lang: 'en',
      items: [
        'Find a public pull request with review comments in an open-source project.',
        'Choose one comment in English and work out what the reviewer wants changed.',
        'Say how you’d reply as the author.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('./DevImmersionVisuals')).CodeReviewVisual,
    })),
  },
}

export const getExposureMission = (materialKey: string) => missions[materialKey]
