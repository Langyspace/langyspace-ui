import grammarAudio1 from '../assets/quiz-audio/179c809beda0b832797afe2493f1019762307b2662d41263df6085ac872272d0.mp3'
import grammarAudio2 from '../assets/quiz-audio/adf6487bbe170acdaf5ca767bbbe565da0ce177786d3671a3e01f85359babc5a.mp3'
import grammarAudio3 from '../assets/quiz-audio/6fc8841176674ea5f1fda73141ff4699dcdcc2e2d3ef9a17a39741f1d60c55ca.mp3'
import grammarAudio4 from '../assets/quiz-audio/bea7f042f0a7e2ae63aa67089f5dc58554a5ac6f26b8ed83084d0307b42781b6.mp3'
import grammarAudio5 from '../assets/quiz-audio/a353ee9594a3d8911282c7ed974fd01f222b7c35d014f31dff71855c49f022fa.mp3'
import grammarAudio6 from '../assets/quiz-audio/6c4db333ccfd7781cd31ea4903670d1a3dec1ae1ad9b581384593ee6672760c2.mp3'
import grammarAudio7 from '../assets/quiz-audio/69ea851ded7837aeee027cb8a01127bcb13c8e592283bf23b0349a44b3c97b0a.mp3'
import grammarAudio8 from '../assets/quiz-audio/c733a78fec212b05b890bac5ec7df5a0ab3bde9a94c0fbdb6993a3377bf02b41.mp3'
import grammarAudio9 from '../assets/quiz-audio/f3fd41a47fdc077e79c9bd59fb1956379b5d3f291080f11fc5726968b714c8aa.mp3'
import grammarAudio10 from '../assets/quiz-audio/34573441e03933735ca542fe81442ce68d5d0c4872358466cce528ad4dcb612c.mp3'
import grammarAudio11 from '../assets/quiz-audio/9cace68554eeb5201fa4b3a3d4fe85bd836d5fd0dff36dc24314fd026470b0ca.mp3'
import grammarAudio12 from '../assets/quiz-audio/3175779c464b2344d7aee7001ab0cd5b0945224d67ed2b367ef46f793d4ccc3f.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/b1-08.module'
import quiz from './b1-08.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-b1-08-q01.prompt',
      text: 'I used to ___ to work in winter.',
      src: grammarAudio1,
    },
    {
      id: 'course-b1-08-q01.completion',
      text: 'I used to cycle to work in winter.',
      src: grammarAudio2,
    },
    {
      id: 'course-b1-08-q02.prompt',
      text: 'I’m used to ___ in the rain now.',
      src: grammarAudio3,
    },
    {
      id: 'course-b1-08-q02.completion',
      text: 'I’m used to cycling in the rain now.',
      src: grammarAudio4,
    },
    {
      id: 'course-b1-08-q03.prompt',
      text: 'She’s getting used to ___ up early.',
      src: grammarAudio5,
    },
    {
      id: 'course-b1-08-q03.completion',
      text: 'She’s getting used to getting up early.',
      src: grammarAudio6,
    },
    {
      id: 'course-b1-08-q04.prompt',
      text: 'We didn’t use to ___ gloves.',
      src: grammarAudio7,
    },
    {
      id: 'course-b1-08-q04.completion',
      text: 'We didn’t use to wear gloves.',
      src: grammarAudio8,
    },
    {
      id: 'course-b1-08-q05.prompt',
      text: 'Are you used to ___ on the left?',
      src: grammarAudio9,
    },
    {
      id: 'course-b1-08-q05.completion',
      text: 'Are you used to driving on the left?',
      src: grammarAudio10,
    },
    {
      id: 'course-b1-08-q06.prompt',
      text: 'It took me weeks to get used to ___ alone.',
      src: grammarAudio11,
    },
    {
      id: 'course-b1-08-q06.completion',
      text: 'It took me weeks to get used to living alone.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
