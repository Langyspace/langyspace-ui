import {
  kim as kimAvatar,
  ana as anaAvatar,
} from '../shared/characterPortraits'
import type { SymbolItem } from './A102.types'
export const portraits = { Kim: kimAvatar, Ana: anaAvatar }
export const numbers: readonly SymbolItem[] = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
].map((word, index) => ({
  id: `V.${index}`,
  text: word,
  word,
  symbol: String(index),
}))
// Approximate PT-BR sound tips; the recording remains the English letter name.
const letterNames = [
  'êi',
  'bí',
  'sí',
  'dí',
  'í',
  'éf',
  'djí',
  'êitch',
  'ái',
  'djêi',
  'kêi',
  'él',
  'ém',
  'én',
  'ôu',
  'pí',
  'kiú',
  'ár',
  'és',
  'tí',
  'iú',
  'ví',
  'dábliu',
  'éks',
  'uái',
  'zí',
]
export const letters: readonly SymbolItem[] = [
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
].map((symbol, index) => ({
  id: `A.${symbol}`,
  symbol,
  text: symbol,
  word: letterNames[index]!,
}))
export const numberChecks = [
  {
    id: 'N.1',
    text: '362',
    title: 'What’s the number?',
    options: ['362', '372', '263'],
    correctIndex: 0,
  },
  {
    id: 'N.2',
    text: '409',
    title: 'What’s the number?',
    options: ['419', '409', '490'],
    correctIndex: 1,
  },
  {
    id: 'S.1',
    text: 'L-I-M-A.',
    title: 'What’s the last name?',
    options: ['Lina', 'Lima', 'Lema'],
    correctIndex: 1,
  },
] as const
export const dialogue = [
  {
    id: 'D.1',
    speaker: 'Kim',
    text: 'Hi, Ana! What’s your last name?',
    translation: 'Oi, Ana! Qual é o seu sobrenome?',
  },
  {
    id: 'D.2',
    speaker: 'Ana',
    text: 'My last name is Souza.',
    translation: 'Meu sobrenome é Souza.',
  },
  {
    id: 'D.3',
    speaker: 'Kim',
    text: 'How do you spell it?',
    translation: 'Como se soletra?',
  },
  { id: 'D.4', speaker: 'Ana', text: 'S-O-U-Z-A.', translation: 'S-O-U-Z-A.' },
  {
    id: 'D.5',
    speaker: 'Kim',
    text: 'What’s your phone number?',
    translation: 'Qual é o seu telefone?',
  },
  {
    id: 'D.6',
    speaker: 'Ana',
    text: 'It’s 984 221 507.',
    translation: 'É 984 221 507.',
  },
] as const
export const gaps = [
  {
    id: 'G.1',
    speaker: 'Kim',
    text: 'What’s your first name?',
    translation: 'Qual é o seu primeiro nome?',
    parts: ['What’s ', { id: 'g1', answer: 'your' }, ' first name?'],
  },
  {
    id: 'G.2',
    speaker: 'Ana',
    text: 'My first name is Ana.',
    translation: 'Meu primeiro nome é Ana.',
    parts: [{ id: 'g2', answer: 'My' }, ' first name is Ana.'],
  },
  {
    id: 'G.3',
    speaker: 'Kim',
    text: 'What’s your phone number?',
    translation: 'Qual é o seu telefone?',
    parts: ['What’s your ', { id: 'g3', answer: 'phone number' }, '?'],
  },
  {
    id: 'G.4',
    speaker: 'Ana',
    text: 'It’s 362 409 518.',
    translation: 'É 362 409 518.',
    parts: [{ id: 'g4', answer: 'It’s' }, ' 362 409 518.'],
  },
  {
    id: 'G.5',
    speaker: 'Kim',
    text: 'Is that 362 409 518?',
    translation: 'É 362 409 518?',
    parts: ['Is ', { id: 'g5', answer: 'that' }, ' 362 409 518?'],
  },
  {
    id: 'G.6',
    speaker: 'Ana',
    text: 'Yes, that’s right.',
    translation: 'Sim, está certo.',
    parts: ['Yes, ', { id: 'g6', answer: 'that’s right' }, '.'],
  },
] as const
// The displayed reference gives Ana's real answer; Kim's recordings include deliberate mistakes.
export const callChecks = [
  { id: 'C.1' },
  { id: 'C.2', field: 'first', reply: 'No, sorry. It’s A-N-A.' },
  { id: 'C.3', field: 'last', reply: 'Yes, that’s right. S-O-U-Z-A.' },
  { id: 'C80.4', field: 'phone', reply: 'No, sorry. Five zero seven.' },
] as const
export const contactOptions = [
  { id: 'ana-lima', label: 'Ana Lima', value: '555 0126' },
  { id: 'bia-lima', label: 'Bia Lima', value: '555 0128' },
  { id: 'ana-lira', label: 'Ana Lira', value: '555 0128' },
]
export const prompts = {
  comprehension: [
    {
      id: 'comprehension.1',
      prompt: 'What’s Ana’s last name?',
      answer: 'It’s Souza.',
    },
    {
      id: 'comprehension.2',
      prompt: 'How do you spell Ana’s last name?',
      answer: 'S-O-U-Z-A.',
    },
    {
      id: 'comprehension.3',
      prompt: 'What’s Ana’s phone number?',
      answer: 'It’s 984 221 507.',
    },
  ],
  gaps: [
    {
      id: 'gaps.question.1',
      prompt: 'What’s Ana’s first name?',
      answer: 'It’s Ana.',
    },
    {
      id: 'gaps.question.2',
      prompt: 'What’s the phone number in this conversation?',
      answer: 'It’s 362 409 518.',
    },
    {
      id: 'gaps.question.3',
      prompt: 'Does Kim have the right number?',
      answer: 'Yes. Ana says, “That’s right.”',
    },
  ],
}
export const anaContact = [
  { id: 'first', label: 'First name', value: 'Ana' },
  { id: 'last', label: 'Last name', value: 'Souza' },
  { id: 'phone', label: 'Phone number', value: '984 221 507' },
]
