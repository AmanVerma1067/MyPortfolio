# Portfolio modernization handoff

Local branch `feat/portfolio-modernization` starts at `b26eddc`. Use `git log --reverse --oneline b26eddc..HEAD` and `git diff b26eddc...HEAD` for review. Keep the branch local until Aman requests publication. No production deployment or merge is authorized.

## Decisions and milestones

- Restored Next 16 build type validation and standalone ESLint. The shadcn library and its unused generated hooks are outside the lint scope. Frontman 1.0.1 ships no types, so local declarations describe just the two consumed exports.
- Separated the archive from the December flagship deck. Native CSS snapping, ordinary links and a single shared dialog keep touch and keyboard paths independent of the deck. At 768px the archive becomes a two-column grid and at 1024px it has three columns. The first item expands when one extra grid cell completes the default list.
- The initial production milestone passed build, type and lint checks. In Chromium, 320 and 390px touch emulation verified swiping, vertical travel and restoring the current card after Escape. All categories, both scopes and SpendWise links in the dialog were checked at those widths plus 820 and 1440px.
- Moved projects ahead of skills and made the SpendWise dialog reachable from About. Preserved the portrait, technical background, five flagship positions, per-project colors, dock and native dialog. The dock yields the bottom corner while project controls are visible.
- The profile and archive use Next Image with the original files retained. The archive lead uses a conceptual diagram, not a screenshot.

## Source notes

- SpendWise main `b92df09` was read only. Aman’s ledger, analytics, recurring obligations, vault and CSV work appears in `6525736`, `54f2da2`, `6d435b8`, `259eab8` and `8e342c8`. Keep phase 3 separate from implemented CSV v1. CI is collaborative. No deployment claim.
- DigiFlute dates, responsibilities, credentials and CGPA follow the public résumé. The GitHub profile and owner confirm January 2027 as Barco’s expected start. Recheck before changing it to a current role.
- SahYatri `9e2e69f` includes incremental ETL and quality checks. Its overview and inference client describe different configurations. Avoid model variant, inference location and FPS claims until confirmed. The résumé records a DELCON submission under review. Ask for the current decision before claiming publication.
- Preserve the VaultDrop image pending confirmation of the CloudSphere branding. The Student Performance Render URL returned a suspended-service page twice in the audit. Check availability before restoring a live action.

## Remaining review

Finish content and interaction checks, capture final production views, and document any remaining device or external service checks here.
