# Material package boundary

## Scope and acceptance

Baseline `e55ba0ab` has 561 distinct source imports from 202 lesson files. The
first 370 bindings are available from the UI entry point. The remaining 191
span 32 modules. A release must preserve the order of effects, generated styles,
the recording cache, teacher identity, reader navigation, both catalogs and all
media. Keep the existing consumer exports and their declaration hashes.

## Dependency order

1. Resolve the existing public names against the active portal packages.
2. Keep lesson-specific contracts separate from the general portal API. Limit
   them to the concrete names used by lessons. Do not copy component code.
3. Build the reader in isolation, compare the catalog and payload, and check
   the portal contracts. Block new private paths in the source inventory.
4. Keep publication and removal of the existing catalog separate. A local
   candidate is reversible by returning to the baseline commit.

## Review

The shared library creates styled components at module evaluation. An import
rewrite can affect precedence even with identical JSX. Preserve registration
order, compare the generated output, and keep the original version available.
The reader must have a single audio registry and error handler. Do not ship an
extra bundled copy of React or duplicate runtime modules between entries.

## Stage 1

The inventory dropped from 561 to 191. TypeScript checked all 202 original
consumers with zero diagnostics for Admin 4.6.0, Student 4.6.0-voice.4 and
Teacher 4.6.0-payout-dropzone.0, using each package's actual declarations.
Local development resolves only the exact root package name to its public
entry point. The 191 remaining imports still use the original modules.

## Stage 2 · authoring API

At `31f9a388` the 191 remaining imports were replaced with names from the
authoring entry. The root entry and form bindings are unchanged. The lesson
opening uses its own package. The theme preview belongs to the integration
stories because it also exercises the voice-message example.

The authoring entry is additive. Existing portal packages provide the root API.
The new materials entry is present only in this candidate. An older package by
itself cannot run the extracted reader. The version number in the working tree
does not represent a new published version.

## Stage 3 · owners and verification

At `968340c6` the source audit found zero private imports. Each owner exposes a
limited set of lesson slots. Shared sound outcomes live below the component
layer. Geometry reuses the measured bounds of a rectangle. The guard checks
both direct source imports and indirect dependencies in the type graph.

Run these from an isolated checkout of this revision with Node 24 and the
package manager version in package.json. Use an empty, dedicated preview path.

```sh
pnpm install --frozen-lockfile
node --test scripts/check-material-imports.node-test.mjs
node scripts/check-material-imports.mjs
pnpm run build
pnpm run check:api
pnpm run test:package
pnpm exec vitest run --project unit quality/ComponentManifest.test.ts test/materials/Authoring.test.tsx
node scripts/build-materials.mjs --preview --out .local/reader-check
```

The check validated 484 type inputs from the distribution. The three historical
portal roots were each paired with the local authoring entry for the original
202 consumers. All 33 pre-existing exports in the four changed declaration
files remained assignable in both directions. The normal entry retains 185
runtime exports and 313 type exports. The new entry has 48 values and 5 types.
The local tarball passed its consumer build and server-rendering smoke test.

The original and candidate reader builds each generated 4,573 files. The 70
catalog entries, student projection, covers, fonts, images and recordings were
preserved. The index document and 51 JavaScript chunks changed. A separate
reader built from package output without UI source also loaded successfully.
Both builds matched the reference in Chromium at 390 and 1440 pixels for the
first two states of A1.01, A2.01 and the change-review lesson. This comparison
covers 24 pairs. It does not cover physical playback or all lessons.
The targeted tests used simulated media. No source asset was changed.

## Stage 4 · architecture, package output and local review

Use `13880b6b` as the start of this stage. Keep the approved live UI,
catalogs and package in place. The code still lives in this repository.

### Ownership and verification

- The button system audit now has zero findings across 683 source files.
  Eight overrides moved to private material recipes in foundations.
  The player declarations match the embedded 100% dimensions. Two finite
  pedagogical reveals have time-limited domain classifications. Recheck
  the owner, expiry and reduced-motion behavior by 2027-04-14.
