# Braindrop Design System — v1.0

## Overview

**Braindrop** is an AI-reflective journaling app for late-night anxious thinkers. The core interaction: you dump the spiraling, unfiltered thought — the AI reflects it back calmer, clearer, without advice or therapy-speak. Not a coach. Not a diary. A mirror.

**Target user:** Gen Z and young millennials (20–32). Tired, activated, alone at 2am. Doesn't want coaching — wants to be seen.

**Products represented:**
- Mobile app (primary — iOS/Android, dark-first)
- Web app (secondary — same dark-first UI, wider layout)

**Sources provided:**
- `uploads/braindrop-brand-brief.pdf` — full brand brief v1.0 (April 2026), 13 pages; covers positioning, voice, color, typography, application, anti-patterns
- `uploads/braindrop.png` — logo mark (gradient teardrop: Sky → Indigo → Flush, on transparent background)

No codebase or Figma link was provided. This system was built entirely from the brand brief and logo asset.

---

## Products

| Product | Description |
|---|---|
| Mobile app | Primary surface. Dark-first. Journal entry composer, AI reflection view, entry history. |
| Web app | Secondary surface. Same visual language, wider layout, sidebar navigation. |

---

## CONTENT FUNDAMENTALS

### Voice
Calm. Smart. Slightly dry. Human-literate. Not therapy. Not coaching.

### Tone rules
- **No exclamation points** (except extremely rare edge cases)
- **No emoji** in product UI — ever
- **Sentence case** everywhere — never ALL CAPS
- **Prefer short sentences** over long ones
- **No toxic positivity**, no "your journey", no "let's unpack that"

### Copy examples (canonical)

| Context | ✓ Braindrop | ✗ Anti-pattern |
|---|---|---|
| Empty state | "Nothing here yet." | "Ready to start?" |
| Save confirmation | "Saved." | "Great job! Entry saved ✨" |
| Primary CTA | "Start a drop" | "Begin Your Journey" |
| AI reflection | "That thought's been circling for a while." | "I hear you — let's unpack that." |
| Encouragement | "Okay. What's actually underneath that?" | "You've got this!" |

### Voice characteristics
- AI reflection voice: dry, calm, honest — names what's underneath without solving it
- Never therapy-speak: no "it sounds like you're feeling…"
- No gamification copy: no streaks, badges, points, celebrations
- Timestamps and metadata are minimal: `02:47 AM · drop #014 · wed`

---

## VISUAL FOUNDATIONS

### Color system
See `colors_and_type.css` for CSS variables.

**Primary palette:**
- **Sky** `#6AD7FE` — AI reflection / calm / exhale. Use as AI text color or left accent bar only. Never CTAs.
- **Flush** `#FEAAAA` — Human input / warmth / activated thought. Empty states, user input accents, gentle warnings. Never primary buttons.
- **Indigo** `#6B5BFF` — All primary CTAs and action states. The workhorse for action.
- **Gradient (Sky → Indigo → Flush)** — Reserved for logo mark and optional AI-generating state ONLY. Never as background wash, button fill, or section divider.

**Ink scale (backgrounds/surfaces):**
| Token | Hex | Use |
|---|---|---|
| Ink 900 | `#0F0C24` | Deepest background (canonical app base) |
| Ink 800 | `#1A1533` | Primary surface (cards, modals) |
| Ink 700 | `#2A2348` | Elevated surface (hover, inputs) |
| Ink 600 | `#3D3560` | Borders, dividers |
| Ink 400 | `#6B6388` | Muted text, timestamps |
| Ink 200 | `#A8A2C0` | Secondary text |

**Paper scale (text):**
| Token | Hex | Use |
|---|---|---|
| Paper 100 | `#F8F5F2` | Primary text on dark |
| Paper 200 | `#E8E3DC` | Softer text on dark |
| Paper 400 | `#C0B8AD` | Tertiary text on dark |

**Semantic:**
| Token | Hex | Note |
|---|---|---|
| Success | `#6AD7FE` | Reuses Sky |
| Warning | `#FEAAAA` | Reuses Flush |
| Error | `#FF6B7A` | Punchier Flush |

**60/30/10 rule:** 60% Ink (surfaces), 30% Paper (text/structure), 10% accent — one hero color per screen. Never stack Sky + Flush + Indigo on the same screen.

### Typography
See `colors_and_type.css` for CSS variables.

- **General Sans** — everything (400, 500, 600 max; never Bold/700+)
  - Loaded from Fontshare CDN: `https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap`
- **JetBrains Mono** — timestamps and metadata only (400 Regular, 13px, Ink 200)
  - Available on Google Fonts

**Type scale:**
| Token | Size | Line Height | Weight | Use |
|---|---|---|---|---|
| Display | 56px | 1.05 | 500 | Hero headlines, landing only |
| H1 | 40px | 1.1 | 500 | Major section headers |
| H2 | 28px | 1.2 | 500 | Screen titles, card headers |
| H3 | 20px | 1.3 | 500 | Subsections |
| Body Large | 18px | 1.5 | 400 | Journal entries, primary reading |
| Body | 16px | 1.5 | 400 | Default UI |
| Body Small | 14px | 1.45 | 400 | Secondary info |
| Caption | 12px | 1.4 | 400 | Metadata, labels |
| Mono Small | 13px | 1.4 | 400 | Timestamps, system text |

