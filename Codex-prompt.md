# Task: Implement the portfolio website from Figma

Act as a professional frontend developer in the existing PhpStorm project. Read and follow the complete `AGENTS.md` before editing. Follow its conflict and approval rules; use this prompt for task-specific scope.

## Figma references and scope

Implement six responsive pages using the configured Figma MCP connection.

Primary reference: https://www.figma.com/design/jFDWlex7xbDa4fOpJt3zp6/1.-semester-eksamen?node-id=31-8

| Page | Desktop node | Mobile node |
|---|---|---|
| Landing page | 31:9 | 189:784 |
| Project index | 267:1098 | 267:3436 |
| Project 01 | 31:10 | 174:220 |
| Project 02 | 144:362 | 174:225 |
| Project 03 | 144:402 | 174:230 |
| About | 31:14 | 174:235 |

Additional references in the same file: `49:746`, `273:781`, `273:803`. Inspect them and determine their relevance.

Verify detailed design context, content hierarchy, components, assets, fonts and available interaction/motion specifications, not just frame metadata. Continue automatically when information is sufficient; stop only affected work when essential information is missing and report the blocker. Do not guess.

Recheck desktop frame widths (previously 1438–1446 px); report discrepancies and validate at 1440 CSS px desktop and 402 CSS px mobile without editing Figma.

## Implementation order

1. Inspect the existing project and validate Figma references.
2. Implement shared components, design tokens and styles first.
3. Implement all six static semantic HTML layouts, responsive behaviour and verified navigation. Leave unverifiable destinations unresolved and report them; do not use misleading placeholder links.
4. After the static layouts are complete, implement documented animations and interactions under `AGENTS.md`, except Selected Works.
5. Perform validation under `AGENTS.md`; correct implementation errors without introducing new design decisions.

## Selected Works — deferred animation

Do not implement either the original slider or the planned scroll-driven horizontal animation in this task. Implement an accessible static layout preserving Figma content, project order and verified links; all projects must be visible and accessible without animation or JS. Prepare reusable HTML/CSS for the later animation without unnecessary restructuring. Obtain approval for significant visual departures; do not invent motion parameters.

## Acceptance and report

Verify all six pages against their paired frames, including shared components, responsive layouts, semantic HTML, navigation, documented interactions, local fonts/assets and applicable accessibility, browser and static-hosting checks in `AGENTS.md`.

Test the static Selected Works layout; mark deferred animation tests not applicable. Defer the comprehensive final accessibility audit until the animation is implemented, but perform relevant accessibility checks now. Do not deploy, commit or push without explicit approval.

Report any blocked, deferred or untested items rather than marking them complete. Provide the Danish completion report required by `AGENTS.md`, with a separate prioritised list of future improvements and their purpose. Do not implement out-of-scope improvements.
