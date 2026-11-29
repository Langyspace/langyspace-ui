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
  'extra-dev-study': {
    title: 'Find two short viral videos',
    instruction:
      'Set YouTube to English. Find two short videos about things you like and bring both links to your next class',
    reviewInstruction:
      'Show me the two videos you found. Which one did you like more? Why?',
    steps: {
      lang: 'pt-BR',
      items: [
        'No YouTube, abra Configurações. Em Idiomas, selecione English como idioma do app.',
        'Escolha dois vídeos curtos com muitas visualizações e falas em inglês sobre algo que você gosta.',
        'Use Compartilhar para copiar os links. Leve os dois para a próxima aula.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('../A104/ViralVideoMissionVisual'))
        .ViralVideoMissionVisual,
    })),
  },
  'extra-dev-first-day': {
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
  'extra-dev-change-review': {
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
}

export const getExposureMission = (materialKey: string) => missions[materialKey]
