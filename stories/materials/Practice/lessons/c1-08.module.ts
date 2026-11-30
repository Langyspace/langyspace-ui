import quizEditorial20261129_06 from '../assets/quiz-audio/2c8b02aa083cfc235505c77176cddb2a1d03a0fa37a48c94399407abe65494ba.mp3'
import quizEditorial20261129_03 from '../assets/quiz-audio/4e251668bb25af5f7b0671bdb8992baee65f014a4d6efd1fcb2369158a5aa4a8.mp3'
import quiz01Prompt from '../assets/quiz-audio/d10a42c4dc5d2c0f2b52763bbf43faf74b2f3342cb529481f09d687e1cf54b64.mp3'
import quiz04Prompt from '../assets/quiz-audio/7187322c2f9582d43c5314135f12907fc3ae7d267b85015c370e579d1a08c635.mp3'
import quiz92_course_c1_08_q05 from '../assets/quiz-audio/2c193c9d79356a7c05923b888b0a0719d4ed98d2c443ab488cd2f91a3601e4b6.mp3'
import quiz92_course_c1_08_q02 from '../assets/quiz-audio/bd556c306ab598d2431a6a36fbe975e49a474b74b014137886a37ea7e294372c.mp3'
import quizNarration1 from '../assets/quiz-audio/7d13c22f867d3925667fb1dcc77307c5c440822706319c64e93cdd52b2567696.mp3'
import quizNarration2 from '../assets/quiz-audio/b81bad7d826a65c357824cf02daf13d7b8c45bc20ba85ea577821f6d1957bd49.mp3'
import quizNarration3 from '../assets/quiz-audio/b5ae773d4ab8af2653954a01443dd41805602e55a63e3ac96205eb1cd1d1e555.mp3'
import quizNarration4 from '../assets/quiz-audio/63aef05879ba59e9914d12b7c2cb8c013f23a7e4aea21d78d9ee0a59d98715eb.mp3'
import quizNarration5 from '../assets/quiz-audio/7dddfbe5a4e219a32be984bc358b87cbc9b1a28d3fc182652db724fc987fe06c.mp3'
import quizNarration6 from '../assets/quiz-audio/fdf3b9ab2bb98e2ae299781b9a9d780c6b59fb72d1d5889b40b31acf524cc3a6.mp3'
import type { PreparedPractice } from '../Practice.types'
import data from './c1-08.json'
import asset0 from '../assets/audio/00b99a6db9e2d7aced1291988f23900ce7146c667f2070f68531412665e56251.mp3'
import asset1 from '../assets/audio/70f5faf8d695093f0a0e3c6dc25202b4987e99a1dd1a15fbf7af1ef1a8125ad1.mp3'
import asset2 from '../assets/audio/593034428a6b59e13bc924ccf878c87333928ff4b9674c3ccbe2ab4464c35405.mp3'
import asset3 from '../assets/audio/1aaa8030f86da2db8c05196797b2cea839fd90d10afc84d0cbc24c75ca7cc647.mp3'
import asset4 from '../assets/audio/090dae05cf60b086017663ae896aa3465e710e21fa58591fa9376049a4786b56.mp3'
import asset5 from '../assets/audio/bb031be5a8f89b05e0f7295cbfeadb86c4d2dd56c1b2887c1fea77c63608ce53.mp3'
import asset6 from '../assets/audio/064dbcc63f8de1395cf5612c2676df0d2157b1a14f4fea4cf39a0e33815095db.mp3'
import asset7 from '../assets/audio/719541cbe7aa00f6c24667140bb91350820b5554184d5d3f34009fadadda5169.mp3'
import asset8 from '../assets/audio/8cb699f7dbd2cff2c3ecc170eadc818a2925266f63c55c99eb40a20a97724031.mp3'
import asset9 from '../assets/audio/5f396a7799023de550ccc3b4b9ee83be20475fd3ef510177ea55212261ffed82.mp3'
import asset10 from '../assets/audio/8a7e3a3e69232ab1bd426ce68e7415bbab487fdf3683a0a9132487b3b0aef91d.mp3'
import asset11 from '../assets/audio/0d29bbbb983f0bebcb0a2aec4c60080b85704929d2132251e3941e8563e29b76.mp3'
import asset12 from '../assets/characters/ruby-bennett.webp'
import asset13 from '../assets/characters/noah-ellis.webp'
const prepared: PreparedPractice = {
  data: data as PreparedPractice['data'],
  recordings: [
    {
      id: 'course-c1-08-q01.prompt',
      text: 'Complete the sentence. Much ___ I’d like to, I can’t agree',
      src: quiz01Prompt,
    },
    {
      id: 'course-c1-08-q01.completion',
      text: 'Much as I’d like to, I can’t agree',
      src: quizNarration1,
    },
    {
      id: 'course-c1-08-q02.prompt',
      text: 'Is this sentence correct? However useful it is, I need more notice',
      src: quiz92_course_c1_08_q02,
    },
    {
      id: 'course-c1-08-q02.completion',
      text: 'However useful it is, I need more notice',
      src: quizNarration2,
    },
    {
      id: 'course-c1-08-q03.prompt',
      text: 'Choose the correct sentence. Option one: Whatever plan we choose, I need notice. Option two: Whatever plan do we choose, I need notice.',
      src: quizEditorial20261129_03,
    },
    {
      id: 'course-c1-08-q03.completion',
      text: 'Whatever plan we choose, I need notice',
      src: quizNarration3,
    },
    {
      id: 'course-c1-08-q04.prompt',
      text: 'Complete the sentence. Much as I would ___ to agree, the dates don’t work',
      src: quiz04Prompt,
    },
    {
      id: 'course-c1-08-q04.completion',
      text: 'Much as I would like to agree, the dates don’t work',
      src: quizNarration4,
    },
    {
      id: 'course-c1-08-q05.prompt',
      text: 'Is this sentence correct? However much do we offer, the limit remains',
      src: quiz92_course_c1_08_q05,
    },
    {
      id: 'course-c1-08-q05.completion',
      text: 'However much we offer, the limit remains',
      src: quizNarration5,
    },
    {
      id: 'course-c1-08-q06.prompt',
      text: 'Which wording preserves that relationship. The new schedule helps, but you still need additional notice. Acknowledge the improvement and maintain your objection. Option one: The change helps because I need more notice. Option two: The change helps. Even so, I need more notice.',
      src: quizEditorial20261129_06,
    },
    {
      id: 'course-c1-08-q06.completion',
      text: 'The change helps. Even so, I need more notice',
      src: quizNarration6,
    },
    {
      id: 'c1-08.shadowing.01',
      text: 'I understand why you’d prefer a twelve-month contract',
      src: asset0,
    },
    {
      id: 'c1-08.shadowing.02',
      text: 'It gives me some certainty, especially with the maintenance costs',
      src: asset1,
    },
    {
      id: 'c1-08.shadowing.03',
      text: 'Much as I like the apartment, I can only commit to six months',
      src: asset2,
    },
    {
      id: 'c1-08.shadowing.04',
      text: 'That’s difficult. I need to know the place won’t be empty halfway through the year',
      src: asset3,
    },
    {
      id: 'c1-08.shadowing.05',
      text: 'Would you consider six months with an option to extend?',
      src: asset4,
    },
    {
      id: 'c1-08.shadowing.06',
      text: 'Possibly, provided you let me know well in advance',
      src: asset5,
    },
    {
      id: 'c1-08.shadowing.07',
      text: 'That seems reasonable. The rent would also need to stay the same during the initial term',
      src: asset6,
    },
    {
      id: 'c1-08.shadowing.08',
      text: 'I can agree to that, but I can’t promise the same price for the extension',
      src: asset7,
    },
    {
      id: 'c1-08.shadowing.09',
      text: 'Fair enough. My main concern is having a clear review date',
      src: asset8,
    },
    {
      id: 'c1-08.shadowing.10',
      text: 'Then let’s put that in writing',
      src: asset9,
    },
    {
      id: 'c1-08.shadowing.11',
      text: 'Good. We’ve both had to compromise, but the arrangement feels workable',
      src: asset10,
    },
    {
      id: 'c1-08.shadowing.12',
      text: 'Agreed. I’ll send you the revised terms this afternoon',
      src: asset11,
    },
  ],
  images: {
    '/flashcards/course-characters/ruby-bennett/image.webp': asset12,
    '/flashcards/course-characters/noah-ellis/image.webp': asset13,
  },
}
export default prepared
