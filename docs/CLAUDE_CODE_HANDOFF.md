# Manvendra AI Portfolio — Phase 1 UI Handoff

Use `phase-1-ui-sample.html` as the visual reference. It is a design prototype, not the production implementation.

## Product direction

Create a premium, editorial developer portfolio that feels like an AI product rather than a résumé template.

The visual personality is:

- Confident, technical, and restrained
- Dark-first with an acid-green signal color
- Large editorial typography with compact monospace metadata
- Minimal borders and subtle grid/code references
- Intentional motion rather than decorative animation everywhere

Avoid:

- Skill percentage bars
- A large technology-logo wall
- Generic gradient blobs
- Excessive glassmorphism
- Fake terminal interfaces
- Unverified experience or impact metrics
- Animating every section or card

## Required production stack

- Next.js App Router
- TypeScript with strict mode
- Tailwind CSS
- Motion for React for selected transitions
- Accessible semantic HTML
- Local structured data for profile, experience, projects, and skills

Do not connect the OpenAI API during Phase 1. Implement the assistant as a deterministic UI demo with suggested responses.

## Page structure

1. Sticky navigation
2. Split hero
   - Positioning copy on the left
   - Portfolio assistant on the right
3. Core-toolkit strip
4. Selected-work section
5. Engineering-evidence section
6. About and contact call to action
7. Minimal footer

## Content hierarchy

### Navigation

- Brand: `Manvendra`
- Links: Work, Engineering, About
- Availability indicator and contact action

### Hero

Eyebrow:

`Frontend engineer · Bengaluru`

Heading:

`I build interfaces that make complex products feel simple.`

Supporting copy:

`I’m Manvendra, a frontend engineer focused on React, TypeScript, scalable UI architecture, and AI-powered product experiences.`

Primary action: `Ask my portfolio`

Secondary action: `Explore selected work`

### Portfolio assistant

The assistant should include:

- Name and grounded-data status
- One visible response area
- Source label below an answer
- Three suggested-question chips
- Text input and send action
- Loading, response, unavailable-information, and error states in the component API

Suggested questions:

- Why hire Manvendra?
- Tell me about his React experience.
- What did he build with AI?

For Phase 1, clicking each suggestion switches between hard-coded example responses. Submitting a custom question shows a prototype explanation.

### Selected work

Show two initial cards:

1. `AI Developer Assistant` — flagship personal case study
2. `Customer product experience` — placeholder for a privacy-safe Rentomojo feature story

Do not invent Rentomojo responsibilities or business results. Use `Impact TBD` until verified content is supplied.

### Engineering evidence

Show four evidence categories:

- Component architecture
- State and data flow
- Performance and resilience
- AI interaction design

These will later link to real examples and diagrams.

## Design tokens

Use these values as the starting point. Convert them into CSS variables and Tailwind theme tokens.

```css
--ink: #070907;
--ink-soft: #0e120f;
--panel: #121713;
--panel-raised: #171d18;
--text: #edf5ee;
--muted: #9ba79d;
--faint: #6e7970;
--signal: #b8ff63;
--line: rgba(230, 239, 231, 0.14);
--line-strong: rgba(230, 239, 231, 0.24);
--paper: #f4f2eb;
--paper-ink: #172019;
```

Radius scale:

- Controls: 12–15px
- Panels: 20px
- Feature cards: 30px
- CTA buttons: pill shape

Content width: maximum 1180px with 20px desktop gutters and 12px mobile gutters.

## Typography

- Primary: Inter or a similar modern sans-serif
- Technical labels: SF Mono, Consolas, or a similar monospace
- Hero: 48–84px, responsive with `clamp()`
- Section headings: 36–60px
- Body: 16–20px
- Metadata: 11–12px with increased letter spacing

Use tight tracking on major headings and comfortable line height on body copy.

## Responsive behaviour

### Desktop: 901px and above

- Split hero with copy and assistant side by side
- Two-column project grid
- Two-column engineering-evidence layout

### Tablet: 641–900px

- Stack hero content above assistant
- Stack project cards
- Keep navigation visible where it fits

### Mobile: 320–640px

- Collapse secondary navigation links
- Stack all major layouts
- Keep suggested prompts horizontally scrollable
- Maintain at least 44px touch targets
- Do not create horizontal page overflow

## Motion rules

- Use subtle upward section reveals once on entry
- Use a 2–4px card lift on hover
- Move arrow icons approximately 3px on hover
- Stream assistant text only after the real AI integration is added
- Honor `prefers-reduced-motion`
- Do not use looping animations

## Accessibility requirements

- Use a skip link
- Use semantic `header`, `nav`, `main`, `section`, `article`, and `footer`
- Provide visible keyboard focus states
- Maintain sufficient text and control contrast
- Give form controls explicit labels
- Use `aria-live="polite"` for assistant responses
- Communicate assistant state with text, not color alone
- Preserve content when JavaScript is unavailable

## Suggested component boundaries

```text
app/page.tsx
components/
  site-header.tsx
  hero.tsx
  portfolio-assistant/
    portfolio-assistant.tsx
    prompt-chip.tsx
    answer-panel.tsx
  toolkit-strip.tsx
  selected-work.tsx
  project-card.tsx
  engineering-evidence.tsx
  contact-cta.tsx
  site-footer.tsx
data/
  profile.ts
  projects.ts
  experience.ts
  skills.ts
```

Keep content outside components so the same verified data can later power the AI assistant.

## Phase 1 acceptance criteria

- Closely matches the supplied prototype on desktop and mobile
- No OpenAI dependency yet
- Suggested assistant questions work locally
- Every section is responsive down to 320px
- Keyboard navigation works throughout
- Reduced-motion users do not receive animated reveals
- No invented project details or metrics
- Components are ready to receive real portfolio data in Phase 2

