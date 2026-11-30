import quizEditorial20261129_06 from '../assets/quiz-audio/27f68a733c1f98dfb2a2dd17f35e68bf855568c3b6a6a81517a9f4948439329a.mp3'
import quizEditorial20261129_03 from '../assets/quiz-audio/b346619ddad8eefd07776b7bcc9169c48ed8eadccc37c82c72767e1587c0a7fc.mp3'
import quiz01Prompt from '../assets/quiz-audio/4c8f53065d20d0d288eef7ab48a03a2585691b450db8f012c8e0570c37962c0d.mp3'
import quiz04Prompt from '../assets/quiz-audio/1026b23679bb46bb7b30ae7c3682f41041c6c3af4c332fb09350a8781888ca2c.mp3'
import quiz92_course_b2_06_q05 from '../assets/quiz-audio/194956c7667e9c8fd639987ef02aa0458cc63ed4e0b83e66f08b38bdc12afba5.mp3'
import quiz92_course_b2_06_q02 from '../assets/quiz-audio/bfd07f7cb49ec9028fe3a39caa659334371a09f4eb50b7ef5491a478a233e161.mp3'
import quizNarration1 from '../assets/quiz-audio/a065df792a38b7bb65b093111159379f9bf7f7b2ac3d6ca9eee9fe367fe620a6.mp3'
import quizNarration2 from '../assets/quiz-audio/3269d4f4d0e21d0a2a56aeb6a1c94f07428d9e974bb83547292e2d2ff0a987d8.mp3'
import quizNarration3 from '../assets/quiz-audio/3e0b47e4ad76959fdc97f1dd19cf6bdce275e9804caae3ab8203c83fe99ab5b7.mp3'
import quizNarration4 from '../assets/quiz-audio/3ce917728c9a967b2bd30be1fba475fb539478d577cdf844283e6018953f6873.mp3'
import quizNarration6 from '../assets/quiz-audio/8bb8b0fc28d856c102a923063e1a8e236a50cd115bc7ac2c030a9b03e28c8f42.mp3'
import quizNarration7 from '../assets/quiz-audio/313c9ec9dc1463e1553a40fdfd9e422f98f73fcf5dbce2b92bd43e26cf37cff6.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './b2-06.json'
import asset0 from '../assets/audio/3d65c0d127824abef0c42f3d982997f7b86b06e1b615e82efa443feb861f104a.mp3'
import asset1 from '../assets/audio/22e3ce5ee208d4a62852669a33e7413bc8df38e1ba213d34b636d2c28de044fc.mp3'
import asset2 from '../assets/audio/cce00ac35647bcca6145c64e38b07c2328b2997f27000082a4441c2f1ae8a337.mp3'
import asset3 from '../assets/audio/31f0ba7d081c3495d7fbee593374e37d37d87b4a281ab2798439c6240332811a.mp3'
import asset4 from '../assets/audio/d950ffc617a86227ab1d05c2ddcd1f11f2eff7bf0a8b945f222812f203ee5504.mp3'
import asset5 from '../assets/audio/20af87e425f864537d9882c3ddd13822e65aa7613cdb3efbc7f2348d1cc35df1.mp3'
import asset6 from '../assets/audio/99df77e8a49190fb6465da377a3f07070971b0d61e6b4c09f83c5d5225ea9931.mp3'
import asset7 from '../assets/audio/ac32a2da0911f67630f533ca53fa06f856939e09128e6c1c37e2a72a43de9803.mp3'
import asset8 from '../assets/audio/785f5dc0a3dd2690950cebe4be6e41d3b10c3472c5cefeb90b8a4e148e39743f.mp3'
import asset9 from '../assets/audio/4c3032ed2b3c4b67c6bc29829d3fc13f0d0ac3fb918018f4aab0da4a7040b6c4.mp3'
import asset10 from '../assets/audio/82ba344014703ae34dc4bc5b36edfadead32fa1b5da6d8d352a80fc30494e24e.mp3'
import asset11 from '../assets/audio/dd038a5bd9e01ed208730c2704995e2b119b1c6c9a3313375fd2b2aa99e458ec.mp3'
import asset12 from '../assets/characters/niamh-murphy.webp'
import asset13 from '../assets/characters/cian-walsh.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-b2-06-q01.prompt',
      text: 'Complete the sentence. I need to get my screen ___',
      src: quiz01Prompt,
    },
    {
      id: 'course-b2-06-q01.completion',
      text: 'I need to get my screen fixed',
      src: quizNarration1,
    },
    {
      id: 'course-b2-06-q02.prompt',
      text: 'Is this sentence correct? I had repaired my phone by the technician',
      src: quiz92_course_b2_06_q02,
    },
    {
      id: 'course-b2-06-q02.completion',
      text: 'I had my phone repaired',
      src: quizNarration2,
    },
    {
      id: 'course-b2-06-q03.prompt',
      text: 'Choose the correct sentence. Option one: The phone is been tested. Option two: The phone is being tested.',
      src: quizEditorial20261129_03,
    },
    {
      id: 'course-b2-06-q03.completion',
      text: 'The phone is being tested',
      src: quizNarration3,
    },
    {
      id: 'course-b2-06-q04.prompt',
      text: 'Complete the sentence. The new screen has ___ fitted',
      src: quiz04Prompt,
    },
    {
      id: 'course-b2-06-q04.completion',
      text: 'The new screen has been fitted',
      src: quizNarration4,
    },
    {
      id: 'course-b2-06-q05.prompt',
      text: 'Is this sentence correct? Did you get the battery replaced?',
      src: quiz92_course_b2_06_q05,
    },
    {
      id: 'course-b2-06-q05.completion',
      text: 'Did you get the battery replaced?',
      src: quizNarration6,
    },
    {
      id: 'course-b2-06-q06.prompt',
      text: 'How do you describe the arrangement. Your phone is at a repair shop. A technician is doing the work for you right now. Option one: I’m repairing my phone myself. Option two: I’m getting my phone repaired.',
      src: quizEditorial20261129_06,
    },
    {
      id: 'course-b2-06-q06.completion',
      text: 'I’m getting my phone repaired',
      src: quizNarration7,
    },
    {
      id: 'b2-06.shadowing.01',
      text: 'My phone screen cracked yesterday. Do you know a reliable repair shop?',
      src: asset0,
    },
    {
      id: 'b2-06.shadowing.02',
      text: 'Yes. I had mine repaired at a place near the station',
      src: asset1,
    },
    {
      id: 'b2-06.shadowing.03',
      text: 'Did you have to leave it there?',
      src: asset2,
    },
    {
      id: 'b2-06.shadowing.04',
      text: 'Just for the afternoon. They sent me a message when it was ready',
      src: asset3,
    },
    {
      id: 'b2-06.shadowing.05',
      text: 'That sounds convenient. I need to get my jacket altered as well',
      src: asset4,
    },
    {
      id: 'b2-06.shadowing.06',
      text: 'There’s a tailor next door. What do you need done?',
      src: asset5,
    },
    {
      id: 'b2-06.shadowing.07',
      text: 'The sleeves are too long, so I want to have them shortened',
      src: asset6,
    },
    {
      id: 'b2-06.shadowing.08',
      text: 'You could get a quote before you leave it',
      src: asset7,
    },
    {
      id: 'b2-06.shadowing.09',
      text: 'Good point. I don’t want to pay more than the jacket cost',
      src: asset8,
    },
    {
      id: 'b2-06.shadowing.10',
      text: 'Ask about the collection date too. They can get busy',
      src: asset9,
    },
    {
      id: 'b2-06.shadowing.11',
      text: 'I will. I need it back before Friday',
      src: asset10,
    },
    {
      id: 'b2-06.shadowing.12',
      text: 'Then I’d call first and check that they can have it ready in time',
      src: asset11,
    },
  ],
  images: {
    '/flashcards/course-characters/niamh-murphy/image.webp': asset12,
    '/flashcards/course-characters/cian-walsh/image.webp': asset13,
  },
}
export default prepared
