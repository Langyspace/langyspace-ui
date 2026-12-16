export const topics = [
  {
    label: 'Clothes',
    turns: [
      [
        'What are you wearing today?',
        'Describe your clothes',
        'Today I’m wearing …',
        'Today I’m wearing jeans and a T-shirt',
      ],
      [
        'What do you usually wear to a party?',
        'Describe a usual outfit',
        'I usually wear …',
        'I usually wear a black dress',
      ],
      [
        'What do you like about that outfit?',
        'Give a reason',
        'I like it because …',
        'I like it because it’s comfortable',
      ],
    ],
  },
  {
    label: 'Home',
    turns: [
      [
        'Are you decorating your home this year?',
        'Say yes or no and add a detail',
        'This year I’m … / I’m not …',
        'No, I’m not. I’m visiting my family',
      ],
      [
        'Who usually decorates your home?',
        'Say who, or say no one',
        'Usually, … / Nobody …',
        'My sister usually decorates it',
      ],
      [
        'How do you like your home to look?',
        'Describe your style',
        'I like …',
        'I like simple decorations and warm colors',
      ],
    ],
  },
  {
    label: 'Lights',
    turns: [
      [
        'Are you using Christmas lights this year?',
        'Say where, or explain why not',
        'I’m using … / I’m not using …',
        'I’m using some on my balcony',
      ],
      [
        'Do you prefer white lights or colorful ones?',
        'Give your preference',
        'I prefer … / I don’t like …',
        'I prefer colorful ones',
      ],
      [
        'What do you notice in your neighborhood?',
        'Describe a street or a window',
        'Some people …',
        'Some people put lights in their windows',
      ],
    ],
  },
  {
    label: 'People',
    turns: [
      [
        'Who are you spending time with this week?',
        'Talk about this week',
        'I’m spending time …',
        'I’m spending time with my cousin',
      ],
      [
        'What do you usually do together?',
        'Describe a routine, together or alone',
        'We usually … / I usually …',
        'We usually cook together',
      ],
      [
        'What’s different this week?',
        'Mention a change or say it’s the same',
        'This week, …',
        'This week we’re eating out',
      ],
    ],
  },
  {
    label: 'TV',
    turns: [
      [
        'Are you watching any shows these days?',
        'Name a show or another activity',
        'I’m watching … / I’m not …',
        'No, I’m reading a book these days',
      ],
      [
        'What do you usually watch after dinner?',
        'Talk about a typical evening',
        'I usually … / I don’t …',
        'I don’t usually watch TV after dinner',
      ],
      [
        'How do you like to relax?',
        'Give one more detail',
        'I like to …',
        'I like to listen to music before bed',
      ],
    ],
  },
] as const

export const interview = [
  {
    id: 'week',
    question: 'Pick a topic and ask me about this week',
    cue: 'Ask about a current activity',
    hint: 'Are you … this week?',
    model: 'Are you watching a new show this week?',
  },
  {
    id: 'habit',
    question: 'Now ask me about my routine',
    cue: 'Ask about the same topic',
    hint: 'Do you usually …?',
    model: 'Do you usually watch TV after dinner?',
  },
  {
    id: 'detail',
    question: 'What else would you like to know?',
    cue: 'Follow up on my answer',
    hint: 'What …? / Who … with?',
    model: 'What do you like to do in the evening?',
  },
]