**Tracking:** Display/H1: `-0.02em` · H2/H3: `-0.01em` · Body: `0` · Caption/Mono: `0.01em`

### Backgrounds
- Always Ink 900 (`#0F0C24`) as the app base — no exceptions
- No images, textures, or patterns as backgrounds
- No gradient washes — gradient reserved for logo only
- No light mode

### Elevation
- **Elevation through value shifts, not drop shadows**
- Ink 900 (base) → Ink 800 (cards) → Ink 700 (hover/inputs) → Ink 600 (borders)
- No box-shadows with color tints. Subtle `box-shadow: 0 1px 3px rgba(0,0,0,0.4)` is acceptable for depth.

### Cards
- Background: Ink 800 (`#1A1533`)
- Border: 1px Ink 600 (`#3D3560`)
- Corner radius: 12px (standard card), 8px (compact), 20px (modal/sheet)
- No colored drop shadows
- Hover state: Ink 700 background

### Borders & dividers
- Color: Ink 600 (`#3D3560`)
- Width: 1px
- No decorative colored borders

### Motion / animation
- Duration: 300–500ms
- Easing: soft ease-in-out / cubic-bezier(0.4, 0, 0.2, 1)
- **No bounce. No spring. No overshoot.**
- Transitions feel like breath — gentle, unhurried

### Hover / press states
- Hover: surface steps up one Ink value (Ink 800 → Ink 700)
- Press: slight opacity reduction (0.85) or Ink 700 held
- CTA (Indigo) hover: brighten slightly with filter or a touch lighter purple
- No scale transforms on buttons

### Corner radii
- Input fields: 10px
- Cards / list items: 12px
- Bottom sheets / modals: 20px top corners
- Buttons: 10px (rounded but not pill)
- Pills / tags: 999px (full-round)

### Spacing
- Whitespace is a feature — generous padding, breathing room
- Base unit: 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 80
- Content padding (mobile): 20px horizontal
- Stack gap between journal entries: 24px

### Imagery & illustration
- **No stock photos of people meditating**
- **No illustration of people**
- **No emoji used as illustration**
- Logo mark (gradient teardrop) is the primary brand visual
- Imagery is not a core part of the system — whitespace and typography carry the weight

### Transparency & blur
- Subtle backdrop-filter blur acceptable on floating menus/sheets: `blur(12px)` on Ink 800 at `rgba` opacity ~0.9
- Not overused — avoid frosted-glass everywhere

---

## ICONOGRAPHY

**Lucide Icons** is the official icon system for Braindrop (lucide.dev).

### Specification
- **Stroke weight:** 1.5px — always. Never filled icons.
- **Default size:** 24px (use 20px in dense UI; 16px for inline/caption contexts)
- **Color:** Inherits from text — `Paper 200` (#E8E3DC) in active/default contexts; `Ink 200` (#A8A2C0) when inactive; never hardcoded color unless matching the screen's hero accent
- **Style:** Stroke-only, geometric, rounded linecaps — no fills, no duotone, no solid variants
- **Never use:** Heroicons, Feather Icons, Material Icons — they read wrong for this brand

### Loading (HTML)
```html
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<!-- In markup: -->
<i data-lucide="home"></i>
<!-- After DOM ready: -->
<script>lucide.createIcons();</script>
```

### Loading (React/JSX)
```jsx
import { Home, Plus, ArrowLeft } from 'lucide-react';
<Home size={24} strokeWidth={1.5} />
```

### Key icons in use
| Context | Icon name |
|---|---|
| Home / drops list | `home` |
| New drop / compose | `plus` |
| Back navigation | `arrow-left` |
| More options | `ellipsis-vertical` |
| Account / user | `user` |
| Close | `x` |
| Chevron right | `chevron-right` |
| Delete | `trash-2` |
| Settings | `settings` |
| Clock / timestamp | `clock` |

### Rules
- No emoji used as icons — ever
- No unicode characters as icon stand-ins
- Icon + label preferred over icon-only where space allows
- Active tab: Paper 100 · Inactive tab: Ink 200
- Never use the brand gradient on icons

---

## File Index

```
README.md                    ← This file
SKILL.md                     ← Agent skill definition
colors_and_type.css          ← All CSS variables (colors + type tokens)
assets/
  braindrop-logo.png         ← Logo mark (gradient teardrop, transparent bg)
preview/
  colors-ink.html            ← Ink scale swatches
  colors-paper.html          ← Paper scale swatches
  colors-accent.html         ← Sky / Flush / Indigo swatches
  colors-semantic.html       ← Semantic color tokens
  colors-usage.html          ← Color usage rules
  type-scale.html            ← Full type scale specimen
  type-specimens.html        ← General Sans specimens
  type-mono.html             ← JetBrains Mono specimen
  spacing-tokens.html        ← Spacing scale tokens
  elevation.html             ← Elevation system
  motion.html                ← Motion / easing demo
  components-buttons.html    ← Button states
  components-inputs.html     ← Input field states
  components-cards.html      ← Card variants
  logo.html                  ← Logo presentation
ui_kits/
  mobile/
    index.html               ← Mobile app UI kit (click-thru prototype)
    components/              ← JSX components
  web/
    index.html               ← Web app UI kit (click-thru prototype)
    components/              ← JSX components
```
