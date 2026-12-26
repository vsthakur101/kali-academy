import type { Phase, Tool, Lesson } from "../types";
import { phase0 } from "./phase0";
import { reconPhase } from "./recon";
import { phase1 } from "./phase1";
import { phase2 } from "./phase2";
import { wirelessPhase } from "./wireless";
import { phase3 } from "./phase3";
import { cloudPhase } from "./cloud";
import { cryptoPhase } from "./crypto";
import { blueteamPhase } from "./blueteam";
import { phase4 } from "./phase4";

// Ordered by learning progression; the `number` field on each phase matches this order.
export const phases: Phase[] = [
  phase0,
  reconPhase,
  phase1,
  phase2,
  wirelessPhase,
  phase3,
  cloudPhase,
  cryptoPhase,
  blueteamPhase,
  phase4,
];

export function getPhase(id: string): Phase | undefined {
  return phases.find((p) => p.id === id);
}

export function getLesson(id: string): { lesson: Lesson; phase: Phase } | undefined {
  for (const phase of phases) {
    const lesson = phase.lessons.find((l) => l.id === id);
    if (lesson) return { lesson, phase };
  }
  return undefined;
}

export function allLessons(): { lesson: Lesson; phase: Phase }[] {
  return phases.flatMap((phase) => phase.lessons.map((lesson) => ({ lesson, phase })));
}

export const totalLessons = phases.reduce((n, p) => n + p.lessons.length, 0);
export const totalXP = phases.reduce(
  (n, p) => n + p.lessons.reduce((m, l) => m + l.xp, 0),
  0
);

