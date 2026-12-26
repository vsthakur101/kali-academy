export type GlossaryTerm = {
  term: string;
  category: string;
  definition: string;
};

export const glossary: GlossaryTerm[] = [
  { term: "Attack surface", category: "Concepts", definition: "The full set of points where an attacker could try to enter or extract data from a system — every reachable service, endpoint, account and input." },
  { term: "Authentication", category: "Concepts", definition: "Verifying who someone is (e.g. a login). Distinct from authorization." },
  { term: "Authorization", category: "Concepts", definition: "Deciding what an authenticated identity is allowed to do. The most common web bug is missing authorization checks." },
  { term: "Payload", category: "Concepts", definition: "The part of an exploit that performs the attacker's intended action after a vulnerability is triggered." },
  { term: "Privilege escalation", category: "Concepts", definition: "Gaining higher permissions than you started with — e.g. from a normal user to root or Administrator." },
  { term: "Lateral movement", category: "Concepts", definition: "Moving from one compromised host to others within a network." },
  { term: "Pivoting", category: "Concepts", definition: "Routing traffic through a compromised host to reach networks you couldn't access directly." },
  { term: "Defense in depth", category: "Concepts", definition: "Layering multiple independent security controls so that defeating one does not breach the whole system." },
  { term: "Least privilege", category: "Concepts", definition: "Granting any user, service or process only the minimum permissions it needs." },
  { term: "Zero trust", category: "Concepts", definition: "A model that trusts nothing by default — every request is authenticated and authorized regardless of network location." },

  { term: "OWASP Top 10", category: "Web", definition: "A regularly-updated list of the most critical web application security risks, maintained by the Open Worldwide Application Security Project." },
  { term: "SQL injection (SQLi)", category: "Web", definition: "Injecting SQL through unsanitized input so it's executed as part of a database query. Fixed with parameterized queries." },
  { term: "Cross-site scripting (XSS)", category: "Web", definition: "Injecting script that runs in another user's browser. Reflected, stored and DOM-based variants exist." },
  { term: "CSRF", category: "Web", definition: "Cross-Site Request Forgery — tricking a victim's browser into sending an authenticated request. Mitigated by SameSite cookies and anti-CSRF tokens." },
  { term: "SSRF", category: "Web", definition: "Server-Side Request Forgery — making a server fetch a URL an attacker controls, often to reach internal services or cloud metadata." },
  { term: "IDOR", category: "Web", definition: "Insecure Direct Object Reference — accessing another user's object by changing an identifier the server fails to authorize." },
  { term: "BOLA", category: "Web", definition: "Broken Object-Level Authorization — the API equivalent of IDOR and the top API security risk." },
  { term: "XXE", category: "Web", definition: "XML External Entity injection — abusing an XML parser to read files or make requests. Fixed by disabling external entities." },
  { term: "JWT", category: "Web", definition: "JSON Web Token — a signed (not encrypted) token carrying claims. Must be verified server-side; reject 'alg: none'." },
  { term: "CSP", category: "Web", definition: "Content-Security-Policy — an HTTP header that restricts what resources and scripts a page can load, limiting XSS impact." },
  { term: "HSTS", category: "Web", definition: "HTTP Strict Transport Security — a header telling browsers to only use HTTPS, preventing downgrade attacks." },

  { term: "Nmap", category: "Network", definition: "The de-facto network scanner for discovering hosts, open ports, services and versions." },
  { term: "Port", category: "Network", definition: "A numbered endpoint on a host where a service listens (e.g. 22 SSH, 443 HTTPS)." },
  { term: "TCP handshake", category: "Network", definition: "The three-step (SYN, SYN-ACK, ACK) process that establishes a reliable TCP connection." },
  { term: "DNS", category: "Network", definition: "Domain Name System — translates names to IP addresses; its records often leak infrastructure detail." },
  { term: "ARP spoofing", category: "Network", definition: "Sending forged ARP replies to redirect LAN traffic through an attacker — the basis of many MITM attacks." },
  { term: "MITM", category: "Network", definition: "Man-in-the-Middle — intercepting communication between two parties. Defeated by properly validated TLS." },
  { term: "Active Directory", category: "Network", definition: "Microsoft's directory service that centralizes authentication and policy for Windows networks." },
  { term: "Kerberos", category: "Network", definition: "The ticket-based authentication protocol used by Active Directory." },

  { term: "OSINT", category: "Recon", definition: "Open-Source Intelligence — information gathered from publicly available sources." },
  { term: "Google dorking", category: "Recon", definition: "Using advanced search operators to find exposed files, pages and information." },
  { term: "Certificate transparency", category: "Recon", definition: "Public logs of every issued TLS certificate — a rich source of subdomains." },
  { term: "Subdomain takeover", category: "Recon", definition: "Claiming a subdomain whose DNS record points to a deprovisioned, unclaimed resource." },

  { term: "Hashing", category: "Crypto", definition: "A one-way function mapping data to a fixed-size digest. Used for integrity and password storage; cannot be reversed." },
  { term: "Salt", category: "Crypto", definition: "Random data added to each password before hashing so identical passwords hash differently and rainbow tables fail." },
  { term: "bcrypt / Argon2", category: "Crypto", definition: "Deliberately slow, salted hashing algorithms designed for password storage." },
  { term: "Symmetric encryption", category: "Crypto", definition: "Encryption where the same key encrypts and decrypts (e.g. AES)." },
  { term: "Asymmetric encryption", category: "Crypto", definition: "Encryption using a public/private key pair (e.g. RSA, ECC); also underpins digital signatures." },
  { term: "TLS", category: "Crypto", definition: "Transport Layer Security — provides confidentiality, integrity and authentication for network traffic (the S in HTTPS)." },
  { term: "CSPRNG", category: "Crypto", definition: "Cryptographically Secure Pseudo-Random Number Generator — required for keys, tokens and nonces." },

  { term: "IAM", category: "Cloud", definition: "Identity and Access Management — the primary security control in cloud, governing who can do what." },
  { term: "Shared responsibility", category: "Cloud", definition: "The model splitting security duties between the cloud provider (infrastructure) and customer (data, config, access)." },
  { term: "Metadata service", category: "Cloud", definition: "An endpoint on cloud instances that can supply credentials; a target reachable via SSRF (hardened by IMDSv2)." },
  { term: "Container", category: "Cloud", definition: "A lightweight, isolated runtime that shares the host kernel — weaker isolation than a VM." },
  { term: "Kubernetes (K8s)", category: "Cloud", definition: "A system for orchestrating containers at scale, with its own API server, RBAC and secrets to secure." },

  { term: "SIEM", category: "Defense", definition: "Security Information and Event Management — centralizes and correlates logs to detect threats." },
  { term: "Incident response (IR)", category: "Defense", definition: "The structured process for handling a security incident: prepare, identify, contain, eradicate, recover, learn." },
  { term: "Threat hunting", category: "Defense", definition: "Proactively searching for attacker activity rather than waiting for automated alerts." },
  { term: "MITRE ATT&CK", category: "Defense", definition: "A knowledge base of real-world adversary tactics and techniques used to guide detection and defense." },
  { term: "IOC", category: "Defense", definition: "Indicator of Compromise — an artifact (hash, IP, domain) suggesting a breach; more brittle than behavioural detection." },
  { term: "Hardening", category: "Defense", definition: "Systematically reducing a system's attack surface and tightening its configuration." },
  { term: "Shift left", category: "Defense", definition: "Addressing security early in development (design, code, CI) where it's cheapest to fix." },

  { term: "CVE", category: "General", definition: "Common Vulnerabilities and Exposures — a unique identifier for a publicly disclosed vulnerability." },
  { term: "CVSS", category: "General", definition: "Common Vulnerability Scoring System — a standard way to rate vulnerability severity." },
  { term: "Exploit", category: "General", definition: "Code or a technique that takes advantage of a vulnerability." },
  { term: "Zero-day", category: "General", definition: "A vulnerability unknown to the vendor and unpatched, so defenders have had zero days to fix it." },
  { term: "Red team / Blue team", category: "General", definition: "Red team simulates attackers; blue team defends. Purple team describes the two working together." },
];
