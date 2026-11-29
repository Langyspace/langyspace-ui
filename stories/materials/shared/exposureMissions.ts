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
      'Set YouTube to English and subscribe to three channels about things you like',
    reviewInstruction:
      'Which channels did you find? Tell me about one you subscribed to or would like to follow',
    steps: {
      lang: 'pt-BR',
      items: [
        'Abra o perfil e toque em Configurações.',
        'Em Idiomas, abra Idioma do app e selecione English.',
        'Inscreva-se em três canais com vídeos em inglês sobre assuntos de que você gosta.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('../A101/YouTubeVideoPreview'))
        .YouTubeVideoPreview,
    })),
  },
  'a1-04': {
    title: 'Find two short viral videos',
    instruction:
      'Pick videos in English about things you like. Bring both links to your next class',
    reviewInstruction:
      'Show me the two videos you found. Which one did you like more? Why?',
    steps: {
      lang: 'pt-BR',
      items: [
        'Busque vídeos curtos sobre algo que você gosta de ver.',
        'Escolha dois vídeos com muitas visualizações e falas em inglês.',
        'Use Compartilhar para copiar os links. Leve os dois para a próxima aula.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('../A104/ViralVideoMissionVisual'))
        .ViralVideoMissionVisual,
    })),
  },
  'a1-12': {
    title: 'Watch an episode in English',
    instruction:
      'Watch a full episode of a series you like. Say a few lines the way the characters say them',
    reviewInstruction:
      'Pick a line you practised. Say it the way the character said it',
    steps: {
      lang: 'pt-BR',
      items: [
        'Escolha uma série de que você já gosta.',
        'Assista a um episódio completo com áudio e legendas em inglês.',
        'Pause e repita algumas falas em voz alta, imitando o ritmo e a entonação dos personagens.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('../Course/SeriesMissionVisual'))
        .SeriesMissionVisual,
    })),
  },
  'a2-01': {
    title: 'Find a podcast in English',
    instruction:
      'Pick a topic you like. Listen during your routine and share one thing you understood next class',
    reviewInstruction:
      'What podcast did you choose? Tell me one thing you understood',
    steps: {
      lang: 'pt-BR',
      items: [
        'Busque um podcast em inglês sobre algo de que você gosta.',
        'Ouça pelo menos 10 minutos enquanto caminha ou faz outra tarefa.',
        'Anote o nome do podcast e uma ideia que entendeu. Conte na próxima aula.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('../A201/PodcastMissionVisual'))
        .PodcastMissionVisual,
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
