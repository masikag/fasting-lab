# FastingLab — Design specification

Status: initial design brief, to be implemented iteratively.  
Scope: visual identity, navigation, currently defined screens, reusable presentation components and motion.  
Application language: English.  
Target: desktop-first Angular SPA, responsive on tablet and phone.

This document describes the intended product, not the current implementation. The actual repository must be inspected before selecting filenames, components or routes. Proposed names and unresolved decisions below are not final implementation requirements. Work on one explicitly approved phase at a time.

## 1. Visual direction

FastingLab combines a laboratory-inspired identity (experimentation, journaling, reflection) with a calm, minimal, contemporary interface.

- Use the existing theme in the global CSS. Inspect actual variables, font definitions, background colors and existing styles first. Do not replace them with a palette from a reference.
- Aim for elegant liquid-glass-inspired surfaces: semi-transparent layers, subtle borders, soft reflections, controlled background blur and restrained shadows.
- Glass panels must remain readable on animated backgrounds. Use sufficient contrast and visible focus states. Avoid excessive blur and glow.
- Keep typography consistent, with clear distinction between titles, key values, labels and supporting information.
- Use generous spacing, a small consistent set of corner radii and a coherent button hierarchy.
- Use animation for identity, transitions and navigation feedback, not constant distraction. Prefer opacity and transform for routine motion; provide reduced-motion alternatives.
- Desktop layouts should use available horizontal space. Tablet layouts may become narrower; mobile layouts should stack content and retain reachable navigation and controls.
- Build original visual compositions adapted to this application. References specify inspiration, not exact copies of interfaces or animated assets.

### Overall visual references

