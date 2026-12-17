import grammarAudio1 from '../assets/quiz-audio/f744985b9c54117e107d5005b1400103a51247a0b6a1324d65521d53c1a8bb90.mp3'
import grammarAudio2 from '../assets/quiz-audio/3711ad5891bfbacd9fa556f2749fa58c3e9c04f7f629a7cf7e7f4c596478f031.mp3'
import grammarAudio3 from '../assets/quiz-audio/7546b2bd65203bea925d147d70e44ea55b3687c283133e6a3978ff5e0e8a0401.mp3'
import grammarAudio4 from '../assets/quiz-audio/843122d544c6ec92bf6c68dd631e30a61f248ff6a966d3da1626ca59463346c5.mp3'
import grammarAudio5 from '../assets/quiz-audio/9c89c9b913e87015e0c085045cb4ca5f0bc3008ea4329c839b15fb347a2b7456.mp3'
import grammarAudio6 from '../assets/quiz-audio/e87c07d2232bfc6d338072efc3492f9b40875aa99b2922c738894859572513fb.mp3'
import grammarAudio7 from '../assets/quiz-audio/3689ae9a70a531b02ff664cfa8dec690cb67bb49c474dc11e3e140ddca4bdcb1.mp3'
import grammarAudio8 from '../assets/quiz-audio/2864c5b7d4fbabb536b75b140c0687e671e3a5b522eb8bae9c2c2646ec889bd0.mp3'
import grammarAudio9 from '../assets/quiz-audio/7f0ab6c7548fec859d5cf12f4431d29fa896fe039285792f4ec08033a34333e0.mp3'
import grammarAudio10 from '../assets/quiz-audio/5966c2661676a3aa79cc1dfeaebe967abe7a57df4000d9c1879449ab5900fb4c.mp3'
import grammarAudio11 from '../assets/quiz-audio/55fd970b636b9a46b6eaf361b5a45ab388a3d5ce3a75d37659577467e3791a7b.mp3'
import grammarAudio12 from '../assets/quiz-audio/216015819bac0580fe895cb59f8c2c26c80d9e617617c9319d13175aff630cc5.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './b1-12.json'
import asset0 from '../../Course/assets/audio/B112-D81.1.mp3'
import asset1 from '../../Course/assets/audio/B112-D81.2.mp3'
import asset2 from '../../Course/assets/audio/B112-D81.3.mp3'
import asset3 from '../../Course/assets/audio/B112-D81.4.mp3'
import asset4 from '../../Course/assets/audio/B112-D81.5.mp3'
import asset5 from '../../Course/assets/audio/B112-D81.6.mp3'
import asset6 from '../../Course/assets/audio/B112-D81.7.mp3'
import asset7 from '../../Course/assets/audio/B112-D81.8.mp3'
import asset8 from '../assets/characters/kim.webp'
import asset9 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-b1-12-q01.prompt',
      text: 'I stay home ___ it’s quiet.',
      src: grammarAudio1,
    },
    {
      id: 'course-b1-12-q01.completion',
      text: 'I stay home because it’s quiet.',
      src: grammarAudio2,
    },
    {
      id: 'course-b1-12-q02.prompt',
      text: 'I was late ___ the traffic.',
      src: grammarAudio3,
    },
    {
      id: 'course-b1-12-q02.completion',
      text: 'I was late because of the traffic.',
      src: grammarAudio4,
    },
    {
      id: 'course-b1-12-q03.prompt',
      text: 'I like the office ___ it’s noisy.',
      src: grammarAudio5,
    },
    {
      id: 'course-b1-12-q03.completion',
      text: 'I like the office although it’s noisy.',
      src: grammarAudio6,
    },
    {
      id: 'course-b1-12-q04.prompt',
      text: 'The train was late, ___ I missed the meeting.',
      src: grammarAudio7,
    },
    {
      id: 'course-b1-12-q04.completion',
      text: 'The train was late, so I missed the meeting.',
      src: grammarAudio8,
    },
    {
      id: 'course-b1-12-q05.prompt',
      text: 'The office is noisy, ___ I still focus well there.',
      src: grammarAudio9,
    },
    {
      id: 'course-b1-12-q05.completion',
      text: 'The office is noisy, but I still focus well there.',
      src: grammarAudio10,
    },
    {
      id: 'course-b1-12-q06.prompt',
      text: 'I worked from home ___ the noise at the office.',
      src: grammarAudio11,
    },
    {
      id: 'course-b1-12-q06.completion',
      text: 'I worked from home because of the noise at the office.',
      src: grammarAudio12,
    },
    {
      id: 'b1-12.shadowing.01',
      text: 'Do you work better at home or in an office?',
      src: asset0,
    },
    {
      id: 'b1-12.shadowing.02',
      text: 'At home, usually, because I can concentrate without interruptions.',
      src: asset1,
    },
    {
      id: 'b1-12.shadowing.03',
      text: 'I understand that. However, I miss the quick conversations with the team.',
      src: asset2,
    },
    {
      id: 'b1-12.shadowing.04',
      text: 'Me too. Although I prefer home, I wouldn’t want to work alone all week.',
      src: asset3,
    },
    {
      id: 'b1-12.shadowing.05',
      text: 'Would a hybrid routine solve that?',
      src: asset4,
    },
    {
      id: 'b1-12.shadowing.06',
      text: 'It could, if we agree on the office days. Otherwise we might all come in separately.',
      src: asset5,
    },
    {
      id: 'b1-12.shadowing.07',
      text: 'Good point. We could have two shared team days and keep the rest flexible.',
      src: asset6,
    },
    {
      id: 'b1-12.shadowing.08',
      text: 'That’s worth trying. Let’s check whether it gives us enough quiet time too.',
      src: asset7,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset8,
    '/flashcards/course-characters/ana/image.webp': asset9,
  },
}
export default prepared
