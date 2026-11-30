import quizEditorial20261129_06 from '../assets/quiz-audio/5cfba576cb0b544c5f9917fe0c91aa1c9ddc9f49dce262a150f10ad87cc47121.mp3'
import quizEditorial20261129_03 from '../assets/quiz-audio/09e70d5e766c05f16605c28e05a4586cf0a6de49b46fb103d185b42b4bb00730.mp3'
import quiz01Prompt from '../assets/quiz-audio/90c571916bb6984e47c7f3d8ea41116054b7ea78096127e762908c6703bc0542.mp3'
import quiz04Prompt from '../assets/quiz-audio/32c4300c4609cf1c65cff068bf838c2f307d4098be6f4410366827a5bc875080.mp3'
import quiz06Completion from '../assets/quiz-audio/7f41487f73b0f2c39066cb0635acd596fe901b5f4ce75d0cd34cabb0121e5b32.mp3'
import quiz92_course_a2_01_q05 from '../assets/quiz-audio/8db653d2a6ca8d28eced33a161a94f8846032cecb5260a6db44e62372a23004e.mp3'
import quiz92_course_a2_01_q02 from '../assets/quiz-audio/d8843b2f509f832f1e7b5f263dc6716e464a7a02955b636299ac5d09b5d13213.mp3'
import quizNarration1 from '../assets/quiz-audio/4caac02f64412371da694554b853d6967e21a6a46d7c9470b79f9ef41b474c3f.mp3'
import quizNarration2 from '../assets/quiz-audio/ecf3a88d6b055f7aacb68d976126d6c3436d0a1b5e9b78197929c4b7b8c1b063.mp3'
import quizNarration4 from '../assets/quiz-audio/9844306a02189d6870e6e27dbe7c005f79ee3e5c4d0708c3eb0f34d0f0d2c7b0.mp3'
import quizNarration5 from '../assets/quiz-audio/f70ee40f6e33acbd68e5ec4077247e8459c6c8f98eca19414d5fa2d356a1a4c3.mp3'
import quizNarration6 from '../assets/quiz-audio/0d7c9103300a3f5e348fdc9e8f14958fe48aae60f3263ca9aa7e54dd4daac20a.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './a2-01.json'
import asset0 from '../../Course/assets/audio/legacy-A201-a201.dialogue.anna-ben.01.mp3'
import asset1 from '../../Course/assets/audio/legacy-A201-a201.dialogue.anna-ben.02.mp3'
import asset2 from '../../Course/assets/audio/legacy-A201-a201.dialogue.anna-ben.03.mp3'
import asset3 from '../../Course/assets/audio/legacy-A201-a201.dialogue.anna-ben.04.mp3'
import asset4 from '../../Course/assets/audio/legacy-A201-a201.dialogue.anna-ben.05.mp3'
import asset5 from '../../Course/assets/audio/legacy-A201-a201.dialogue.anna-ben.06.mp3'
import asset6 from '../assets/characters/anna.webp'
import asset7 from '../assets/characters/ben.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-a2-01-q01.prompt',
      text: 'Complete the sentence. ___ making coffee',
      src: quiz01Prompt,
    },
    {
      id: 'course-a2-01-q01.completion',
      text: 'She’s making coffee',
      src: quizNarration1,
    },
    {
      id: 'course-a2-01-q02.prompt',
      text: 'Is this sentence correct? She usually work from home',
      src: quiz92_course_a2_01_q02,
    },
    {
      id: 'course-a2-01-q02.completion',
      text: 'She usually works from home',
      src: quizNarration2,
    },
    {
      id: 'course-a2-01-q03.prompt',
      text: 'Choose the correct question. Option one: What are you usually cook. Option two: What do you usually cook.',
      src: quizEditorial20261129_03,
    },
    {
      id: 'course-a2-01-q03.completion',
      text: 'What do you usually cook?',
      src: quizNarration4,
    },
    {
      id: 'course-a2-01-q04.prompt',
      text: 'Complete the sentence. What ___ cooking?',
      src: quiz04Prompt,
    },
    {
      id: 'course-a2-01-q04.completion',
      text: 'What are you cooking?',
      src: quizNarration5,
    },
    {
      id: 'course-a2-01-q05.prompt',
      text: 'Is this sentence correct? He doesn’t watch TV in the morning',
      src: quiz92_course_a2_01_q05,
    },
    {
      id: 'course-a2-01-q05.completion',
      text: 'He doesn’t watch TV in the morning',
      src: quizNarration6,
    },
    {
      id: 'course-a2-01-q06.prompt',
      text: 'Which sentence describes this temporary change. The staff normally work on Mondays. This Monday they have the day off. Option one: They aren’t working this Monday. Option two: They don’t work on Mondays.',
      src: quizEditorial20261129_06,
    },
    {
      id: 'course-a2-01-q06.completion',
      text: 'They aren’t working this Monday.',
      src: quiz06Completion,
    },
    { id: 'a2-01.shadowing.01', text: 'Hey! What are you doing?', src: asset0 },
    {
      id: 'a2-01.shadowing.02',
      text: "I'm cooking dinner. What about you?",
      src: asset1,
    },
    { id: 'a2-01.shadowing.03', text: "I'm watching a movie.", src: asset2 },
    {
      id: 'a2-01.shadowing.04',
      text: 'Nice! Do you usually watch movies at night?',
      src: asset3,
    },
    {
      id: 'a2-01.shadowing.05',
      text: 'Yes, but I usually read before bed. Do you cook every day?',
      src: asset4,
    },
    {
      id: 'a2-01.shadowing.06',
      text: "Not really. I usually order food, but today I'm making pasta.",
      src: asset5,
    },
  ],
  images: {
    '/flashcards/course-characters/anna/image.webp': asset6,
    '/flashcards/course-characters/ben/image.webp': asset7,
  },
}
export default prepared
