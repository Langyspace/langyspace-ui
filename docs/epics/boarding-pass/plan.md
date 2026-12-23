# Boarding Pass by Langy · portal materials

Group lessons (3–5 students, 50 minutes, A2/B1) for the four Boarding Pass guides. Each lesson is
an extra material whose key starts with the guide prefix that the Teacher portal uses to list it
under its own filter: `bp-viagem-`, `bp-business-`, `bp-tech-`, `bp-conversacao-`.

The approved class flow comes from the private prototype the product owner reviewed: warm-up for
everyone, vocabulary, listening, guided dialogue, grammar, role-play mission with rotating roles,
video, free conversation and portal homework. Group turn-taking lives in the teacher notes and in
the instructions; no product-specific roster is added to the library.

## Status

| Lesson | Key | State |
| --- | --- | --- |
| Viagem 01 · Check-in, please! | `bp-viagem-01` | Pages and content written; media and homework registration pending |
| Business 01 | `bp-business-01` | Not started (after review of Viagem 01) |
| Tech 01 | `bp-tech-01` | Not started |
| Conversação 01 | `bp-conversacao-01` | Not started |

## Viagem 01 · what is done

- `stories/materials/BoardingPassViagem01/`: content, pages, lesson, stories, homework data.
- Reused reviewed media: A1.07 airport cover and the A1.07 object sheet (passport, suitcase, gate).
  Boarding pass and seats are native visuals.
- Registered in the standalone catalog and views; practice module at
  `stories/materials/Practice/lessons/bp-viagem-01.module.ts` (staging only).

## Viagem 01 · what is pending before release

1. **Audio:** 66 recordings listed in `audio-request.json` (id, exact text, speaker). Speakers:
   Kim, Ana (en-US) and Cian Walsh (en-IE). Generate with ElevenLabs using the registered voices,
   save as `assets/audio/<id>.mp3`, record provenance and run the audio review.
2. **Images:** 20 flashcard images and 6 classroom-choice scenes, briefs in `media-briefs.json`.
   The catalog tests require both (`VocabularySceneMedia`, `ClassroomChoices`).
3. **Homework:** register the flashcards and shadowing activities in the Student API for staging,
   then add the IDs to the homework registry (`HomeworkMessage` test).
4. **Video:** confirm the start and end seconds of `2XdhgaBk058` and the answers to the questions.
5. **Review:** visual PR with before/after images; product-owner approval before merge.

Current focused check: 3 catalog tests fail only for the pending media and homework registration.
