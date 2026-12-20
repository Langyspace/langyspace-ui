# langyspace-ui agent guide

## Project

- Shared React, TypeScript, Vite, styled-components, and Storybook component library; use `pnpm`.
- Keep components product-agnostic. Teacher, Student, Admin, and Cupom own their business behavior
  and compose this library's semantic primitives.
- Public source exports, generated package output, README examples, and the API snapshot form one
  compatibility contract.

## Always-on workflow

- Preserve unrelated worktree changes and public API stability. Inspect current stories, tests,
  exports, tokens, and downstream usage before changing a component.
- Classify rendered impact before acting: `direct` changes UI/copy/layout/interaction; `indirect`
  changes component contracts or behavior that can alter rendering; `none` has no plausible
  rendered effect.
- Direct/indirect work identifies component variants, states, content extremes, and widths and adds
  focused story/test coverage. Run the smallest local check that adds evidence; CI owns
  `pnpm run validate:ui`, broad Storybook/layout audits, and full suites. The product owner performs
  visual review.
- Every direct/indirect change uses a feature branch and a PR targeting `main`, never a direct
  push to the target branch. Prepare shared components here before opening adoption PRs in the
  products. Keep product routing, services, and domain behavior in their consumer repositories.
- Visual PR bodies use `.github/pull_request_template.md`: only `# Evidências` and a table with `Antes` and `Depois` columns, with matching before/after images of affected stories/states/widths. Product PRs
  additionally require every affected screen and relevant mobile/desktop state. Keep technical
  notes and validation in the work documents/CI. See [visual PR review](docs/visual-pr-review.md).
- Each visual PR requires explicit product-owner approval of its current revision before merge.
  Do not enable auto-merge or substitute CI for human review. Further visual edits require updated
  images and another review. Incomplete evidence keeps the PR in draft and the gate blocked.
- Every final handoff contains exactly one verdict: `Visual gate review: pending human` for rendered
  changes, `accepted by human`, `not applicable` with a concrete reason, or `blocked` with the
  failing surface.
- Medium/large work uses reviewed, resumable `docs/epics/<name>/` documents and one small task at a
  time. Tiny isolated changes still require inspection, focused validation, and diff review.
- Internal subtasks do not require individual pushes. Finish the smallest coherent user delivery,
  run at most two focused local checks (three only for high-risk changes), create a scoped commit,
  and push once to the feature branch for a visual PR, or to `main` for `none` impact. Reuse
  successful evidence while relevant inputs are unchanged; after a failure, rerun only the failed
  check. After pushing, do not poll, watch, or inspect CI/release logs
  unless the user explicitly asks or a failure is reported. Report the commit and that delivery was
  initiated without claiming publication completion.
- After a push, make at most one non-blocking lookup filtered by the exact commit SHA to capture
  workflow URLs. The final handoff must link the commit, test CI, and deploy CI/CD; reuse one URL
  when a workflow covers both. If a run is not visible on that first lookup, link the workflow or
  commit checks page and mark the run unavailable. Do not wait, poll, inspect
  status/conclusion/logs, or retry. For work without a push, state that CI and deploy were not
  triggered.
- Use one agent by default. For explicitly parallel work, give each subagent a bounded,
  self-contained brief with minimal history; subagents do not run full gates or monitor CI. Collect
  each result once instead of polling.
- After an approved PR merge or a direct nonvisual delivery, update the canonical local checkout:
  finish with `HEAD == main == origin/main` and a clean worktree. If it contains unrelated work, first
  preserve that exact state in a named recovery branch and persistent worktree, verify the snapshot,
  then align the local main. Never leave a completed delivery with a silently stale local main.
- While a visual PR awaits review, preserve its feature branch/worktree. Do not merge it merely
  to align the canonical checkout; a branch push is not a completed merge or release.

## Library contracts

- Organize public React components under `src/components` by named responsibility
  or cohesive family. Use component filenames such as `Button.tsx` and
  `Calendar/MonthView.tsx`; do not restore atomic-design directories or hide
  implementations in repeated `index.tsx` files. Component `.tsx` files hold
  only React code: types live in `<Component>.types.ts` and styles in
  `<Component>.styles.ts`. styled-components is the only styling tool; colors
  come from `foundations`/theme, never literals or the `style` prop. Keep
  tokens/recipes in `foundations` and private infrastructure in `internal`.
  Stories belong in `stories` and tests in `test`, outside production source.
  Simple components may use a single named file without a dedicated folder.

