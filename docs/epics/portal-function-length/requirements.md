# Acceptance criteria

- No runtime function over 300 lines in scope. New helpers stay at or below 150 lines.
- Preserve the order and lifetime of state, effects, subscriptions and timers. Keep navigation, accessible labels, focus, validation, long values, pending, failure, empty and success states intact.
- Preserve request order and arguments. Only synthetic inputs may be used for testing.
- Do not change component styles, copy or theme. Collect evidence and review differences before release.
