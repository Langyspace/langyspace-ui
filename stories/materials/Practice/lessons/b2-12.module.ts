import quizEditorial20261129_06 from '../assets/quiz-audio/cc44a75472927fae9c10d272986fb3dddc6ac6a7bf8b46df3c0f40ab39c2ee07.mp3'
import quizEditorial20261129_03 from '../assets/quiz-audio/404d0d6a7a3364be19d8c0c378a677eca5e1996e2b9216c11eaa0f00f358ee12.mp3'
import quiz01Prompt from '../assets/quiz-audio/3faff9d06dd17ce71afcc4bdcc23e6b0445f70abb7da6ba96bd8b752e512e986.mp3'
import quiz04Prompt from '../assets/quiz-audio/89d06ff8fa9360f844c2c9b75d2b8177ffeed3d1d8c43892f0aeb8b07e01351c.mp3'
import quiz06Completion from '../assets/quiz-audio/ba8c8d0f0f6a1cd27cc8d64865ff0f62189cdc850f7b133d2c3ca8762347f91e.mp3'
import quiz92_course_b2_12_q05 from '../assets/quiz-audio/d33e6d57f85851ec7c6ff57d6300a94d5bd96d6852dd8f6396da7f27ca0b6143.mp3'
import quiz92_course_b2_12_q02 from '../assets/quiz-audio/461cac836ad73a5127c65670abea283317df3ee5986ba74fd562587c03a6cb70.mp3'
import quizNarration1 from '../assets/quiz-audio/edf3f430ef015d2e612aef34917eb767503621739f7c5f8c853f741e261f8663.mp3'
import quizNarration2 from '../assets/quiz-audio/347f9cef43ed01fcf3aba88f935cec15965e0ade5e3a67cdf5d539fd07b52267.mp3'
import quizNarration3 from '../assets/quiz-audio/f932294acf81f18188e9a0f820d598e7009c79520140fba8b807054a32371822.mp3'
import quizNarration4 from '../assets/quiz-audio/61a8946e94bae2b339f8af24b859988984458f770944390a7cac6ee9d77f7743.mp3'
import quizNarration5 from '../assets/quiz-audio/d51e9b5e80aca8bdc199b6ece5bc0971da665da15e924148614728e183ebe4b8.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './b2-12.json'
import asset0 from '../assets/audio/37d681e38127601727ac9cd8e2a8baf08401c931e4ffb44c475054502163511e.mp3'
import asset1 from '../assets/audio/3d0d47aa293d8e0c26ac4f364b65fd4365a5bdc63e92aaf1dbafa6900dd7c0d0.mp3'
import asset2 from '../assets/audio/e17092df11bc4d35baacb30dd7267050e5e0120e1d24919064a574199f2ac278.mp3'
import asset3 from '../assets/audio/6b976c914be7f0d4402186fcfd4bb60801bb080023661df0d3cf0cdec35185a4.mp3'
import asset4 from '../assets/audio/ddc7c44c31efe53f61ceb909f083bcbcef94ef014ee9675dd9880d915b2e9cc2.mp3'
import asset5 from '../assets/audio/cda35cc9835ed64f5718f4c27217c4491c64fd64f10366660e09c16da2dd0a03.mp3'
import asset6 from '../assets/audio/c4a3fccbb55301d12569f41b6154d17d067e22ea0c615a2e8e1a990bc9625ad8.mp3'
import asset7 from '../assets/audio/e56bcf29bf5ffe7d486a2802f8d1daef59ba2994eda78f36d9a66fdb9b89405a.mp3'
import asset8 from '../assets/audio/f145f7ea679208a393b004fcc4c625a5ccdcc2f720bc08b8593b48681ef81faf.mp3'
import asset9 from '../assets/audio/4e171c83dcad8bb523a77edbcf5d7be475400aba062732020dab7fcab3f2785c.mp3'
import asset10 from '../assets/audio/d0601cf9aeb5d62c2d6bbe26bb70e4ad0c1f3376833b973a42a12c128a2cde68.mp3'
import asset11 from '../assets/audio/03efb85165d740fbc0c0621fa65689705cdc3c9497b0c0b0b276570ed8d6812d.mp3'
import asset12 from '../assets/characters/ruby-bennett.webp'
import asset13 from '../assets/characters/noah-ellis.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-b2-12-q01.prompt',
      text: 'Complete the sentence. ___ the noise, I could concentrate',
      src: quiz01Prompt,
    },
    {
      id: 'course-b2-12-q01.completion',
      text: 'Despite the noise, I could concentrate',
      src: quizNarration1,
    },
    {
      id: 'course-b2-12-q02.prompt',
      text: 'Is this sentence correct? Although phones distract, they can help',
      src: quiz92_course_b2_12_q02,
    },
    {
      id: 'course-b2-12-q02.completion',
      text: 'Although phones distract, they can help',
      src: quizNarration2,
    },
    {
      id: 'course-b2-12-q03.prompt',
      text: 'Choose the correct sentence. Option one: Despite using headphones, she heard the alerts. Option two: Despite use headphones, she heard the alerts.',
      src: quizEditorial20261129_03,
    },
    {
      id: 'course-b2-12-q03.completion',
      text: 'Despite using headphones, she heard the alerts',
      src: quizNarration3,
    },
    {
      id: 'course-b2-12-q04.prompt',
      text: 'Complete the sentence. Messages distract, ___ a reading tool can help',
      src: quiz04Prompt,
    },
    {
      id: 'course-b2-12-q04.completion',
      text: 'Messages distract, whereas a reading tool can help',
      src: quizNarration4,
    },
    {
      id: 'course-b2-12-q05.prompt',
      text: 'Is this sentence correct? While of I support the rule, I’d allow an exception',
      src: quiz92_course_b2_12_q05,
    },
    {
      id: 'course-b2-12-q05.completion',
      text: 'While I support the rule, I’d allow an exception',
      src: quizNarration5,
    },
    {
      id: 'course-b2-12-q06.prompt',
      text: 'Which sentence presents consistency as the point you concede. You support a consistent school rule. A student needs a medical device, so you accept an exception. Option one: Although consistency matters, I’d allow a medical exception. Option two: Because consistency matters, I’d allow a medical exception.',
      src: quizEditorial20261129_06,
    },
    {
      id: 'course-b2-12-q06.completion',
      text: 'Although consistency matters, I’d allow a medical exception.',
      src: quiz06Completion,
    },
    {
      id: 'b2-12.shadowing.01',
      text: 'Would you support a complete phone ban at school?',
      src: asset0,
    },
    {
      id: 'b2-12.shadowing.02',
      text: 'I’d support restrictions, although I’m not sure a total ban would be fair',
      src: asset1,
    },
    {
      id: 'b2-12.shadowing.03',
      text: 'What kind of exceptions would you make?',
      src: asset2,
    },
    {
      id: 'b2-12.shadowing.04',
      text: 'Some students use their phones for accessibility or medical reasons',
      src: asset3,
    },
    {
      id: 'b2-12.shadowing.05',
      text: 'That makes sense. The main problem is distraction during lessons',
      src: asset4,
    },
    {
      id: 'b2-12.shadowing.06',
      text: 'Exactly. Whereas adults can choose when to check messages, younger students may need clearer boundaries',
      src: asset5,
    },
    {
      id: 'b2-12.shadowing.07',
      text: 'Even adults find that difficult sometimes',
      src: asset6,
    },
    {
      id: 'b2-12.shadowing.08',
      text: 'True. That’s why responsibility shouldn’t fall entirely on the students',
      src: asset7,
    },
    {
      id: 'b2-12.shadowing.09',
      text: 'So schools and families would need to agree on the rules',
      src: asset8,
    },
    {
      id: 'b2-12.shadowing.10',
      text: 'Yes. Despite the practical challenges, a shared approach could work better',
      src: asset9,
    },
    {
      id: 'b2-12.shadowing.11',
      text: 'I’d be more comfortable with that than with a rule that ignores individual needs',
      src: asset10,
    },
    {
      id: 'b2-12.shadowing.12',
      text: 'Me too. The aim should be better learning, not simply fewer devices',
      src: asset11,
    },
  ],
  images: {
    '/flashcards/course-characters/ruby-bennett/image.webp': asset12,
    '/flashcards/course-characters/noah-ellis/image.webp': asset13,
  },
}
export default prepared
