import type { Phase } from "../types";

export const reconPhase: Phase = {
  id: "recon-osint",
  number: 1,
  title: "Reconnaissance & OSINT",
  tagline: "Learn what the internet already knows — before anyone uses it against you",
  icon: "◎",
  accent: "#22d3ee",
  weeks: "3 weeks",
  summary:
    "Every engagement and every attack starts with information gathering. Here you'll learn passive reconnaissance and open-source intelligence (OSINT): how much an organization leaks publicly, how attackers map a target without touching it, and — just as important — how to shrink your own and your company's footprint.",
  outcomes: [
    "Gather open-source intelligence on a domain you own or are authorized to assess",
    "Enumerate subdomains, DNS records and exposed services",
    "Use search engines and metadata as investigative tools",
    "Reduce the public attack surface you and your organization expose",
  ],
  lessons: [
    {
      id: "r1-passive-recon",
      title: "Passive vs Active Recon",
      minutes: 45,
      xp: 100,
      objective: "Understand the two modes of reconnaissance and why passive comes first.",
      why:
        "Reconnaissance is the longest and most valuable phase of any assessment. Passive recon gathers everything without ever sending a packet to the target, so it's quiet, legal on public data, and often reveals more than scanning does.",
      concepts: [
        {
          title: "Passive vs active",
          body:
            "Passive recon uses third-party sources (search engines, public records, certificate logs) and never touches the target directly. Active recon (scanning, probing) interacts with the target and is noisier and more legally sensitive.",
        },
        {
          title: "The attack surface",
          body:
            "An organization's attack surface is everything an outsider can reach: domains, subdomains, IP ranges, exposed services, cloud buckets, employee emails, leaked credentials and code repositories.",
        },
        {
          title: "OSINT sources",
          body:
            "WHOIS, DNS, certificate transparency logs, search engines, social media, job postings, GitHub, and breach databases are all public sources an attacker mines first.",
        },
      ],
      steps: [
        "Pick a domain you own, or use a deliberately-public OSINT practice target.",
        "Look up its WHOIS registration and hosting details.",
        "Note everything you learn without sending traffic to the target itself.",
        "List the attack surface you can see from public data alone.",
      ],
      commands: [
        { cmd: "whois example.com", desc: "Registration, registrar and (sometimes) contact details" },
        { cmd: "host example.com", desc: "Quick DNS lookup for a domain" },
        { cmd: "curl -s 'https://crt.sh/?q=%25.example.com&output=json' | head", desc: "Certificate transparency logs — reveals subdomains" },
      ],
      tools: ["whois", "theharvester"],
      defense: [
        "Audit what your organization exposes publicly — treat your own OSINT footprint as an attacker would.",
        "Use domain privacy on WHOIS records.",
        "Remember certificate transparency is public: every TLS cert you issue reveals a hostname.",
      ],
      practice: [
        { title: "TryHackMe — Passive Recon", url: "https://tryhackme.com/room/passiverecon" },
        { title: "OSINT Framework", url: "https://osintframework.com/" },
      ],
      quiz: [
        {
          q: "What makes passive recon 'passive'?",
          options: [
            "It's done slowly",
            "It never sends traffic to the target directly",
            "It uses only one tool",
            "It's always legal",
          ],
          answer: 1,
          explain: "Passive recon pulls from third-party sources, never touching the target.",
        },
        {
          q: "Why are certificate transparency logs useful to an attacker?",
          options: [
            "They contain passwords",
            "They publicly list hostnames that have been issued certificates",
            "They show open ports",
            "They reveal source code",
          ],
          answer: 1,
          explain: "Every issued TLS cert is logged publicly, exposing subdomains.",
        },
        {
          q: "What is an organization's 'attack surface'?",
          options: [
            "Its office building",
            "Everything an outsider can reach or discover",
            "Its firewall only",
            "Its employee count",
          ],
          answer: 1,
          explain: "The attack surface is the full set of reachable, discoverable assets.",
        },
      ],
    },
    {
      id: "r2-dorking-metadata",
      title: "Search Engine Dorking & Metadata",
      minutes: 45,
      xp: 100,
      objective: "Use advanced search operators and document metadata to surface exposed information.",
      why:
        "Search engines index far more than people realize — exposed files, admin panels, config files and credentials. 'Dorking' uses operators to find them, and document metadata leaks usernames, software and internal paths.",
      concepts: [
        {
          title: "Google dorking",
          body:
            "Operators like site:, filetype:, inurl: and intitle: narrow searches to expose things the owner never meant to publish — directory listings, backups, login pages.",
        },
        {
          title: "Document metadata",
          body:
            "Office docs and PDFs embed authors, usernames, software versions and file paths. Collecting an organization's public documents can map its internal naming and tooling.",
        },
        {
          title: "Responsible use",
          body:
            "Finding exposed data via search is passive, but accessing or using it may not be authorized. On real assessments, report exposure; don't exploit it without scope.",
        },
      ],
      steps: [
        "Practice search operators against a domain you own.",
        "Search for exposed file types (filetype:pdf, filetype:xlsx) on your own domain.",
        "Download a public document you own and inspect its metadata.",
        "Note what internal detail the metadata leaks.",
      ],
      commands: [
        { cmd: "# Google dork examples (run in a browser):", desc: "site:example.com filetype:pdf   |   site:example.com inurl:admin" },
        { cmd: "exiftool document.pdf", desc: "Read embedded metadata: author, software, paths" },
        { cmd: "exiftool -r -Author -Creator ./docs/", desc: "Pull authors/creators from a folder of documents" },
      ],
      tools: ["exiftool"],
      defense: [
        "Strip metadata from documents before publishing them.",
        "Use robots.txt and proper access controls — but never rely on 'security through obscurity'.",
        "Periodically dork your own domain to find what's accidentally exposed.",
      ],
      practice: [
        { title: "Google Hacking Database (Exploit-DB)", url: "https://www.exploit-db.com/google-hacking-database" },
      ],
      quiz: [
        {
          q: "What does the `filetype:` search operator do?",
          options: [
            "Changes font",
            "Limits results to a specific file extension",
            "Scans ports",
            "Downloads files",
          ],
          answer: 1,
          explain: "filetype: restricts results to e.g. PDFs or spreadsheets.",
        },
        {
          q: "What can document metadata leak?",
          options: [
            "Nothing useful",
            "Authors, software versions and internal file paths",
            "Only the title",
            "Network traffic",
          ],
          answer: 1,
          explain: "Metadata embeds authorship, tooling and paths — useful for mapping an org.",
        },
        {
          q: "What's the defense for metadata leakage?",
          options: [
            "Use larger files",
            "Strip metadata before publishing",
            "Rename the file",
            "Zip the file",
          ],
          answer: 1,
          explain: "Removing metadata before publishing prevents the leak.",
        },
      ],
    },
    {
      id: "r3-subdomain-dns",
      title: "Subdomain & DNS Enumeration",
      minutes: 60,
      xp: 125,
      objective: "Map a domain's subdomains and DNS records to reveal its full footprint.",
      why:
        "Organizations forget subdomains — old staging servers, dev environments, abandoned apps. These are classic weak points, and enumerating them is a core recon skill with a direct defensive counterpart.",
      concepts: [
        {
          title: "DNS record types",
          body:
            "A/AAAA (addresses), MX (mail), NS (nameservers), TXT (verification/SPF), CNAME (aliases). Each reveals infrastructure.",
        },
        {
          title: "Subdomain discovery",
          body:
            "Two approaches: passive (certificate logs, public datasets) and active (brute-forcing names against DNS). Combining both gives the fullest map.",
        },
        {
          title: "Subdomain takeover",
          body:
            "If a CNAME points to a deprovisioned cloud resource, an attacker can sometimes claim it. This is why dangling DNS records are a real risk to audit.",
        },
      ],
      steps: [
        "Enumerate DNS records for a domain you own.",
        "Pull subdomains passively from certificate transparency.",
        "Brute-force subdomains with a wordlist against your own domain.",
        "Check for any dangling CNAMEs pointing to unclaimed resources.",
      ],
      commands: [
        { cmd: "dig example.com ANY +noall +answer", desc: "Dump available DNS records" },
        { cmd: "dig axfr @ns1.example.com example.com", desc: "Attempt a zone transfer (often disabled — and should be)" },
        { cmd: "subfinder -d example.com", desc: "Passive subdomain enumeration" },
        { cmd: "ffuf -w subdomains.txt -u https://FUZZ.example.com -mc 200,301,302", desc: "Brute-force subdomains by virtual host" },
      ],
      tools: ["subfinder", "ffuf", "dig"],
      defense: [
        "Keep an inventory of all subdomains; decommission old ones and remove their DNS records.",
        "Disable DNS zone transfers to untrusted hosts.",
        "Monitor for dangling CNAMEs to prevent subdomain takeover.",
      ],
      practice: [
        { title: "TryHackMe — DNS in Detail", url: "https://tryhackme.com/room/dnsindetail" },
      ],
      quiz: [
        {
          q: "Which DNS record maps a hostname to another hostname?",
          options: ["A", "MX", "CNAME", "TXT"],
          answer: 2,
          explain: "CNAME is an alias pointing one name at another.",
        },
        {
          q: "What enables a subdomain takeover?",
          options: [
            "A strong password",
            "A CNAME pointing to a deprovisioned/unclaimed resource",
            "An open port",
            "An expired TLS cert",
          ],
          answer: 1,
          explain: "A dangling CNAME to an unclaimed resource can be claimed by an attacker.",
        },
        {
          q: "Why disable DNS zone transfers to untrusted hosts?",
          options: [
            "To speed up DNS",
            "They can hand over the entire list of records",
            "They cost money",
            "They break email",
          ],
          answer: 1,
          explain: "An open zone transfer leaks every record in one request.",
        },
      ],
    },
    {
      id: "r4-shodan-exposed",
      title: "Shodan & Exposed Services",
      minutes: 45,
      xp: 125,
      objective: "Use internet-wide scan data to find exposed services without scanning them yourself.",
      why:
        "Shodan and similar services continuously scan the whole internet and index what they find. You can discover an organization's exposed databases, cameras and control panels passively — and so can attackers.",
      concepts: [
        {
          title: "Internet-wide scanners",
          body:
            "Shodan, Censys and ZoomEye index banners from open ports across the internet. Searching them is passive recon — you're querying their data, not the target.",
        },
        {
          title: "What gets exposed",
          body:
            "Databases with no auth, admin panels, IoT devices, industrial control systems and misconfigured cloud services routinely show up — often unknown to their owners.",
        },
        {
          title: "From exposure to risk",
          body:
            "An exposed service isn't automatically exploitable, but it's a lead. The defensive lesson is stark: if Shodan can see it, everyone can.",
        },
      ],
      steps: [
        "Create a free Shodan account and explore its search filters.",
        "Search for assets belonging to a domain or IP range you own.",
        "Note any service exposed that shouldn't be.",
        "Translate findings into a remediation list.",
      ],
      commands: [
        { cmd: "# Shodan web search filters:", desc: "hostname:example.com   |   org:\"Example Inc\"   |   port:3306" },
        { cmd: "shodan host <your-ip>", desc: "CLI: what Shodan knows about an IP you own" },
        { cmd: "shodan search 'hostname:example.com'", desc: "CLI search scoped to your domain" },
      ],
      tools: ["shodan"],
      defense: [
        "Never expose databases or admin panels directly to the internet — put them behind a VPN or allowlist.",
        "Regularly search Shodan/Censys for your own org to catch accidental exposure.",
        "Close unused ports and disable default services.",
      ],
      practice: [
        { title: "Shodan", url: "https://www.shodan.io/" },
        { title: "Censys Search", url: "https://search.censys.io/" },
      ],
      quiz: [
        {
          q: "Why is searching Shodan considered passive recon?",
          options: [
            "It's slow",
            "You query Shodan's data, not the target directly",
            "It needs no account",
            "It only shows websites",
          ],
          answer: 1,
          explain: "Shodan already scanned the internet; you're reading its index.",
        },
        {
          q: "What's the core defensive takeaway?",
          options: [
            "Shodan is illegal",
            "If Shodan can see a service, so can attackers — don't expose it",
            "Only big companies are indexed",
            "Firewalls don't help",
          ],
          answer: 1,
          explain: "Exposure to Shodan means exposure to everyone; reduce what's reachable.",
        },
        {
          q: "Where should a database live?",
          options: [
            "Directly on the internet",
            "Behind a VPN or IP allowlist, not publicly reachable",
            "On port 80",
            "In DNS",
          ],
          answer: 1,
          explain: "Databases should never be directly internet-exposed.",
        },
      ],
    },
    {
      id: "r5-reduce-footprint",
      title: "Reducing Your Footprint (Defense)",
      minutes: 45,
      xp: 125,
      objective: "Turn everything you've learned into a plan to shrink your own public exposure.",
      why:
        "Recon cuts both ways. The best way to understand attacker recon is to run it on yourself and then systematically close what it finds. This is attack-surface management — a growing discipline in its own right.",
      concepts: [
        {
          title: "Attack-surface management",
          body:
            "Continuously discovering, inventorying and reducing your externally-reachable assets. You can't defend what you don't know you have.",
        },
        {
          title: "Credential and code leaks",
          body:
            "Breach databases and public code repos leak passwords and secrets. Check whether your emails appear in known breaches, and scan repos for committed secrets.",
        },
        {
          title: "Human OSINT",
          body:
            "Job postings reveal tech stacks; social media reveals names and roles used in phishing. Awareness of what staff share publicly is part of defense.",
        },
      ],
      steps: [
        "Run passive recon on your own domain and personal accounts.",
        "Check your email addresses against known-breach data.",
        "Scan a repo you own for accidentally committed secrets.",
        "Write a short remediation checklist from what you found.",
      ],
      commands: [
        { cmd: "# Check breach exposure (web):", desc: "haveibeenpwned.com — enter your own email" },
        { cmd: "gitleaks detect --source . ", desc: "Scan a git repo for committed secrets" },
        { cmd: "trufflehog filesystem ./repo", desc: "Alternative secret scanner" },
      ],
      tools: ["gitleaks", "trufflehog"],
      defense: [
        "Rotate any leaked credentials immediately and enable MFA everywhere.",
        "Add secret-scanning to your CI so secrets never reach a repo.",
        "Run attack-surface discovery on a schedule, not once.",
      ],
      practice: [
        { title: "Have I Been Pwned", url: "https://haveibeenpwned.com/" },
        { title: "gitleaks", url: "https://github.com/gitleaks/gitleaks" },
      ],
      quiz: [
        {
          q: "What is attack-surface management?",
          options: [
            "Buying more firewalls",
            "Continuously discovering and reducing reachable assets",
            "Scanning once a year",
            "Hiding your domain",
          ],
          answer: 1,
          explain: "It's the ongoing practice of knowing and shrinking your exposure.",
        },
        {
          q: "Where should secret scanning ideally run?",
          options: [
            "Never",
            "In CI, so secrets never reach the repo",
            "Only after a breach",
            "On the client",
          ],
          answer: 1,
          explain: "Catching secrets in CI stops them being committed at all.",
        },
        {
          q: "What's the first action if a credential appears in a breach?",
          options: [
            "Ignore it",
            "Rotate it immediately and enable MFA",
            "Change your email",
            "Delete the account",
          ],
          answer: 1,
          explain: "Rotate the exposed credential and add MFA right away.",
        },
      ],
    },
  ],
};