- Run `pnpm run test:button-system`, then
  `pnpm exec vitest run --project unit test/foundations/materialMotion.test.ts`.
  Preserve the 12 audit rule fixtures and the negative configuration cases.
- The sound engine owns cancellation, the active context, mute and media
  priority. Silent actions use the same internal control without the audio
  generator. Check interruption, rapid playback, visibility and mute whenever
  changing the scheduling functions.
- A lesson with several voice messages has a unique transcript region for
  each recording. The visible controls keep their original text. The archived
  Frontend example may supply its own original cover to Storybook only.
  Missing production catalog keys still fail.

### Measuring the package

1. Build with the locked dependencies and run `pnpm run check:api`,
   `pnpm run test:bundle` and `pnpm run test:package`. Preserve the existing
   limits in `quality/budgets.json` and compare the emitted declarations.
2. Run `node scripts/measure-package-graph.mjs` on both revisions. Pass an
   absolute dist directory when comparing a preserved build. Compare the
   entry, its static dependencies and all JavaScript files separately.
   Count the gzip size of each unique file once per graph.
3. Run `node scripts/check-compiled-consumers.mjs`. Build from the complete
   package with its external images. A controls-only import should drop all
   six image references. The illustrated consumer must retain its SVGs and
   WebP. An incomplete copy of dist can give a false saving.
4. The build marks only known Vite-generated local URL initializers as pure
   and leaves mixed expressions and unknown URLs alone. Recheck output shape
   after a toolchain upgrade. Run
   `node --test scripts/package-asset-urls.node-test.mjs scripts/measure-package-graph.node-test.mjs scripts/fold-style-tokens.node-test.mjs`.
5. Compare using the same minifier when attributing savings. The original
   standalone ES entries used Vite defaults. Both library and entries now
   use production Terser. The transitive index measured 129,810 to 128,906
   bytes gzip. The three-entry inventory measured 168,895 to 168,042.
   The form graph alone grew from 2,791 to 2,794 bytes. These are local
   measurements on Node 24.16.0 and Vite 8.2.2.

### Outstanding decisions and checks

All 34 configured groups passed at `54dc36bd`. The actions fixture has
only five bytes of gzip headroom at 4,195 of 4,200. Use the same Node and
lockfile before comparing. Keep this check separate from the 5,398-byte
consumer of the complete compiled package. The latter includes additional
shared modules and has its own image retention checks.

Default controls share the pill radius. Only the rounded shape uses the
alternate radius. Check custom themes and both shapes when changing the
recipe. The single-note hint and sequences use the same oscillator function.
Keep the standalone hint independent of the other notes and disconnect its
audio bus only after both harmonics have ended.

The 38 historical Storybook cases were replayed. Twenty-eight passed.
Eight need color-contrast review and two require a focus decision for
scrollable areas in A1.05. Keep their accessibility assertions active.

Human review, consumer adoption and package publication are separate steps.
Before relocating lessons, decide repository ownership, publish a version
that includes the authoring entry and verify consumers against that version.
Preserve the opening package, notices, media, catalog projection and cache
order. Revert the candidate as a unit if consumer tests regress.

## Local reader acceptance

Run `pnpm run build:materials --out .local/materials-artifact` from a committed
revision with the locked dependencies and the matching Playwright Chromium
already installed. Use a dedicated output directory. Both this command and
the direct generator check the source import boundary, then build separately
and verify the generated inventory, the revision reported by the reader and
the six dialogue translations offline. A rejection stops the command before
replacement. The final JSON line is the build receipt. Save it separately
from the artifact. Never recreate it by reading a received manifest.

To check a later copy before local handoff, run
`node scripts/check-reader-delivery.mjs <artifact> <saved-receipt.json>`.
Run `node --test scripts/prepare-reader-delivery.node-test.mjs` to check refusal
of a stale candidate. Preview builds stay unverified and carry
`sourceClean=false`. Give previews their own directory. Keep both portal
preflight checks. Local acceptance does not publish or adopt a package.