- Use props for visual variations of the same structure and interaction, such as
  `Button variant="primary"`, `"secondary"` or `"text"`. Do not create another public
  component just for a color, size, spacing or product-specific name. Extract components only
  for a clear responsibility, meaningful reuse or an independent interaction contract.
- Keep transitional adapters in `src/compatibility`, grouped by canonical owner while consumers
  migrate. Canonical components must not depend on that layer. Adapters delegate presentation and
  behavior instead of keeping another recipe; record their consumers and removal condition.
- Product route-level pages, screens, views, and containers stay in their consumer repositories.
  Public components may be small or large: accept them when they express a stable visual or
  interaction contract reusable across products, including compound units such as `Chat` or
  `Calendar`. Consumers keep routing, fetching, domain state, business rules, and orchestration and
  inject data and actions through semantic props, slots, or callbacks. Judge ownership and reuse,
  not line count or atomic-design labels.
- Prefer semantic props and tokens over application-specific conditionals or one-off CSS.
- Preserve accessibility across interaction states, keyboard/focus behavior, labels, and disabled or
  loading variants.
- ESLint enforces these conventions with zero debt. Do not add bulk suppressions
  (`eslint-suppressions.json`) or rule-wide disables; an inline disable needs a comment with the
  reason. See `docs/epics/ui-library-react-patterns/plan.md`.
- Update root exports intentionally. Never bypass `pnpm run check:api`; use `write:api` only after
  reviewing and accepting the compatibility change.
- Component changes normally require focused tests and Storybook variants. Public releases also
  require bundle and package smoke checks.
- Do not add an implicit global stylesheet requirement or rely on consumer import order.

## Interactive lesson defaults

- Before planning or revising lesson content, read [content planning guidelines](docs/materials/content-planning-guidelines.md). For a new material, follow the
  [consolidated authoring and launch workflow](docs/materials/material-authoring-playbook.md) before generating media.
  Maintain that central guide in the same delivery when user feedback establishes a reusable rule.
  Read/update [character continuity](docs/characters/characters.md) before introducing new facts about named characters.
  Guided dialogue and comprehension share SlidePage’s two-column questions slot. Comprehension uses
  the canonical QuestionList with at least three meaningful questions per block, full-sentence factual
  answers and hints that replace answers in the same content-sized slot. Use individual equal-width
  cards with natural height, small white numbers on the same solid brand fill as Play, and medium-weight prompts. Reuse the starred Questions
  eyebrow and align the hint bulb to the right inside each card. For video questions, use a play button
  only when the answer moment has a verified timestamp inside the excerpt. Keep one hint or answer
  open per list. Do not invent answers for open
  practice or add repetitive questions just to meet the minimum. Live personal practice
  keeps canonical bubbles with at least three meaningful pairs. Names remain visible in compact dialogue.
  Open review and oral reply pages also use live participant bubbles with first-click response support;
  do not mistake them for factual comprehension merely because their data contains questions.
  Preserve useful visual choices, gaps and other task variations when revising a lesson renderer.
  Independent introductory vocabulary groups each contain at least six items; do not combine unrelated
  groups to meet the count. Portal flashcard sets contain at least twenty distinct, useful words or
  expressions tied to their lesson and level; keep the six-item introduction rule separate. Continued dialogues and supplementary references need an explicit purpose.
  New or replanned full guided dialogues and role-play models have at least six meaningful turns; isolated vocabulary objects
  use transparent assets. Do not expand unrelated lessons or start extra QA/automation from this rule.
  Grammar explanation pages contain meaning, form and examples only; put quizzes and evaluated practice on separate pages.

- Reviewed UI Library components take precedence over historical Claude Design implementations.
  Reuse them first; add semantic variations to their canonical owners before consuming them.
  New reusable visual or interaction patterns belong in `src/components`, not copied lesson markup.

- Material participant labels consume `useMaterialTeacher()` directly: its shared resolver supplies
  the first name/photo or `Teacher`, plus `identified` for real-name introductions. Do not split
  teacher names or repeat role fallbacks in individual lessons. Natural instruction copy such as
  “Ask your teacher” and recorded character identities keep their own meaning.

