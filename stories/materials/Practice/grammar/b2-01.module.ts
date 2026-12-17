import grammarAudio1 from '../assets/quiz-audio/ec15526ce51286906b58823f9e099bbce2a1bd9e939d91aacad3b172c38ff8fb.mp3'
import grammarAudio2 from '../assets/quiz-audio/63bb01c18902db5415023b64e98d424021bf850d5a6e63b3df21c23ba50c6a3e.mp3'
import grammarAudio3 from '../assets/quiz-audio/1d568742f60a0e83496b33339776e96ccb5845fa0958a4ccf4f30262938aee09.mp3'
import grammarAudio4 from '../assets/quiz-audio/cc18eaa906aa63320a2753fa11f87eae777095fb08cd7d7162431617762bd32d.mp3'
import grammarAudio5 from '../assets/quiz-audio/9e69e64dd7775f255d23533f8a51a4d5113bdb69828501d057b382a91a45468a.mp3'
import grammarAudio6 from '../assets/quiz-audio/7190dc76b53b4995786dc84073c86013f369a059e3a526c6b774c43be524ff16.mp3'
import grammarAudio7 from '../assets/quiz-audio/67b8ca6535e89309d9eeb6bd7a4f5b4f7a0063132d523a8a7d030a914141d685.mp3'
import grammarAudio8 from '../assets/quiz-audio/b35bd9b9ee5cd5e4ac4ced21c8a7f7ac2aa9fbe060e17692c7a71d59ae8a7ef2.mp3'
import grammarAudio9 from '../assets/quiz-audio/614c94221e4b73e97b43e58a46b9f1d538c37d9458e44c6d8a6046d8bf506789.mp3'
import grammarAudio10 from '../assets/quiz-audio/7b02f2388bd435bb56fc40103dc4c08664301dbc0a14ea2a2b1d7a9673143dee.mp3'
import grammarAudio11 from '../assets/quiz-audio/38865691d4a16956000d81399d9dd4ff237f4d272f22d9fb7dd75b7039bbf171.mp3'
import grammarAudio12 from '../assets/quiz-audio/c576eb2ff63f68bbc2e35f65729ff425852efe8e0059ee3d30cd57061b4ab00b.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/b2-01.module'
import quiz from './b2-01.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-b2-01-q01.prompt',
      text: 'I was ___ the map when my phone died.',
      src: grammarAudio1,
    },
    {
      id: 'course-b2-01-q01.completion',
      text: 'I was checking the map when my phone died.',
      src: grammarAudio2,
    },
    {
      id: 'course-b2-01-q02.prompt',
      text: 'My phone suddenly ___ out of battery.',
      src: grammarAudio3,
    },
    {
      id: 'course-b2-01-q02.completion',
      text: 'My phone suddenly ran out of battery.',
      src: grammarAudio4,
    },
    {
      id: 'course-b2-01-q03.prompt',
      text: 'I realised I had ___ my charger at home.',
      src: grammarAudio5,
    },
    {
      id: 'course-b2-01-q03.completion',
      text: 'I realised I had left my charger at home.',
      src: grammarAudio6,
    },
    {
      id: 'course-b2-01-q04.prompt',
      text: 'I’d been ___ the GPS for hours by then.',
      src: grammarAudio7,
    },
    {
      id: 'course-b2-01-q04.completion',
      text: 'I’d been using the GPS for hours by then.',
      src: grammarAudio8,
    },
    {
      id: 'course-b2-01-q05.prompt',
      text: 'While we ___ looking for a socket, the train arrived.',
      src: grammarAudio9,
    },
    {
      id: 'course-b2-01-q05.completion',
      text: 'While we were looking for a socket, the train arrived.',
      src: grammarAudio10,
    },
    {
      id: 'course-b2-01-q06.prompt',
      text: 'By then, the last bus had ___ without us.',
      src: grammarAudio11,
    },
    {
      id: 'course-b2-01-q06.completion',
      text: 'By then, the last bus had gone without us.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
