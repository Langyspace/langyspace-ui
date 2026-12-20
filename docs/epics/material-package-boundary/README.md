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
