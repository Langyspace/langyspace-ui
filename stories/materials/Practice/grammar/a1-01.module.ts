import grammarAudio1 from '../assets/quiz-audio/997b7f83288c0e46233d9bce57f0116791cc1450ca5e80334cb40ca25ea66124.mp3'
import grammarAudio2 from '../assets/quiz-audio/8f48300cc608d7aa29b8d108633905aaf4f67227f8d42085de0c890768e65609.mp3'
import grammarAudio3 from '../assets/quiz-audio/3328af4c536d8fedce7d2a50fc3eeb71516c3260dcfae5c7d853e69c4bf602e2.mp3'
import grammarAudio4 from '../assets/quiz-audio/8874f2966bf87e019f856d7318f1d48b3262a2d44249fc88a13be2c2b98c3c85.mp3'
import grammarAudio5 from '../assets/quiz-audio/9aba9da9580eb8b9dc6ba084af6b3a59df39bba929582a73e19a5c341c9b7241.mp3'
import grammarAudio6 from '../assets/quiz-audio/3df631035aa81435ff5903491a7a658e73f97a828ea66b001f6c4e8a49aa3cc6.mp3'
import grammarAudio7 from '../assets/quiz-audio/21a859a11d578ea62f74916553dc1fcb9fcef5ff4b66bd1ed82e64750f06eb35.mp3'
import grammarAudio8 from '../assets/quiz-audio/24a524f7b7943bebefb96aea0e4fcbff82017f697cc96c00c37741691a52609d.mp3'
import grammarAudio9 from '../assets/quiz-audio/db270f9bf728657906107c35e875b2dd6114c3d30de032c74401f6e9a313d052.mp3'
import grammarAudio10 from '../assets/quiz-audio/0eff9156a6d7500a267ef733d576bb5c5bb7ec8f21682055b27b6115be73d316.mp3'
import grammarAudio11 from '../assets/quiz-audio/2e0e18580a269e21a845bbdf8616434875193f07ee45e5f5e7f39f2718b81a8b.mp3'
import grammarAudio12 from '../assets/quiz-audio/4713a2a6a24cf3349a38e20eb602b386db73f77602f79abab34f5fdf9cce501d.mp3'
import type { PreparedPractice } from '../Practice.types'
import homework from '../lessons/a1-01.module'
import quiz from './a1-01.json'

const prepared: PreparedPractice = {
  ...homework,
  data: {
    ...homework.data,
    first: quiz.first as PreparedPractice['data']['first'],
  },
  recordings: [
    {
      id: 'course-a1-01-q01.prompt',
      text: 'I ___ from Brazil.',
      src: grammarAudio1,
    },
    {
      id: 'course-a1-01-q01.completion',
      text: 'I am from Brazil.',
      src: grammarAudio2,
    },
    {
      id: 'course-a1-01-q02.prompt',
      text: 'My name ___ Leo.',
      src: grammarAudio3,
    },
    {
      id: 'course-a1-01-q02.completion',
      text: 'My name is Leo.',
      src: grammarAudio4,
    },
    {
      id: 'course-a1-01-q03.prompt',
      text: 'How ___ you today?',
      src: grammarAudio5,
    },
    {
      id: 'course-a1-01-q03.completion',
      text: 'How are you today?',
      src: grammarAudio6,
    },
    {
      id: 'course-a1-01-q04.prompt',
      text: 'I ___ not tired today.',
      src: grammarAudio7,
    },
    {
      id: 'course-a1-01-q04.completion',
      text: 'I am not tired today.',
      src: grammarAudio8,
    },
    {
      id: 'course-a1-01-q05.prompt',
      text: 'Where ___ she from?',
      src: grammarAudio9,
    },
    {
      id: 'course-a1-01-q05.completion',
      text: 'Where is she from?',
      src: grammarAudio10,
    },
    {
      id: 'course-a1-01-q06.prompt',
      text: 'My friends and I ___ excited.',
      src: grammarAudio11,
    },
    {
      id: 'course-a1-01-q06.completion',
      text: 'My friends and I are excited.',
      src: grammarAudio12,
    },
  ],
}

export default prepared