- Apply reusable exercise changes in canonical components and shared lesson helpers, then adopt
  them in every maintained material, the UX Lab and its originals. Do not fix one exported HTML
  while leaving the source component with the old behavior.
- Keep learner instructions short, clear and in English. Keep optional Portuguese translations
  behind a click on the original text; reveal answers below the question without a separate
  show/hide button.
- Keep manually revealed vocabulary labels static. Use the same numbered marker component for
  exercise questions and conversation prompts, vertically centered with the question itself.
- Use Montserrat for body text, prompts, dialogue, vocabulary, labels and controls. Reserve Space
  Grotesk for titles and headings; question text is body content even when large.
- Vocabulary hint/show controls use the shared centered bulb and eye IconButtons, preserving their
  accessible labels and pressed states. Do not replace them with text buttons in individual lessons.
- Reveal tables keep the full answer cell mounted with reserved dimensions before and after reveal.
  Hidden content must be inert and inaccessible until revealed. Keep audio click-driven and avoid
  hover-triggered changes. Reuse the standard table appearance and hide a repeated caption visually
  through its semantic prop rather than creating a separate layout.
- Center dialogue text within equal vertical padding. Keep audio beside the English text, with
  translations below; revealing a translation must not move the audio control.
- Warm-up choices communicate correctness with the option states, without success banners or
  explanations of wrong answers. Use ExercisePanel's warmup variant with the image above the
  options; align the header, image and options to the same centered column. Place short progress
  counters inside the image in a small rounded translucent badge. Do not reserve a separate row
  or extra top padding for the counter. Keep the header-to-image gap on the compact spacing scale.
- Selected conversation choices use the canonical dark green with readable white text. Preserve
  intentional color sequences on speaking activity markers; do not normalize them globally.
- Reuse prepared ElevenLabs recordings and native players; preload before the click and retain
  buffers between plays. Do not replace recordings with browser speech or regenerate valid media.
  Every new, replaced or reassigned lesson recording follows the [audio review](docs/materials/audio-review.md)
  before a publishable export. Record human listening against the exact asset and binding.
- New listening pages use the native phone play control, automatic third-listen transcript reveal,
  and one canonical manual show/hide transcript control per recording. Do not duplicate replay or
  transcript controls in lesson markup. Count real playback passes rather than pauses/resumes.
  Keep phone proportions consistent and resolve transcript sizing from its theme.
- Keep flag assets at their natural proportions, without added white frames or backgrounds.
  Preserve white that is part of an official flag. Single-round timers omit the round label and
  the numeric suffix on Start.

## Progressive guidance

Owned component and live catalog presentation uses tagged styled-components. `pnpm run test:styling-system` rejects authored CSS/Sass/Less, JSX/HTML style, attrs style objects and manual DOM CSS writes. Package font stylesheets are allowed; generated bundles require exact reviewed source and asset provenance. Keep these checks in the existing release gate.

Use `.agents/skills/langyspace-ui-workflow/SKILL.md` for component/API implementation, visual or
interaction work, tokens/theming, Storybook/layout auditing, packaging, or release changes. Do not
load it for simple read-only answers or isolated documentation.

## Common commands

- Focused checks: `pnpm run typecheck`, `pnpm run test:unit`, `pnpm run test:storybook`
- API/package: `pnpm run check:api`, `pnpm run test:bundle`, `pnpm run test:package`
- CI-owned direct/indirect UI gate: `pnpm run validate:ui`
- Storybook: `pnpm run storybook`, `pnpm run build:storybook`

## Validation proportionality — owner feedback 24 November 2026

For content counts, copy and small lesson adjustments, use one authorship check and a focused representative interaction/layout check. Reuse passing evidence when relevant inputs are unchanged. Do not recapture every material, repeat full catalog visual matrices or rebuild/redeploy intermediate refinements by default. A general content review does not itself justify a general UI audit. Expand validation only for a concrete unresolved risk; keep future fixes prompt-sized.

## Maintenance references

Compare both entry budgets and the transitive package graph using the README
procedure. Record the minifier, Node version and measured byte counts. Keep
the approved budgets, export surface and story accessibility checks intact.
Review finite motion classifications against the reduced motion tests and
their expiry dates. A local comparison leaves human approval pending.

Use only documented package entry points in lessons. Verify the reader with both entry points and the separate opening package. Record local preview results separately from package publication.

[Local checks and code ownership](README.md#manutenção-e-verificação-local)
