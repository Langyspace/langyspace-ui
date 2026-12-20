# Progress

Baseline `b4886ba96db1768cf7b6bffd9ca89e534abcc63b`. No changes to the user interface planned.

Dialogue support now wraps the original line tree without adding any elements. Existing identities, gaps, translated lines and guidance callbacks stay intact.

The grid keeps the same selected card, local scroll effect and live caption. Only its selection hook and caption rendering were isolated.

The existing image projection now delegates visible bounds, obstacles and callout geometry to named helpers. The observer remains in the layout hook and no new element wraps the image or controls.

Keyboard handling now checks modifier, editable and native scrolling exclusions in one predicate. Page stepping and the original movement semantics are unchanged.

The four functions now measure 287, 299, 283 and 286 lines. New helpers stay within 150. The inventory is empty. Source type checking and lint on the changed files passed. The focused run passed 85 tests and caught a gap label using the line index. Restored its original part index and all three OpenDialogue cases passed on rerun. The 18 paired fixture screenshots at 390 and 1440 pixels matched pixel for pixel. This covers the progressive dialogue, vocabulary reveal, scene callouts and slide keyboard navigation. There are no new public component exports. No package version or consumer dependency has changed.

Next task — Review the draft PR and downstream material coverage before integration.
