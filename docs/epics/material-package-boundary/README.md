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

## Remaining work

- The architecture audit fell from 22 findings to 11. Eight involve canonical
  button styles, two are unclassified motion and one flags a string height
  required by the YouTube player type. Keep the existing rules and budgets.
- The package size check still fails. Evaluate the total imported graph before
  proposing a size change. A smaller index alone can reflect a shared chunk.
- Keep the approved live UI and existing package in place. The tests do not
  authorize a package release, a repository move, or a portal deployment.
  Preserve the catalog, notices, opening package and media links during the
  eventual move. Revert the candidate as a unit if consumer tests regress.

## Stage 4 · local maintenance plan

Start from `13880b6b`. Keep the same markup, accessible names, feedback,
themes, interaction states and public entry points. Keep the limits in
`quality/budgets.json` and the audit engine intact.

1. Reproduce the eleven findings. Give the eight material action recipes one
   owner in foundations. Restrict player dimensions to its actual embed mode.
   Document the finite reveal motion and verify reduced motion independently.
2. Measure the seven consumer bundles and the entry file. Check the transitive
   entry graph as well so moving code alone cannot count as a saving.
3. Compare keyboard focus, hover, pressed and disabled states, light and dark
   themes at phone and desktop widths with identical fixtures. Retain the
   baseline images, test versions, failures and any release blockers.
4. Keep package publication, product adoption, destination selection and
   owner approval separate from this local comparison.
