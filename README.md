# Focus Launch

> 90-second pre-session intention ritual · 3 themes · dark mode · PDF & DOCX export

## Quick Start

### Option A — Open Directly (No Build Required)
Open **`focus-launch.html`** in any modern browser. It is fully self-contained:
- React 18 loaded from unpkg CDN
- `docx` IIFE bundle inline (offline DOCX export)
- Pure-JS PDF export (opens print dialog + PNG fallback)

### Option B — Vite Dev Server (Full Project)
```bash
npm install
npm run dev
```
Then open http://localhost:5173

## Project Structure

```
focus-launch/
├── focus-launch.html          # Standalone deliverable (open directly)
├── index.html                 # Vite entry point
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── main.jsx               # ReactDOM.createRoot entry
    ├── App.jsx                # Provider composition root
    ├── index.css              # Global resets, CSS var consumption, Aurora animation
    │
    ├── themes/
    │   └── themes.js          # 3 theme definitions + dark mode overrides
    │
    ├── contexts/
    │   ├── ThemeContext.jsx    # Active theme + dark mode → CSS vars on <html>
    │   └── FocusContext.jsx    # Ritual state: answers, step progression, timer
    │
    ├── hooks/
    │   ├── useTimer.js         # Formats elapsed seconds → "M:SS"
    │   └── useExport.js        # Wires PDF/DOCX utilities to context data
    │
    ├── utils/
    │   ├── exportPdf.js        # jsPDF-based PDF export
    │   └── exportDocx.js       # docx-library DOCX export (SKILL.md rules)
    │
    ├── router/
    │   └── AppRouter.jsx       # React Router v6 nested layout
    │
    ├── components/
    │   ├── layout/
    │   │   ├── AppLayout.jsx      # Navbar + <Outlet />
    │   │   ├── AppLayout.module.css
    │   │   ├── Navbar.jsx         # Theme switcher + dark toggle + nav links
    │   │   └── Navbar.module.css
    │   │
    │   ├── focus/
    │   │   ├── StepCard.jsx       # Single ritual step (textarea, done state, accent stripe)
    │   │   ├── StepCard.module.css
    │   │   ├── SummaryCard.jsx    # Completed answers recap before launch
    │   │   ├── SummaryCard.module.css
    │   │   ├── LaunchSection.jsx  # Export buttons + Launch CTA + post-launch state
    │   │   └── LaunchSection.module.css
    │   │
    │   └── ui/
    │       ├── ProgressBar.jsx
    │       ├── ProgressBar.module.css
    │       ├── TimerBadge.jsx
    │       └── TimerBadge.module.css
    │
    └── pages/
        ├── RitualPage.jsx      # Route "/" — assembles the full ritual flow
        ├── RitualPage.module.css
        ├── AboutPage.jsx       # Route "/about" — science + theme showcase
        └── AboutPage.module.css
```

## Themes

| Theme | Identity | Signature |
|-------|----------|-----------|
| **Cream & Black** | Warm paper, ink-black type | Near-black sole accent — no colour at all |
| **Blue & Mint** | Deep navy + mint progress | Left-border focus stripe on active card |
| **Aurora** | Animated gradient + glass cards | Full-page CSS `@keyframes` gradient shift |

## Dark Mode

Dark mode is managed by `ThemeContext` via React Context API.
The dark palette overlays the active theme's CSS variables on `<html>`:
- `#37353E` — background
- `#44444E` — elevated surface
- `#715A5A` — muted text
- `#D3DAD9` — primary text

## Export

| Format | Method |
|--------|--------|
| **PDF** | Opens browser print dialog pre-populated with styled content |
| **DOCX** | Uses `docx` library per SKILL.md rules: US Letter, DXA widths, `ShadingType.CLEAR` |

## Science

Built on:
- **WOOP** (Oettingen's mental contrasting) — Steps 1–3
- **Implementation Intentions** (Gollwitzer) — Step 4
- **Activation Energy Reduction** — Step 5
