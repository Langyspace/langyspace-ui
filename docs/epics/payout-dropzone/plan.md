# File attachment dropzone

Scope: the FileInput attachment region only; surrounding product UI unchanged and omitted.
Direct rendered impact in the opt-in FileInput dropzone variant and Teacher /repasses adoption.
The existing native variant remains compatible. The owner requested drag-and-drop or click to
upload, replacing the visible native file-selector button. Product facts: one PDF/XML up to 10MB,
invoice-derived value, asynchronous reading/retry and immutable upload guards. No new fiscal or
payment claim is introduced.

One product-consistent direction: a quiet dashed surface with one descriptive drag/click sentence. After
selection, show only the file name; clicking the same surface replaces it. The owner explicitly
removed the icon, secondary action text and Trocar arquivo label in the current revision. Use existing theme typography, surface, border, spacing,
radius and focus tokens. Keep the actual native input as the accessible, keyboard-operable click
surface, visually transparent over the dropzone. FieldRoot owns label/error/description. Domain
file eligibility, uploads and all payment behavior stay in Teacher; the shared component emits
selected files and never reads or sends their contents. Single-file native selection; all dropped
files are reported so the consumer can reject multiple documents without silently choosing one.

Interaction: default/hover, file drag enter/leave/drop, focus-visible, selected long name, disabled,
reading, invalid and retry. File selection remains enabled while reading for replacement; it is
disabled during final submission. Preserve same-file reselection and cancellation context. Do not
turn a dropped filename into a validity indicator. Non-file drops and disabled drops do nothing.

Critical refinement completed before code: PM limits the scope to the attachment; architecture uses
an additive FileInput variant rather than another public component; engineering retains native
input/ref and FieldRoot semantics; QA covers drop/click selection, disabled and multiple selection,
long names, keyboard operation and existing upload/preview/payment boundaries.

Tasks in order: implement shared variant and focused story/test/docs/API compatibility evidence;
prepare the local candidate package; adopt it in Teacher without financial backend changes; verify
actual product composition at 390px/1440px with synthetic services; update matching before/after PR
evidence; obtain current-revision owner review before merging either visual PR. No registry release,
production data/payment mutation or deployment is part of preparation. CI owns full suites/build.

UI baseline: eb70066f173de45e6641515975a46e8203b777b3. Product baseline:
a9ce3bab0ff4aafee2f8b5d6d4ed5a480cacd189, PR259. Existing before captures can be reused because
source, fixture and viewports are unchanged. Preserve unrelated worktrees and shared dependencies.
