# Braindrop

AI-reflective journaling app — React + Vite implementation of the Braindrop design system.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build     # outputs to dist/
npm run preview   # preview the built app
```

## Structure

```
src/
  App.jsx           Router between Landing and the Journal app
  index.css         Design tokens, typography, global keyframes
  main.jsx          Entry
  views/
    Landing.jsx     Marketing site (hero, steps, voice, FAQ, footer)
    JournalApp.jsx  Journaling app: empty, history, compose, generating, reflection, detail
public/
  fonts/            General Sans + JetBrains Mono (variable)
  braindrop-logo.png
project/            Original design handoff bundle (prototypes, brand brief)
chats/              Design conversation transcripts
```

Entries persist to `localStorage`. The AI "reflection" is deterministic based on text hash — swap `getReflection()` in `JournalApp.jsx` for a real API call when a backend is wired up.
