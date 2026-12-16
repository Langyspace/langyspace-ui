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
      'Show me one of your channels. What’s its name? You can start with “It’s …”',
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
      'Show me your two videos. Which one do you like? You can say “I like this one”',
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
  'extra-friends-a201': {
    title: 'Find a funny moment',
    instruction:
      'Watch a short scene in English. What is someone doing now? What do they usually do?',
    reviewInstruction: 'Tell me about the scene. What makes it funny?',
    steps: {
      lang: 'pt-BR',
      items: [
        'Escolha uma cena curta de uma série que você conhece.',
        'Pause em um momento engraçado e descreva a ação com “Right now, …”.',
        'Compare com um hábito ou uma preferência da personagem. Comece com “Usually, …”.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('../Course/SeriesMissionVisual'))
        .SeriesMissionVisual,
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
