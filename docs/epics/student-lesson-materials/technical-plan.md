# Implementation

Student based on e6420e23 plus activity-level-progression Student feature dependency. Teacher based on activity-level-progression Teacher feature dependency. UI based on canonical main056ef06f. Isolated feature worktrees preserve sibling changes.

Server: extend existing StudentClassesData/StudentLessonsIndexData DTOs with a student-safe material projection. Catalog metadata is generated from the canonical material catalog; never return lesson notes or raw documents. Read owned lesson materials and the existing access context. Use existing authorized activity index to match practice references.

Renderer: canonical Standalone supports an explicit Student audience, suppresses teacher capabilities and returns to Student via a validated parent message. Teacher adopts the verified UI artifact; Student embeds it with the student audience. Local preview proxies the same generated artifact without publishing.

Student: shared product-specific material list/detail region used from class and Exercises tab; existing StatePanel, buttons, typography and layout. Route query retains exact class association. No duplicate authorization in the browser.

Plan review: completed material IDs and class-specific assignments must be intersected with actual owned lessons, future/cancelled/absent classes do not expose materials; no guesses from date/topic. Preserve historical materials after level promotion; no database writes on reads. Music pause is an independent setting in shared backend policy and defensive Student presentation.
