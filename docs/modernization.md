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

## Completed review

The last application change was `6c3882c`. Subsequent documentation commits do not affect the build. The production build, `pnpm typecheck`, `pnpm lint` and `git diff --check b26eddc...HEAD` passed in Cloud. Use the versions and commands in [README](../README.md). This environment used `NEXT_TURBOPACK_EXPERIMENTAL_USE_SYSTEM_TLS_CERTS=1` for Google Fonts during the build.

Chromium checks ran against the local production server. The browser scripts and screenshots are supplied separately from the application dependencies. Repeat these checks after changing the layout.

- At 320 and 390px, swipe horizontally from inside a card and scroll vertically from the same area. Check arrows, first and last boundaries, Escape and position retention. At 820 and 1440px, confirm the grid fits. Check all four category counts with both checkbox settings. All currently yields eight archive projects or thirteen including flagships. A single result hides arrows.
- At 390 × 844 the archive measured 764 CSS pixels high, down from 3,434 before the changes. The entire page went from 16,730 to 11,665. These are layout measurements for this viewport and content. No horizontal page overflow was observed in the sampled views. Light and dark screenshots cover phone, tablet and desktop.
- At 1440 × 900, check all five rail transitions and native dialogs. Confirm Escape restores the triggering action, About opens SpendWise and a long dialog still has a close button. Check the active body is the only tabbable slide body. Reduced-motion checks covered seven desktop sizes down to 1024 × 540, including hit tests on slide actions.
- At 390 × 844, open and dismiss the menu, navigate to projects, scroll until three headers stack and tap the first header. Tests covered standard and reduced motion. Desktop pointer illumination stopped when the motion setting changed and the theme persisted across reload.
- The served résumé matched the tracked PDF and downloaded as `Aman_Verma_Resume.pdf`. Archive images decoded. Both video embeds resolved to the expected YouTube IDs. Both added competition certificate URLs returned HTTP 200. The desktop walkthrough recorded four small layout shifts without recent input, totaling under 0.001. This is a local observation, not a field performance rating.
- Contact checks used intercepted EmailJS requests. Required fields blocked an empty submission, a simulated failure preserved input and a simulated success cleared the form. No email was delivered.

## Before publication

1. Review on a physical phone, particularly iOS Safari scroll snapping, sticky cards and native dialog dismissal. Check YouTube playback, LinkedIn and the personal domain on an unrestricted connection. Cloud could not verify those external destinations end to end.
2. Revisit the research, inference, VaultDrop and suspended demo notes above if new evidence is available. Keep the existing conservative wording until then.
3. Confirm the deployment uses pnpm. The legacy npm lockfile is unchanged. If a live contact test is desired, arrange a single authorized submission.
4. Only with Aman's permission, push the feature branch for review and check whether Vercel generates a preview. Keep production on main until a separate merge approval.
