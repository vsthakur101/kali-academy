import type { Phase } from "../types";

export const phase2: Phase = {
  id: "network",
  number: 3,
  title: "Network Penetration Testing",
  tagline: "Scan, enumerate, exploit and escalate — on authorized lab networks",
  icon: "⬡",
  accent: "#34d399",
  weeks: "8 weeks",
  summary:
    "Move from single apps to whole machines and networks. You'll learn the methodical process a pentester follows against authorized targets: find the hosts, enumerate their services, use known weaknesses on purpose-built lab machines, then escalate privileges — and understand how defenders stop each step.",
  outcomes: [
    "Run and read nmap scans to map hosts and services",
    "Enumerate common services methodically",
    "Use Metasploit against intentionally vulnerable lab machines",
    "Understand Linux privilege-escalation checks and how to defend against them",
  ],
  lessons: [
    {
      id: "n1-scanning",
      title: "Host Discovery & Port Scanning",
      minutes: 75,
      xp: 150,
      objective: "Find live hosts and open ports with nmap, and read the results.",
      why:
        "Scanning is the map-making stage. Every later step depends on knowing which machines exist and what services they run. nmap is the tool you'll use in almost every engagement.",
      concepts: [
        {
          title: "Host discovery",
          body:
            "Before scanning ports, find which hosts are alive on a subnet. nmap's ping sweep (-sn) does this quickly.",
        },
        {
          title: "Port states & scan types",
          body:
            "Ports are open, closed or filtered. A SYN scan (-sS) is fast and stealthy; a connect scan (-sT) completes the handshake. UDP (-sU) is slower but finds services TCP scans miss.",
        },
        {
          title: "Service & version detection",
          body:
            "-sV probes open ports to learn the software and version. -sC runs safe default scripts. Together they turn a list of ports into a list of things to research.",
        },
      ],
      steps: [
        "Set up an authorized lab: use TryHackMe's cloud machines over VPN, or your own second VM.",
        "Ping-sweep your lab subnet to find live hosts.",
        "Scan a target's top ports, then all ports.",
        "Add version and default-script detection and save the output.",
      ],
      commands: [
        { cmd: "nmap -sn 10.10.10.0/24", desc: "Ping sweep — find live hosts on the subnet" },
        { cmd: "nmap -sS --top-ports 1000 <target>", desc: "Fast SYN scan of the 1000 most common ports" },
        { cmd: "nmap -p- <target>", desc: "Scan all 65535 TCP ports" },
        { cmd: "nmap -sV -sC -oN scan.txt <target>", desc: "Version + default scripts, saved to a file" },
        { cmd: "nmap -sU --top-ports 20 <target>", desc: "Scan the top 20 UDP ports" },
      ],
      tools: ["nmap"],
      defense: [
        "Expose only the ports a service truly needs; firewall the rest.",
        "Monitor for scanning patterns — a burst of connections across many ports is a signal.",
        "Keep service versions current so version detection doesn't reveal known-vulnerable software.",
      ],
      practice: [
        { title: "TryHackMe — Nmap", url: "https://tryhackme.com/room/furthernmap" },
        { title: "TryHackMe — Jr Penetration Tester path", url: "https://tryhackme.com/path/outline/jrpenetrationtester" },
      ],
      quiz: [
        {
          q: "What does `nmap -sn` do?",
          options: [
            "Scans all ports",
            "Discovers live hosts without port scanning",
            "Runs exploits",
            "Scans UDP",
          ],
          answer: 1,
          explain: "-sn is a ping sweep for host discovery, no port scan.",
        },
        {
          q: "What does `-sV` add to a scan?",
          options: [
            "Speed",
            "Service and version detection",
            "UDP scanning",
            "Vulnerability exploitation",
          ],
          answer: 1,
          explain: "-sV probes open ports to identify the software and version.",
        },
        {
          q: "What are the three port states nmap reports?",
          options: [
            "Open, closed, filtered",
            "On, off, idle",
            "Up, down, slow",
            "Red, yellow, green",
          ],
          answer: 0,
          explain: "Ports show as open, closed or filtered (blocked by a firewall).",
        },
      ],
    },
    {
      id: "n2-enumeration",
      title: "Service Enumeration",
      minutes: 75,
      xp: 150,
      objective: "Dig into common services (SMB, web, FTP, SSH) to find the way in.",
      why:
        "Scanning tells you what's running; enumeration tells you how to get in. Most successful intrusions come from patient enumeration, not flashy exploits.",
      concepts: [
        {
          title: "Enumerate every open port",
          body:
            "Each service has its own tooling. The discipline is to fully investigate each one — shares, versions, default credentials, misconfigurations — before moving on.",
        },
        {
          title: "SMB and file shares",
          body:
            "Windows file sharing (SMB, port 445) often exposes readable shares or user lists. Tools like smbclient and enum4linux list what's accessible.",
        },
        {
          title: "Web services",
          body:
            "Ports 80/443 get the full web treatment from Phase 1: content discovery, version fingerprinting and checking for default or admin pages.",
        },
      ],
      steps: [
        "Take an authorized lab target you've scanned.",
        "For each open port, pick the right enumeration tool.",
        "Enumerate SMB shares and users if 445 is open.",
        "Run a vulnerability-script scan to flag known issues.",
      ],
      commands: [
        { cmd: "nmap --script vuln <target>", desc: "Run nmap's vulnerability-detection scripts" },
        { cmd: "smbclient -L //<target>/ -N", desc: "List SMB shares anonymously" },
        { cmd: "enum4linux -a <target>", desc: "Enumerate SMB users, shares and policies" },
        { cmd: "gobuster dir -u http://<target> -w /usr/share/wordlists/dirb/common.txt", desc: "Discover web content on the target" },
      ],
      tools: ["nmap", "enum4linux", "gobuster"],
      defense: [
        "Disable anonymous/guest access to file shares.",
        "Remove default accounts and change default credentials everywhere.",
        "Segment networks so one compromised host can't enumerate everything.",
      ],
      practice: [
        { title: "TryHackMe — Enumeration", url: "https://tryhackme.com/room/enumerationpe" },
      ],
      quiz: [
        {
          q: "Why is enumeration often more important than exploits?",
          options: [
            "It's faster",
            "Most intrusions come from found misconfigurations and credentials",
            "It needs no tools",
            "It's automated",
          ],
          answer: 1,
          explain: "Patient enumeration surfaces the misconfigs and creds that actually get you in.",
        },
        {
          q: "Which port is Windows SMB file sharing?",
          options: ["22", "80", "445", "3306"],
          answer: 2,
          explain: "SMB listens on 445 (and legacy 139).",
        },
        {
          q: "A good defense against SMB enumeration is to…",
          options: [
            "Open more shares",
            "Disable anonymous/guest access",
            "Use port 80",
            "Disable logging",
          ],
          answer: 1,
          explain: "Blocking anonymous access stops attackers listing shares and users.",
        },
      ],
    },
    {
      id: "n3-metasploit",
      title: "Exploitation with Metasploit",
      minutes: 75,
      xp: 150,
      objective: "Use the Metasploit framework against intentionally vulnerable lab machines.",
      why:
        "Metasploit packages known, public vulnerabilities into a consistent workflow. On authorized, deliberately-vulnerable machines it teaches the full exploit → session → control loop that defenders must detect.",
      concepts: [
        {
          title: "Modules",
          body:
            "Metasploit organizes work into modules: exploits (get access), payloads (what runs after), auxiliary (scanners) and post (after access). You search, select, configure and run.",
        },
        {
          title: "Set options, then run",
          body:
            "Each module needs options like RHOSTS (target) and LHOST (your machine). The pattern is always: use → set options → check → run.",
        },
        {
          title: "Meterpreter",
          body:
            "A powerful payload that gives an interactive session on the target. Understanding what it can do is exactly what blue teams build detections for.",
        },
      ],
      steps: [
        "Deploy an authorized, intentionally-vulnerable lab machine (e.g. TryHackMe's Metasploit rooms).",
        "Start Metasploit and search for a module matching a service you enumerated.",
        "Set the required options and run a check first.",
        "Launch against the authorized target and explore the session responsibly.",
      ],
      commands: [
        { cmd: "msfconsole", desc: "Start the Metasploit console" },
        { cmd: "search type:exploit <service>", desc: "Find exploit modules for a service" },
        { cmd: "use <module/path>", desc: "Select a module" },
        { cmd: "show options", desc: "See what the module needs configured" },
        { cmd: "set RHOSTS <target>; set LHOST <your-ip>; run", desc: "Configure and launch against the authorized target" },
      ],
      tools: ["metasploit"],
      defense: [
        "Patching is the direct counter — Metasploit mostly uses known, fixed vulnerabilities.",
        "Endpoint detection and network monitoring catch payloads and callbacks.",
        "Application allowlisting stops unexpected binaries from running.",
      ],
      practice: [
        { title: "TryHackMe — Metasploit", url: "https://tryhackme.com/module/metasploit" },
      ],
      quiz: [
        {
          q: "What's the Metasploit workflow pattern?",
          options: [
            "run → use → set",
            "use → set options → check → run",
            "scan → delete → reboot",
            "install → compile → run",
          ],
          answer: 1,
          explain: "Select a module, configure its options, check, then run.",
        },
        {
          q: "What's the single best defense against most Metasploit exploits?",
          options: [
            "Faster CPUs",
            "Patching known vulnerabilities",
            "Longer passwords",
            "More RAM",
          ],
          answer: 1,
          explain: "Most modules target already-patched vulnerabilities; staying updated closes them.",
        },
        {
          q: "What does the RHOSTS option specify?",
          options: ["Your IP", "The target host(s)", "The payload", "The port"],
          answer: 1,
          explain: "RHOSTS is the remote (target) host; LHOST is your listener.",
        },
      ],
    },
    {
      id: "n4-privesc",
      title: "Privilege Escalation",
      minutes: 75,
      xp: 175,
      objective: "Understand how a low-privilege foothold becomes full control — and how to block it.",
      why:
        "Landing on a machine as a limited user is rarely the goal. Privilege escalation is the art of finding the one misconfiguration that grants root or SYSTEM — and it ties straight back to the permissions you learned in Phase 0.",
      concepts: [
        {
          title: "Enumerate the host from inside",
          body:
            "Once you have a foothold, you re-run enumeration locally: what can this user do, what runs as root, what's writable, what's scheduled? Scripts like linPEAS automate the checklist.",
        },
        {
          title: "Common Linux escalation paths",
          body:
            "Misconfigured sudo rules, SUID binaries, writable cron jobs, exposed credentials and kernel vulnerabilities are the usual routes — all visible with the checks from Phase 0.",
        },
        {
          title: "Think like the checklist",
          body:
            "Escalation is methodical, not magic. Run the checks, read the output, research anything unusual. The GTFOBins project catalogs how specific binaries can be abused.",
        },
      ],
      steps: [
        "On an authorized lab machine where you have a foothold, run the manual checks from Phase 0 (sudo -l, SUID search).",
        "Run linPEAS to automate the enumeration.",
        "Research one interesting finding against GTFOBins.",
        "Then switch to defense: harden a machine so those checks come up empty.",
      ],
      commands: [
        { cmd: "sudo -l", desc: "What can this user run as root?" },
        { cmd: "find / -perm -4000 -type f 2>/dev/null", desc: "Find SUID binaries (from Phase 0)" },
        { cmd: "cat /etc/crontab && ls -la /etc/cron.*", desc: "Look for writable or exploitable scheduled jobs" },
        { cmd: "./linpeas.sh | tee linpeas.txt", desc: "Automated privilege-escalation enumeration" },
      ],
      tools: ["linpeas"],
      defense: [
        "Lock down sudo rules to specific, safe commands only.",
        "Audit and minimize SUID binaries; keep the kernel and packages patched.",
        "Make cron scripts and their directories writable only by root; never store credentials in world-readable files.",
      ],
      practice: [
        { title: "TryHackMe — Linux PrivEsc", url: "https://tryhackme.com/room/linuxprivesc" },
        { title: "GTFOBins", url: "https://gtfobins.github.io/" },
      ],
      quiz: [
        {
          q: "What's the first thing to do after getting a foothold?",
          options: [
            "Reboot the machine",
            "Enumerate locally — what can this user do",
            "Delete logs",
            "Install a GUI",
          ],
          answer: 1,
          explain: "Local enumeration reveals the misconfigurations that enable escalation.",
        },
        {
          q: "Which is a common Linux privilege-escalation route?",
          options: [
            "Too much RAM",
            "Misconfigured sudo rules",
            "Fast disks",
            "HTTPS",
          ],
          answer: 1,
          explain: "Over-permissive sudo rules are a classic path to root.",
        },
        {
          q: "How do you defend against SUID-based escalation?",
          options: [
            "Add more SUID binaries",
            "Audit and minimize SUID binaries, keep patched",
            "Disable the firewall",
            "Run everything as root",
          ],
          answer: 1,
          explain: "Fewer SUID binaries and current patches shrink the attack surface.",
        },
      ],
    },
    {
      id: "n5-traffic",
      title: "Traffic Analysis with Wireshark",
      minutes: 60,
      xp: 150,
      objective: "Capture and read network traffic to understand protocols and spot insecure data.",
      why:
        "Reading packets demystifies networking and is a core blue-team skill. It shows you exactly what travels in the clear, and why encryption matters.",
      concepts: [
        {
          title: "Capturing packets",
          body:
            "Wireshark records traffic on an interface. Capture and display filters let you focus on one host, port or protocol instead of drowning in data.",
        },
        {
          title: "Following a conversation",
          body:
            "'Follow TCP stream' reassembles a full exchange — you can read an entire unencrypted HTTP request and response as plain text.",
        },
        {
          title: "Why encryption matters",
          body:
            "Plain HTTP, FTP and Telnet send credentials in the clear. Seeing a password sit in a captured packet makes the case for TLS better than any lecture.",
        },
      ],
      steps: [
        "Capture traffic on your lab interface while you load a plain-HTTP site you control.",
        "Apply a display filter to show only HTTP.",
        "Follow the TCP stream and read the request.",
        "Repeat with HTTPS and note that the content is now unreadable.",
      ],
      commands: [
        { cmd: "sudo wireshark &", desc: "Launch Wireshark" },
        { cmd: "# Display filter examples:", desc: "http    |    ip.addr == <target>    |    tcp.port == 80" },
        { cmd: "sudo tcpdump -i any -w capture.pcap", desc: "Capture from the command line to a file" },
      ],
      tools: ["wireshark", "tcpdump"],
      defense: [
        "Use TLS everywhere so captured traffic is unreadable.",
        "Never run plain FTP/Telnet; use SFTP/SSH.",
        "On shared networks, assume traffic can be captured — encrypt end to end.",
      ],
      practice: [
        { title: "TryHackMe — Wireshark", url: "https://tryhackme.com/module/wireshark" },
      ],
      quiz: [
        {
          q: "What does 'Follow TCP stream' do?",
          options: [
            "Speeds up the capture",
            "Reassembles a full conversation to read it",
            "Blocks traffic",
            "Encrypts packets",
          ],
          answer: 1,
          explain: "It stitches packets back into the complete exchange.",
        },
        {
          q: "Why can't you read HTTPS content in a capture?",
          options: [
            "It's compressed",
            "It's encrypted with TLS",
            "Wireshark blocks it",
            "It uses UDP",
          ],
          answer: 1,
          explain: "TLS encrypts the payload, so captured bytes are unreadable.",
        },
        {
          q: "What's the defense lesson from seeing a plain-HTTP password?",
          options: [
            "Use longer passwords",
            "Encrypt traffic with TLS",
            "Use a faster network",
            "Disable Wireshark",
          ],
          answer: 1,
          explain: "Only encryption keeps credentials safe from capture.",
        },
      ],
    },
    {
      id: "n6-password-attacks",
      title: "Password Attacks & Cracking",
      minutes: 75,
      xp: 175,
      objective: "Understand online vs offline password attacks and how to defend against both.",
      why:
        "Weak and reused passwords remain a top cause of breaches. Understanding how passwords fall — online guessing and offline hash cracking — makes the case for the defenses you'll build.",
      concepts: [
        {
          title: "Online vs offline",
          body:
            "Online attacks guess against a live service (slow, detectable, rate-limitable). Offline attacks run against stolen hashes at full speed — which is why how passwords are stored matters so much.",
        },
        {
          title: "Wordlists & rules",
          body:
            "Crackers use lists like rockyou.txt plus mutation rules (add numbers, swap letters) that mirror how people actually create passwords.",
        },
        {
          title: "Why slow hashing wins",
          body:
            "Fast hashes (MD5, plain SHA) fall almost instantly offline. Slow, salted hashes (bcrypt, Argon2) make offline cracking impractical — connecting straight to the crypto phase.",
        },
      ],
      steps: [
        "On an authorized lab, understand how online guessing is rate-limited and detected.",
        "Crack a sample hash you generated yourself with a wordlist.",
        "Compare cracking speed of a fast hash vs bcrypt.",
        "Apply the defenses to your own authentication.",
      ],
      commands: [
        { cmd: "john --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt", desc: "Offline crack of your own sample hashes" },
        { cmd: "hashcat -m 0 hashes.txt /usr/share/wordlists/rockyou.txt", desc: "GPU-style cracking (slower in a VM)" },
        { cmd: "hydra -l admin -P list.txt <your-lab> http-post-form '...'", desc: "Online guessing against YOUR lab only" },
      ],
      tools: ["john", "hashcat", "hydra"],
      defense: [
        "Rate-limit and lock out online guessing; alert on bursts of failures.",
        "Store passwords with bcrypt/Argon2 so stolen hashes resist offline cracking.",
        "Require MFA and screen against known-breached passwords.",
      ],
      practice: [
        { title: "TryHackMe — Password attacks", url: "https://tryhackme.com/room/passwordattacks" },
      ],
      quiz: [
        {
          q: "Why are offline attacks more dangerous than online ones?",
          options: [
            "They're legal",
            "They run at full speed with no rate limiting or detection",
            "They need no wordlist",
            "They work on any site",
          ],
          answer: 1,
          explain: "With the hashes in hand, attackers guess as fast as hardware allows.",
        },
        {
          q: "What makes offline cracking impractical?",
          options: [
            "Long usernames",
            "Slow, salted hashing (bcrypt/Argon2)",
            "A fast CPU",
            "HTTPS",
          ],
          answer: 1,
          explain: "Slow salted hashes raise the per-guess cost enormously.",
        },
        {
          q: "What defends against online guessing?",
          options: [
            "Bigger passwords only",
            "Rate limiting, lockouts and MFA",
            "Faster servers",
            "Hiding the login page",
          ],
          answer: 1,
          explain: "Throttling plus MFA defeats live guessing.",
        },
      ],
    },
    {
      id: "n7-active-directory",
      title: "Active Directory Fundamentals",
      minutes: 75,
      xp: 175,
      objective: "Understand how Windows domains work and why they're a prime target.",
      why:
        "Most corporate networks run on Active Directory. It's the backbone attackers pivot through, and understanding its structure is essential for both offensive and defensive enterprise work.",
      concepts: [
        {
          title: "Domains & the big picture",
          body:
            "AD centralises authentication and policy for Windows networks. A domain controller holds the directory; compromising it often means owning the whole network.",
        },
        {
          title: "Kerberos & tickets",
          body:
            "AD uses Kerberos tickets for authentication. Weaknesses in how service accounts and tickets are handled (e.g. weak service-account passwords) are classic enterprise attack paths.",
        },
        {
          title: "Enumeration",
          body:
            "After a foothold, attackers map users, groups and trust relationships to find a path to high privilege. Tools like BloodHound graph these relationships.",
        },
      ],
      steps: [
        "Use an authorized AD lab (TryHackMe/HTB provide them).",
        "Enumerate users and groups from a low-privilege foothold.",
        "Map relationships to spot a path toward Domain Admin.",
        "Study the defensive controls that would break that path.",
      ],
      commands: [
        { cmd: "# Authorized AD lab only", desc: "Never test a real corporate domain without written authorization" },
        { cmd: "nxc smb <dc-ip> -u user -p pass --users", desc: "Enumerate domain users (your lab)" },
        { cmd: "bloodhound-python -u user -p pass -d domain.local -c all", desc: "Collect AD relationship data for graphing" },
      ],
      tools: ["bloodhound", "netexec"],
      defense: [
        "Use strong, unique service-account passwords and managed service accounts.",
        "Apply tiered administration so a workstation compromise can't reach Domain Admin.",
        "Monitor for AD enumeration and unusual ticket activity.",
      ],
      practice: [
        { title: "TryHackMe — Active Directory Basics", url: "https://tryhackme.com/room/activedirectorybasics" },
      ],
      quiz: [
        {
          q: "What does compromising a domain controller usually mean?",
          options: [
            "One user is affected",
            "Effective control of the whole domain/network",
            "Only email is exposed",
            "Nothing serious",
          ],
          answer: 1,
          explain: "The DC holds the directory; owning it often owns the network.",
        },
        {
          q: "What protocol does AD use for authentication?",
          options: ["HTTP", "Kerberos", "FTP", "SMTP"],
          answer: 1,
          explain: "Kerberos tickets underpin AD authentication.",
        },
        {
          q: "What does tiered administration defend against?",
          options: [
            "Slow logins",
            "A workstation compromise escalating to Domain Admin",
            "Email spam",
            "DNS errors",
          ],
          answer: 1,
          explain: "Tiering stops low-level compromises reaching the top privilege.",
        },
      ],
    },
    {
      id: "n8-pivoting",
      title: "Pivoting & Lateral Movement",
      minutes: 60,
      xp: 150,
      objective: "Understand how attackers move deeper into a network after the first foothold — and how segmentation stops them.",
      why:
        "The first machine is rarely the goal. Pivoting shows why a single foothold can become a full compromise, and why network segmentation is one of the most effective defenses.",
      concepts: [
        {
          title: "Lateral movement",
          body:
            "Using one compromised host to reach others — reusing credentials, abusing trust, or tunnelling through the foothold to networks you couldn't reach directly.",
        },
        {
          title: "Pivoting",
          body:
            "Routing your traffic through a compromised host to access an internal network segment. Tools create tunnels so your tools can reach otherwise-unreachable hosts.",
        },
        {
          title: "Why segmentation matters",
          body:
            "If everything can talk to everything, one foothold reaches all. Segmentation and least-privilege network rules contain a breach to a small blast radius.",
        },
      ],
      steps: [
        "On an authorized multi-host lab, reach a second network only via your foothold.",
        "Understand how a tunnel routes your tools through the compromised host.",
        "Note which internal hosts become reachable.",
        "Study how segmentation would have blocked the pivot.",
      ],
      commands: [
        { cmd: "# Authorized lab networks only", desc: "Pivoting on networks you don't own is unauthorized access" },
        { cmd: "ssh -D 1080 user@foothold", desc: "Open a SOCKS proxy through a host you control" },
        { cmd: "proxychains nmap -sT <internal-host>", desc: "Route a scan through the pivot (your lab)" },
      ],
      tools: ["proxychains", "netexec"],
      defense: [
        "Segment networks and restrict host-to-host traffic to only what's needed.",
        "Use unique local credentials so one cracked password doesn't unlock many hosts.",
        "Monitor east-west (internal) traffic, not just the perimeter.",
      ],
      practice: [
        { title: "TryHackMe — Wreath (pivoting network)", url: "https://tryhackme.com/room/wreath" },
      ],
      quiz: [
        {
          q: "What is pivoting?",
          options: [
            "Rebooting a host",
            "Routing traffic through a compromised host to reach other networks",
            "Scanning ports",
            "Cracking a hash",
          ],
          answer: 1,
          explain: "Pivoting uses a foothold to reach otherwise-unreachable segments.",
        },
        {
          q: "What most effectively limits lateral movement?",
          options: [
            "Faster servers",
            "Network segmentation and least-privilege rules",
            "Longer passwords only",
            "More RAM",
          ],
          answer: 1,
          explain: "Segmentation shrinks the blast radius of any single compromise.",
        },
        {
          q: "Why use unique local credentials per host?",
          options: [
            "To save memory",
            "So one cracked password doesn't unlock many machines",
            "For faster login",
            "It's required by Windows",
          ],
          answer: 1,
          explain: "Credential reuse is what makes lateral movement easy.",
        },
      ],
    },
    {
      id: "n9-dns-exfil",
      title: "DNS Tunneling & Data Exfiltration",
      minutes: 60,
      xp: 150,
      objective: "Understand how attackers smuggle data and commands over DNS, and how defenders catch it.",
      why:
        "DNS is almost always allowed out of a network, even when everything else is filtered. Attackers abuse that to tunnel command-and-control traffic and exfiltrate data — and spotting it is a core detection skill.",
      concepts: [
        {
          title: "Why DNS is abused",
          body:
            "Firewalls rarely block DNS, and many networks don't inspect it closely. Data can be encoded into the subdomain part of lookups the attacker's name server answers, creating a covert channel.",
        },
        {
          title: "Tunneling & C2",
          body:
            "Malware encodes stolen data (or receives commands) in DNS queries/responses to an attacker-controlled domain. It's slow but stealthy, and survives where normal outbound ports are blocked.",
        },
        {
          title: "Detection signals",
          body:
            "Unusually long or high-entropy subdomains, a huge volume of lookups to one domain, lots of TXT/NULL records, and queries to newly-registered or rare domains all flag possible tunneling.",
        },
      ],
      steps: [
        "On your own lab, observe normal DNS query patterns as a baseline.",
        "Understand how data could be encoded into subdomain labels.",
        "Write a detection idea: alert on high query volume or long subdomains to a single domain.",
        "Apply defenses: DNS logging, filtering, and egress controls.",
      ],
      commands: [
        { cmd: "# Baseline normal DNS on your lab:", desc: "tcpdump -i any -n port 53" },
        { cmd: "# Detection heuristic:", desc: "flag long/high-entropy subdomains + high volume to one domain" },
        { cmd: "# Defense:", desc: "log DNS, use a filtering resolver, restrict which hosts can query externally" },
      ],
      tools: ["wireshark", "tcpdump"],
      defense: [
        "Log and monitor DNS; alert on anomalous volume, length and record types.",
        "Force clients through a controlled, filtering resolver; block direct external DNS.",
        "Use egress filtering and threat intel on destination domains.",
      ],
      practice: [
        { title: "TryHackMe — DNS / network analysis rooms", url: "https://tryhackme.com/" },
      ],
      quiz: [
        {
          q: "Why do attackers tunnel over DNS?",
          options: [
            "It's encrypted",
            "DNS is almost always allowed out and rarely inspected",
            "It's fast",
            "It needs no domain",
          ],
          answer: 1,
          explain: "DNS egress is nearly universal and often unmonitored — ideal for a covert channel.",
        },
        {
          q: "Which is a detection signal for DNS tunneling?",
          options: [
            "Short, common domain lookups",
            "Long, high-entropy subdomains and high query volume to one domain",
            "Fewer queries than usual",
            "Only A records",
          ],
          answer: 1,
          explain: "Encoded data shows up as long, random-looking subdomains in high volume.",
        },
        {
          q: "A key defense is to…",
          options: [
            "Block all DNS",
            "Force clients through a logging, filtering resolver and monitor anomalies",
            "Disable logging",
            "Allow direct external DNS",
          ],
          answer: 1,
          explain: "Controlled resolution plus monitoring catches and limits tunneling.",
        },
      ],
    },
  ],
};
