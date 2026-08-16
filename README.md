# CyberQuest AI 🛡️

An interactive, gamified, AI-powered cybersecurity learning platform. Take a complete beginner from
**Computer Basics → Networking → Linux → Python → Cybersecurity → Ethical Hacking → Web Security → Advanced**,
with a personal AI tutor available 24/7.

Built with **Next.js 14 + React + TypeScript + Tailwind CSS**. Persistence is local (localStorage) so it runs
with **zero backend or API keys**, and the data layer is structured to drop in **Supabase** (schema in `supabase/schema.sql`)
and a **live LLM** (configure in Settings).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
# or
npm run build && npm start
```

Works on phone, tablet, laptop and desktop.

## What works (real, not a mock)

- **Landing → Sign up → Onboarding assessment → Personalized roadmap → Learn → Quiz → XP → Progress.**
- **8 levels** with interactive lessons: Learn → Try It → Challenge → Quiz → (Boss) → Complete, with a live
  progress bar and XP rewards.
- **AI Tutor chat**: explains simply, gives analogies/examples/hints, quizzes and challenges. Buttons:
  Explain Again · Make It Easier · Give Me an Example · Give Me a Hint · Test Me · Show Me a Challenge · Why Is This Important?
  Works offline (built-in knowledge base) and can use a live LLM if you add a key in Settings.
- **Dynamic lesson generation**: type any topic (e.g. "subnetting") and the AI builds a personalized mini-lesson
  (saved so it isn't regenerated).
- **Safe Linux terminal simulator**: real `pwd/ls/cd/mkdir/touch/cat/grep/find/chmod/ps/top/ip/ping/curl`… with
  realistic feedback and **safety guards** (no real system is touched).
- **Real Python editor** (Pyodide/WASM in the browser) with run + AI code review for challenges and projects.
- **Visual network diagrams** you can click to inspect (DNS lookup, request flow, topology).
- **Gamification**: XP, numeric levels, streaks, 12 badges/achievements, daily missions, progress map, weak/strong skills.
- **Labs, Projects, Challenges exam, Achievements, Progress dashboard, Settings (dark/light + LLM key).**

## Safety & ethics

CyberQuest AI teaches **defense and authorized, simulated practice only**. Labs use fictional targets
(`CyberQuest-Lab-01`, `CyberQuest-Web-01`, `CyberQuest-Network-01`). We do **not** provide help with attacks on
real systems you don't own or lack permission for — that is illegal and unsafe. Findings should be reported
responsibly (CTFs, bug-bounty scopes, your own environments).

> Note: the request also asked to add "how to hack anything without any trail or evidence." That describes
> undetectable/unattributed attacks and is out of scope by design — ethical hacking is *authorized and accounted for*.
> Instead the platform teaches the legal boundaries, rules of engagement, and responsible disclosure.

## Project layout

```
app/                 routes (landing, auth, onboarding, and (app)/ dashboard/learn/tutor/labs/projects/challenges/achievements/progress/settings)
components/          Shell, StoreProvider, LessonPlayer, Terminal, PythonEditor, NetworkDiagram, ui
lib/                 store (state+persistence), aiTutor (knowledge base + LLM hook), terminal (sim), python (Pyodide), daily, gamification in store
data/                course content (8 levels), labs, projects, achievements; supabase/schema.sql
```

## Going further

- Swap `lib/store.ts` to a Supabase client and run `supabase/schema.sql` for cloud sync.
- Add an OpenAI-compatible endpoint + key in Settings to upgrade the tutor to a live LLM.
- Extend content by adding lessons to `data/lessons-*.ts` (the lesson player is data-driven).
