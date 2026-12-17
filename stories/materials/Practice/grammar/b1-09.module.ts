import grammarAudio1 from '../assets/quiz-audio/f7c90a41c497cbd08740c35a38a722e967f53a8bdd9dff51183cfa568ba2cc20.mp3'
import grammarAudio2 from '../assets/quiz-audio/c4863f5999561280b42cc8a3c23ae6936bb3f4b9a7005f814c30a94c20079f4e.mp3'
import grammarAudio3 from '../assets/quiz-audio/d67994c23aa3fe0a916786982ea67bb02a374971a22ac2df04233cbd56f2af5d.mp3'
import grammarAudio4 from '../assets/quiz-audio/fab72a936012d6a57eac967714cd083191f8d1955f29a4fe3fc1ea3e6eee770e.mp3'
import grammarAudio5 from '../assets/quiz-audio/059c3872301e8807d4528031d5629962e895c5aabd54c04b5037c47a34cd07a4.mp3'
import grammarAudio6 from '../assets/quiz-audio/848d1e7ce9e2a7613a63039c913ad5fe1beab571f0ec2f7c285f6104c570ad24.mp3'
import grammarAudio7 from '../assets/quiz-audio/b26db5a5c91655c3d0255b241721950013c2971db61a58bbd0e2e09daa83b6da.mp3'
import grammarAudio8 from '../assets/quiz-audio/0d04bc09ce8e0eea3924436135574605d0c9ed8748f13844d2578b63a46ab0fc.mp3'
import grammarAudio9 from '../assets/quiz-audio/66623e25d80c48444afd8ffa6fdbf9b775a0ba041aadd919ac9b142d016ea7b7.mp3'
import grammarAudio10 from '../assets/quiz-audio/93adf76b82d322e618c2ed7fd220310c7ca3ea2110ad5aa8601cf8cbe1305410.mp3'
import grammarAudio11 from '../assets/quiz-audio/6f9c937645a1c7854f788cadf89d41f22c6529dd121fb3cceb27a02f4d831fad.mp3'
import grammarAudio12 from '../assets/quiz-audio/9d84934bf6315931a05ebcc97143284ec337b4b238477aef640ab916bd3d0b6d.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/b1-09.module'
import quiz from './b1-09.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-b1-09-q01.prompt',
      text: 'My bike was ___ last night.',
      src: grammarAudio1,
    },
    {
      id: 'course-b1-09-q01.completion',
      text: 'My bike was stolen last night.',
      src: grammarAudio2,
    },
    {
      id: 'course-b1-09-q02.prompt',
      text: 'Both wheels ___ removed yesterday.',
      src: grammarAudio3,
    },
    {
      id: 'course-b1-09-q02.completion',
      text: 'Both wheels were removed yesterday.',
      src: grammarAudio4,
    },
    {
      id: 'course-b1-09-q03.prompt',
      text: 'A similar bike has ___ found nearby.',
      src: grammarAudio5,
    },
    {
      id: 'course-b1-09-q03.completion',
      text: 'A similar bike has been found nearby.',
      src: grammarAudio6,
    },
    {
      id: 'course-b1-09-q04.prompt',
      text: 'Has the owner been ___ yet?',
      src: grammarAudio7,
    },
    {
      id: 'course-b1-09-q04.completion',
      text: 'Has the owner been contacted yet?',
      src: grammarAudio8,
    },
    {
      id: 'course-b1-09-q05.prompt',
      text: 'The lights haven’t ___ recovered yet.',
      src: grammarAudio9,
    },
    {
      id: 'course-b1-09-q05.completion',
      text: 'The lights haven’t been recovered yet.',
      src: grammarAudio10,
    },
    {
      id: 'course-b1-09-q06.prompt',
      text: 'Where was the bike last ___ before the theft?',
      src: grammarAudio11,
    },
    {
      id: 'course-b1-09-q06.completion',
      text: 'Where was the bike last seen before the theft?',
      src: grammarAudio12,
    },
  ],
}

export default prepared
