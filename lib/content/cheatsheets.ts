import type { Command } from "../types";

export type CheatSheet = {
  id: string;
  title: string;
  accent: string;
  intro: string;
  commands: Command[];
};

export const cheatsheets: CheatSheet[] = [
  {
    id: "kali-setup",
    title: "Kali Setup & Maintenance",
    accent: "#38bdf8",
    intro: "Keep your VM current and ready. Run these in the Kali terminal.",
    commands: [
      { cmd: "sudo apt update && sudo apt full-upgrade -y", desc: "Update and upgrade everything" },
      { cmd: "sudo apt install -y kali-linux-large", desc: "Install the larger pentest toolset" },
      { cmd: "sudo gunzip /usr/share/wordlists/rockyou.txt.gz", desc: "Unpack the rockyou wordlist (once)" },
      { cmd: "kali-tweaks", desc: "Menu to add/remove tool groups and tweaks" },
      { cmd: "sudo apt autoremove -y && sudo apt clean", desc: "Reclaim disk space" },
    ],
  },
  {
    id: "recon",
    title: "Recon & OSINT",
    accent: "#22d3ee",
    intro: "Passive-first information gathering. Use only on assets you own or are authorized to assess.",
    commands: [
      { cmd: "whois example.com", desc: "Domain registration details" },
      { cmd: "dig example.com ANY +noall +answer", desc: "Dump DNS records" },
      { cmd: "subfinder -d example.com", desc: "Passive subdomain enumeration" },
      { cmd: "curl -s 'https://crt.sh/?q=%25.example.com&output=json' | head", desc: "Subdomains from certificate logs" },
      { cmd: "theHarvester -d example.com -b all", desc: "Emails, hosts and subdomains from public sources" },
      { cmd: "exiftool document.pdf", desc: "Read document metadata" },
    ],
  },
  {
    id: "scanning",
    title: "Scanning & Enumeration",
    accent: "#34d399",
    intro: "Map hosts and services on authorized lab networks.",
    commands: [
      { cmd: "nmap -sn 10.10.10.0/24", desc: "Ping sweep for live hosts" },
      { cmd: "nmap -sV -sC -oN scan.txt <target>", desc: "Versions + default scripts, saved" },
      { cmd: "nmap -p- <target>", desc: "All 65535 TCP ports" },
      { cmd: "nmap --script vuln <target>", desc: "Vulnerability-detection scripts" },
      { cmd: "ffuf -w /usr/share/wordlists/dirb/common.txt -u http://<target>/FUZZ", desc: "Content discovery" },
      { cmd: "smbclient -L //<target>/ -N", desc: "List SMB shares anonymously" },
    ],
  },
  {
    id: "web",
    title: "Web Testing",
    accent: "#a78bfa",
    intro: "Core web-testing moves. Pair with Burp Suite as your proxy.",
    commands: [
      { cmd: "burpsuite &", desc: "Launch Burp Suite" },
      { cmd: "curl -i https://host", desc: "Request and show response headers" },
      { cmd: "curl -X POST -H 'Content-Type: application/json' -d '{\"q\":\"x\"}' http://host/api", desc: "Send a JSON POST" },
      { cmd: "gobuster dir -u http://host -w /usr/share/wordlists/dirb/common.txt", desc: "Directory brute force" },
      { cmd: "nikto -h http://host", desc: "Scan a web server for known issues" },
    ],
  },
  {
    id: "passwords",
    title: "Password Cracking",
    accent: "#fb923c",
    intro: "Offline cracking of your own sample hashes; online guessing only on your own labs.",
    commands: [
      { cmd: "john --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt", desc: "Crack hashes with a wordlist" },
      { cmd: "john --show hashes.txt", desc: "Show cracked results" },
      { cmd: "hashcat -m 0 hashes.txt /usr/share/wordlists/rockyou.txt", desc: "Crack MD5 hashes (mode 0)" },
      { cmd: "hashcat --help | grep -i <type>", desc: "Find the right -m mode for a hash type" },
      { cmd: "htpasswd -bnBC 12 '' 'pw' | tr -d ':\\n'", desc: "Make a bcrypt hash to practise against" },
    ],
  },
  {
    id: "privesc",
    title: "Linux Privilege Escalation",
    accent: "#f472b6",
    intro: "First checks after a foothold on an authorized lab host.",
    commands: [
      { cmd: "id && sudo -l", desc: "Current privileges and sudo rights" },
      { cmd: "find / -perm -4000 -type f 2>/dev/null", desc: "Find SUID binaries" },
      { cmd: "cat /etc/crontab && ls -la /etc/cron.*", desc: "Look for exploitable scheduled jobs" },
      { cmd: "./linpeas.sh | tee linpeas.txt", desc: "Automated privesc enumeration" },
      { cmd: "uname -a", desc: "Kernel version (for known-vuln lookup)" },
    ],
  },
  {
    id: "crypto",
    title: "Crypto & TLS",
    accent: "#c084fc",
    intro: "Everyday OpenSSL for keys, hashing and certificate inspection.",
    commands: [
      { cmd: "openssl rand -hex 32", desc: "Generate a secure random value" },
      { cmd: "echo -n 'data' | sha256sum", desc: "SHA-256 digest" },
      { cmd: "openssl genrsa -out key.pem 2048", desc: "Generate an RSA private key" },
      { cmd: "openssl s_client -connect host:443 -servername host </dev/null", desc: "Inspect a server's certificate" },
      { cmd: "nmap --script ssl-enum-ciphers -p 443 host", desc: "Enumerate TLS versions and ciphers" },
    ],
  },
  {
    id: "defense",
    title: "Defense & Hardening",
    accent: "#2dd4bf",
    intro: "Turn findings into fixes — run on systems you own.",
    commands: [
      { cmd: "sudo ss -tulpn", desc: "List listening services to trim" },
      { cmd: "sudo lynis audit system", desc: "Automated hardening audit" },
      { cmd: "sudo grep 'Failed password' /var/log/auth.log | awk '{print $11}' | sort | uniq -c | sort -rn", desc: "Count failed logins by source IP" },
      { cmd: "npm audit --production", desc: "Scan dependencies for known vulns" },
      { cmd: "gitleaks detect --source .", desc: "Scan a repo for committed secrets" },
      { cmd: "trivy image <image>", desc: "Scan a container image for vulns" },
    ],
  },
];