export const tools: Tool[] = [
  // Recon
  { id: "whois", name: "whois", category: "Recon", what: "Looks up domain registration and ownership details.", example: "whois example.com" },
  { id: "dig", name: "dig", category: "Recon", what: "Queries DNS records for a domain.", example: "dig example.com ANY +noall +answer" },
  { id: "theharvester", name: "theHarvester", category: "Recon", what: "Gathers emails, subdomains and hosts from public sources.", example: "theHarvester -d example.com -b all" },
  { id: "subfinder", name: "Subfinder", category: "Recon", what: "Passive subdomain enumeration from many data sources.", example: "subfinder -d example.com" },
  { id: "exiftool", name: "ExifTool", category: "Recon", what: "Reads and strips metadata from documents and images.", example: "exiftool document.pdf" },
  { id: "shodan", name: "Shodan", category: "Recon", what: "Searches internet-wide scan data for exposed services.", example: "shodan host <ip>" },
  { id: "enum4linux", name: "enum4linux", category: "Recon", what: "Enumerates SMB shares, users and policies on Windows hosts.", example: "enum4linux -a <target>" },
  { id: "nmap", name: "Nmap", category: "Recon", what: "The standard network scanner — hosts, ports, services and versions.", example: "nmap -sV -sC <target>" },

  // Web
  { id: "burp", name: "Burp Suite", category: "Web", what: "Intercepting proxy for web testing — pause, read and modify requests.", example: "burpsuite &" },
  { id: "ffuf", name: "ffuf", category: "Web", what: "Fast web fuzzer for hidden paths, parameters and subdomains.", example: "ffuf -w list.txt -u http://host/FUZZ" },
  { id: "gobuster", name: "Gobuster", category: "Web", what: "Brute-forces directories, files and DNS subdomains.", example: "gobuster dir -u http://host -w list.txt" },
  { id: "sqlmap", name: "sqlmap", category: "Web", what: "Automates detecting and exploiting SQL injection on authorized targets.", example: "sqlmap -u 'http://host/?id=1'" },
  { id: "nikto", name: "Nikto", category: "Web", what: "Scans web servers for known issues and misconfigurations.", example: "nikto -h http://host" },

  // Network
  { id: "wireshark", name: "Wireshark", category: "Network", what: "Captures and inspects network traffic packet by packet.", example: "sudo wireshark &" },
  { id: "tcpdump", name: "tcpdump", category: "Network", what: "Command-line packet capture.", example: "sudo tcpdump -i any -w cap.pcap" },
  { id: "aircrack-ng", name: "Aircrack-ng", category: "Network", what: "Wireless auditing suite — capture and analyse Wi-Fi (your own kit).", example: "sudo airmon-ng start wlan0" },
  { id: "ettercap", name: "Ettercap", category: "Network", what: "LAN man-in-the-middle framework (authorized labs only).", example: "sudo ettercap -T -i eth0" },
  { id: "bloodhound", name: "BloodHound", category: "Network", what: "Graphs Active Directory relationships to find privilege paths.", example: "bloodhound-python -u u -p p -d dom -c all" },
  { id: "netexec", name: "NetExec", category: "Network", what: "Swiss-army tool for AD/SMB enumeration and testing (your lab).", example: "nxc smb <dc> -u u -p p --users" },
  { id: "proxychains", name: "ProxyChains", category: "Network", what: "Routes tools through a proxy/tunnel for pivoting.", example: "proxychains nmap -sT <host>" },

  // Exploitation
  { id: "metasploit", name: "Metasploit", category: "Exploitation", what: "Framework of exploits, payloads and post-exploitation modules.", example: "msfconsole" },
  { id: "netcat", name: "Netcat", category: "Exploitation", what: "The 'swiss-army knife' for raw TCP/UDP connections.", example: "nc -v <host> <port>" },
  { id: "linpeas", name: "linPEAS", category: "Exploitation", what: "Automated Linux privilege-escalation enumeration.", example: "./linpeas.sh" },

  // Passwords
  { id: "hydra", name: "Hydra", category: "Passwords", what: "Online password-guessing tool for many protocols (labs you own).", example: "hydra -L users.txt -P pass.txt <target> ssh" },
  { id: "john", name: "John the Ripper", category: "Passwords", what: "Offline password-hash cracker.", example: "john --wordlist=rockyou.txt hashes.txt" },
  { id: "hashcat", name: "Hashcat", category: "Passwords", what: "GPU-accelerated hash cracker (slower in a VM without GPU).", example: "hashcat -m 0 hashes.txt rockyou.txt" },

  // Mobile
  { id: "android-studio", name: "Android Studio", category: "Mobile", what: "Provides the Android emulator — your legal, resettable test phone.", example: "(GUI) create an ARM64 emulator" },
  { id: "adb", name: "adb", category: "Mobile", what: "Android Debug Bridge — shell and file access to a device/emulator.", example: "adb devices" },
  { id: "jadx", name: "jadx", category: "Mobile", what: "Decompiles Android APKs to readable Java-like source.", example: "jadx -d out app.apk" },
  { id: "mobsf", name: "MobSF", category: "Mobile", what: "Automated static & dynamic analysis for mobile apps.", example: "docker run opensecurity/mobsf" },
  { id: "frida", name: "Frida", category: "Mobile", what: "Dynamic instrumentation — hook app functions at runtime.", example: "frida -U -n app" },
  { id: "objection", name: "Objection", category: "Mobile", what: "Runtime mobile exploration built on Frida (your own apps).", example: "objection -g <pkg> explore" },

  // Defense
  { id: "lynis", name: "Lynis", category: "Defense", what: "Audits a Linux system against hardening best practices.", example: "sudo lynis audit system" },
  { id: "wazuh", name: "Wazuh", category: "Defense", what: "Open-source SIEM/XDR for log collection and detection.", example: "(platform) agent + manager" },
  { id: "elastic", name: "Elastic Stack", category: "Defense", what: "Log storage, search and dashboards for security data.", example: "(platform) Elasticsearch + Kibana" },
  { id: "sigma", name: "Sigma", category: "Defense", what: "Generic detection-rule format that converts to many SIEMs.", example: "sigma convert -t <siem> rule.yml" },
  { id: "semgrep", name: "Semgrep", category: "Defense", what: "Static analysis that finds security bugs in source code.", example: "semgrep --config auto ." },
  { id: "gitleaks", name: "gitleaks", category: "Defense", what: "Scans repos for committed secrets and keys.", example: "gitleaks detect --source ." },
  { id: "trufflehog", name: "TruffleHog", category: "Defense", what: "Finds and verifies secrets across code and filesystems.", example: "trufflehog filesystem ./repo" },
  { id: "trivy", name: "Trivy", category: "Defense", what: "Scans container images, filesystems and IaC for vulnerabilities.", example: "trivy image <image>" },

  // Utility
  { id: "curl", name: "curl", category: "Utility", what: "Sends raw HTTP requests from the command line.", example: "curl -i https://host" },
  { id: "openssl", name: "OpenSSL", category: "Utility", what: "Swiss-army tool for keys, certs, hashing and TLS inspection.", example: "openssl s_client -connect host:443" },
  { id: "awscli", name: "AWS CLI", category: "Utility", what: "Command-line access to AWS — audit your own cloud resources.", example: "aws s3 ls" },
  { id: "docker", name: "Docker", category: "Utility", what: "Runs containers — practice targets and your own apps.", example: "docker run -d -p 3000:3000 <image>" },
  { id: "kubectl", name: "kubectl", category: "Utility", what: "Controls Kubernetes clusters; inspect pods and RBAC.", example: "kubectl get pods -A" },
];
