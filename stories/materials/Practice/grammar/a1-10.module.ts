import grammarAudio1 from '../assets/quiz-audio/f85561c337e45ee5dacc802bf38ae6146d434fc693d933d461888b871c01577a.mp3'
import grammarAudio2 from '../assets/quiz-audio/f41955bfed1c7b8a0c98634d513f3c9d7a3dd6953773021b8bf2c674491d62b6.mp3'
import grammarAudio3 from '../assets/quiz-audio/3616b4c328a3b223adf599f2ffec0e795267f2537038224402b7b4963a1b2f50.mp3'
import grammarAudio4 from '../assets/quiz-audio/8087cdd3f95310bd4658f277d9d6e15f072baabf134caf493a1114fdc1f01f9d.mp3'
import grammarAudio5 from '../assets/quiz-audio/98fb3b95e54b143068715a3fee21876af3c62a7128979711952bdc4f35437da0.mp3'
import grammarAudio6 from '../assets/quiz-audio/4fdb447a69bc231300f2dee4c9db8bc8e69a22c8cefd9bcd8d474d5e44fefd11.mp3'
import grammarAudio7 from '../assets/quiz-audio/d1dbd560c44e91df00e24e88719c60f69c501d0ecdd33ad2ef8faa57308d36a9.mp3'
import grammarAudio8 from '../assets/quiz-audio/5d69011af139e99846014cd3be7dc7cc5915bb17a53b1b11501bf74e69935159.mp3'
import grammarAudio9 from '../assets/quiz-audio/1854c2469282dab2b0b2034247be29ea36bc7b5b353dbbdc1c85b98da5f5cd55.mp3'
import grammarAudio10 from '../assets/quiz-audio/a20717e1397fedccaae38215d02f1ccda3154fb0bbbe187b8b97529c2073468d.mp3'
import grammarAudio11 from '../assets/quiz-audio/96faacaefb60db923ebb66516289c9f8d69f31adff4d9ccd50634857b5a7b89a.mp3'
import grammarAudio12 from '../assets/quiz-audio/1b91fa8a543d1a375aca7996e3219e9932de359fdc5ec46ae8811be7e992743f.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a1-10.module'
import quiz from './a1-10.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a1-10-q01.prompt',
      text: 'Can I have ___ sandwich, please?',
      src: grammarAudio1,
    },
    {
      id: 'course-a1-10-q01.completion',
      text: 'Can I have a sandwich, please?',
      src: grammarAudio2,
    },
    {
      id: 'course-a1-10-q02.prompt',
      text: 'I’d like ___ orange juice, please.',
      src: grammarAudio3,
    },
    {
      id: 'course-a1-10-q02.completion',
      text: 'I’d like some orange juice, please.',
      src: grammarAudio4,
    },
    {
      id: 'course-a1-10-q03.prompt',
      text: 'We don’t have ___ milk left.',
      src: grammarAudio5,
    },
    {
      id: 'course-a1-10-q03.completion',
      text: 'We don’t have any milk left.',
      src: grammarAudio6,
    },
    {
      id: 'course-a1-10-q04.prompt',
      text: 'Can I have ___ slice of cake?',
      src: grammarAudio7,
    },
    {
      id: 'course-a1-10-q04.completion',
      text: 'Can I have a slice of cake?',
      src: grammarAudio8,
    },
    {
      id: 'course-a1-10-q05.prompt',
      text: 'Do you have ___ clean cups?',
      src: grammarAudio9,
    },
    {
      id: 'course-a1-10-q05.completion',
      text: 'Do you have any clean cups?',
      src: grammarAudio10,
    },
    {
      id: 'course-a1-10-q06.prompt',
      text: 'Sorry, I ordered ___ iced tea.',
      src: grammarAudio11,
    },
    {
      id: 'course-a1-10-q06.completion',
      text: 'Sorry, I ordered an iced tea.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