| Reference                                                                                                                    | Intended influence                                                             |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [Retainable landing homepage page animation](https://dribbble.com/shots/27448104-Retainable-landing-homepage-page-animation) | Clean landing-page composition, panel transitions and smooth movement.         |
| [Crypto home page collection](https://dribbble.com/shots/26847894-Crypto-home-page-collection)                               | Contemporary visual hierarchy, restrained surfaces and dashboard presentation. |
| [Superconscious AI-powered self-growth app](https://dribbble.com/shots/27239697-Superconscious-AI-Powered-Self-Growth-App)   | Calm, minimal mobile-compatible visual language and elegant transitions.       |

The intended influence is based on the student's descriptions. Review references if accessible; if an animation cannot be viewed, use the written intent or request a screenshot/recording rather than inventing its exact behavior.

## 2. Brand and shared motion

### Assets

- Original logo: `public/images/logo.svg`.
- Raster alternative: `public/images/logo.png`.
- Local Windows path: `C:\CodingQueen\fish\RNSUV\fasting-lab\public\images\logo.svg`.
- Use the existing theme; preserve the supplied purple/pink hourglass–Erlenmeyer flask identity.
- Do not distort the original aspect ratio. Inspect the SVG for background, path structure and separately addressable elements; confirm its suitability for path morphing.
- The wordmark is the live text **FastingLab**, with the logo to its right in the proposed arrangement. Keep the letter “b” addressable for the login animation (e.g. a separate inline span), but preserve readable text and accessibility.

### Proposed shared visual component

`AnimatedLogoComponent` (conceptual name; creation and TypeScript require approval):

- Hybrid: original hourglass–flask logo, default/rest state.
- Hourglass: a recognizable time-only silhouette.
- Flask: a recognizable Erlenmeyer flask silhouette with liquid and bubbles.

An animation-specific SVG may need compatible outline paths, independently animated liquid and bubbles. Do not assume the existing SVG is already morph-ready. If necessary, create a separately named derivative after approval rather than overwriting the original. Prefer CSS/SVG; propose a library only if required. Share the underlying asset and motion vocabulary, rather than duplicating unrelated variants.

Motion should be distinguishable in three contexts: successful login (one-time signature sequence), navigation (short recurring or interaction-based morph), and elapsed time (quiet visual feedback). Avoid replaying the long login sequence on every navigation or page refresh.

### Application motion language (Phase 6)

The three supplied motion clips inform the relationships between elements: headings settle first, nearby content follows in a short sequence, and lower sections reveal as they enter the viewport. Keep FastingLab's movement quieter than the references and retain the established purple, lavender and pink theme.

- Use shared `--motion-fast`, `--motion-step`, `--motion-enter`, `--motion-ease` and `--motion-soft-ease` variables from `src/app/shared/motion.css`. Routine entrances should use opacity with a short upward translation and very small scale change. Keep the primary heading, main panel and supporting details in a deliberate 0/90/180/270 ms order rather than animating every child independently.
- Match movement to layout: a Dashboard hero settles as one surface while its key number follows; two-column panels arrive in reading order; questionnaire questions move within a stationary panel; summary sections reveal lower down the page. Scroll reveals apply to sections, never to individual form controls or table rows.
- Use `motion-title`, `motion-panel`, `motion-detail`, `motion-delay-*` and `motion-scroll` as presentation classes on future screens. Keep the fallback content visible if scroll timelines are unsupported. Avoid repeated entrances while typing, selecting, or returning focus to a field.
- The authentication intro and successful-login logo sequence retain their own timeline. The floating navigation retains its independent morph and expansion. Routine page motion must not override their transforms or replay them on route changes.
- Use hover movement sparingly and keep focus states immediate and clearly visible. `prefers-reduced-motion` removes decorative travel and scroll reveals while preserving every control, state change and route.

## 3. Navigation and screen map

The app is a SPA. Navigation should change the view through Angular routing without full page reloads. Router configuration, links, guards and state transitions are the student's implementation responsibility.

Suggested route map — adapt names to the existing repository:

| Screen / state        | Proposed route                                  | How it is reached                                |
| --------------------- | ----------------------------------------------- | ------------------------------------------------ |
| Login                 | `/login`                                        | Signed-out entry, return from Registration       |
| Registration          | `/register`                                     | Create account link on Login                     |
| Dashboard             | `/dashboard`                                    | Successful login; Home menu item                 |
| Fast preparation      | `/fast/new`                                     | Start fasting on inactive Dashboard              |
| Template Builder      | `/library/templates/new` (or an existing route) | Preparation or My Library                        |
| Active Fast           | `/fast/active`                                  | View session details from active Dashboard       |
| End Fast / reflection | `/fast/:fastId/end`                             | End Fast action after session is ended           |
| Fast Summary          | `/fast/:fastId/summary`                         | Completed reflection or History item             |
| My Library            | `/library`                                      | Expandable navigation menu                       |
| History               | `/history`                                      | Expandable navigation menu                       |
| Settings              | `/settings`                                     | Expandable navigation menu                       |

Dashboard active/inactive are two states of the same view, not necessarily different routes. Entry Form is a reusable visual component, not a required standalone page. Entry detail/edit can use a panel, modal or route; choose later based on accessibility and architecture. Fast preparation, template library, History and Settings are currently only high-level concepts; do not invent full designs for them before their phase is approved.

### Intended user flow

- Login ⇄ Registration → authenticated Dashboard. Registration result (automatic sign-in vs redirect to Login) remains to be decided.
- Inactive Dashboard → preparation → select/build template → begin session → active Dashboard.
- Active Dashboard → Active Fast → Entries Overview → view/edit entry → return.
- Active session → End Fast → stop session → optional reflection → Fast Summary → Dashboard or History.
- History → selected Fast Summary → related Entries Overview.
- Menu provides access to Home/Dashboard, My Library, History and Settings. Access to these screens should not reset an active session.
- Template Builder may be accessed from preparation or the library. Returning from the builder should preserve the user's context when the student implements state management.

### Expandable navigation menu

Reference: [Natural Phone Home screen design](https://dribbble.com/shots/25098782-Natural-Phone-Home-screen-desigN).

- A compact circular button, bottom-centered in the proposed layout, visible inside the authenticated app and not on Login/Registration.
- Light/white or theme-compatible frosted circular surface, with a rotating/morphing flask and hourglass in the center.
- The collapsed state does not show the full menu. On click, expand smoothly from the button into a pill or glass panel.
- The expanded navigation contains **Home**, **My Library**, **History**, **Settings**. Home is a proposed additional item to make navigation back to Dashboard explicit; confirm before finalizing.
- Use clear icon/label pairs and an active-route indication. The central logo button may toggle the menu rather than serve as a route.
- Close after choosing a destination; support closing via Escape, toggle and outside interaction where appropriate. Maintain focus and return focus to the toggle on dismissal.
- Prevent the expanded menu from obscuring main actions. Allow sufficient page padding above the anchored menu and respect mobile safe-area spacing.
- Keep page content stable during expansion; do not force layout jumps. Hover/focus should feel deliberate. Reduced-motion mode uses a short fade or instant open state.
- Do not create real routing or click behavior outside approved presentation work.

## 4. Login and Registration

### References

- [Stocklabs Login](https://dribbble.com/shots/13372963-Stocklabs-Login) — inspiration for prominent application name/logo, layout and the success transition where the login panel moves down and the brand appears in the foreground.
- [Sign-up / sign-in / registration modal screen](https://dribbble.com/shots/26137348-Sign-up-sing-in-login-registration-modal-screeN) — inspiration for liquid-glass authentication modal, elegant animated background and coherent registration/login styling.

### Login screen

- Full-viewport original background using existing theme colors. Use gentle ambient gradients or abstract movement behind the glass panel; avoid third-party artwork and distracting brightness.
- Prominent FastingLab wordmark and supplied logo above or within the top of the authentication composition.
- Central translucent glass form container with generous whitespace, subtle border/reflection and clear input contrast.
- Proposed visible fields: Email, Password. Include a clear primary **Sign in** action and secondary **Create an account** link.
- Other features such as password recovery, social sign-in and remember-me are not specified; do not add them without approval.
- Design consistent default, focused, error, disabled and pending visual states. Real validation/authentication belongs to the student.
- Registration must look like part of the same authentication experience, with the same background, visual tokens and input treatment.

### Registration screen

- Reuse the Login composition and design language.
- Suggested fields (confirm actual model): Name, Email, Password, Confirm password.
- Primary **Create account** action and secondary **Already have an account? Sign in** link.
- Allow taller content or page scrolling on small/short viewports instead of clipping the form.
- Preserve the same brand spacing and responsive behavior; no redundant decorative content.

### Successful login: signature animation

Animation begins only after the student provides a confirmed success signal; not on an invalid submission or every click. During visual prototyping only, a clearly labeled demo trigger may be used if approved.

Sequence (proposed interpretation: the whole flask sways and touches the wordmark; the bubble is a separate effect):

1. Rest: wordmark **FastingLab** and original hybrid mark to its right. The glass login panel is visible.
2. On confirmed login, the glass form panel slides downward and fades away, revealing an unobstructed brand stage in the foreground.
3. The hybrid logo morphs smoothly into a complete Erlenmeyer flask. Keep the brand text stationary and readable.
4. A small bubble rises from the flask liquid and escapes through its neck, then fades or drifts slightly upward.
5. The flask makes a gentle pendulum-like sway from right toward left, briefly contacts the right edge of the final letter **b** of Lab, then settles.
6. As it settles, the flask morphs back into the original hybrid logo. The wordmark and logo are once again in their normal resting arrangement.
7. Transition into Dashboard; remove the introduction overlay and restore focus/normal interactions.

Proposed motion budget: about 1.8–2.5 seconds total, to be tuned during review. Avoid long wait, aggressive bounce, text clipping, oversized effects or blocking navigation indefinitely. Ensure the visual sequence scales with viewport and wordmark size rather than a fixed desktop pixel trajectory. For reduced motion, show the brand briefly or skip directly to Dashboard. Real authentication, success state and Router navigation are separate student-side integration points.

## 5. Dashboard

Dashboard is the authenticated home and changes according to whether a session is active. The shared navigation remains consistent.

### 5.1 Inactive

- Quiet initial composition with a centered primary area.
- Main value: **Since my last fast** and time elapsed (days/hours/minutes where applicable). When there is no history, use a neutral empty state; do not fabricate elapsed time.
- Primary **Start fasting** button leads to preparation rather than silently starting a session.
- Keep this state spacious and centered without historical summary or recent-entry cards. The separate new-user example remains available.
- Avoid adding streaks, scores, competitive rankings, or pressure to start another session.

### 5.2 Active

Reference: [Fasting Tracker App](https://dribbble.com/shots/25134592-Fasting-Tracker-App).

- Primary timer area, carrying the most visual weight; original circular treatment inspired by the reference.
- Display elapsed duration prominently inside or near the circle. Show actual start date/time. If an end time is included, clearly distinguish a user-entered planned end from the actual end recorded after the session stops.
- Use a subtle ring as a visual frame or non-goal time indicator; do not display fabricated percentages or a completion score. If a duration goal is later included, its interpretation and presentation must be explicitly reviewed.
- Clear **End Fast** action, distinguishable from the planned end-time label and always available. Separate **View active fast** or **Session details** action goes to the detail screen.
- Use one full-width session panel above the full-width entry form. On desktop place start, ring and optional planned end across the panel; stack them on mobile and keep End Fast near the timer.
- Reuse the same form component/style across all screens. Provide neutral empty/loading states if no template or entries exist.
- Do not render physiological milestones on this timer. No business logic or real time calculation as part of visual-only implementation.

## 6. Active Fast — session details

Purpose: richer view of the current session, distinct from the concise Dashboard.

- Top section: a larger neutral animated timer, start time, optional planned end and End Fast/return actions.
- Educational section: a reader-selected timeline about post-meal metabolism, glycogen, fatty acids, ketones and autophagy. Explain evidence and uncertainty with sources. Do not assign a topic from elapsed time.
- Journal observations: a full-width table with one saved entry per row, date and time first, template metrics next and static Edit/Delete actions last. Multiple entries may share a date. Distinguish missing data from zero.
- Keep labels, units and dates clear; allow horizontal scrolling within the table or use an accessible compact presentation for narrow screens. Do not put unrelated columns in the table.
- Show the full journal entries table here, with date, time, template metrics and static Edit/Delete actions. Include an obvious return to Dashboard and maintain access to End Fast.

## 7. Journal entries and Entry Details

- The separate Entries Overview was removed in Phase 11. The Active Fast journal table displays the session's saved entries, including multiple entries on one date.
- The student will choose how a saved row opens its full entry for inspection and editing; keep a clear return path and focus management.
- Entry Details displays all original metrics and values using the same Entry Form layout. Provide read-only and edit visual states; proposed actions **Edit**, **Save changes**, **Cancel**.
- Show a neutral empty state when no entries exist. Editing, saving and restoring are student-side logic.

## 8. End Fast — reflection

Reference: [Mental Health onboarding questionnaire](https://dribbble.com/shots/23812403-Mental-Health-onboarding-questionnaire).

- The actual session should end when the user confirms End Fast, independently of whether a reflection is completed. Reflection must not delay ending the session.
- Desktop: left-side step list with the current step highlighted; right-side question panel. Mobile: compact step indicator above the question.
- Use a short multi-step questionnaire and accessible emoji choices where useful. Text labels must accompany emoji so the meaning is unambiguous.
- Proposed grouping (confirm final order): Mood → Experience (Enjoyment and Followed goals) → First meal → Notes.
- Required content requested by the student:
  1. **Mood** — user-selectable emoji/label.
  2. **Enjoyment** — 1–10 rating.
  3. **Followed goals** — 1–10 self-reflection rating; neutral wording, no judgement or reward.
  4. **Food to break fast with** — free-text record of the meal, not a prescribed meal or diet instruction.
  5. **Notes about the experience** — multiline text.
- Proposed navigation: Back, Next, Save reflection, Skip / Finish later. Do not require answers to stop the session. Show clear selected states, labels and keyboard-accessible controls.
- Completed reflection leads to Fast Summary. The student will implement the form, navigation, validation and storage.

## 9. Fast Summary

A reusable review view for a completed session, accessible immediately after reflection and later from History.

- Heading **Fast summary**, actual start/end dates and total recorded duration.
- Journal observations: reuse the table style from Active Fast; show date/metric values and units with readable grouping.
- If providing a visual trend later, it must represent actual compatible numeric data, not a decorative or invented chart.
- Reflection section: Mood, Enjoyment, Followed goals, recorded first meal, Notes. Handle unanswered items gracefully.
- Keep the completed-session journal data and return actions to History or Dashboard.
- Subtle glass sections, clean reading order and no congratulatory pressure, rankings or reward for session length. Editing previous reflections is unspecified.

## 10. Entry Form — reusable presentation

The exact form depends on a user-defined template. Do not hardcode a fixed clinical set of measurements.

- Consistent heading, label typography, spacing, field styles, validation/error presentation and action hierarchy wherever it appears.
- Candidate data types for future approval: text, multiline text, number with optional unit, boolean, single-select, rating, date/time. Use only types supported by the actual model.
- Each field has a readable label, optional unit/help, appropriate input or read-only value display and a clearly associated error when relevant.
- Desktop: compact one- or two-column field grid when appropriate; longer text occupies full width. Mobile: one column.
- Separate save action from navigation; proposed labels **Save entry** and **Save changes**. Provide clear disabled, focus, pending and error visual states.
- Empty template / no selected metrics state should point to the appropriate template management flow once routing exists.

Suggested shared `EntryFormComponent` contract (conceptual only, no TypeScript implementation authorized):

- receives a template/ordered field definitions, optional current values and a display mode;
- modes: preview (non-persisting), create, read-only, edit;
- emits or exposes user intent to the parent for validation/persistence as designed by the student;
- visually renders the same ordered fields in Dashboard, Template Builder preview and Entry Details.

A saved journal entry should retain the meaning of its original fields even if a template changes later; the student will decide how to model this, not the design agent.

## 11. Template Builder and remaining screens — concept only

### Template Builder / live preview

Suggested layout, not yet approved:

- **Left — Metric Library:** available metrics, selection/search controls and a create custom metric action that includes data type and optional unit/choices.
- **Center — Form Builder:** selected metrics in order, reorder handles, remove and configure actions.
- **Right — Live Preview:** actual visual output of the shared Entry Form, updating as fields and order change. Preview controls do not persist data.
- Prefer explicit reorder buttons/keyboard alternative in addition to drag-and-drop. Angular CDK drag-and-drop is an option, but dependency and TypeScript changes require approval.
- On narrower screens switch between logical panels instead of shrinking three columns beyond readability.
- Template saving/reuse and custom metric creation require student-side data model and services.

### Fast preparation

Known content: goal/context of session, last meal, pre-session notes (diet/exercise as records), and choosing/building a journal template. Detailed design pending. Start action must be intentional.

### My Library

Known concept: personal library of available metrics and reusable form templates, with access to Template Builder. Detailed layout and actions pending.

### History

Known concept: list of finished sessions; each item opens its Fast Summary. Detailed list, filtering and search decisions pending.

### Settings

Navigation destination reserved. Actual settings and visual layout pending; do not invent features or implement account preferences automatically.

## 12. Implementation sequence and acceptance

| Phase | Scope                                                                                         |
| ----- | --------------------------------------------------------------------------------------------- |
| 1     | Inspect existing styles/assets; agree on visual tokens and auth presentation.                 |
| 2     | Login, Registration, signature success animation; validate desktop/mobile and reduced motion. |
| 3     | Expandable navigation, shared authenticated visual layout.                                    |
| 4     | Dashboard inactive and active views with static presentation mocks.                           |
| 5     | Active Fast, common Entry Form, Entries Overview and detail presentation.                     |
| 6     | End Fast questionnaire and Fast Summary presentation.                                         |
| 7     | Separately approved Template Builder, preparation, My Library, History and Settings.          |

For each phase, completion means:

- the specified screen is visually implemented in the existing Angular project, not a separate demo app;
- existing theme, brand and unrelated student work are preserved;
- the screen follows the stated content and visual direction, with clear desktop/mobile layouts, visible focus, readable contrast and reduced-motion behavior;
- no unapproved TypeScript, routing, dependencies, data logic or configuration changes;
- mock content is unmistakably not live functionality;
- affected files and required Angular integration points are listed, and checks actually performed are reported.

Open decisions to revisit: actual existing styles and asset structure; exact authentication fields/registration behavior; animation path and timing; Home navigation item; final route names; journal entry frequency and table grouping; Template Builder data types/drag-and-drop; remaining screens. The written brief and phase-specific instructions are authoritative when a reference cannot be viewed.

## Phase 11: final static UI revision

This revision supersedes earlier proposals for Dashboard secondary cards, a two-column active Dashboard, a separate Entries Overview, and History search. It is the current visual direction; Angular functionality remains the student's responsibility.

- **Inactive Dashboard:** center the existing Since my last fast elapsed-time hero and Start fasting button. Show no historical summary cards. Preserve the New User example.
- **Active Dashboard:** use a full-width current-session panel with start time on the left, a neutral continuously animated circular ring in the center, optional planned end on the right, and End Fast/View Active Fast below. Place the existing entry-form presentation underneath at full width. A ring is a time frame, not completion progress.
- **Active Fast:** present a larger elapsed-time overview and clear End Fast/return actions. Its educational timeline is a reader-controlled set of general topics, arranged horizontally on desktop and vertically on mobile. The connected line and markers reveal in sequence, and the selected explanation expands below. Never map elapsed time to a physiological topic. Human responses vary, and autophagy timing cannot be inferred. Its journal table has one row per entry, supports multiple same-day entries, uses missing-value markers, and scrolls inside its glass container on narrow screens. Edit/Delete remain static.
- **History:** replace search with a native collapsed date-range disclosure (From/To, Apply/Clear) and a compact sort select. Use a denser auto-fitting card grid without rankings or streaks.
- **Library:** the parent CSS tabs show the existing Templates Overview and Metric Library components. The template grid/Create template action belongs to Templates Overview. System metrics show no Edit/Delete; custom metrics do. Categories, types and optional units remain visible.
- **Completed Fast Summary:** preserve all journal and Looking Back/Reflection content. The separate Entries Overview route and See all entries action are removed.

Educational copy on Active Fast is based on peer-reviewed reviews: [Metabolic Flexibility](https://pmc.ncbi.nlm.nih.gov/articles/PMC6093334/), [Fasting: How to Guide](https://pmc.ncbi.nlm.nih.gov/articles/PMC8151159/), [Intermittent fasting: from calories to time restriction](https://pmc.ncbi.nlm.nih.gov/articles/PMC8190218/), and [Increasing autophagy with fasting and diet: separating fact from fiction](https://portlandpress.com/biochemsoctrans/article/54/10/1497/238169/Increasing-autophagy-with-fasting-and-diet). The copy describes mechanisms and uncertainty without assigning times or making personalized claims.
