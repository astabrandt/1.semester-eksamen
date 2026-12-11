# AGENTS.md

## 1. Scope and workflow

- Build a static portfolio for a creative digital designer specialising in visual identities and web design. Present previous projects, visual style and an About page; preserve existing language, tone, content and identity.
- Follow applicable project instructions, the current task, Figma and the existing implementation. Report conflicts requiring design or scope decisions before editing.
- Inspect existing code, assets, components and relevant Figma frames. Make only necessary changes; preserve structure, functionality and user edits. Reuse existing code and refactor only where useful to the task, without unnecessary duplication or abstraction.
- Obtain approval before changing visual identity, essential content, overall structure or external services, or removing unrelated content/functionality. Report unrelated defects rather than fixing them.
- Never guess missing information or invent facts, content, URLs or functionality. Ask for essential details; use clearly marked placeholders only when appropriate and not misleading.
- If Git is available, inspect the working tree. Do not commit, push, discard, reset or overwrite unrelated user changes without explicit approval.

## 2. Figma

- Use the configured Figma MCP connection: [1. semester eksamen](https://www.figma.com/design/jFDWlex7xbDa4fOpJt3zp6/1.-semester-eksamen?node-id=31-8).
- Verify access to required frames and inspect detailed design context, assets and visual references before implementation. Stop affected work and report blockers if access fails.
- Match Figma as closely as technically practical: layout, proportions, spacing, alignment, typography, colours, imagery, component dimensions and responsive differences. Do not redesign. Report significant discrepancies and technical limitations.
- Standard reference viewports: 1440 CSS px desktop and 402 CSS px mobile. Flag inconsistent desktop frame widths; never resize Figma frames without approval. Support intermediate and larger widths without fixing the page width to 1440 px.
- Reuse Figma components and local assets where relevant. Adapt generated code to the project; never use temporary Figma asset URLs in production.
- Static frames suffice when behaviour is clear; otherwise inspect prototype interactions or obtain explicit specifications.

## 3. Technologies and files

- Use HTML5, CSS and vanilla JavaScript; no CMS, backend or build process. No new frameworks, libraries, packages, preprocessors or tools without approval.
- Keep HTML pages and site metadata files (robots.txt, sitemap.xml, favicon.ico, site.webmanifest) in the root; CSS, JS, images and fonts in the corresponding `assets/` subdirectories. Create files only as needed. Preserve existing structure and explain necessary changes.
- Use relative internal paths, exact filename casing and descriptive, consistent filenames without spaces for new files. Do not rename existing files unnecessarily.
- Use Roboto and Playfair Display as the only intended font families. Map any other font references to the appropriate approved Roboto or Playfair Display text styles in Figma; report conflicts if a matching style is unavailable. Preserve sizes, weights, line heights, letter spacing and text composition.
- Use local font files and appropriate `@font-face` declarations; verify loading, weights and styles. Generic `serif` and `sans-serif` fallbacks are permitted only as technical fallbacks. Report missing files or licensing constraints; do not download fonts, introduce alternative design fonts or use external font services without approval.
- Keep the site deployable on static hosting without server-side routing or compilation.
- Do not add tracking, cookies, analytics or external services without approval; never embed secrets or private personal information or modify unrelated third-party resources.

## 4. HTML and content

- Use native semantic elements (`header`, `nav`, `main`, `section`, `article`, `figure`, `figcaption`, `footer`) according to purpose; `article` for self-contained content and `figcaption` only for genuine captions. Use `ul`, `ol`, `li` for logical lists; avoid unnecessary generic containers and ARIA.
- Use one meaningful main `h1` per page and logical `h2`–`h6` levels based on content, not Figma text size; reproduce typography with CSS. Set `lang` to the actual content language.
- Use descriptive links (`a`) for navigation and buttons for actions. Preserve existing destinations and form actions unless requested otherwise; use only verified destinations.
- Use `aria-current="page"` where applicable and a keyboard-accessible skip link on pages with repeated navigation, unobtrusive until focused. Follow accessibility approval rules for unspecified visual states.
- Reuse semantic markup across viewport sizes; separate markup only when content or functionality genuinely differs.

## 5. CSS and responsive design

- Prefer mobile-first unless existing CSS follows another approach. Choose layout-driven breakpoints; prevent unintended horizontal page scrolling, overlap and clipping. Local horizontal scrolling requires explicit design/task support.
- Use consistent horizontal content gutters across pages, sections, navigation and footer: 80 CSS px at 1440 CSS px and 24 CSS px at 402 CSS px, with fluid interpolation between these reference widths. Avoid duplicate gutters; preserve full-width section backgrounds and Figma internal spacing.
- Keep text and images responsive; avoid unnecessary word breaks and hyphenation. Reuse layout patterns, CSS custom properties and spacing/typography tokens; introduce recurring tokens only where useful. Consolidate near-identical rules when beneficial; justify any `!important`.

## 6. Animation and JavaScript

- Apply once-per-page-load fade-ins to main content sections when entering the viewport (including initially visible content), combining opacity and subtle upward movement. Reuse consistent logic across sizes.
- Figma animations and prototype interactions take priority over conflicting fade-ins, except Selected Works. Retrieve `get_design_context` followed by `get_motion_context` with matching node IDs and `recursive: true`, and inspect `get_interaction_context` separately through MCP; match documented triggers, durations, easing, movement, transitions and hover/focus/active states, including keyboard/touch equivalents.
- Do not invent animation parameters. If specifications are unavailable, report the limitation and propose an alternative for approval; if rejected, stop affected work and request specifications. Avoid duplicate effects.
- Use JS only when HTML/CSS are insufficient; prefer native APIs (e.g. IntersectionObserver). Check DOM elements, avoid unnecessary globals, inline handlers, duplicate listeners and costly scroll handlers. Implement only documented or approved interactions.
- Preserve layout, spacing and reading order. Prefer opacity/transform for performance; avoid forced scrolling, scroll hijacking, keyboard traps and unintended overflow. Honour `prefers-reduced-motion`: disable non-essential motion and show content immediately. Essential content and ordinary navigation must work without JS or when it fails.

### Selected Works

- When explicitly tasked, replace the original slider with sticky, scroll-driven horizontal movement controlled by native vertical scrolling on mobile, tablet and desktop; resume normal page scrolling at the end.
- Preserve Figma layout, content, project order and rounded-to-square transformation (driven by scroll progress). Obtain task-specific scroll range, direction and start/end states before implementation; preserve approved behaviour thereafter.
- Keep every project and link accessible by keyboard and touch, with reduced motion and without JS; provide a static alternative. If animation is deferred, validate the static layout instead.

## 7. Accessibility

- Target WCAG 2.2 AA plus reduced-motion support. Preserve Figma colours, typography, layout, imagery, dimensions and animation style; fix accessibility issues within scope only when design and approved functionality are preserved.
- Required states and alternatives must not be silently omitted. If a fix or unspecified state requires a visual change, report the component, issue, WCAG criterion and proposed correction; obtain explicit approval before implementing the visual change. For contrast failures, include current HEX values, measured/required ratios and proposed replacement colours. Never claim compliance while issues remain unresolved or without adequate validation.
- Provide accessible names, form labels, meaningful informative-image alt text and empty decorative-image alt attributes. Support keyboard navigation, logical focus order and visible, unobscured focus; prevent traps. Do not rely on colour alone; meet text and non-text contrast requirements.
- Support 200% text enlargement, reflow at 320 CSS px and WCAG 2.2 AA pointer target size/spacing, subject to applicable exceptions. Make hover information and functionality available by keyboard and touch where relevant.

## 8. SEO and performance

- Use unique titles and meta descriptions based on documented content. Add canonical URLs, Open Graph, structured data and sitemap entries only when required information is known.
- Specify image dimensions where available; lazy-load suitable below-the-fold images, not critical above-the-fold imagery. Preserve Figma image quality, aspect ratios and cropping; optimise without visible degradation. Reuse local assets and existing optimisations; avoid unnecessary scripts, excessive asset sizes and dependencies.

## 9. Validation and reporting

After relevant changes, verify:

- Visual match against desktop/mobile Figma frames at 1440 and 402 CSS px, tablet and intermediate widths; check proportions, typography, colours, spacing, alignment, imagery, dimensions, clipping, overlap and overflow. Accept minor browser differences only if expression and proportions remain intact.
- Navigation, links, documented interactions/states, once-only fade-ins and prototype motion. Test Selected Works horizontal movement and sticky/native scrolling on all viewport classes when implemented; otherwise mark animation tests not applicable and test static access.
- HTML/CSS/JS errors, browser console if available, missing assets, font loading/weights/styles, image cropping/quality, paths, filename casing and static-hosting suitability. Prioritise Firefox using the existing installation and available browser testing tools. Use Chromium and other available browsers for supplementary compatibility testing. Report exact browser errors, attempted test methods, untested environments and outstanding manual checks. Do not disable browser security or change system configuration without approval. Static checks do not establish correct browser behaviour.
- Accessibility: semantic structure, headings independent of text styles, landmarks, names, labels, alt text, skip link, current-page semantics, keyboard order, visible/unobscured focus, no traps, touch/hover equivalents, pointer targets, text/non-text contrast in applicable states, 200% text enlargement, 320 CSS px reflow, reduced motion and access to all projects without JS.
- Use available automated tools (e.g. Lighthouse, WAVE, axe) plus manual browser/keyboard checks and screen reader checks where available. Do not install tools without approval. Automated scores are not proof of compliance. Conduct a comprehensive all-page/state accessibility audit when requested as a dedicated pre-delivery task; report outstanding checks.

Finish with a concise English report: changes, created/modified files, reused/refactored code, test results (accessibility: passed/failed/not tested), affected components and WCAG criteria/proposed fixes for failures, approval requirements, Figma discrepancies, errors/risks/blockers, missing information/placeholders, untested checks and suggested next steps not implemented. Omit irrelevant items; never claim an unperformed test passed.
