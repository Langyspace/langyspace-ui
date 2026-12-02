export const materialKey = 'extra-dev-tech-event'
export const title = 'Introduce yourself at a tech event'
export const objective = 'Meet someone new and talk about what you’re learning'

export const vocabularyLaptopExamples = {
  html: '<h1>Hi!</h1>',
  css: 'color: blue;',
} as const

export const vocabulary = [
  {
    id: 'badge',
    label: 'name badge',
    example: 'This is my name badge',
    xPercent: 20.4,
    yPercent: 47.7,
  },
  {
    id: 'workshop',
    label: 'workshop',
    example: 'I’m here for the workshop',
    xPercent: 52.5,
    yPercent: 40.6,
  },
  {
    id: 'demo',
    label: 'demo',
    example: 'Let’s watch the demo',
    xPercent: 84.8,
    yPercent: 37.6,
  },
  {
    id: 'html',
    label: 'HTML',
    example: 'I’m learning HTML',
    xPercent: 19,
    yPercent: 88.5,
    reference: vocabularyLaptopExamples.html,
  },
  {
    id: 'css',
    label: 'CSS',
    example: 'I’m learning CSS',
    xPercent: 52.3,
    yPercent: 89,
    reference: vocabularyLaptopExamples.css,
  },
  {
    id: 'signup',
    label: 'sign-up page',
    example: 'I want to build a sign-up page',
    xPercent: 83,
    yPercent: 82.6,
    reference: 'Name · Email · Sign up',
  },
] as const

export const choices = [
  {
    id: 'badges',
    title: 'What can you pick up here?',
    alt: 'A volunteer offers a name badge by its lanyard',
    options: [
      'You can pick up a laptop.',
      'You can pick up a name badge.',
      'You can pick up a coffee.',
    ],
    correct: 1,
  },
  {
    id: 'workshop',
    title: 'What can you see in this room?',
    alt: 'Two participants practise on their own laptops with an instructor',
    options: [
      'I can see a workshop.',
      'I can see a demo.',
      'I can see a café.',
    ],
    correct: 0,
  },
  {
    id: 'demo',
    title: 'What can you do at this table?',
    alt: 'Two people watch a presenter showing a printed design',
    options: [
      'You can get a name badge.',
      'You can join a workshop.',
      'You can watch a demo.',
    ],
    correct: 2,
  },
  {
    id: 'html',
    title: 'What are you learning at this table?',
    alt: 'A learner studying at a workshop table',
    options: [
      'I’m learning HTML.',
      'I’m learning CSS.',
      'I’m learning English.',
    ],
    correct: 0,
  },
  {
    id: 'people',
    title: 'Who can you talk to about CSS?',
    alt: 'Three attendee profiles with names and learning topics',
    options: ['I can talk to Ana.', 'I can talk to Leo.', 'I can talk to Kim.'],
    correct: 2,
  },
  {
    id: 'sketch',
    title: 'What can you build from this sketch?',
    alt: 'A pencil draws a project in a notebook',
    options: [
      'I can build a game.',
      'I can build a sign-up page.',
      'I can build a home page.',
    ],
    correct: 1,
  },
] as const

export const dialogue = [
  {
    id: 'greeting',
    speaker: 'Kim',
    text: 'Hi! I’m Kim. What’s your name?',
    translation: 'Oi! Eu sou a Kim. Qual é o seu nome?',
  },
  {
    id: 'introduce',
    speaker: 'Ana',
    text: 'I’m Ana. Nice to meet you',
    translation: 'Eu sou a Ana. Prazer em conhecer você.',
  },
  {
    id: 'learning',
    speaker: 'Kim',
    text: 'Nice to meet you, too. What are you learning?',
    translation: 'Prazer em conhecer você também. O que você está aprendendo?',
  },
  {
    id: 'ask-back',
    speaker: 'Ana',
    text: 'I’m learning HTML. What about you?',
    translation: 'Estou aprendendo HTML. E você?',
  },
  {
    id: 'project',
    speaker: 'Kim',
    text: 'I’m learning CSS. What do you want to build?',
    translation: 'Estou aprendendo CSS. O que você quer construir?',
  },
  {
    id: 'signup',
    speaker: 'Ana',
    text: 'I want to build a sign-up page',
    translation: 'Quero criar uma página de cadastro.',
  },
  {
    id: 'invite',
    speaker: 'Kim',
    text: 'Me too! Let’s watch the demo',
    translation: 'Eu também! Vamos ver a demonstração.',
  },
  {
    id: 'leave',
    speaker: 'Ana',
    text: 'Great! Let’s go',
    translation: 'Ótimo! Vamos.',
  },
] as const

export const questions = [
  {
    id: 'html',
    prompt: 'What is Ana learning?',
    hint: 'Look at her answer to “What are you learning?”',
    answer: 'Ana is learning HTML.',
  },
  {
    id: 'project',
    prompt: 'What does Ana want to build?',
    hint: 'Look for “I want to build …”',
    answer: 'Ana wants to build a sign-up page.',
  },
  {
    id: 'demo',
    prompt: 'What does Kim want to watch?',
    hint: 'Look at Kim’s invitation.',
    answer: 'Kim wants to watch the demo.',
  },
]

export const participants = [
  {
    name: 'Ana',
    learning: 'HTML',
    area: 'Workshop',
    action: 'go to the workshop',
  },
  { name: 'Kim', learning: 'CSS', area: 'Demo', action: 'watch the demo' },
] as const

export const personalTurns = [
  {
    id: 'name',
    opening: 'Hi! What’s your name?',
    cue: 'Say your name and say hello',
    hint: 'I’m …',
    example: 'I’m Ana. Nice to meet you',
  },
  {
    id: 'learning',
    opening: 'Nice to meet you! What are you learning?',
    cue: 'Say what you’re learning',
    hint: 'I’m learning …',
    example: 'I’m learning HTML',
  },
  {
    id: 'project',
    opening: 'What do you want to build?',
    cue: 'Tell me what you want to build, or say you’re still choosing',
    hint: 'I want to build … / I’m not sure yet',
    example: 'I want to build a game',
  },
] as const

export const rolePlayCues = [
  {
    id: 'hello',
    cue: 'Say hello and introduce yourself',
    hint: 'Hi, I’m …',
    example: 'Hi, I’m Ana. Nice to meet you',
  },
  {
    id: 'ask',
    cue: 'Ask what they’re learning',
    hint: 'What are you …?',
    example: 'What are you learning?',
  },
  {
    id: 'reply',
    cue: 'Say what you’re learning',
    hint: 'I’m learning …',
    example: 'I’m learning HTML',
  },
  {
    id: 'invite',
    cue: 'Accept or decline the invitation',
    hint: 'Yes, … / No, …',
    example: 'Yes, let’s go! / No, thanks',
  },
] as const

export const homework = {
  title: 'Before next class',
  instruction: 'Find two short videos about building a web page',
  reviewInstruction:
    'Show me the two videos you found. Which one do you want to try?',
  steps: [
    'Set YouTube to English.',
    'Find two short videos.',
    'Bring both links to your next class.',
  ],
} as const
