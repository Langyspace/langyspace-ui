import grammarAudio1 from '../assets/quiz-audio/14fd239a58b5c2b61d63166dd15ccbf1a1ab6bcc64c09006af77f228b8cf87e9.mp3'
import grammarAudio2 from '../assets/quiz-audio/d62b0e2ba935fc54d047bdfeedebae53be5fa8489d3ab113f1780fbc6a545d7d.mp3'
import grammarAudio3 from '../assets/quiz-audio/d68e14531f9424031178a834dbfbccec9c02d71de8ce875b593cdaafff17f6b9.mp3'
import grammarAudio4 from '../assets/quiz-audio/b5ae949d13c556e598cff96d1d6b74117b57f1ada17523057f9654d6b1ce6365.mp3'
import grammarAudio5 from '../assets/quiz-audio/fd946d280094ddf622a7ac8933202f3dc9104115c56f53ccd2e799fbca22465f.mp3'
import grammarAudio6 from '../assets/quiz-audio/c3641fc1b7785f110d4842c9a859cb305b275820448ccee26b702501fa157672.mp3'
import grammarAudio7 from '../assets/quiz-audio/896bff99f6409ba698220f9029ec69118a13b92a331b7c52c88ba487a806426c.mp3'
import grammarAudio8 from '../assets/quiz-audio/abf27c79a54a8da2e009b58f5c599965c235a483e575a8816b5d7e9163132336.mp3'
import grammarAudio9 from '../assets/quiz-audio/d719efafbb496712715493b60f40245d112756ed58b0376ef4b5a89051606672.mp3'
import grammarAudio10 from '../assets/quiz-audio/7ab70a06b8c545f7f9fd67d18dd8d33898b6793892018a3a18eb9117df23fdb6.mp3'
import grammarAudio11 from '../assets/quiz-audio/9bcca113efda00a54139634773feb26bdc1746451d3bf855b5fab9c7023cb4ad.mp3'
import grammarAudio12 from '../assets/quiz-audio/7c2bf82b3b26dc17cfcc9b5089bed6a252dd740475f5fe0ef9321a019395cac6.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './b1-03.json'
import asset0 from '../../Course/assets/audio/B103-D81.1.mp3'
import asset1 from '../../Course/assets/audio/B103-D81.2.mp3'
import asset2 from '../../Course/assets/audio/B103-D81.3.mp3'
import asset3 from '../../Course/assets/audio/B103-D81.4.mp3'
import asset4 from '../../Course/assets/audio/B103-D81.5.mp3'
import asset5 from '../../Course/assets/audio/B103-D81.6.mp3'
import asset6 from '../../Course/assets/audio/B103-D81.7.mp3'
import asset7 from '../../Course/assets/audio/B103-D81.8.mp3'
import asset8 from '../assets/characters/kim.webp'
import asset9 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-b1-03-q01.prompt',
      text: 'The show had already ___ by eight.',
      src: grammarAudio1,
    },
    {
      id: 'course-b1-03-q01.completion',
      text: 'The show had already started by eight.',
      src: grammarAudio2,
    },
    {
      id: 'course-b1-03-q02.prompt',
      text: 'She realised she had ___ her wristband.',
      src: grammarAudio3,
    },
    {
      id: 'course-b1-03-q02.completion',
      text: 'She realised she had forgotten her wristband.',
      src: grammarAudio4,
    },
    {
      id: 'course-b1-03-q03.prompt',
      text: 'They hadn’t ___ the time.',
      src: grammarAudio5,
    },
    {
      id: 'course-b1-03-q03.completion',
      text: 'They hadn’t checked the time.',
      src: grammarAudio6,
    },
    {
      id: 'course-b1-03-q04.prompt',
      text: 'Where ___ they gone before the show?',
      src: grammarAudio7,
    },
    {
      id: 'course-b1-03-q04.completion',
      text: 'Where had they gone before the show?',
      src: grammarAudio8,
    },
    {
      id: 'course-b1-03-q05.prompt',
      text: 'The show ___ begun by the time we arrived.',
      src: grammarAudio9,
    },
    {
      id: 'course-b1-03-q05.completion',
      text: 'The show had begun by the time we arrived.',
      src: grammarAudio10,
    },
    {
      id: 'course-b1-03-q06.prompt',
      text: 'By the time we sat down, the band had already ___ twice.',
      src: grammarAudio11,
    },
    {
      id: 'course-b1-03-q06.completion',
      text: 'By the time we sat down, the band had already played twice.',
      src: grammarAudio12,
    },
    {
      id: 'b1-03.shadowing.01',
      text: 'Did you enjoy the show, or was the whole evening difficult?',
      src: asset0,
    },
    {
      id: 'b1-03.shadowing.02',
      text: 'The show was great, but it had already started when we arrived.',
      src: asset1,
    },
    {
      id: 'b1-03.shadowing.03',
      text: 'What time did you get there?',
      src: asset2,
    },
    {
      id: 'b1-03.shadowing.04',
      text: 'At eight twenty. We’d left late, and I’d forgotten my wristband at home.',
      src: asset3,
    },
    {
      id: 'b1-03.shadowing.05',
      text: 'Oh no. Couldn’t you just show your ticket?',
      src: asset4,
    },
    {
      id: 'b1-03.shadowing.06',
      text: 'The person at the entrance sent us to the help desk. We missed the opening act.',
      src: asset5,
    },
    {
      id: 'b1-03.shadowing.07',
      text: 'At least you got in eventually. What would you check next time?',
      src: asset6,
    },
    {
      id: 'b1-03.shadowing.08',
      text: 'I’d check the ticket and wristband before leaving, and allow more time.',
      src: asset7,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset8,
    '/flashcards/course-characters/ana/image.webp': asset9,
  },
}
export default prepared
