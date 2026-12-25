# FastingLab — Repository instructions

## 1. Project context

FastingLab is an Angular single-page application developed as a university project for RNSUV (Razvoj naprednih spletnih uporabniških vmesnikov). The student is responsible for learning and implementing Angular concepts. The coding agent primarily assists with visual design and frontend presentation.

Read `docs/DESIGN.md` before any UI work. It defines the desired screens, navigation, visual language, references, animations and open decisions. It is a design specification, not authorization to implement every feature.

## 2. Scope and ownership

**The student owns:**
- Angular architecture, routing and route guards;
- TypeScript models, component state, data binding, directives and communication between components;
- template-driven/reactive forms, form validation and submission;
- services, dependency injection, HTTP requests, Observables and persistence;
- authentication, business logic, timer calculations and data transformations.

**The agent may, within the explicitly assigned screen or phase:**
- edit HTML templates and CSS/SCSS;
- create presentational layouts, responsive styling and accessible visual states;
- use existing theme tokens, fonts, assets and UI conventions;
- create or refine original visual assets and presentation-only CSS/SVG animations;
- add static demo content for visual review, explicitly marked as mock data;
- document how to integrate the completed presentation into the student's Angular logic.

**Default design implementation boundary:** Use HTML, CSS and SVG for visual work. TypeScript changes are permitted only when essential for visual animation coordination, accessibility, or an explicitly approved technical requirement. Do not implement feature-level Angular functionality or interactive mock business logic without approval. Keep demonstration content static and clearly labeled so the student can implement bindings, state and data flow independently.

Request explicit approval **before**:
- creating or changing feature-level Angular TypeScript, component inputs/outputs, data bindings, directives, event handlers unrelated to essential animation or accessibility, or routes;
- changing existing component interfaces, moving files, restructuring folders, installing dependencies or modifying project configuration;
- changing global theme tokens, adding a new animation library or introducing new reusable components;
- adding, replacing or substantially editing the original logo asset.

When a requested animation or interface cannot be implemented properly with HTML/CSS/SVG alone, explain the smallest necessary TypeScript or dependency change and wait for approval. Do not silently substitute mock behavior for real functionality. Preserve existing Angular bindings and template syntax unless specifically authorized to modify them.

## 3. Work process

1. Read applicable repository instructions and the relevant sections of `docs/DESIGN.md`.
2. Inspect the existing project structure, `package.json`, global styles, target components and current assets. Follow the actual Angular version and conventions found in the repository.
3. Identify the requested screen or phase, target files and any required approval. Do not interpret the complete design document as a single implementation task.
4. Implement only the explicitly requested scope. Reuse existing components and styles where appropriate; avoid needless rewrites.
5. Where logic is not implemented, use clearly identified placeholders or static examples without implying real authentication, persistence or calculations.
6. Verify the affected screens at desktop and mobile widths, including keyboard interaction, focus visibility and animation-reduced mode, as far as the available environment permits. Run existing relevant checks/build if available; do not install dependencies just to run checks without approval.
7. Report changed files, visual decisions, assumptions, verification actually performed and any student-side Angular integration still needed. Stop after the requested phase.

Keep answers precise and concise. Explain Angular integration points sufficiently for the student to implement and defend them independently.

## 4. Design and implementation conventions

- Use the existing global CSS as the source of truth for colors, typography and theme. Do not invent a replacement palette.
- Design desktop-first, then adapt for tablet and mobile without horizontal page overflow.
- Keep the interface original. Dribbble references indicate principles and motion inspiration, not permission to copy a third-party interface, artwork or animation frame-for-frame.
- Prefer subtle translucency, blur, restrained gradients, clear hierarchy, and reusable tokens over unrelated decorative styles.
- Use semantic elements and accessible labels. Do not rely on color, emojis or animation alone to communicate a state.
- Respect `prefers-reduced-motion`; preserve navigation and all controls when animation is disabled.
- Use scoped styles and CSS custom properties. Prefer CSS transitions/keyframes and SVG for motion; only propose more complex tools if necessary.
- The supplied logo is `public/images/logo.svg` (browser asset URL normally `/images/logo.svg`; verify the project's asset/base-path configuration). `public/images/logo.png` is the raster alternative. Preserve the source asset; create a separately named animation asset if needed and approved.
- Avoid filler text, unnecessary badges, intrusive effects and repeated information. Keep the End Fast action clearly accessible while a session is active.
- Do not infer physiological stages from elapsed time or present estimates as confirmed personal health data. Design duration displays and journal features neutrally; do not reward or pressure users to prolong fasting.

## 5. Repository safeguards

- Inspect the working-tree status before modifications. Preserve all unrelated and uncommitted student changes.
- Never delete, reset, overwrite or revert unrelated work. Do not commit, push or deploy unless explicitly requested.
- Do not introduce credentials, real user records, remote tracking or hardcoded sensitive information.
- Do not add a backend, authentication implementation or business logic as part of design work unless separately authorized.
- If the required scope conflicts with these instructions or the design is underspecified in a material way, ask before proceeding.
