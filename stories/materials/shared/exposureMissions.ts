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
  'extra-dev-study': {
    title: 'Find two short coding videos',
    instruction:
      'Set YouTube to English. Find two short tutorials for your project and bring both links and one tip',
    reviewInstruction:
      'Show me your two videos. Which tip could help your project?',
    steps: {
      lang: 'pt-BR',
      items: [
        'No YouTube, abra Configurações. Em Idiomas, selecione English como idioma do app.',
        'Veja dois tutoriais curtos e falados em inglês sobre algo que quer criar ou um erro que quer resolver no seu projeto.',
        'Leve os dois links para a próxima aula. Prepare uma frase em inglês sobre uma dica que quer testar.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('./DeveloperMissionVisuals')).CodingVideosVisual,
    })),
  },
  'extra-dev-first-day': {
    title: 'Listen to a team at work',
    instruction:
      'Watch a full workplace episode in English. Practise two lines for your first day on a team',
    reviewInstruction:
      'Say one line you practised. How could you use it on your first day?',
    steps: {
      lang: 'pt-BR',
      items: [
        'Escolha um episódio de uma série sobre trabalho em equipe. Assista ao episódio inteiro com áudio e legendas em inglês.',
        'Procure duas falas de alguém recebendo uma tarefa, dando uma atualização ou pedindo ajuda.',
        'Pause e imite o ritmo das duas falas. Leve uma delas para usar numa situação de primeiro dia no time.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('./DeveloperMissionVisuals'))
        .WorkplaceEpisodeVisual,
    })),
  },
  'extra-dev-change-review': {
    title: 'Listen to a podcast about code review',
    instruction:
      'Listen in English and bring one idea for giving or replying to feedback on a change',
    reviewInstruction:
      'Share one idea from the podcast. How would you use it to reply to a reviewer?',
    steps: {
      lang: 'pt-BR',
      items: [
        'Busque um podcast em inglês sobre revisão de código ou feedback em times de desenvolvimento.',
        'Ouça pelo menos 10 minutos. Anote o nome do episódio e uma ideia que entendeu.',
        'Prepare uma frase em inglês usando essa ideia para responder a um comentário de revisão.',
      ],
    },
    Visual: lazy(async () => ({
      default: (await import('./DeveloperMissionVisuals'))
        .CodeReviewPodcastVisual,
    })),
  },
}

export const getExposureMission = (materialKey: string) => missions[materialKey]
