import type { Phase } from "../types";

export const phase4: Phase = {
  id: "proving",
  number: 9,
  title: "Proving It & Going Pro",
  tagline: "Turn practice into a certification, a habit, and a portfolio",
  icon: "✦",
  accent: "#f472b6",
  weeks: "4 weeks+",
  summary:
    "Skills become a career when you can prove them. This phase is about report writing, building a portfolio, choosing a certification, and keeping sharp with regular practice — all tied to the blog you already want to write.",
  outcomes: [
    "Write professional vulnerability reports",
    "Build a public portfolio of lab write-ups",
    "Pick and prepare for a first certification",
    "Establish a sustainable, legal practice routine",
  ],
  lessons: [
    {
      id: "p1-reporting",
      title: "Professional Report Writing",
      minutes: 60,
      xp: 150,
      objective: "Write the deliverable that pentesters are actually paid for: a clear report.",
      why:
        "Finding a bug is half the job. A report that a developer can act on is what creates value. As a writer and engineer, this plays to your strengths and feeds your blog.",
      concepts: [
        {
          title: "Anatomy of a report",
          body:
            "Executive summary (for non-technical readers), scope, findings each with severity, reproduction steps, impact and remediation, then an appendix with evidence.",
        },
        {
          title: "Severity & risk",
          body:
            "Rate findings by likelihood and impact (CVSS is the common standard). A clear severity helps teams fix the right things first.",
        },
        {
          title: "Write for the fixer",
          body:
            "The remediation section is the most important. Be specific: the exact code change, config or control that closes the issue.",
        },
      ],
      steps: [
        "Take a lab you've completed and write it up in the standard structure.",
        "Rate each finding's severity and justify it.",
        "Write remediation a developer could implement without asking you questions.",
        "Polish one write-up into a blog post.",
      ],
      commands: [
        { cmd: "# Finding template:", desc: "Title | Severity | Description | Steps to reproduce | Impact | Remediation" },
      ],
      tools: [],
      defense: [
        "Good reports drive real fixes — the whole point of offensive testing is to improve defense.",
        "Track findings to closure; a report that isn't acted on protects no one.",
      ],
      practice: [
        { title: "TryHackMe — Reporting rooms", url: "https://tryhackme.com/" },
      ],
      quiz: [
        {
          q: "Which report section matters most to the team fixing issues?",
          options: ["Executive summary", "Remediation", "Appendix", "Scope"],
          answer: 1,
          explain: "Specific, actionable remediation is what actually gets bugs fixed.",
        },
        {
          q: "What is CVSS used for?",
          options: [
            "Scanning ports",
            "Scoring vulnerability severity",
            "Writing exploits",
            "Capturing traffic",
          ],
          answer: 1,
          explain: "CVSS is a standard way to score severity by likelihood and impact.",
        },
        {
          q: "Who is the executive summary written for?",
          options: [
            "Developers",
            "Non-technical decision makers",
            "Other hackers",
            "The database",
          ],
          answer: 1,
          explain: "It conveys risk to non-technical stakeholders in plain language.",
        },
      ],
    },
    {
      id: "p2-certs",
      title: "Choosing Your First Certification",
      minutes: 45,
      xp: 125,
      objective: "Pick a certification that matches your goals and plan the path to it.",
      why:
        "A practical cert proves you can actually do the work, opens doors, and gives your study a concrete target with a deadline.",
      concepts: [
        {
          title: "Start practical",
          body:
            "eJPT is a beginner-friendly, hands-on exam — a realistic first goal after Phases 0–2. It rewards the methodology you've been building.",
        },
        {
          title: "Specialize next",
          body:
            "For web, PortSwigger's BSCP builds directly on the Academy you'll have finished. For networks, OSCP is the respected (and tough) all-rounder.",
        },
        {
          title: "Match the cert to the job",
          body:
            "Look at roles you want and the certs they ask for. Don't collect certs for their own sake — pick the one that opens your next door.",
        },
      ],
      steps: [
        "Decide whether you lean web or network first (your background suggests web).",
        "Pick a target cert and read its exam format.",
        "Work backwards into a study schedule with a target date.",
        "Book or diarize the exam to make it real.",
      ],
      commands: [],
      tools: [],
      defense: [
        "Certs that test defense (e.g. Blue Team Level 1) round out an offensive skill set.",
      ],
      practice: [
        { title: "eJPT (INE)", url: "https://security.ine.com/certifications/ejpt-certification/" },
        { title: "PortSwigger BSCP", url: "https://portswigger.net/web-security/certification" },
        { title: "OSCP (OffSec)", url: "https://www.offsec.com/courses/pen-200/" },
      ],
      quiz: [
        {
          q: "Which is a good first, practical certification?",
          options: ["OSCP", "eJPT", "CISSP", "CISM"],
          answer: 1,
          explain: "eJPT is beginner-friendly and hands-on — a realistic first target.",
        },
        {
          q: "Given a web/frontend background, which specialization fits best first?",
          options: ["Web (e.g. BSCP)", "Hardware", "Mainframes", "Wireless only"],
          answer: 0,
          explain: "Your React/JS skills transfer most directly to web security.",
        },
        {
          q: "How should you choose a cert?",
          options: [
            "Collect as many as possible",
            "Match it to the role you want next",
            "Pick the cheapest",
            "Pick the longest",
          ],
          answer: 1,
          explain: "Target the cert that opens the specific door you're aiming at.",
        },
      ],
    },
    {
      id: "p3-routine",
      title: "A Sustainable Practice Routine",
      minutes: 45,
      xp: 125,
      objective: "Build habits that keep your skills sharp without burning out — all legal.",
      why:
        "Security changes constantly. The people who last treat it as continuous practice, not a one-time course. A steady rhythm beats occasional cramming.",
      concepts: [
        {
          title: "Deliberate practice",
          body:
            "Regular, slightly-challenging labs beat passive reading. Platforms like Hack The Box and TryHackMe release new machines constantly.",
        },
        {
          title: "Learn in public",
          body:
            "Write up what you learn. Teaching cements it, builds your portfolio, and your blog becomes proof of skill over time.",
        },
        {
          title: "Stay current and stay legal",
          body:
            "Follow disclosed vulnerabilities and write-ups to see real techniques. Always, always work only on authorized targets.",
        },
      ],
      steps: [
        "Set a realistic weekly cadence (e.g. 3–4 focused hours).",
        "Alternate: one new lab, one write-up.",
        "Follow a few quality sources for disclosed vulnerabilities and write-ups.",
        "Review and update your snapshots and lab environment periodically.",
      ],
      commands: [],
      tools: [],
      defense: [
        "Continuous learning is itself a defense — defenders must track the same techniques attackers use.",
        "Only ever practice on systems you own or are authorized to test.",
      ],
      practice: [
        { title: "Hack The Box", url: "https://www.hackthebox.com/" },
        { title: "TryHackMe", url: "https://tryhackme.com/" },
        { title: "PortSwigger Research", url: "https://portswigger.net/research" },
      ],
      quiz: [
        {
          q: "What beats occasional cramming for security skills?",
          options: [
            "Buying more tools",
            "A steady routine of labs and write-ups",
            "Reading only",
            "Watching videos passively",
          ],
          answer: 1,
          explain: "Regular deliberate practice compounds; cramming fades.",
        },
        {
          q: "Why write up what you learn?",
          options: [
            "It's required by law",
            "Teaching cements it and builds a portfolio",
            "It speeds up Kali",
            "It's the only way to learn",
          ],
          answer: 1,
          explain: "Explaining a technique deepens your own grasp and proves your skill.",
        },
        {
          q: "The non-negotiable rule for all practice is…",
          options: [
            "Use a VPN",
            "Only test authorized systems",
            "Work at night",
            "Use the latest Kali",
          ],
          answer: 1,
          explain: "Authorization is always required — no exceptions.",
        },
      ],
    },
    {
      id: "p4-bug-bounty",
      title: "Bug Bounty & Responsible Disclosure",
      minutes: 60,
      xp: 150,
      objective: "Turn your skills into real-world practice legally, through bug bounty programs.",
      why:
        "Bug bounties let you test real systems with permission and get paid for valid findings. They're the bridge from labs to real targets — and they teach the discipline of staying strictly in scope.",
      concepts: [
        {
          title: "How bounties work",
          body:
            "Companies publish a scope and rules on platforms like HackerOne and Bugcrowd. Test only what's in scope, report findings through the platform, and you may earn a reward.",
        },
        {
          title: "Scope is law",
          body:
            "The program's scope defines exactly what you may test and how. Going out of scope — even by accident — can be illegal and will get you banned. Read it carefully, every time.",
        },
        {
          title: "Responsible disclosure",
          body:
            "If you find a bug outside a bounty, responsible disclosure means privately reporting it and giving the owner time to fix before any public mention. Never exploit or go public first.",
        },
      ],
      steps: [
        "Create an account on a bounty platform and read a few program scopes.",
        "Pick a program with a wide scope and clear rules to start.",
        "Practice reading scope until you can state exactly what's allowed.",
        "Write one finding in the platform's required report format.",
      ],
      commands: [
        { cmd: "# Before testing anything:", desc: "Read the program scope and rules in full — twice" },
        { cmd: "# Keep a scope note per target", desc: "In-scope domains, excluded paths, allowed techniques" },
      ],
      tools: ["burp"],
      defense: [
        "Running a bounty or disclosure program is itself a defensive practice — it surfaces bugs before attackers find them.",
        "Clear scope and safe-harbour terms protect both researchers and the organization.",
      ],
      practice: [
        { title: "HackerOne", url: "https://www.hackerone.com/" },
        { title: "Bugcrowd", url: "https://www.bugcrowd.com/" },
        { title: "disclose.io (safe-harbour)", url: "https://disclose.io/" },
      ],
      quiz: [
        {
          q: "What defines what you may test in a bug bounty?",
          options: ["Your skill", "The program's published scope and rules", "The payout", "The platform"],
          answer: 1,
          explain: "Scope is the authorization; stay strictly inside it.",
        },
        {
          q: "What is responsible disclosure?",
          options: [
            "Publishing the bug immediately",
            "Privately reporting and giving time to fix before going public",
            "Selling the exploit",
            "Ignoring the bug",
          ],
          answer: 1,
          explain: "Report privately, allow a fix window, then disclose if agreed.",
        },
        {
          q: "What happens if you test out of scope?",
          options: [
            "Bonus reward",
            "It can be illegal and get you banned",
            "Nothing",
            "Automatic acceptance",
          ],
          answer: 1,
          explain: "Out-of-scope testing is unauthorized access — treat scope as law.",
        },
      ],
    },
    {
      id: "p5-home-lab",
      title: "Building a Home Lab",
      minutes: 60,
      xp: 150,
      objective: "Set up a safe, self-contained lab to practice attacks legally and repeatably.",
      why:
        "A home lab gives you unlimited, legal targets and lets you see both sides — attacker and defender. You already have the foundation: your Kali VM. Now you add targets and isolation.",
      concepts: [
        {
          title: "Isolated lab networking",
          body:
            "Keep lab machines on a host-only or internal network so attacks never touch your real network or the internet. Your attacker VM and target VMs talk only to each other.",
        },
        {
          title: "Vulnerable targets",
          body:
            "Add intentionally-vulnerable machines: Juice Shop and DVWA for web, Metasploitable or VulnHub images for networks, and purpose-built VMs for Active Directory practice.",
        },
        {
          title: "Snapshots and repeatability",
          body:
            "Snapshot every VM in a clean state so you can reset after each exercise. A lab you can reset in seconds is a lab you'll actually use.",
        },
      ],
      steps: [
        "Create an isolated (host-only/internal) network for your lab in your VM manager.",
        "Add one vulnerable web target (Juice Shop or DVWA) and one network target.",
        "Confirm the lab can't reach the internet or your home LAN.",
        "Snapshot each VM in its clean state.",
      ],
      commands: [
        { cmd: "sudo docker run -d --name juice-shop -p 3000:3000 bkimminich/juice-shop", desc: "Web target inside the lab" },
        { cmd: "sudo docker run -d --name dvwa -p 8080:80 vulnerables/web-dvwa", desc: "Classic vulnerable web app (DVWA)" },
        { cmd: "ip a", desc: "Verify lab interfaces are isolated from your real network" },
      ],
      tools: ["docker"],
      defense: [
        "Isolation protects your real network while you run deliberately-vulnerable software.",
        "Running attacker and defender VMs side by side teaches detection, not just exploitation.",
      ],
      practice: [
        { title: "VulnHub (downloadable vulnerable VMs)", url: "https://www.vulnhub.com/" },
        { title: "DVWA", url: "https://github.com/digininja/DVWA" },
      ],
      quiz: [
        {
          q: "Why isolate your home lab's network?",
          options: [
            "For speed",
            "So attacks never touch your real network or the internet",
            "To save power",
            "It's required by Docker",
          ],
          answer: 1,
          explain: "Isolation contains deliberately-vulnerable, actively-attacked machines.",
        },
        {
          q: "Why snapshot lab VMs in a clean state?",
          options: [
            "To use more disk",
            "So you can reset after each exercise and reuse the lab",
            "To hide activity",
            "It's mandatory",
          ],
          answer: 1,
          explain: "Fast resets make the lab repeatable and low-friction.",
        },
        {
          q: "What's a good first web target for a lab?",
          options: ["A real website", "OWASP Juice Shop or DVWA", "Your bank", "A friend's site"],
          answer: 1,
          explain: "Purpose-built vulnerable apps are legal and designed for practice.",
        },
      ],
    },
  ],
};
