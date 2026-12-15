import grammarAudio1 from '../assets/quiz-audio/8cd45dbd6741c01de30b4d567f943092131b1891049d82d82dc2f501987c35e5.mp3'
import grammarAudio2 from '../assets/quiz-audio/5b60ae04b284fec191f4beec0f106169c1c52e996ff40614930332229a7f324f.mp3'
import grammarAudio3 from '../assets/quiz-audio/953b5d5c3c27d452aac57eb24e8ef6ce6d662c9a326eab8a711d547da761a841.mp3'
import grammarAudio4 from '../assets/quiz-audio/f034b8802a5341c440de00bccfbb396dd82df78dfac94e71fcc2a02058b4ab1f.mp3'
import grammarAudio5 from '../assets/quiz-audio/c4bcbd377a21c221a5cd696a9bb74e919a5c4cc499b0fe0a8df81e01ad73c18a.mp3'
import grammarAudio6 from '../assets/quiz-audio/0da42af7177b004c7f69850f98e694a41f89e5efe699ee7ebd8d65c10e9b905b.mp3'
import grammarAudio7 from '../assets/quiz-audio/9120b33de477c33021a4a0de7c373f8ff392c105c81265d7d722651d762f84e4.mp3'
import grammarAudio8 from '../assets/quiz-audio/e43a9f9c9f916f335b869f7f5434ac303c17a0f27051eee3a335247253f2f0a3.mp3'
import grammarAudio9 from '../assets/quiz-audio/088f3d53eb2113215fa0923946609202bfc7253499934298b4690d463fe5dedc.mp3'
import grammarAudio10 from '../assets/quiz-audio/86ed61417efe8decbf247657b54323a35eac320bc34b31620085a27c94848bc3.mp3'
import grammarAudio11 from '../assets/quiz-audio/1b9eee926a28b1ece4fcf5f7e08d4957aa72becd350a5f4a8a0a1289f400cec5.mp3'
import grammarAudio12 from '../assets/quiz-audio/93d0337319fa278b19a04ca7cdab154e1ea414a8290f493bf126a3da2b83b0b0.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/b1-11.module'
import quiz from './b1-11.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-b1-11-q01.prompt',
      text: 'The woman ___ is dancing with Leo is my aunt.',
      src: grammarAudio1,
    },
    {
      id: 'course-b1-11-q01.completion',
      text: 'The woman who is dancing with Leo is my aunt.',
      src: grammarAudio2,
    },
    {
      id: 'course-b1-11-q02.prompt',
      text: 'I love the song ___ they’re playing.',
      src: grammarAudio3,
    },
    {
      id: 'course-b1-11-q02.completion',
      text: 'I love the song that they’re playing.',
      src: grammarAudio4,
    },
    {
      id: 'course-b1-11-q03.prompt',
      text: 'This is the club ___ we first met.',
      src: grammarAudio5,
    },
    {
      id: 'course-b1-11-q03.completion',
      text: 'This is the club where we first met.',
      src: grammarAudio6,
    },
    {
      id: 'course-b1-11-q04.prompt',
      text: 'The club ___ opened last week is packed.',
      src: grammarAudio7,
    },
    {
      id: 'course-b1-11-q04.completion',
      text: 'The club which opened last week is packed.',
      src: grammarAudio8,
    },
    {
      id: 'course-b1-11-q05.prompt',
      text: 'The guests who ___ upstairs are my cousins.',
      src: grammarAudio9,
    },
    {
      id: 'course-b1-11-q05.completion',
      text: 'The guests who are upstairs are my cousins.',
      src: grammarAudio10,
    },
    {
      id: 'course-b1-11-q06.prompt',
      text: 'That’s the jacket ___ I borrowed from Leo.',
      src: grammarAudio11,
    },
    {
      id: 'course-b1-11-q06.completion',
      text: 'That’s the jacket which I borrowed from Leo.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
