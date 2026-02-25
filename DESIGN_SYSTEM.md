# Job Notification App — Design System Checklist

Premium SaaS design system. Not a student project; serious B2C product. No product features yet—foundation only.

---

## ✅ DESIGN PHILOSOPHY

- [x] Calm, intentional, coherent, confident
- [x] Not flashy, not playful, not hackathon-style
- [x] No gradients
- [x] No glassmorphism
- [x] No neon colors
- [x] No animation noise

---

## ✅ COLOR SYSTEM

- [x] Background: #F7F6F3 (off-white, not pure white)
- [x] Primary text: #111111
- [x] Accent: #8B0000 (deep red)
- [x] Success: muted green (#4a5d4a)
- [x] Warning: muted amber (#8a7a4a)
- [x] Maximum 4 colors across entire UI (border/muted derived from palette)

---

## ✅ TYPOGRAPHY

- [x] Headings: Serif font (Libre Baskerville), large, confident, generous spacing
- [x] Body: Clean sans-serif (Source Sans 3), 16–18px
- [x] Line-height: 1.6–1.8
- [x] Max width for text blocks: 720px
- [x] No decorative fonts
- [x] No random sizes (only 16, 18, 24, 32, 40px)

---

## ✅ SPACING SYSTEM

- [x] Only this scale: 8px, 16px, 24px, 40px, 64px (--space-1 through --space-5)
- [x] Never random spacing (e.g. no 13px or 27px)
- [x] Whitespace feels intentional

---

## ✅ GLOBAL LAYOUT STRUCTURE

Every page must follow:

- [x] [Top Bar] → [Context Header] → [Primary Workspace (70%)] + [Secondary Panel (30%)] → [Proof Footer]
- [x] Enforced via `PageShell` component

---

## ✅ TOP BAR

- [x] Left: App name (Job Notification App)
- [x] Center: Progress indicator (Step X / Y)
- [x] Right: Status badge (Not Started | In Progress | Shipped)

---

## ✅ CONTEXT HEADER

- [x] Large serif headline
- [x] One-line subtext
- [x] Clear purpose
- [x] No hype language

---

## ✅ PRIMARY WORKSPACE

- [x] Clean cards
- [x] Predictable components
- [x] No crowding
- [x] Subtle borders
- [x] No heavy shadows

---

## ✅ SECONDARY PANEL

- [x] Step explanation (`StepExplanation` component)
- [x] Copyable prompt box (`CopyableBox`)
- [x] Buttons styled consistently

---

## ✅ PROOF FOOTER

Checklist style:

- [x] □ UI Built
- [x] □ Logic Working
- [x] □ Test Passed
- [x] □ Deployed

---

## ✅ COMPONENT RULES

- [x] Primary button: solid deep red (#8B0000)
- [x] Secondary button: outlined
- [x] Same border radius everywhere
- [x] Inputs: clean borders, clear focus state
- [x] Cards: subtle border, no drop shadows

---

## ✅ INTERACTION RULES

- [x] Transitions: 150–200ms
- [x] ease-in-out
- [x] No bounce
- [x] No parallax

---

## ✅ ERROR & EMPTY STATES

- [x] Errors clearly explain what went wrong and how to fix it
- [x] Never blame the user
- [x] Empty states guide next action
- [x] Never leave blank screens

---

## ✅ COHESION

- [x] Everything feels cohesive and consistent
- [x] No inline styles; all from App.module.css and design tokens

---

## Components

| Component | Purpose |
|-----------|---------|
| `PageShell` | Enforces Top Bar → Context Header → Workspace + Panel → Proof Footer |
| `TopBar` | App name, Step X / Y, Status badge |
| `ContextHeader` | Large serif headline + one-line subtext |
| `PageLayout` | 70% Workspace + 30% Panel |
| `Workspace` | Primary workspace column |
| `Panel` | Secondary panel column |
| `ProofFooter` | Checklist: UI Built, Logic Working, Test Passed, Deployed |
| `StatusBadge` | Not Started / In Progress / Shipped |
| `StatusBadgeRow` | Shows all three badge variants |
| `Button` | Primary (solid #8B0000), Secondary (outlined) |
| `Input` | Clean borders, clear focus state |
| `Card`, `CardHeader`, `CardBody` | Subtle border, no drop shadows |
| `CopyableBox` | Copyable prompt box for panel |
| `StepExplanation` | Step explanation in panel |
| `ColorPalette` | Displays all design system colors |
| `ErrorState` | Error message + fix + action |
| `EmptyState` | Empty message + next action |

---

**Design system created. Run: `npm install` then `npm run dev`.**
