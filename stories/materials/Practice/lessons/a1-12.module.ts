import grammarAudio1 from '../assets/quiz-audio/f3ef0fc7cdd6b3601f01e59326b96ad4e8a885e4024b5ab5e59881c9e16d1627.mp3'
import grammarAudio2 from '../assets/quiz-audio/ad30633e74a494ae0a6c0a79cf7ec119a2d3f32add6336df5ce29843ae98701f.mp3'
import grammarAudio3 from '../assets/quiz-audio/d08e3dc3816b789e9dc405bcbec5b8cb0937220002830e6e255772078280488a.mp3'
import grammarAudio4 from '../assets/quiz-audio/2939cacb00f34d1e59ca06be527d0a21e7169153f3527c646adf5e50bacf63ea.mp3'
import grammarAudio5 from '../assets/quiz-audio/fc6a1a7a0b90fc2c68ff1b275c91df9a0388bbb9817276cc6bca2ec5ae84489c.mp3'
import grammarAudio6 from '../assets/quiz-audio/13e2263dd80fff680ef58de824c6500a07f2a84daa9b8924b5d2c48e412a703a.mp3'
import grammarAudio7 from '../assets/quiz-audio/8eeae5705cda634e812496e6b5efb0711aadbcbe40a04c00807a3643b81a03f8.mp3'
import grammarAudio8 from '../assets/quiz-audio/42efe5395445328513d330539eab2498fe52d4f58d4934d076a5c4bdf924cd39.mp3'
import grammarAudio9 from '../assets/quiz-audio/d69977eeea451448d6e8e8517d5428c5f7dad84a1596a8875e72a7c84f43d490.mp3'
import grammarAudio10 from '../assets/quiz-audio/c671ec3edaeac2e8dedcbaca17729b1f832252cba0bebe61b6c9e3105e305d26.mp3'
import grammarAudio11 from '../assets/quiz-audio/9cddf1ffb38e149f26dd21b685dad43f62bc9f677e5844c4478f9078987058bd.mp3'
import grammarAudio12 from '../assets/quiz-audio/9db68095f8529a76a6e98873d6f41049201474f3cb39bdc2281901ce957c443d.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './a1-12.json'
import asset0 from '../assets/audio/1352c9a8f91a3cbc07f350677255cac974883f58d20ac775d9bcb41c0dd09a9a.mp3'
import asset1 from '../assets/audio/a8d8a82269ba4019c85fd7272134bfa8fed001862c90e8f8eb70a626433379d9.mp3'
import asset2 from '../assets/audio/31ee0c79178c6245487c7c23e3c8e22e0cc384a193b25d9a1618e5945ddd8846.mp3'
import asset3 from '../assets/audio/a7f6c2c307727afb6a300ce8dcabeb4d09a8114fcd5120096a7b423214f18078.mp3'
import asset4 from '../assets/audio/fdb34a35ef2bc1885e90858fe976c62caf0ecba8fcbdc12c5cf34f27c94afae8.mp3'
import asset5 from '../assets/audio/4fff1e09bcc8e9a2bd79b6fef9c0f57de80607a9b48f9766519dad6ea4a360d4.mp3'
import asset6 from '../assets/characters/niamh-murphy.webp'
import asset7 from '../assets/characters/cian-walsh.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-a1-12-q01.prompt',
      text: 'Let’s ___ to the park.',
      src: grammarAudio1,
    },
    {
      id: 'course-a1-12-q01.completion',
      text: 'Let’s go to the park.',
      src: grammarAudio2,
    },
    {
      id: 'course-a1-12-q02.prompt',
      text: 'It’s ___ today.',
      src: grammarAudio3,
    },
    {
      id: 'course-a1-12-q02.completion',
      text: 'It’s sunny today.',
      src: grammarAudio4,
    },
    {
      id: 'course-a1-12-q03.prompt',
      text: 'Let’s ___ the train at ten.',
      src: grammarAudio5,
    },
    {
      id: 'course-a1-12-q03.completion',
      text: 'Let’s take the train at ten.',
      src: grammarAudio6,
    },
    {
      id: 'course-a1-12-q04.prompt',
      text: 'The bus leaves ___ nine.',
      src: grammarAudio7,
    },
    {
      id: 'course-a1-12-q04.completion',
      text: 'The bus leaves at nine.',
      src: grammarAudio8,
    },
    {
      id: 'course-a1-12-q05.prompt',
      text: 'Let’s meet ___ the station.',
      src: grammarAudio9,
    },
    {
      id: 'course-a1-12-q05.completion',
      text: 'Let’s meet at the station.',
      src: grammarAudio10,
    },
    {
      id: 'course-a1-12-q06.prompt',
      text: 'It’s ___ outside.',
      src: grammarAudio11,
    },
    {
      id: 'course-a1-12-q06.completion',
      text: 'It’s raining outside.',
      src: grammarAudio12,
    },
    {
      id: 'a1-12.shadowing.01',
      text: 'It’s sunny today. Let’s go to the park',
      src: asset0,
    },
    {
      id: 'a1-12.shadowing.02',
      text: 'Good idea. Can we take the train?',
      src: asset1,
    },
    {
      id: 'a1-12.shadowing.03',
      text: 'Yes. Two tickets are six euros',
      src: asset2,
    },
    {
      id: 'a1-12.shadowing.04',
      text: 'Great. Do you have water?',
      src: asset3,
    },
    {
      id: 'a1-12.shadowing.05',
      text: 'Yes. I have water and two sandwiches',
      src: asset4,
    },
    { id: 'a1-12.shadowing.06', text: 'Perfect. Let’s go', src: asset5 },
  ],
  images: {
    '/flashcards/course-characters/niamh-murphy/image.webp': asset6,
    '/flashcards/course-characters/cian-walsh/image.webp': asset7,
  },
}
export default prepared
