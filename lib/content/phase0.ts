import type { Phase } from "../types";

export const phase0: Phase = {
  id: "foundations",
  number: 0,
  title: "Foundations",
  tagline: "Linux, networking and the web — the ground every attack stands on",
  icon: "◈",
  accent: "#38bdf8",
  weeks: "2 weeks",
  summary:
    "Before you break anything, you need to know how it works. This phase makes you fluent in the Kali terminal, shows you how data moves across a network, and teaches you to read raw HTTP like a browser does.",
  outcomes: [
    "Move around Kali's terminal without thinking",
    "Explain IP addresses, ports, TCP vs UDP and DNS",
    "Read and craft raw HTTP requests with curl",
    "Set up a safe, legal lab and know your rules of engagement",
  ],
  lessons: [
    {
      id: "f1-lab-and-rules",
      title: "Your Lab & The Rules",
      minutes: 30,
      xp: 50,
      objective: "Understand what makes hacking legal, and set up a lab you can safely break.",
      why:
        "Every professional penetration tester works under written permission and a defined scope. Without both, the exact same commands become crimes. Your Kali VM, your own practice apps, and platforms like TryHackMe are your legal playground.",
      concepts: [
        {
          title: "Authorization is everything",
          body:
            "You may only test systems you own or have explicit written permission to test. Practice platforms (TryHackMe, Hack The Box, PortSwigger labs) give you that permission for their machines only.",
        },
        {
          title: "Scope & rules of engagement",
          body:
            "Real engagements define exactly which hosts, URLs and techniques are allowed, and when. Get into the habit now: before every lab, write one line saying what your target is.",
        },
        {
          title: "The pentest lifecycle",
          body:
            "Recon → Scanning & enumeration → Exploitation → Post-exploitation (privilege escalation) → Reporting. Every lesson in this academy maps to one of these stages.",
        },
        {
          title: "Snapshots are your undo button",
          body:
            "Before each lab, take a UTM snapshot of Kali. If a tool or experiment breaks something, roll back in seconds instead of reinstalling.",
        },
      ],
      steps: [
        "Open UTM → select Kali → Snapshots tab → take a snapshot named 'clean-base'.",
        "Create a notes folder in Kali for your lab write-ups.",
        "Update Kali so every tool is current.",
        "Explore the Kali menu (top-left dragon) — notice tools are grouped by pentest stage.",
      ],
      commands: [
        { cmd: "sudo apt update && sudo apt full-upgrade -y", desc: "Update the package list and upgrade every installed tool" },
        { cmd: "mkdir -p ~/labs/notes && cd ~/labs", desc: "Create a workspace for labs and notes" },
        { cmd: "uname -a && cat /etc/os-release", desc: "Check your kernel and Kali version" },
        { cmd: "ip a", desc: "See your VM's network interfaces and IP address" },
      ],
      tools: ["kali-tweaks"],
      defense: [
        "Organizations protect themselves by requiring signed authorization for all security testing.",
        "Defenders log and alert on scanning activity — assume every action you take on a real network is visible.",
      ],
      practice: [
        { title: "TryHackMe — Pre Security path", url: "https://tryhackme.com/path/outline/presecurity" },
      ],
      quiz: [
        {
          q: "When is it legal to run an nmap scan against a server?",
          options: [
            "When the server is publicly reachable",
            "When you own it or have explicit written permission",
            "When you only scan, without exploiting",
            "When you use a VPN",
          ],
          answer: 1,
          explain: "Public reachability, VPNs or 'just scanning' don't grant permission. Only ownership or written authorization does.",
        },
        {
          q: "What is the first stage of a penetration test?",
          options: ["Exploitation", "Reporting", "Reconnaissance", "Privilege escalation"],
          answer: 2,
          explain: "You always start by gathering information about the target — reconnaissance.",
        },
        {
          q: "Why take a VM snapshot before a lab?",
          options: [
            "It makes tools run faster",
            "It hides your activity",
            "It lets you roll back if something breaks",
            "It's required by Kali",
          ],
          answer: 2,
          explain: "A snapshot is a restore point — break things freely, then roll back.",
        },
      ],
    },
    {
      id: "f2-linux-cli",
      title: "Linux Command Line Essentials",
      minutes: 60,
      xp: 75,
      objective: "Navigate, read, search and edit files from the terminal with confidence.",
      why:
        "Almost every hacking tool runs in the terminal, and once you land on a target machine there is no GUI — just a shell. Speed here compounds into everything else.",
      concepts: [
        {
          title: "The filesystem tree",
          body:
            "Everything starts at /. Key places: /home (users), /etc (config files), /var/log (logs), /tmp (writable by everyone), /usr/share/wordlists (Kali's wordlists).",
        },
        {
          title: "Pipes & redirection",
          body:
            "| sends one command's output into another. > writes output to a file, >> appends. This is how you chain small tools into powerful one-liners.",
        },
        {
          title: "Searching is a superpower",
          body:
            "grep finds text inside files, find locates files by name, size or permission. On a target machine, these are how you hunt for passwords and misconfigurations.",
        },
      ],
      steps: [
        "Practice moving around: cd, ls -la, pwd until it's automatic.",
        "Read files with cat, less, head and tail.",
        "Search: find every .conf file in /etc, then grep inside them.",
        "Chain commands with pipes and save output to a file.",
        "Play OverTheWire Bandit levels 0–10 — a game made of exactly these skills.",
      ],
      commands: [
        { cmd: "ls -la /etc | less", desc: "List all files with details, page through them" },
        { cmd: "find / -name '*.conf' 2>/dev/null | head", desc: "Find config files, hiding permission errors" },
        { cmd: "grep -ri 'password' /etc 2>/dev/null | head", desc: "Search recursively, case-insensitively for 'password'" },
        { cmd: "cat /etc/passwd | cut -d: -f1", desc: "List all usernames on the system" },
        { cmd: "history | tail -20", desc: "See your last 20 commands" },
        { cmd: "man nmap", desc: "Read the manual for any command (press q to quit)" },
      ],
      tools: [],
      defense: [
        "Never store passwords in plain-text config files — attackers grep for them first.",
        "Restrict who can read sensitive files like logs and configs.",
      ],
      practice: [
        { title: "OverTheWire — Bandit (levels 0–10)", url: "https://overthewire.org/wargames/bandit/" },
        { title: "TryHackMe — Linux Fundamentals", url: "https://tryhackme.com/module/linux-fundamentals" },
      ],
      quiz: [
        {
          q: "What does `2>/dev/null` do?",
          options: [
            "Deletes the file",
            "Hides error messages",
            "Runs the command twice",
            "Saves output to a file named null",
          ],
          answer: 1,
          explain: "Stream 2 is stderr (errors). Sending it to /dev/null discards it.",
        },
        {
          q: "Which command searches for text inside files?",
          options: ["find", "locate", "grep", "cat"],
          answer: 2,
          explain: "grep searches file contents. find and locate search for file names.",
        },
        {
          q: "Where does Kali keep its wordlists?",
          options: ["/etc/wordlists", "/usr/share/wordlists", "/var/wordlists", "~/wordlists"],
          answer: 1,
          explain: "/usr/share/wordlists holds rockyou.txt, dirb and more.",
        },
      ],
    },
    {
      id: "f3-permissions-processes",
      title: "Users, Permissions & Processes",
      minutes: 45,
      xp: 75,
      objective: "Read Linux permissions and understand why misconfigured ones lead to root.",
      why:
        "Privilege escalation — going from a normal user to root — is mostly about spotting permissions that are too generous. You can't spot them until you can read them.",
      concepts: [
        {
          title: "rwx for user, group, others",
          body:
            "`-rwxr-x---` means the owner can read/write/execute, the group can read/execute, everyone else gets nothing. chmod changes these; chown changes the owner.",
        },
        {
          title: "sudo and root",
          body:
            "root (UID 0) can do anything. sudo lets permitted users run commands as root. `sudo -l` shows what you're allowed to run — one of the first things attackers check.",
        },
        {
          title: "SUID binaries",
          body:
            "A file with the SUID bit runs with its owner's privileges. A SUID binary owned by root that can spawn a shell is an instant path to root.",
        },
        {
          title: "Processes & services",
          body:
            "ps shows running processes, ss shows listening ports, systemctl manages services. Knowing what runs on a machine tells you what to attack.",
        },
      ],
      steps: [
        "Inspect permissions on your home folder and /etc/shadow — notice the difference.",
        "Create a test file and change its permissions with chmod.",
        "Run sudo -l to see your own sudo rights.",
        "List SUID binaries on Kali — you'll use this exact command in Phase 2.",
        "List listening ports and running services.",
      ],
      commands: [
        { cmd: "ls -l /etc/shadow /etc/passwd", desc: "Compare permissions on the password files" },
        { cmd: "id && sudo -l", desc: "Show your user, groups and sudo rights" },
        { cmd: "chmod 750 myscript.sh", desc: "Owner: rwx, group: r-x, others: nothing" },
        { cmd: "find / -perm -4000 -type f 2>/dev/null", desc: "Find all SUID binaries" },
        { cmd: "ps aux --sort=-%mem | head", desc: "Top processes by memory" },
        { cmd: "sudo ss -tulpn", desc: "Listening TCP/UDP ports and which process owns them" },
      ],
      tools: [],
      defense: [
        "Follow least privilege: give users and services only the permissions they need.",
        "Audit SUID binaries and sudo rules regularly.",
        "Run web apps as dedicated low-privilege users, never as root.",
      ],
      practice: [
        { title: "TryHackMe — Linux Fundamentals Part 2 & 3", url: "https://tryhackme.com/module/linux-fundamentals" },
      ],
      quiz: [
        {
          q: "What does the permission string `-rw-r--r--` allow others to do?",
          options: ["Read and write", "Read only", "Nothing", "Execute"],
          answer: 1,
          explain: "The last three characters (r--) are for others: read only.",
        },
        {
          q: "Why are root-owned SUID binaries interesting to attackers?",
          options: [
            "They're always outdated",
            "They run with root's privileges",
            "They contain passwords",
            "They disable logging",
          ],
          answer: 1,
          explain: "SUID makes the program run as its owner — root — regardless of who launches it.",
        },
        {
          q: "Which command shows which ports are listening?",
          options: ["ps aux", "ss -tulpn", "chmod", "id"],
          answer: 1,
          explain: "ss -tulpn lists TCP/UDP listening sockets with their processes.",
        },
      ],
    },
    {
      id: "f4-networking",
      title: "Networking Fundamentals",
      minutes: 60,
      xp: 100,
      objective: "Explain how data travels between machines: IPs, ports, TCP/UDP and DNS.",
      why:
        "Network attacks are just conversations with machines that go somewhere unexpected. You need to know what a normal conversation looks like first.",
      concepts: [
        {
          title: "IP addresses & subnets",
          body:
            "An IP identifies a host. 192.168.1.0/24 means the 256 addresses from .0 to .255. Private ranges (10.x, 172.16–31.x, 192.168.x) never appear on the public internet.",
        },
        {
          title: "Ports = doors on a host",
          body:
            "Services listen on ports: 22 SSH, 80 HTTP, 443 HTTPS, 21 FTP, 445 SMB, 3306 MySQL. Finding open ports is how you find what to attack.",
        },
        {
          title: "TCP vs UDP",
          body:
            "TCP opens a connection with a 3-way handshake (SYN, SYN-ACK, ACK) and guarantees delivery. UDP just fires packets — faster, no guarantee. DNS and many games use UDP.",
        },
        {
          title: "DNS",
          body:
            "DNS turns names into IPs. Its records (A, MX, TXT, CNAME) often leak subdomains, mail servers and internal hostnames — gold for recon.",
        },
      ],
      steps: [
        "Find your Kali IP, subnet and default gateway.",
        "Ping your gateway and a public site; trace the route.",
        "Look up DNS records for a domain you own or a public one.",
        "Connect to a port manually with netcat to see a raw service banner.",
      ],
      commands: [
        { cmd: "ip a && ip route", desc: "Your IP addresses and default gateway" },
        { cmd: "ping -c 4 8.8.8.8", desc: "Send 4 ICMP echo requests" },
        { cmd: "traceroute example.com", desc: "See each router hop to a destination" },
        { cmd: "dig example.com ANY +noall +answer", desc: "Query DNS records" },
        { cmd: "nc -v example.com 80", desc: "Open a raw TCP connection to port 80 (Ctrl+C to exit)" },
      ],
      tools: ["netcat", "wireshark"],
      defense: [
        "Close every port you don't need — each open port is attack surface.",
        "Use firewalls to limit who can reach sensitive services.",
        "Monitor DNS for unexpected lookups; malware often phones home through DNS.",
      ],
      practice: [
        { title: "TryHackMe — Network Fundamentals", url: "https://tryhackme.com/module/network-fundamentals" },
      ],
      quiz: [
        {
          q: "Which port does SSH use by default?",
          options: ["21", "22", "80", "443"],
          answer: 1,
          explain: "SSH listens on port 22 by default.",
        },
        {
          q: "What is the TCP 3-way handshake?",
          options: ["SYN, ACK, FIN", "SYN, SYN-ACK, ACK", "GET, POST, PUT", "HELLO, AUTH, DATA"],
          answer: 1,
          explain: "Client sends SYN, server replies SYN-ACK, client confirms with ACK.",
        },
        {
          q: "How many usable addresses roughly does a /24 network have?",
          options: ["24", "254", "1024", "65,534"],
          answer: 1,
          explain: "A /24 has 256 addresses; 254 are usable for hosts.",
        },
      ],
    },
    {
      id: "f5-http-web",
      title: "HTTP & How the Web Really Works",
      minutes: 45,
      xp: 100,
      objective: "Read and craft raw HTTP requests, headers and cookies.",
      why:
        "As a frontend engineer you've used fetch() thousands of times. Now you'll see the raw requests behind it — every web vulnerability lives in what a server trusts inside them.",
      concepts: [
        {
          title: "Request & response",
          body:
            "A request has a method (GET, POST, PUT, DELETE), a path, headers and an optional body. The response has a status code (200, 302, 403, 500), headers and a body.",
        },
        {
          title: "Cookies & sessions",
          body:
            "HTTP is stateless. Servers hand you a session cookie after login and trust it on every request. Steal or forge that cookie and you become that user.",
        },
        {
          title: "The client is never trusted",
          body:
            "Anything from the browser — form fields, hidden inputs, headers, JSON bodies — can be changed by an attacker. Frontend validation is UX, not security.",
        },
      ],
      steps: [
        "Use curl to send a GET request and read the response headers.",
        "Open Firefox DevTools → Network tab, browse a site and inspect requests and cookies.",
        "Send a POST request with a JSON body using curl.",
        "Notice security headers (Content-Security-Policy, Set-Cookie flags) in real responses.",
      ],
      commands: [
        { cmd: "curl -i https://example.com", desc: "Request a page and show response headers" },
        { cmd: "curl -I https://example.com", desc: "Send a HEAD request — headers only" },
        { cmd: "curl -X POST -H 'Content-Type: application/json' -d '{\"q\":\"test\"}' http://localhost:3000/api", desc: "Send a JSON POST request" },
        { cmd: "curl -v -b 'session=abc123' http://localhost:3000/", desc: "Send a request with a cookie, verbose" },
      ],
      tools: ["burp", "curl"],
      defense: [
        "Validate and authorize everything on the server, never only in the frontend.",
        "Set cookies with HttpOnly, Secure and SameSite flags.",
        "Send security headers: Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options.",
      ],
      practice: [
        { title: "TryHackMe — HTTP in Detail", url: "https://tryhackme.com/room/httpindetail" },
      ],
      quiz: [
        {
          q: "What does a 403 status code mean?",
          options: ["Not found", "Forbidden", "Server error", "Redirect"],
          answer: 1,
          explain: "403 Forbidden: the server understood you but refuses access.",
        },
        {
          q: "Which cookie flag stops JavaScript from reading the cookie?",
          options: ["Secure", "SameSite", "HttpOnly", "Path"],
          answer: 2,
          explain: "HttpOnly hides the cookie from document.cookie — key defense against XSS cookie theft.",
        },
        {
          q: "Is frontend form validation a security control?",
          options: [
            "Yes, if it uses regex",
            "Yes, in React apps",
            "No — attackers can bypass the browser entirely",
            "Only for passwords",
          ],
          answer: 2,
          explain: "Attackers send requests directly with curl or Burp, skipping your frontend.",
        },
      ],
    },
    {
      id: "f6-scripting",
      title: "Scripting for Security (Bash & Python)",
      minutes: 60,
      xp: 100,
      objective: "Automate repetitive tasks with small Bash and Python scripts.",
      why:
        "Security work is full of repetition — looping over hosts, parsing output, calling APIs. A little scripting turns hours of manual work into seconds, and your JavaScript background means the logic will feel familiar.",
      concepts: [
        {
          title: "Bash for glue",
          body:
            "Loops, variables and pipes let you chain tools together: scan a list of hosts, filter output, feed it into the next command. Perfect for quick automation.",
        },
        {
          title: "Python for logic",
          body:
            "When you need parsing, HTTP requests or data structures, Python is the go-to. The requests library makes API interaction trivial — much like fetch() in JS.",
        },
        {
          title: "Run untrusted scripts safely",
          body:
            "Read any script before running it, keep it out of directories with untrusted files, and prefer running with python3 -I so it doesn't import code from the current directory.",
        },
      ],
      steps: [
        "Write a Bash loop that runs a command over a list of hosts from a file.",
        "Write a small Python script that makes an HTTP request and prints the status.",
        "Parse a tool's output with grep/awk or Python to extract just what you need.",
        "Save a script you'll reuse and make it executable.",
      ],
      commands: [
        { cmd: "for h in $(cat hosts.txt); do echo \"== $h\"; curl -s -o /dev/null -w '%{http_code}\\n' \"$h\"; done", desc: "Bash loop over a host list" },
        { cmd: "python3 -c \"import requests; print(requests.get('https://example.com').status_code)\"", desc: "Quick Python HTTP check" },
        { cmd: "cat scan.txt | grep open | awk '{print $1}'", desc: "Parse out just the open ports" },
        { cmd: "chmod +x myscript.sh && ./myscript.sh", desc: "Make a script executable and run it" },
      ],
      tools: [],
      defense: [
        "Automation helps defenders too: scripted log parsing and health checks scale monitoring.",
        "Treat scripts as code — review them, version them, and never run untrusted scripts blindly.",
      ],
      practice: [
        { title: "OverTheWire — Bandit (more levels)", url: "https://overthewire.org/wargames/bandit/" },
        { title: "Automate the Boring Stuff with Python", url: "https://automatetheboringstuff.com/" },
      ],
      quiz: [
        {
          q: "When is Bash the natural choice?",
          options: [
            "Complex data parsing",
            "Gluing tools together with loops and pipes",
            "Machine learning",
            "Building a UI",
          ],
          answer: 1,
          explain: "Bash excels at chaining commands and quick automation.",
        },
        {
          q: "What makes Python's requests library feel familiar to a JS dev?",
          options: [
            "It uses JSX",
            "It's like fetch() for HTTP requests",
            "It needs Node",
            "It runs in the browser",
          ],
          answer: 1,
          explain: "requests maps closely to how you'd use fetch() in JavaScript.",
        },
        {
          q: "How should you treat an untrusted script?",
          options: [
            "Run it immediately",
            "Read it first and run it in isolation (e.g. python3 -I)",
            "Run it as root",
            "Email it",
          ],
          answer: 1,
          explain: "Review before running and isolate it from untrusted files.",
        },
      ],
    },
  ],
};
