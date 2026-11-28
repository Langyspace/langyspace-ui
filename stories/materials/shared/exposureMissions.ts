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
}

export const getExposureMission = (materialKey: string) => missions[materialKey]
