import grammarAudio1 from '../assets/quiz-audio/1750f7e33171445a81b1b0369298aa7b3d938b3549217dd9df8c99300974ae75.mp3'
import grammarAudio2 from '../assets/quiz-audio/965b6df94a0ce9b4062a5c802eff9049ac60164823de86114d1923d4e3a5f986.mp3'
import grammarAudio3 from '../assets/quiz-audio/b776ea4bc9be2e7bef49c5046de1b2b1ad919193eb38302f871d41e452d46c35.mp3'
import grammarAudio4 from '../assets/quiz-audio/fcbc3e3f637a65c37637e5be64473b8ee7b6ba8a004d7207065ab17a1a789bee.mp3'
import grammarAudio5 from '../assets/quiz-audio/07b1e757a9ed2dbf6ff6362738bfd3b6336d7040f3b2b288cf664da47d6f3fee.mp3'
import grammarAudio6 from '../assets/quiz-audio/c9ef1f42b4a26d55a7d7d51b44e9f241ec120985cfaa909511822d7be64389ae.mp3'
import grammarAudio7 from '../assets/quiz-audio/c1801ce0eeec09eff69b20ed9eb5e101434e552ebda15d2d1efb0360f9ec401d.mp3'
import grammarAudio8 from '../assets/quiz-audio/8f9fb5784ac90a9cab77b8181c05e08c6623eeef68cf35f8d0d35115984a0d63.mp3'
import grammarAudio9 from '../assets/quiz-audio/abd4079a3578a6ee942b18aa9e7297377dd99c96a067d658a8d42c0ceba1dc2e.mp3'
import grammarAudio10 from '../assets/quiz-audio/fb70fa233fc275074dc04ae667892d78347f8cdbe90e83e4fede7a23e29122e0.mp3'
import grammarAudio11 from '../assets/quiz-audio/c3a25fba70e22daf8606c4dea7c1cf9d732072c40228a2c3e2cc6c00316709d6.mp3'
import grammarAudio12 from '../assets/quiz-audio/f2aaa4bf9a5288cee906727bebc80e4001add5b167b0f29cf407cff97dc1ab42.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a1-02.module'
import quiz from './a1-02.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a1-02-q01.prompt',
      text: 'What’s ___ first name?',
      src: grammarAudio1,
    },
    {
      id: 'course-a1-02-q01.completion',
      text: 'What’s your first name?',
      src: grammarAudio2,
    },
    {
      id: 'course-a1-02-q02.prompt',
      text: 'This is ___ phone number.',
      src: grammarAudio3,
    },
    {
      id: 'course-a1-02-q02.completion',
      text: 'This is my phone number.',
      src: grammarAudio4,
    },
    {
      id: 'course-a1-02-q03.prompt',
      text: 'How do ___ spell your name?',
      src: grammarAudio5,
    },
    {
      id: 'course-a1-02-q03.completion',
      text: 'How do you spell your name?',
      src: grammarAudio6,
    },
    {
      id: 'course-a1-02-q04.prompt',
      text: 'Is ___ last name Silva?',
      src: grammarAudio7,
    },
    {
      id: 'course-a1-02-q04.completion',
      text: 'Is your last name Silva?',
      src: grammarAudio8,
    },
    {
      id: 'course-a1-02-q05.prompt',
      text: 'I spell ___ name with a Y.',
      src: grammarAudio9,
    },
    {
      id: 'course-a1-02-q05.completion',
      text: 'I spell my name with a Y.',
      src: grammarAudio10,
    },
    {
      id: 'course-a1-02-q06.prompt',
      text: 'What ___ your last name?',
      src: grammarAudio11,
    },
    {
      id: 'course-a1-02-q06.completion',
      text: 'What is your last name?',
      src: grammarAudio12,
    },
  ],
}

export default prepared
