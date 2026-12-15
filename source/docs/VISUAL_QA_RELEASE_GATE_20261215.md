# Visual QA and interaction release gate

This is a required acceptance gate for every future UI change to the 见微 research workspace. A successful TypeScript check or production build is necessary, but is not evidence that the interface is visually or interactively acceptable.

## Non-negotiable release rule

- Do not merge or promote a preview to production while any visible contrast, typography, spacing, clipping, responsive, icon, tag, or button defect remains.
- Do not describe a build as "fully accepted" until browser checks have been performed at desktop and mobile sizes.
- Preserve project records, source text, evidence IDs, source snapshots, citations, report history, and execution state during presentation-only work.
- Visual checks must not start a research run, call a model, fetch sources, change project data, or consume the user's request budget.
- If a browser or authenticated preview is unavailable, record the limitation explicitly. Static CSS review and successful builds must not be represented as browser verification.

## Required surfaces

Check all of the following in a representative project with real, long Chinese text, not only an empty/demo state:

1. Project overview and navigation.
2. Evidence library: filters, search, card grid, excluded/included states.
3. Evidence detail: open/close, long original text, source metadata, external source link, stance selector, include/exclude, delete confirmation.
4. Opportunity judgement: title, problem, current judgement, action, counter-evidence, unknowns, alternatives, citation links.
5. One-click research: in-progress state, partial stage result, completed draft, historical/stale state, simulation state, empty result, warning/error state.
6. Report and validation: stage outcome, validation plan, report preview, saved snapshots, export and save controls.
7. Shared dialogs, confirmation dialogs, selects, tabs, toasts, loading, disabled and error states.
8. Keyboard navigation, focus visibility, Escape-to-close, focus return, scrolling, and reduced-motion behavior.

## Viewports

- Desktop: 1440 × 900 and 1280 × 800.
- Mobile: 390 × 844 and 360 × 800.
- Check that there is no horizontal overflow, clipped text, overlapping badges, hidden buttons, or controls too small to operate.
- Check at least one long title, long evidence body, long source URL, multiple tags, and a long validation plan.

## Component contracts

### Evidence library

- Fixed card size: 340 × 400 px on desktop; same height and maximum width on mobile.
- Title: maximum 2 lines, with a stable reserved title area.
- Evidence excerpt: maximum 4 lines, with ellipsis/clipping; never expand one card and distort its row.
- Metadata and footer stay aligned at the bottom of the card.
- Clicking a card opens a large modal, not a narrow side drawer. Desktop modal maximum width 960 px and height 820 px; mobile modal uses a near-full-height viewport.
- Full original content and metadata remain scrollable inside the modal. Modal close, Escape, focus management, and external source navigation must work.

### Opportunity judgement and one-click research conclusions

- Each card must define both its own surface color and foreground/text color. Never rely on inherited text color when changing a card background.
- Next action is visually primary; counter-evidence and validation gaps are supporting information.
- Historical, draft, confirmed, and simulation states must remain distinct and accurately labeled.
- Citation IDs and source snapshots remain unchanged and inspectable.
- Empty, missing, historical, and unverified states must not be styled or worded as successful validation.

### Report and validation

- Icon size, title, body, tag, and button hierarchy must be consistent.
- Icons must align to the first line of the title and never stretch or shrink unpredictably.
- Titles, status labels, body copy, warning copy, and action controls must have explicit spacing and text colors.
- Primary, secondary, subtle, destructive, hover, focus, and disabled buttons must be distinguishable and legible.
- Long tags must wrap without overlapping titles or controls.

## Contrast and visual tokens

Use explicit foreground/background pairs. Minimum contrast is 4.5:1 for normal text and 3:1 for large text and essential UI boundaries.

Current QA palette checks (WCAG relative-luminance calculation):
- #233942 on #fffefa: 11.99:1.
- #485b61 on #fffefa: 7.07:1.
- #5f6f69 on #fffefa: 5.25:1.
- #17614f on #e8f2ed: 6.42:1.
- #805113 on #fbf4e7: 6.18:1.
- #9a3540 on #fcf0f1: 6.38:1.
- #ffffff on #214c40: 9.67:1.

These are checks of the listed color pairs, not a whole-page accessibility certification.

## Interaction and data-integrity checklist

- Every visible button has a working action and a clear disabled/busy state.
- Opening a read-only view does not mutate records.
- Evidence source IDs, original text, URLs, author/thread metadata, and truncation labels remain accurate.
- Changing evidence stance or inclusion state clearly explains that linked opportunity judgements need review.
- Deletion requires an explicit confirmation and does not silently delete unrelated project data.
- Report snapshots and historical evidence are read-only and clearly labeled.
- Search/filter state, selected project, tabs, modal close, and back navigation do not display stale content from another project.
- Repeated clicks cannot submit duplicate mutations or research requests.
- Errors are actionable and do not masquerade as success.

## Release evidence to record

For every acceptance pass, record:
- Branch, commit SHA, preview URL, deployment state.
- TypeScript/build result and relevant automated regression suites.
- Desktop and mobile screenshots of the surfaces above.
- Manual interaction results, including modal, keyboard, filters, buttons, and long-content behavior.
- Any unverified item, access limitation, or known issue.

Only mark the UI accepted after all mandatory checks pass. Keep the PR in Draft and the production branch untouched until the user has explicitly accepted the preview.
