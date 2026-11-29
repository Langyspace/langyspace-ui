# Final implementation and validation

Entry decisions remain separate. Main material journey: Aulas > completed class > Material e exercícios. Secondary: Lições > Materiais. Both use the same server projection and retain exact class/material context through reader and exercise return. Home Revisar dever opens Materials. Mobile shows the Materials label.

Server data is a field allowlist from the current approved canonical catalog. Owned completed lesson materials and exact completed-material milestones allow review. A calendar count, topic, unapproved ID or an activity assignment by itself does not grant the entire lesson. Historical materials remain reviewable after level promotion. The class endpoint returns navigation metadata without scanning the activity catalog; the lessons endpoint intersects exact rendered homework bindings with the existing authorized activities, including personalized assignments. The progression feature remains the owner of level/track/assignment rules; this branch depends on its paired Student/Teacher implementation.

A1.01 retains the rendered YouTube immersion mission, not the supplemental Countries metadata. Homework references and missions are generated from the same UI modules as the reader. Student never mounts embedded homework players: it returns to the authorized host exercise list. Teacher Notes, notes bridge, popup/editor routes and roster selection are unavailable in Student mode. The host requires the Student audience handshake before revealing the iframe and validates lifecycle source/origin. Direct unavailable IDs mount no reader; error/timeout supports retry in the same material.

Music is independently paused through studentMusicEnabled=false in Student config and the shared server policy. Home/tab/personalized entries are suppressed; old URLs show the pause; detail and completion authorization denies music even with assignment/study history. No catalog/progress records are changed. Reactivation is an explicit paired client/server flag change and normal release. Existing previously issued media URLs retain their existing expiration; this change stops new in-app playback/detail issuance.

Local verification used two synthetic profiles, one with completed A1.01/A1.02 records and one without materials. It did not sign in as or mutate a real student. 390px and1440px:30 screenshot/interaction cases, no page errors or horizontal overflow; class > material > reader > material > flashcards > same material passed. Additional shadowing return, homework host return and guessed-material frame checks passed at both widths. Representative recovery and Student-ready handshake are covered by six integration tests. Five provider tests passed; Student TypeScript, changed-file ESLint and i18n literal checks passed. Backend27 policy cases plus one read-boundary test passed; student-experience TypeScript passed. UI12 privacy/catalog cases, then two focused privacy/homework cases and UI TypeScript passed. Final artifact build and all4050 manifest hashes verified.

No merge, deploy, package release, real-student change or external message. Full CI gates and production checks remain with CI/release. Visual gate review: pending human.

Artifact adoption:

```json
{
  "sourceCommit": "b7a725245b66e7b852bf0a6d185516a990c32786",
  "manifestSha256": "f5a02bc61caa47f55d6a07739d0ee3b8ab31e30f949e3f3552d74a7cbb3f37be",
  "assets": 4050,
  "catalog": 70,
  "studentAudienceVersion": 1
}
```
