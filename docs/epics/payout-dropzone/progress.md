# Progress

The opt-in shared FileInput dropzone variant is prepared and adopted in Teacher PR259. The current
owner refinement leaves only one explanatory sentence in the empty area, then only the selected
filename; no upload icon, secondary line or Trocar arquivo action remains. Clicking the same area
replaces the file. The ordinary native variant and public exports remain compatible.

Four focused component cases and 25 Teacher page cases passed. Shared source declarations and
scoped types passed; API review is additive with exactly three declaration hashes changed, no
public export added/removed. Scoped lint passed. The local candidate package is prepared, not
published to a registry. Its byte hash and source binding are recorded by Teacher adoption.

Actual compiled-package composition was driven in Chromium at 390px/1440px with synthetic auth and
billing boundaries: click chooser, drag highlight/drop, keyboard Tab/Space chooser, cancellation,
long filename, reading, ready, invalid, retry, overflow and safe one-time submit. Twelve scenario
cases passed with no browser error/overflow. Native file inputs use Space to open the chooser;
Enter activates the separate form submission action. The prior Enter-picker expectation was
corrected to native keyboard behavior. Browser evidence is synthetic, not a live payment/backend
test. No money, data, recipient or financial backend mutation occurred.

Review outcome: ready for owner review, zero unresolved in-scope blockers/quality issues. Focus is
visible through existing shared tokens; body text uses the existing theme foreground on its subtle
surface. The no-file size/type guidance is in the single prompt; async result/error remains next to
the area. Full Storybook/package suites and CI remain asynchronous responsibilities, not local
production evidence. Baseline UI eb70066f and product a9ce3bab captures are retained in Git.

Next: feature PR to main and updated Teacher PR259 to staging; explicit approval of the current
revision is required before either merge. Preserve both feature worktrees and current evidence.
