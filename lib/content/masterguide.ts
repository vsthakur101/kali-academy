export type GuideSection = { heading: string; body: string; points?: string[] };

export const masterGuideIntro =
  "This is the meta-guide: not another lesson, but how to actually learn all of this and make it stick. Cybersecurity is huge and moves fast — the people who get good don't memorize commands, they build a method for understanding any tool and a habit of deliberate practice. Here's the method, the mindset, and a concrete checklist.";

export const masterGuideSections: GuideSection[] = [
  {
    heading: "The mindset: understand, don't memorize",
    body:
      "You will never memorize every command. What you build instead is a mental model: what layer am I at (network, web, host, identity), what am I trying to learn or change, and which tool fits. Once you understand how a tool works, its flags become obvious and memorable. Every lesson in this app is built that way — mechanism first, then commands.",
    points: [
      "Always ask 'what is this actually doing?' before running a command.",
      "Connect each tool to a stage of the attack lifecycle (recon → scan → exploit → post → report).",
      "When something works, write down why — that's what the lab-notes field is for.",
    ],
  },
  {
    heading: "How to master any command (the 5-step method)",
    body:
      "Apply this to every new command you meet. It turns a scary tool into something you own in minutes, and it's how you'll learn far beyond what any course lists.",
    points: [
      "1. Read its purpose: run `man <tool>` or `<tool> --help` and read the one-line description.",
      "2. Learn the syntax skeleton: what's the minimal command that does something useful?",
      "3. Explore the key flags: don't read all of them — find the 5–10 that matter for your task.",
      "4. Run it on a safe lab target and observe the exact output; change one flag and see what changes.",
      "5. Write a one-line note: what it does, the flag you'll forget, and when you'd use it.",
    ],
  },
  {
    heading: "Why one tool has many commands",
    body:
      "A single tool like nmap or hashcat does many different jobs depending on its flags — each flag switches a mode or tunes behavior. That's why 'learning nmap' means learning its scan types, timing, port selection, scripting and output options, not one command. The Command Reference section breaks the major tools down exactly this way: mechanism, flag-by-flag, behavior, gotchas.",
    points: [
      "Flags usually fall into groups: what to target, how to do it, how fast/stealthy, and how to output.",
      "The same tool behaves differently with/without root, on different targets, and at different timing settings.",
      "man pages and official docs are the source of truth — tutorials go stale, docs don't.",
    ],
  },
  {
    heading: "Build the habit: deliberate practice",
    body:
      "Skill comes from regular, slightly-challenging practice — not from watching videos. A steady weekly rhythm beats occasional cramming every time, and writing up what you learn cements it and builds a portfolio.",
    points: [
      "Aim for a fixed weekly cadence (even 3–4 focused hours) rather than rare long sessions.",
      "Alternate: one new lab/lesson, then one write-up of what you learned.",
      "Keep every finding in report shape (what, how, impact, fix) — that habit is the job itself.",
      "Reset your lab from a snapshot between exercises so experiments stay cheap.",
    ],
  },
  {
    heading: "Use this app as your spine",
    body:
      "The phases take you from foundations through web, network, wireless, mobile, cloud, crypto and defense. The Command Reference is your deep tool manual. Cheat Sheets are your quick recall. The Glossary decodes jargon. Case Studies show how it all plays out in the real world. Search ties everything together.",
    points: [
      "Work the phases in order — each builds on the last, and the order plays to your web/JS strengths.",
      "When a lesson names a tool, open the Command Reference for the deep version.",
      "Before a lab, skim the relevant Cheat Sheet; after, write notes in the lesson.",
    ],
  },
  {
    heading: "The one rule, always",
    body:
      "Everything here is to build and defend secure systems. Only ever test systems you own or are explicitly authorized to test — your own VMs and lab apps, or platforms like TryHackMe, Hack The Box and PortSwigger. Unauthorized access is illegal regardless of intent. The best hackers are trusted precisely because they respect this line.",
  },
];

export type TodoItem = { id: string; text: string };
export type TodoGroup = { group: string; items: TodoItem[] };

export const masterGuideTodos: TodoGroup[] = [
  {
    group: "Setup (week 1)",
    items: [
      { id: "t-vm", text: "Kali VM running, updated, and snapshotted in a clean state" },
      { id: "t-lab", text: "Isolated lab network created; one web + one network target added" },
      { id: "t-accounts", text: "Accounts made on TryHackMe and PortSwigger Web Security Academy" },
      { id: "t-notes", text: "Decided where lab notes live (this app's notes field + exported .md)" },
    ],
  },
  {
    group: "Foundations (weeks 1–3)",
    items: [
      { id: "t-cli", text: "Comfortable in the Linux terminal (files, permissions, pipes, grep/find)" },
      { id: "t-net", text: "Can explain IP, ports, TCP/UDP, DNS and HTTP in your own words" },
      { id: "t-http", text: "Sent and read raw HTTP with curl; inspected requests in DevTools" },
      { id: "t-script", text: "Wrote a small Bash loop and a Python HTTP script" },
      { id: "t-method", text: "Practised the 5-step method on three new commands" },
    ],
  },
  {
    group: "Core skills (months 2–4)",
    items: [
      { id: "t-recon", text: "Ran passive recon and subdomain enumeration on an asset you own" },
      { id: "t-web", text: "Completed PortSwigger labs for SQLi, XSS, access control and SSRF" },
      { id: "t-juice", text: "Found Juice Shop's score board and did a SQLi on its login" },
      { id: "t-nmap", text: "Mastered nmap: scan types, -sV/-sC, timing and output options" },
      { id: "t-thm", text: "Completed TryHackMe's Jr Penetration Tester path" },
      { id: "t-privesc", text: "Did a Linux privilege-escalation room end to end" },
    ],
  },
  {
    group: "Breadth (months 4–6)",
    items: [
      { id: "t-wifi", text: "Captured a WPA handshake on your own network and hardened it" },
      { id: "t-mobile", text: "Decompiled an Android practice app and found a hard-coded secret" },
      { id: "t-cloud", text: "Audited a cloud account you own for public storage and wide IAM" },
      { id: "t-crypto", text: "Confirmed your own apps use bcrypt/Argon2 and TLS 1.2+/1.3" },
      { id: "t-blue", text: "Set up basic logging and wrote one detection for failed logins" },
    ],
  },
  {
    group: "Prove it (ongoing)",
    items: [
      { id: "t-report", text: "Wrote a full vulnerability report for one completed lab" },
      { id: "t-cert", text: "Picked a first certification (e.g. eJPT or BSCP) and a target date" },
      { id: "t-bounty", text: "Read real bug-bounty scopes; understand staying in scope" },
      { id: "t-routine", text: "Established a weekly practice-and-writeup routine" },
      { id: "t-blog", text: "Turned one write-up into a blog post" },
    ],
  },
];
