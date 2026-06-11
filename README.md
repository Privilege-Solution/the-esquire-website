# The Esquire — Web (Next.js)

Marketing site for The Esquire Phuket, built with Next.js 15 App Router and the Esquire Design System.

---

## ⚠️ IMPORTANT: After unzipping

### 1. Rename the dynamic route folder
The file system cannot store `[` `]` in folder names, so the service detail route was saved as:

  src/app/services/-slug-/

You MUST rename it to:

  src/app/services/[slug]/

Do this before running `npm install` or `npm run dev`.

### 2. Copy font files
From the design system `fonts/` folder → `public/fonts/`:
- `Baskervville-VariableFont_wght.ttf`
- `Baskervville-Italic-VariableFont_wght.ttf`

### 3. Copy logo files
From the design system `assets/logo/` → `public/logo/`:
- `esquire-logo-teal.png`
- `esquire-logo-white.png`
- `esquire-logo-ink.png`

---

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Stack
- **Next.js 15** — App Router, TypeScript, CSS Modules
- **Fonts** — Jost (Google), Baskervville (self-hosted), IBM Plex Sans Thai, Noto Serif Thai
- **Icons** — Lucide React
- **CSS** — CSS Custom Properties (design-system tokens) + CSS Modules
- No Tailwind, no UI library — all components built from the design system

---

## Project structure
```
src/
├── app/
│   ├── layout.tsx              ← Root layout (Header + Footer + BookingModal)
│   ├── page.tsx                ← Home
│   ├── _BookButton.tsx         ← Client wrapper for booking CTA
│   ├── services/
│   │   ├── page.tsx            ← Services grid (filterable)
│   │   ├── _ServicesClient.tsx
│   │   └── [slug]/             ← ⚠️ rename from -slug- after unzip
│   │       ├── page.tsx
│   │       └── _ServiceDetailClient.tsx
│   ├── projects/page.tsx
│   ├── about/page.tsx
│   ├── contact/
│   │   ├── page.tsx
│   │   └── _ContactForm.tsx    ← Client form with state
│   └── journal/page.tsx
│
├── components/
│   ├── core/                   ← Button, Card, Badge, Tag, Avatar, Divider,
│   │                              SectionHeading, IconButton
│   ├── forms/                  ← Input, Select, Textarea, Checkbox
│   ├── layout/                 ← Header (sticky, blur), Footer (4-col teal)
│   ├── sections/               ← Hero, ServiceCard, SectionWrapper
│   └── booking/                ← BookingContext, BookingModal (4-step)
│
├── lib/
│   └── data.ts                 ← Typed service/phase/testimonial data
│
└── styles/
    ├── globals.css             ← @imports all tokens
    └── tokens/                 ← colors, typography, spacing, effects, base
```

---

## Pages
| Route | Description |
|---|---|
| `/` | Home — hero, about split, featured services, how-it-works, testimonials, CTA |
| `/services` | Filterable service grid (5 categories) |
| `/services/[slug]` | Service detail with sticky booking card |
| `/projects` | 5-phase development listing |
| `/about` | Company story + stats |
| `/contact` | Contact form + address/hours |
| `/journal` | Blog preview grid |

---

## Booking modal
The booking flow is globally available via context:

```tsx
import { useBooking } from "@/components/booking/BookingContext";

const { openBooking } = useBooking();
openBooking();              // open on step 1
openBooking("aircon-cleaning");  // pre-select a service
```

---

## Design tokens
All design tokens are CSS custom properties in `src/styles/tokens/`.
See `.cursorrules` for Cursor AI rules and coding conventions.
