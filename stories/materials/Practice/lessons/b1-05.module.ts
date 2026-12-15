import grammarAudio1 from '../assets/quiz-audio/dc5cf7e4ed450e76b0ebc5db7c72b677f3c229208db111389dad85ca8903c825.mp3'
import grammarAudio2 from '../assets/quiz-audio/d783bdddecebfe127e78796a094e858ea7e92182178fc01089c52b9c9acf847d.mp3'
import grammarAudio3 from '../assets/quiz-audio/d33eb8198f3d8c3c116a78b13c3b70490c02472474f97ec07d1ae4adf1a3e34b.mp3'
import grammarAudio4 from '../assets/quiz-audio/9e36e2de8eaf58b91796ed65c4e6e86e5a4974c844d9aba408717b939afecb58.mp3'
import grammarAudio5 from '../assets/quiz-audio/e368a3f7dd8028bf1ef3b6ce4d3a4d60fe523cadb1a6885535edda9d403bcf63.mp3'
import grammarAudio6 from '../assets/quiz-audio/27a85eaa0623a94aa17444ff04d6cf8915ac7ad39265994b9f6b77d3c7e4d6f5.mp3'
import grammarAudio7 from '../assets/quiz-audio/b6d7558b696b6b55c64f484d07698c6e34d9bb16dd69cd61082ed6b5c05ccc17.mp3'
import grammarAudio8 from '../assets/quiz-audio/71d6d5749ad23898b1f7b243468975518fcd9d19aa1203d2f2e82a6619f24400.mp3'
import grammarAudio9 from '../assets/quiz-audio/eafca3333467b3072b7329a72aa9c142ec977c46118e99c25da071a2123e8b38.mp3'
import grammarAudio10 from '../assets/quiz-audio/107d7a74cc198694d912a045d876388a7a2864df9664c3515ad423a7ce215a38.mp3'
import grammarAudio11 from '../assets/quiz-audio/4cb169af9846f47a095d45f8b5a9064196c75d8fb88bf5eca1d2a458844485d2.mp3'
import grammarAudio12 from '../assets/quiz-audio/5e1891927b8374081169e9b0a760cbf3a4c63d0de2e47c71a209413d05d13c97.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './b1-05.json'
import asset0 from '../assets/audio/35cd8918a1ea6d67f1a9feb6be38b621b23c21754852f038b3ed7859c956326a.mp3'
import asset1 from '../assets/audio/20bba570b20cc5650b57d5a5c938ed363a747b209e7aa32e07e5af9796cf030b.mp3'
import asset2 from '../assets/audio/6184c2d01286fbe6929023382a377db6ebde08049cd9897a1b6ce24d9ed1c8fd.mp3'
import asset3 from '../assets/audio/cd3b7393a41d8bff5f7b3e416adfce9351082fdd08d57fe56c475ba30b54ded8.mp3'
import asset4 from '../assets/audio/66fbbfba63b51ce0608be1e9b9d5db5fcf7550276df01ddfee8cb8c350f318dc.mp3'
import asset5 from '../assets/audio/4d69c3b0fb2cfc746429d06f4195cc96846fda6058882495dcc6e3e17aaf0def.mp3'
import asset6 from '../assets/audio/565d5781843d4db8f82c041f47bf0f6d3680131ad8b7a82fc6a49c22ff806c8b.mp3'
import asset7 from '../assets/audio/64f2e798fe86c135be7dde08edc7c0331efc42e578ec908750c2fccd3ea4e9a7.mp3'
import asset8 from '../assets/characters/priya-nair.webp'
import asset9 from '../assets/characters/arjun-mehta.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-b1-05-q01.prompt',
      text: 'He ___ me the time.',
      src: grammarAudio1,
    },
    {
      id: 'course-b1-05-q01.completion',
      text: 'He told me the time.',
      src: grammarAudio2,
    },
    {
      id: 'course-b1-05-q02.prompt',
      text: 'She ___ she was busy.',
      src: grammarAudio3,
    },
    {
      id: 'course-b1-05-q02.completion',
      text: 'She said she was busy.',
      src: grammarAudio4,
    },
    {
      id: 'course-b1-05-q03.prompt',
      text: 'He asked us ___ a key.',
      src: grammarAudio5,
    },
    {
      id: 'course-b1-05-q03.completion',
      text: 'He asked us to leave a key.',
      src: grammarAudio6,
    },
    {
      id: 'course-b1-05-q04.prompt',
      text: 'She asked me ___ early.',
      src: grammarAudio7,
    },
    {
      id: 'course-b1-05-q04.completion',
      text: 'She asked me not to call early.',
      src: grammarAudio8,
    },
    {
      id: 'course-b1-05-q05.prompt',
      text: 'He said he would ___ on Thursday.',
      src: grammarAudio9,
    },
    {
      id: 'course-b1-05-q05.completion',
      text: 'He said he would come on Thursday.',
      src: grammarAudio10,
    },
    {
      id: 'course-b1-05-q06.prompt',
      text: 'Kim ___ Ana that the key was ready.',
      src: grammarAudio11,
    },
    {
      id: 'course-b1-05-q06.completion',
      text: 'Kim told Ana that the key was ready.',
      src: grammarAudio12,
    },
    {
      id: 'b1-05.shadowing.01',
      text: 'I spoke to the building manager about the leak',
      src: asset0,
    },
    { id: 'b1-05.shadowing.02', text: 'Good. What did he say?', src: asset1 },
    {
      id: 'b1-05.shadowing.03',
      text: 'He said the plumber would come on Thursday morning',
      src: asset2,
    },
    { id: 'b1-05.shadowing.04', text: 'Did he say what time?', src: asset3 },
    {
      id: 'b1-05.shadowing.05',
      text: 'Yes. He told me the appointment was between nine and eleven',
      src: asset4,
    },
    {
      id: 'b1-05.shadowing.06',
      text: 'I’ll be at work. Did he ask us to leave a spare key?',
      src: asset5,
    },
    {
      id: 'b1-05.shadowing.07',
      text: 'He did. He asked us to leave it at reception',
      src: asset6,
    },
    {
      id: 'b1-05.shadowing.08',
      text: 'Okay. I’ll do that before I leave',
      src: asset7,
    },
  ],
  images: {
    '/flashcards/course-characters/priya-nair/image.webp': asset8,
    '/flashcards/course-characters/arjun-mehta/image.webp': asset9,
  },
}
export default prepared
