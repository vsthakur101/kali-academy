# Kali Academy

A personal, hands-on learning app for offensive security and penetration testing,
built with Next.js. It runs locally on your Mac alongside your Kali VM.

## What's inside

- **5 phases**: Foundations → Web App Security → Network Pentesting → Mobile App Security → Going Pro
- **24 lessons**, each with: objective, why-it-matters, core concepts, hands-on steps,
  copy-to-clipboard commands, the defensive fix, practice resources, and a quiz
- **Progress tracking, XP and a day streak**, saved in your browser (localStorage)
- **A tool reference** page grouped by job

Everything is framed for **authorized, legal practice only** — your own VMs and lab
apps, or platforms like TryHackMe, Hack The Box and PortSwigger.

## Run it

You need Node.js 18.18+ (you have Node 22). Then:

```bash
cd ~/Documents/kali-academy
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

To build a production version:

```bash
npm run build
npm start
```

## Where your progress is stored

Progress, XP and streak live in your browser's localStorage under the key
`kali-academy-progress-v1`. Use the same browser to keep your progress; there's a
"Reset all progress" button on the dashboard.

## Making it your own

- Lesson content lives in `lib/content/phase0.ts` … `phase4.ts` — plain data, easy to edit.
- The tool list is in `lib/content/index.ts`.
- Styling is all in `app/globals.css` (CSS variables at the top control the theme).

## A note on ethics

This app teaches both attack and defense. Only ever test systems you own or have
explicit written permission to test. Unauthorized access is illegal regardless of intent.
