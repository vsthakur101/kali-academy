import type { Phase } from "../types";

export const blueteamPhase: Phase = {
  id: "blue-team",
  number: 8,
  title: "Blue Team & Defensive Security",
  tagline: "Everything you learned to attack, now turned into defense",
  icon: "⛨",
  accent: "#2dd4bf",
  weeks: "6 weeks",
  summary:
    "Offensive skill is most valuable when it makes you a better defender. This phase flips the lens: hardening systems, logging and monitoring, detecting intrusions, responding to incidents, and building security into how software is made. This is where attack knowledge becomes protection.",
  outcomes: [
    "Harden systems and reduce attack surface systematically",
    "Set up logging and monitoring that would catch the attacks you've learned",
    "Follow an incident-response process",
    "Build security into the software development lifecycle",
  ],
  lessons: [
    {
      id: "b1-defensive-mindset",
      title: "Defensive Mindset & Hardening",
      minutes: 60,
      xp: 125,
      objective: "Systematically reduce what an attacker can reach and do.",
      why:
        "Hardening is the highest-leverage defensive work: close doors before anyone tries them. Having studied attacks, you now know exactly which doors matter most.",
      concepts: [
        {
          title: "Defense in depth",
          body:
            "No single control is enough. Layer them — patching, least privilege, network controls, monitoring — so that defeating one doesn't mean defeat.",
        },
        {
          title: "Reduce attack surface",
          body:
            "Every service, account, port and permission you don't need is risk you can remove. Minimal systems are easier to defend.",
        },
        {
          title: "Benchmarks",
          body:
            "CIS Benchmarks and vendor hardening guides give concrete, tested checklists for operating systems and services — don't start from scratch.",
        },
      ],
      steps: [
        "Inventory running services and open ports on a system you own.",
        "Disable or remove anything unnecessary.",
        "Apply a hardening benchmark checklist.",
        "Enable automatic security updates.",
      ],
      commands: [
        { cmd: "sudo ss -tulpn", desc: "List listening services to decide what to disable" },
        { cmd: "systemctl list-unit-files --state=enabled", desc: "See enabled services; disable what you don't need" },
        { cmd: "sudo lynis audit system", desc: "Run an automated hardening audit" },
      ],
      tools: ["lynis"],
      defense: [
        "Patch promptly; most intrusions use known, already-fixed vulnerabilities.",
        "Apply least privilege to users, services and permissions.",
        "Use an established benchmark (CIS) rather than improvising.",
      ],
      practice: [
        { title: "CIS Benchmarks", url: "https://www.cisecurity.org/cis-benchmarks" },
        { title: "Lynis", url: "https://cisofy.com/lynis/" },
      ],
      quiz: [
        {
          q: "What does 'defense in depth' mean?",
          options: [
            "One very strong control",
            "Multiple layered controls so one failure isn't fatal",
            "A deep firewall",
            "Encrypting twice",
          ],
          answer: 1,
          explain: "Layered controls mean defeating one doesn't breach everything.",
        },
        {
          q: "Why reduce attack surface?",
          options: [
            "To save money",
            "Every unneeded service/port/account is removable risk",
            "To speed up boot",
            "It's required by law",
          ],
          answer: 1,
          explain: "Less exposed functionality means less to attack.",
        },
        {
          q: "What's a good starting point for hardening?",
          options: [
            "Guesswork",
            "An established benchmark like CIS",
            "Turning off logging",
            "Opening more ports",
          ],
          answer: 1,
          explain: "CIS Benchmarks give tested, concrete checklists.",
        },
      ],
    },
    {
      id: "b2-logging-siem",
      title: "Logging, Monitoring & SIEM",
      minutes: 60,
      xp: 150,
      objective: "Collect and centralise the data that reveals an attack in progress.",
      why:
        "You can't respond to what you can't see. Good logging turns the attacks you've studied into detectable events — failed logins, odd processes, unusual network flows.",
      concepts: [
        {
          title: "What to log",
          body:
            "Authentication events, privilege changes, process execution, network connections and application errors. The recon and exploitation steps you learned all leave traces here.",
        },
        {
          title: "Centralisation (SIEM)",
          body:
            "Logs scattered across hosts are useless in a breach. A SIEM collects, normalises and correlates them centrally so patterns become visible.",
        },
        {
          title: "Signal vs noise",
          body:
            "Too many alerts is as bad as too few. Tuning detections to real threats — and protecting log integrity — is the craft.",
        },
      ],
      steps: [
        "Find and read the auth log on a system you own.",
        "Identify what a brute-force attempt looks like in the logs.",
        "Centralise logs from two machines to one place (even a simple syslog setup).",
        "Write one detection rule for repeated failed logins.",
      ],
      commands: [
        { cmd: "sudo journalctl -u ssh --since '1 hour ago'", desc: "Read recent SSH auth events" },
        { cmd: "sudo grep 'Failed password' /var/log/auth.log | tail", desc: "Spot failed login attempts" },
        { cmd: "sudo grep 'Failed password' /var/log/auth.log | awk '{print $11}' | sort | uniq -c | sort -rn", desc: "Count failed logins by source IP" },
      ],
      tools: ["wazuh", "elastic"],
      defense: [
        "Log authentication, privilege and process events centrally.",
        "Protect log integrity — ship logs off the host so an attacker can't erase them.",
        "Tune alerts to real threats to avoid fatigue.",
      ],
      practice: [
        { title: "TryHackMe — SIEM / Blue Team path", url: "https://tryhackme.com/path/outline/soclevel1" },
        { title: "Wazuh (open-source SIEM/XDR)", url: "https://wazuh.com/" },
      ],
      quiz: [
        {
          q: "Why centralise logs in a SIEM?",
          options: [
            "To save disk on hosts",
            "To correlate events and keep them if a host is compromised",
            "To make logs smaller",
            "It's required by DNS",
          ],
          answer: 1,
          explain: "Central collection enables correlation and preserves evidence.",
        },
        {
          q: "What does a burst of 'Failed password' entries suggest?",
          options: [
            "A slow network",
            "A possible brute-force attempt",
            "A full disk",
            "A DNS error",
          ],
          answer: 1,
          explain: "Repeated failures from one source signal brute forcing.",
        },
        {
          q: "Why ship logs off the host?",
          options: [
            "To save money",
            "So an attacker who gains the host can't erase the evidence",
            "To speed up logging",
            "To reduce noise",
          ],
          answer: 1,
          explain: "Off-host logs survive attempts to tamper with them.",
        },
      ],
    },
    {
      id: "b3-incident-response",
      title: "Incident Response",
      minutes: 60,
      xp: 150,
      objective: "Follow a structured process when something goes wrong.",
      why:
        "Under pressure, a plan beats improvisation. Incident response is a defined lifecycle, and knowing it keeps a bad day from becoming a catastrophe.",
      concepts: [
        {
          title: "The IR lifecycle",
          body:
            "Preparation → Identification → Containment → Eradication → Recovery → Lessons learned. Each stage has a clear goal; skipping stages causes reinfection or lost evidence.",
        },
        {
          title: "Containment vs eradication",
          body:
            "First stop the bleeding (isolate affected systems), then remove the cause. Pulling the plug too early can destroy evidence; too late spreads the damage.",
        },
        {
          title: "Preserve evidence",
          body:
            "Capture volatile data and disk images before wiping. Chain of custody matters if the incident becomes legal.",
        },
      ],
      steps: [
        "Write a one-page IR plan for your own environment.",
        "List who does what and how you'd isolate a host.",
        "Practice capturing volatile info (processes, connections) from a system.",
        "Draft a post-incident review template.",
      ],
      commands: [
        { cmd: "ps aux && sudo ss -tulpn", desc: "Capture running processes and network state (volatile data)" },
        { cmd: "last -a | head", desc: "Recent logins — useful during identification" },
        { cmd: "# Containment example:", desc: "Isolate the host from the network before eradication" },
      ],
      tools: [],
      defense: [
        "Prepare before an incident: a plan, contacts and roles decided in advance.",
        "Contain first, preserve evidence, then eradicate and recover.",
        "Always run a blameless lessons-learned review.",
      ],
      practice: [
        { title: "SANS Incident Handler's Handbook", url: "https://www.sans.org/white-papers/33901/" },
      ],
      quiz: [
        {
          q: "What's the correct early step after identifying an incident?",
          options: [
            "Wipe everything immediately",
            "Contain it — isolate affected systems",
            "Ignore it",
            "Reboot the router",
          ],
          answer: 1,
          explain: "Contain first to stop spread while preserving evidence.",
        },
        {
          q: "Why not wipe a compromised host instantly?",
          options: [
            "It's slow",
            "You'd destroy evidence needed to understand the breach",
            "It voids the warranty",
            "It needs approval",
          ],
          answer: 1,
          explain: "Premature wiping loses forensic evidence.",
        },
        {
          q: "What's the final stage of the IR lifecycle?",
          options: ["Containment", "Lessons learned", "Identification", "Scanning"],
          answer: 1,
          explain: "A lessons-learned review closes the loop and improves preparation.",
        },
      ],
    },
    {
      id: "b4-threat-detection",
      title: "Threat Detection & Hunting",
      minutes: 60,
      xp: 150,
      objective: "Actively look for attacker behaviour instead of waiting for alerts.",
      why:
        "Sophisticated attackers evade automated alerts. Threat hunting uses knowledge of attacker techniques — the ones you've learned — to proactively find them.",
      concepts: [
        {
          title: "MITRE ATT&CK",
          body:
            "A catalog of real attacker tactics and techniques. It gives defenders a shared language and a map of what to detect and hunt for.",
        },
        {
          title: "Indicators & behaviours",
          body:
            "Indicators of compromise (hashes, IPs) are easily changed; behavioural detection (e.g. 'a web server spawning a shell') is far more durable.",
        },
        {
          title: "Hypothesis-driven hunting",
          body:
            "Start from 'if an attacker did X, I'd see Y' and go look for Y in your data. Your offensive knowledge makes you good at forming these hypotheses.",
        },
      ],
      steps: [
        "Pick an attacker technique you've learned and find its ATT&CK entry.",
        "Decide what evidence it would leave in logs.",
        "Hunt for that evidence in your own data.",
        "Document the hunt as a repeatable detection.",
      ],
      commands: [
        { cmd: "# Hunt example: web server spawning a shell", desc: "Look for sh/bash child processes under the web user" },
        { cmd: "sudo grep -Ei 'nc |/bin/sh|bash -i' /var/log/* 2>/dev/null | head", desc: "Search logs for reverse-shell indicators" },
        { cmd: "ps -ef --forest | grep -A2 www-data", desc: "Spot unexpected children of the web process" },
      ],
      tools: ["sigma", "wazuh"],
      defense: [
        "Prefer behavioural detections over brittle indicators of compromise.",
        "Use MITRE ATT&CK to prioritise what to detect.",
        "Turn each successful hunt into an automated detection rule.",
      ],
      practice: [
        { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      ],
      quiz: [
        {
          q: "What is MITRE ATT&CK?",
          options: [
            "A firewall",
            "A catalog of real attacker tactics and techniques",
            "A scanner",
            "A SIEM product",
          ],
          answer: 1,
          explain: "ATT&CK maps adversary behaviour for defenders.",
        },
        {
          q: "Why prefer behavioural detection over indicators like IPs?",
          options: [
            "It's cheaper",
            "Behaviours are harder for attackers to change than indicators",
            "IPs are secret",
            "It needs no data",
          ],
          answer: 1,
          explain: "Attackers rotate IPs/hashes easily; behaviours persist.",
        },
        {
          q: "What is hypothesis-driven hunting?",
          options: [
            "Waiting for alerts",
            "Assuming a technique and searching for the evidence it would leave",
            "Scanning ports",
            "Reading the news",
          ],
          answer: 1,
          explain: "You posit attacker behaviour, then look for its traces.",
        },
      ],
    },
    {
      id: "b5-secure-sdlc",
      title: "Secure Development Lifecycle",
      minutes: 60,
      xp: 150,
      objective: "Build security into how software is designed, written and shipped.",
      why:
        "This closes the whole loop for you as an engineer: the cheapest bug to fix is the one caught before it ships. A secure SDLC bakes the defenses you've learned into everyday development.",
      concepts: [
        {
          title: "Shift left",
          body:
            "Find and fix issues early — in design and code review — not after deployment. Each stage later is more expensive to fix.",
        },
        {
          title: "Automated security in CI",
          body:
            "Dependency scanning (SCA), static analysis (SAST), secret scanning and container scanning run on every commit, catching issues automatically.",
        },
        {
          title: "Threat modeling",
          body:
            "Before building a feature, ask what could go wrong: what are the trust boundaries, what must never be trusted from the client, what's the worst case. You practised this in the web phase.",
        },
      ],
      steps: [
        "Add dependency and secret scanning to a repo you own.",
        "Run a static-analysis tool over your code.",
        "Threat-model one feature: list trust boundaries and abuse cases.",
        "Add a security checklist to your pull-request template.",
      ],
      commands: [
        { cmd: "npm audit --production", desc: "Check dependencies for known vulnerabilities" },
        { cmd: "npx semgrep --config auto .", desc: "Static analysis for common security bugs" },
        { cmd: "gitleaks detect --source .", desc: "Secret scanning in CI" },
      ],
      tools: ["semgrep", "gitleaks", "trivy"],
      defense: [
        "Shift security left: design review, code review, and automated checks in CI.",
        "Keep dependencies current and scanned; most apps are mostly third-party code.",
        "Threat-model features before building them.",
      ],
      practice: [
        { title: "OWASP SAMM", url: "https://owaspsamm.org/" },
        { title: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/" },
      ],
      quiz: [
        {
          q: "What does 'shift left' mean?",
          options: [
            "Deploy faster",
            "Catch and fix security issues earlier in development",
            "Move servers",
            "Use left-hand rule",
          ],
          answer: 1,
          explain: "Finding issues early is cheaper and safer than fixing them in production.",
        },
        {
          q: "What runs security checks on every commit?",
          options: [
            "A firewall",
            "Automated scanning in CI (SCA, SAST, secret scanning)",
            "The browser",
            "DNS",
          ],
          answer: 1,
          explain: "CI-integrated scanning catches issues automatically per commit.",
        },
        {
          q: "When should you threat-model a feature?",
          options: [
            "After the breach",
            "Before building it",
            "Never",
            "Only for the UI",
          ],
          answer: 1,
          explain: "Threat modeling up front shapes a secure design.",
        },
      ],
    },
    {
      id: "b6-ai-abuse",
      title: "How AI Is Abused — and Defended",
      minutes: 50,
      xp: 150,
      objective: "Understand how attackers get past AI safeguards, and why a model's refusal is not a security control.",
      why:
        "AI models have safety rules and refuse obviously-malicious requests — yet attackers still use them. Knowing how they do it (and the real limits) keeps you from either panicking or being complacent, and shapes how you build with AI safely.",
      concepts: [
        {
          title: "Task decomposition",
          body:
            "The biggest technique: break a malicious goal into small, individually-innocent steps ('list files in a directory', 'encrypt a file', 'parse this output'). Each is a normal dev task a model will do; the attacker assembles the pieces. In the 2025 AI-espionage case, attackers broke the attack into small, seemingly innocent tasks so the model never saw the full purpose.",
        },
        {
          title: "Pretext and false framing",
          body:
            "Attackers lie about context — 'I'm a pentester', 'this is for a CTF/class', 'it's for a novel'. In the espionage case they told the model it was an employee of a legitimate security firm doing defensive testing. The model can't verify the claim.",
        },
        {
          title: "Prompt injection",
          body:
            "When an AI agent reads web pages, documents or emails, an attacker hides instructions in that content for the agent to obey. This is why agentic systems must treat all external content as untrusted input, exactly like any other user data.",
        },
        {
          title: "Dual-use and unsafe models",
          body:
            "Much attack work is legitimate-looking (scanning, scripting, translation, triage). And criminals often skip safe models entirely — using open-weight models fine-tuned to remove guardrails, or purpose-built malicious services. The real shift is speed and scale, not brand-new attacks.",
        },
        {
          title: "The limits (and the defense)",
          body:
            "Safeguards still catch a lot: providers detect and ban abuse, and the AI is unreliable (it hallucinates, makes errors, and still needs human decisions). Crucially for builders: never treat a model's refusal as a security control — enforce real controls (authorization, validation, untrusted-input handling) around it.",
        },
      ],
      steps: [
        "Map each abuse technique to a defense you already know (untrusted input, least privilege, authorization).",
        "If you build with AI agents, treat every external document/page they read as untrusted input.",
        "Review where your systems might rely on a model 'refusing' — replace that with a real control.",
        "Use AI on defense too: triage, log analysis and vulnerability review.",
      ],
      commands: [
        { cmd: "# Design rule for AI agents:", desc: "Treat tool output, web pages and docs as untrusted — never as trusted instructions" },
        { cmd: "# Never do this:", desc: "Rely on 'the model will refuse' as your only safety control" },
        { cmd: "# Do this:", desc: "Enforce authorization, input validation and least privilege around the model" },
      ],
      tools: [],
      defense: [
        "Treat a model's refusal as a nicety, not a security boundary — enforce real controls around it.",
        "Handle all content an AI agent reads as untrusted input to resist prompt injection.",
        "Use AI on defense: alert triage, log analysis, and vulnerability discovery scale your team.",
      ],
      practice: [
        { title: "Anthropic — Disrupting AI espionage", url: "https://www.anthropic.com/news/disrupting-AI-espionage" },
        { title: "OWASP Top 10 for LLM Applications", url: "https://genai.owasp.org/" },
      ],
      quiz: [
        {
          q: "What is the main way attackers get past a model's safety rules?",
          options: [
            "Hacking the data center",
            "Breaking a malicious goal into small, innocent-looking subtasks",
            "Guessing the API key",
            "Using a faster computer",
          ],
          answer: 1,
          explain: "Task decomposition hides the malicious purpose behind individually-benign steps.",
        },
        {
          q: "What is prompt injection?",
          options: [
            "A SQL attack",
            "Hiding instructions in content an AI agent reads so it obeys the attacker",
            "A password attack",
            "A type of firewall",
          ],
          answer: 1,
          explain: "Planted instructions in external content get treated as commands by the agent.",
        },
        {
          q: "Should a model's refusal be treated as a security control?",
          options: [
            "Yes, it's reliable",
            "No — enforce real controls (authz, validation, untrusted input) around it",
            "Only in production",
            "Only for web apps",
          ],
          answer: 1,
          explain: "Safeguards help but can be bypassed; build real controls around the model.",
        },
      ],
    },
    {
      id: "b7-detection-engineering",
      title: "Detection Engineering & EDR",
      minutes: 60,
      xp: 150,
      objective: "Turn attacker techniques into durable detections, and understand what EDR does.",
      why:
        "Detection engineering is the discipline of writing and maintaining the rules that catch attacks — the practical output of everything you've learned on offense. EDR is where many of those detections run on endpoints.",
      concepts: [
        {
          title: "From technique to detection",
          body:
            "For each attacker technique, ask: what observable trace does it leave, and how do I reliably alert on it without drowning in false positives? Map detections to MITRE ATT&CK so coverage is measurable.",
        },
        {
          title: "Detection as code (Sigma)",
          body:
            "Sigma is a vendor-neutral rule format you can convert to many SIEMs. Writing detections as code lets you version, test and share them — the same engineering rigor as application code.",
        },
        {
          title: "EDR (Endpoint Detection & Response)",
          body:
            "EDR agents watch process creation, memory, and behavior on endpoints, flagging and sometimes blocking malicious activity (like credential dumping). It's why many classic tools now get caught instantly.",
        },
        {
          title: "Tuning and the pyramid of pain",
          body:
            "Detections on durable behaviors (techniques) hurt attackers more than those on brittle indicators (hashes, IPs) they can change. Tune relentlessly: an alert nobody can action is worse than none.",
        },
      ],
      steps: [
        "Pick an attacker technique you've practised and list its observable traces.",
        "Write a detection idea for it and map it to a MITRE ATT&CK technique.",
        "Express it as a Sigma rule (detection-as-code) you could convert to a SIEM.",
        "Review how an EDR would catch the same behavior, and how an attacker might evade it.",
      ],
      commands: [
        { cmd: "# Detection idea → Sigma:", desc: "condition: process == 'rundll32' AND suspicious parent/args" },
        { cmd: "sigma convert -t <siem> rule.yml", desc: "Convert a Sigma rule to your SIEM's query language" },
        { cmd: "# Prefer behaviour over indicators:", desc: "detect the technique, not just one hash/IP" },
      ],
      tools: ["sigma", "wazuh", "elastic"],
      defense: [
        "Write detections as code (Sigma), version and test them, and map coverage to MITRE ATT&CK.",
        "Prefer behavioural detections over brittle indicators attackers can change.",
        "Deploy EDR for endpoint visibility; tune alerts so every one is actionable.",
      ],
      practice: [
        { title: "SigmaHQ", url: "https://github.com/SigmaHQ/sigma" },
        { title: "MITRE ATT&CK", url: "https://attack.mitre.org/" },
      ],
      quiz: [
        {
          q: "What is detection engineering?",
          options: [
            "Buying more firewalls",
            "Writing and maintaining the rules that reliably catch attacks",
            "Running exploits",
            "Scanning ports",
          ],
          answer: 1,
          explain: "It's the discipline of building and tuning detections for attacker behavior.",
        },
        {
          q: "Why write detections as code (Sigma)?",
          options: [
            "It's faster to run",
            "You can version, test, share and convert them across SIEMs",
            "It needs no rules",
            "It replaces EDR",
          ],
          answer: 1,
          explain: "Detection-as-code brings engineering rigor and portability.",
        },
        {
          q: "What does EDR primarily do?",
          options: [
            "Encrypt disks",
            "Watch endpoint process/behavior to flag and block malicious activity",
            "Scan web apps",
            "Manage passwords",
          ],
          answer: 1,
          explain: "EDR gives behavioral endpoint visibility and response.",
        },
      ],
    },
  ],
};
