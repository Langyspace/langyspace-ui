import quizEditorial20261129_03 from '../assets/quiz-audio/832166c2daa8602edb622946bbcf8b38c89d0638ee886e14698589d1d74eb225.mp3'
import quizEditorial20261129_06 from '../assets/quiz-audio/b4a925082f089ac2804bfaffee701110cb6b282465770d1e77d024c4952eaccc.mp3'
import quiz01Prompt from '../assets/quiz-audio/ac5af7afe993d740e97444dba41196370c561c0142b85f92d4f8023b16ef8a54.mp3'
import quiz04Prompt from '../assets/quiz-audio/2f635703a966af42d9ccce968c8965d745c5b03be341f5063adccb7c7969f2fa.mp3'
import quiz92_course_c1_10_q05 from '../assets/quiz-audio/33293103f65e06ce894c89a13ba76d9b06eff15ea18fb9dbfe8dfcd2d40e13bd.mp3'
import quiz92_course_c1_10_q02 from '../assets/quiz-audio/d8193b003e83c26eefa4bf13ce786a83d70b7da5e134a1f60ae303d1b36f32c8.mp3'
import quizNarration1 from '../assets/quiz-audio/2a71bbbf100d2999aa66af3ab1c78a0befa5e112b67c5ad1e0bd8473d9d77821.mp3'
import quizNarration2 from '../assets/quiz-audio/10970b9ef3d160d743caab3366735ff59ad8f0f51b7bff32302fabbb0f0c41ad.mp3'
import quizNarration3 from '../assets/quiz-audio/5a9b5ffdd8975d416a4ea50ec61e2b7a00bddcd7560d85f00e34a646b8ad92ca.mp3'
import quizNarration4 from '../assets/quiz-audio/743cf5c549ccb2daa130ac3f911de3ecadafd2d04849511c18f7edb017b94836.mp3'
import quizNarration5 from '../assets/quiz-audio/a40dd35cd40e8a293c662052a389dcc04477c5ec4dd128c259d878b45bcb7c58.mp3'
import quizNarration7 from '../assets/quiz-audio/7bf44384b7d5b13dc37ab3c72f0ee8723321f67f6d02dd3bd0ccc45463db2d73.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './c1-10.json'
import asset0 from '../../Course/assets/audio/C110-D81.1.mp3'
import asset1 from '../../Course/assets/audio/C110-D81.2.mp3'
import asset2 from '../../Course/assets/audio/C110-D81.3.mp3'
import asset3 from '../../Course/assets/audio/C110-D81.4.mp3'
import asset4 from '../../Course/assets/audio/C110-D81.5.mp3'
import asset5 from '../../Course/assets/audio/C110-D81.6.mp3'
import asset6 from '../../Course/assets/audio/C110-D81.7.mp3'
import asset7 from '../../Course/assets/audio/C110-D81.8.mp3'
import asset8 from '../../Course/assets/audio/C110-D81.9.mp3'
import asset9 from '../../Course/assets/audio/C110-D81.10.mp3'
import asset10 from '../../Course/assets/audio/C110-D81.11.mp3'
import asset11 from '../../Course/assets/audio/C110-D81.12.mp3'
import asset12 from '../assets/characters/kim.webp'
import asset13 from '../assets/characters/ana.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-c1-10-q01.prompt',
      text: 'Complete the sentence. I’m writing to ___ you know',
      src: quiz01Prompt,
    },
    {
      id: 'course-c1-10-q01.completion',
      text: 'I’m writing to let you know',
      src: quizNarration1,
    },
    {
      id: 'course-c1-10-q02.prompt',
      text: 'Is this sentence correct? Just to let you knowing, the date has changed',
      src: quiz92_course_c1_10_q02,
    },
    {
      id: 'course-c1-10-q02.completion',
      text: 'Just to let you know, the date has changed',
      src: quizNarration2,
    },
    {
      id: 'course-c1-10-q03.prompt',
      text: 'Which request fits. You’re writing to a client who may or may not attend. Ask for a reply either way without assuming attendance. Option one: Please confirm whether you can attend. Option two: Please confirm that you can attend.',
      src: quizEditorial20261129_03,
    },
    {
      id: 'course-c1-10-q03.completion',
      text: 'Please confirm whether you can attend',
      src: quizNarration3,
    },
    {
      id: 'course-c1-10-q04.prompt',
      text: 'Complete the sentence. I’m writing to let ___ know about the change',
      src: quiz04Prompt,
    },
    {
      id: 'course-c1-10-q04.completion',
      text: 'I’m writing to let you know about the change',
      src: quizNarration4,
    },
    {
      id: 'course-c1-10-q05.prompt',
      text: 'Is this sentence correct? Quick update: the dates we agreed on have changed',
      src: quiz92_course_c1_10_q05,
    },
    {
      id: 'course-c1-10-q05.completion',
      text: 'Quick update: the dates we agreed on have changed',
      src: quizNarration5,
    },
    {
      id: 'course-c1-10-q06.prompt',
      text: 'Choose the form for a reply deadline. You need one confirmation no later than Friday Option one: Please confirm by Friday. Option two: Please confirm until Friday.',
      src: quizEditorial20261129_06,
    },
    {
      id: 'course-c1-10-q06.completion',
      text: 'Please confirm by Friday',
      src: quizNarration7,
    },
    {
      id: 'c1-10.shadowing.01',
      text: 'Who is this update for, and what do they need to do?',
      src: asset0,
    },
    {
      id: 'c1-10.shadowing.02',
      text: 'One version is for a client, another for a friend. Both need to confirm attendance.',
      src: asset1,
    },
    {
      id: 'c1-10.shadowing.03',
      text: 'What are the facts that must stay the same?',
      src: asset2,
    },
    {
      id: 'c1-10.shadowing.04',
      text: 'The event moves from Friday the fourth to Monday the seventh of December. Time and room stay the same.',
      src: asset3,
    },
    {
      id: 'c1-10.shadowing.05',
      text: 'And the response deadline? “Tomorrow” could become unclear if the message is read late.',
      src: asset4,
    },
    {
      id: 'c1-10.shadowing.06',
      text: 'Then I’d write Friday the fourth at five, rather than rely on the sending date.',
      src: asset5,
    },
    {
      id: 'c1-10.shadowing.07',
      text: 'Would a more formal opening make the client version more proficient?',
      src: asset6,
    },
    {
      id: 'c1-10.shadowing.08',
      text: 'Not automatically. “I’m writing to let you know” is useful if the purpose is still easy to find.',
      src: asset7,
    },
    { id: 'c1-10.shadowing.09', text: 'And for the friend?', src: asset8 },
    {
      id: 'c1-10.shadowing.10',
      text: '“Quick update: it’s Monday now. Same time and room. Can you confirm by Friday at five?”',
      src: asset9,
    },
    {
      id: 'c1-10.shadowing.11',
      text: 'That’s shorter, but it still keeps the action and deadline.',
      src: asset10,
    },
    {
      id: 'c1-10.shadowing.12',
      text: 'Exactly. Changing the register shouldn’t change the commitment we ask for.',
      src: asset11,
    },
  ],
  images: {
    '/flashcards/course-characters/kim/image.webp': asset12,
    '/flashcards/course-characters/ana/image.webp': asset13,
  },
}
export default prepared
