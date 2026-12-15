import type { CourseLessonData, PreparedCourseData } from '../Course.types'
import data from './b1-04.json'
import choiceImage1 from '../assets/b1-04-choice-fever.webp'
import choiceImage2 from '../assets/b1-04-choice-museum.webp'
import choiceImage3 from '../assets/b1-04-choice-clouds.webp'
import choiceImage4 from '../assets/b1-04-choice-london.webp'
import choiceImage5 from '../assets/b1-04-choice-lunch.webp'
import choiceImage6 from '../assets/b1-04-choice-party.webp'
import choiceImage7 from '../assets/b1-04-choice-pool.webp'
import choiceImage8 from '../assets/b1-04-choice-dog.webp'
import clip0 from '../assets/audio/B104.s_grammar.1.mp3'
import clip1 from '../assets/audio/B104.s_grammar.2.mp3'
import clip2 from '../assets/audio/B104.s_grammar.3.mp3'
import clip3 from '../assets/audio/B104.s_grammar.4.mp3'
import clip4 from '../assets/audio/B104.s_grammar.5.mp3'
import clip5 from '../assets/audio/B104.s_can.1.mp3'
import clip6 from '../assets/audio/B104.s_can.2.mp3'
import clip7 from '../assets/audio/B104.s_can.3.mp3'
import clip8 from '../assets/audio/B104.s_can.4.mp3'
import clip9 from '../assets/audio/B104.s_can.5.mp3'
import clip10 from '../assets/audio/B104.s_phone.1.mp3'
import clip11 from '../assets/audio/B104.s_phone.2.mp3'
import clip12 from '../assets/audio/B104.s_phone.3.mp3'
import clip13 from '../assets/audio/B104.s_form.1.mp3'
import clip14 from '../assets/audio/B104.s_form.2.mp3'
import clip15 from '../assets/audio/B104.s_form.3.mp3'
import clip16 from '../assets/audio/B104.s_compare.1.mp3'
import clip17 from '../assets/audio/B104.s_compare.2.mp3'
import clip18 from '../assets/audio/B104.trip.1.mp3'
import clip19 from '../assets/audio/B104.trip.2.mp3'
import clip20 from '../assets/audio/B104.trip.3.mp3'
import clip21 from '../assets/audio/B104.trip.4.mp3'
import clip22 from '../assets/audio/B104.trip.5.mp3'
import clip23 from '../assets/audio/B104.trip.6.mp3'
import clip24 from '../assets/audio/B104.trip.7.mp3'
import clip25 from '../assets/audio/B104.trip.8.mp3'
import clip26 from '../assets/audio/B104.trip.9.mp3'
import clip27 from '../assets/audio/B104.trip.10.mp3'
import clip28 from '../assets/audio/B104.trip.11.mp3'
import clip29 from '../assets/audio/B104.trip.12.mp3'
import clip30 from '../assets/audio/B104.work.1.mp3'
import clip31 from '../assets/audio/B104.work.2.mp3'
import clip32 from '../assets/audio/B104.work.3.mp3'
import clip33 from '../assets/audio/B104.work.4.mp3'
import clip34 from '../assets/audio/B104.work.5.mp3'
import clip35 from '../assets/audio/B104.work.6.mp3'
import clip36 from '../assets/audio/B104.work.7.mp3'
import clip37 from '../assets/audio/B104.work.8.mp3'
import clip38 from '../assets/audio/B104.work.9.mp3'
import clip39 from '../assets/audio/B104.work.10.mp3'
import clip40 from '../assets/audio/B104.work.11.mp3'
import clip41 from '../assets/audio/B104.work.12.mp3'
import clip42 from '../assets/audio/B104.work.13.alt.mp3'
import clip43 from '../assets/audio/B104.work.13.mp3'
import clip44 from '../assets/audio/B104.work.14.mp3'
import a0 from '../assets/audio/B104-FS81.0.mp3'
import a1 from '../assets/audio/B104-FS81.1.mp3'
import a2 from '../assets/audio/B104-FS81.2.mp3'
import a3 from '../assets/audio/B104-FS81.3.mp3'
import a4 from '../assets/audio/B104-FS81.4.mp3'
import a5 from '../assets/audio/B104-FS81.5.mp3'
import i0 from '../assets/b1-04-vocabulary173.webp'
const prepared: PreparedCourseData = {
  data: data as CourseLessonData,
  images: {
    'b1-04-vocabulary173': i0,
    'b1-04-choice-fever': choiceImage1,
    'b1-04-choice-museum': choiceImage2,
    'b1-04-choice-clouds': choiceImage3,
    'b1-04-choice-london': choiceImage4,
    'b1-04-choice-lunch': choiceImage5,
    'b1-04-choice-party': choiceImage6,
    'b1-04-choice-pool': choiceImage7,
    'b1-04-choice-dog': choiceImage8,
  },
  recordings: [
    {
      id: 'B104-FS81.0',
      text: 'a backpack. Someone left a backpack by the table.',
      src: a0,
    },
    {
      id: 'B104-FS81.1',
      text: 'a receipt. The receipt may be from another day.',
      src: a1,
    },
    {
      id: 'B104-FS81.2',
      text: 'a charger. A charger alone doesn’t identify the owner.',
      src: a2,
    },
    {
      id: 'B104-FS81.3',
      text: 'a notebook. The notebook has a silver star.',
      src: a3,
    },
    {
      id: 'B104-FS81.4',
      text: 'a boarding pass. We can see a boarding pass in the pocket.',
      src: a4,
    },
    {
      id: 'B104-FS81.5',
      text: 'a key ring. The key ring looks like a red fish.',
      src: a5,
    },

    { id: 'B104.s_grammar.1', text: 'You must wear a seat belt.', src: clip0 },
    {
      id: 'B104.s_grammar.2',
      text: 'She’s yawning. She must be tired.',
      src: clip1,
    },
    { id: 'B104.s_grammar.3', text: 'You mustn’t smoke here.', src: clip2 },
    { id: 'B104.s_grammar.4', text: 'I might travel in July.', src: clip3 },
    {
      id: 'B104.s_grammar.5',
      text: 'He might not come to the party.',
      src: clip4,
    },
    { id: 'B104.s_can.1', text: 'I can cook.', src: clip5 },
    { id: 'B104.s_can.2', text: 'You can sit here.', src: clip6 },
    { id: 'B104.s_can.3', text: 'I can’t drive.', src: clip7 },
    { id: 'B104.s_can.4', text: 'You can’t park here.', src: clip8 },
    {
      id: 'B104.s_can.5',
      text: 'That can’t be Tom. He’s in Japan!',
      src: clip9,
    },
    { id: 'B104.s_phone.1', text: 'It must be Mom.', src: clip10 },
    { id: 'B104.s_phone.2', text: 'It might be Mom.', src: clip11 },
    { id: 'B104.s_phone.3', text: 'It can’t be Mom.', src: clip12 },
    { id: 'B104.s_form.1', text: 'I must go.', src: clip13 },
    { id: 'B104.s_form.2', text: 'She can swim.', src: clip14 },
    { id: 'B104.s_form.3', text: 'I can’t go.', src: clip15 },
    { id: 'B104.s_compare.1', text: 'You mustn’t go.', src: clip16 },
    { id: 'B104.s_compare.2', text: 'You don’t have to go.', src: clip17 },
    {
      id: 'B104.trip.1',
      text: 'I’m so excited about our trip! What time is the bus?',
      src: clip18,
    },
    {
      id: 'B104.trip.2',
      text: 'At 7 a.m. We must be at the station by 6:30.',
      src: clip19,
    },
    {
      id: 'B104.trip.3',
      text: 'That’s early! Can I bring my big suitcase?',
      src: clip20,
    },
    {
      id: 'B104.trip.4',
      text: 'No, you can’t. Each person can only take one small bag.',
      src: clip21,
    },
    { id: 'B104.trip.5', text: 'OK. What about the weather?', src: clip22 },
    {
      id: 'B104.trip.6',
      text: 'It might rain on Saturday, so bring a jacket.',
      src: clip23,
    },
    {
      id: 'B104.trip.7',
      text: 'Good idea. Is Lucas coming with us?',
      src: clip24,
    },
    {
      id: 'B104.trip.8',
      text: 'I’m not sure. He might not come because he has a test on Monday.',
      src: clip25,
    },
    {
      id: 'B104.trip.9',
      text: 'Poor Lucas. He must be stressed.',
      src: clip26,
    },
    {
      id: 'B104.trip.10',
      text: 'He is! Oh, one more thing: we mustn’t forget our IDs. The hotel won’t accept us without them.',
      src: clip27,
    },
    {
      id: 'B104.trip.11',
      text: 'Wait, is this hotel only $20 a night? That can’t be right!',
      src: clip28,
    },
    {
      id: 'B104.trip.12',
      text: 'It is! I can find great deals online. It’s my superpower.',
      src: clip29,
    },
    {
      id: 'B104.work.1',
      text: 'Welcome, Julia! First, you must wear your ID badge at all times. It’s a company rule.',
      src: clip30,
    },
    {
      id: 'B104.work.2',
      text: 'Got it. Can I drink coffee at my desk?',
      src: clip31,
    },
    {
      id: 'B104.work.3',
      text: 'Yes, coffee is fine. Is there anyone you’d like to meet?',
      src: clip32,
    },
    { id: 'B104.work.4', text: 'Yes, Sarah. Is she here today?', src: clip33 },
    {
      id: 'B104.work.5',
      text: 'I’m not sure. She might be in a meeting. Let me check.',
      src: clip34,
    },
    { id: 'B104.work.6', text: 'Is that her, by the window?', src: clip35 },
    {
      id: 'B104.work.7',
      text: 'No, that can’t be Sarah. Sarah is on the second floor today.',
      src: clip36,
    },
    {
      id: 'B104.work.8',
      text: 'Oh, look! There’s a cake with Paul’s name and candles on it.',
      src: clip37,
    },
    { id: 'B104.work.9', text: 'Then it must be his birthday!', src: clip38 },
    {
      id: 'B104.work.10',
      text: 'How nice! Are you coming to the team lunch on Friday?',
      src: clip39,
    },
    {
      id: 'B104.work.11',
      text: 'I don’t know yet. I might not come, because I have a lot of work.',
      src: clip40,
    },
    {
      id: 'B104.work.12',
      text: 'That’s a shame. By the way, I have a problem. I can’t log in to my computer. It says “wrong password”.',
      src: clip41,
    },
    {
      id: 'B104.work.13.alt',
      text: 'I’ll help you. But remember, you can’t share your password with anyone. It’s strictly forbidden.',
      src: clip42,
    },
    {
      id: 'B104.work.13',
      text: 'I’ll help you. But remember, you mustn’t share your password with anyone. It’s strictly forbidden.',
      src: clip43,
    },
    {
      id: 'B104.work.14',
      text: 'Don’t worry. I can keep a secret!',
      src: clip44,
    },
  ],
}
export default prepared
