# Implementation and review

Use named helpers and hooks adjacent to their original consumers. Preserve expression evaluation order and types. Keep callbacks close to the state they depend on. Do not introduce wrappers around the rendered elements. No service changes, dependencies or migrations.

Validate with focused exercise and slide tests and paired fixture captures at 390 and 1440 pixels. Cover hidden and revealed states, long cues, text and scene labels. Keep all props and package exports unchanged. Check the diff, changed functions and baseline. The rendering risk is breaking state ownership or modifying the hierarchy of elements. Prefer returning the same elements from ordinary render functions when component remounts would matter. No live account operations.

Plan review covered product scope, technical boundaries, regression risks and representative fixtures. Record any unavailable comparison before proposing integration.
