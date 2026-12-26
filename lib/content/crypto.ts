import type { Phase } from "../types";

export const cryptoPhase: Phase = {
  id: "cryptography",
  number: 7,
  title: "Cryptography & Secure Communications",
  tagline: "The maths that protects everything — and the mistakes that undo it",
  icon: "⧉",
  accent: "#c084fc",
  weeks: "4 weeks",
  summary:
    "You don't need to invent cryptography, but you must know how to use it correctly — because the failures are almost always in how it's applied, not the algorithms. This phase covers the fundamentals, how passwords should be stored, how TLS works, and the classic implementation mistakes.",
  outcomes: [
    "Explain symmetric vs asymmetric crypto and hashing",
    "Store passwords the right way and recognise weak schemes",
    "Understand how TLS and certificates establish trust",
    "Spot the common cryptographic mistakes in real code",
  ],
  lessons: [
    {
      id: "cr1-fundamentals",
      title: "Cryptography Fundamentals",
      minutes: 45,
      xp: 100,
      objective: "Understand the building blocks: symmetric, asymmetric and hashing.",
      why:
        "Nearly every security control relies on cryptography underneath. Knowing which primitive does what — and what each does NOT guarantee — keeps you from misusing them.",
      concepts: [
        {
          title: "Symmetric encryption",
          body:
            "One shared key encrypts and decrypts (e.g. AES). Fast, but both parties need the same key — so key exchange is the hard part.",
        },
        {
          title: "Asymmetric encryption",
          body:
            "A public/private key pair (e.g. RSA, ECC). Anyone can encrypt to your public key; only your private key decrypts. Also underpins digital signatures.",
        },
        {
          title: "Hashing",
          body:
            "A one-way function (e.g. SHA-256) that maps data to a fixed digest. Used for integrity and password storage — but hashing is NOT encryption and can't be reversed by design.",
        },
      ],
      steps: [
        "Hash a string and observe the fixed-length, one-way output.",
        "Generate an asymmetric key pair.",
        "Encrypt a file symmetrically and decrypt it back.",
        "Note which primitive solves which problem.",
      ],
      commands: [
        { cmd: "echo -n 'hello' | sha256sum", desc: "Produce a one-way SHA-256 digest" },
        { cmd: "openssl genrsa -out private.pem 2048", desc: "Generate an RSA private key" },
        { cmd: "openssl rsa -in private.pem -pubout -out public.pem", desc: "Derive the public key" },
        { cmd: "openssl enc -aes-256-cbc -pbkdf2 -in file -out file.enc", desc: "Symmetric-encrypt a file (test file)" },
      ],
      tools: ["openssl"],
      defense: [
        "Use vetted libraries and standard algorithms (AES, RSA/ECC, SHA-2/3) — never roll your own crypto.",
        "Pick the right primitive: hashing for integrity, encryption for confidentiality, signatures for authenticity.",
        "Remember hashing is not encryption; it can't be 'decrypted'.",
      ],
      practice: [
        { title: "Cryptopals Crypto Challenges", url: "https://cryptopals.com/" },
      ],
      quiz: [
        {
          q: "What's the main challenge of symmetric encryption?",
          options: [
            "It's too slow",
            "Securely sharing the key between parties",
            "It can't encrypt files",
            "It needs the internet",
          ],
          answer: 1,
          explain: "Both sides need the same secret key, so key exchange is hard.",
        },
        {
          q: "Can a hash be reversed to recover the input?",
          options: [
            "Yes, with the key",
            "No — hashing is one-way by design",
            "Only SHA-256",
            "Only short inputs",
          ],
          answer: 1,
          explain: "Hashes are one-way; you can't decrypt a hash.",
        },
        {
          q: "What should you do about writing your own crypto algorithm?",
          options: [
            "Do it for performance",
            "Never — use vetted libraries and standard algorithms",
            "Only for hashing",
            "Only in C",
          ],
          answer: 1,
          explain: "Rolling your own crypto is a classic, dangerous mistake.",
        },
      ],
    },
    {
      id: "cr2-password-storage",
      title: "Password Storage Done Right",
      minutes: 45,
      xp: 150,
      objective: "Store passwords so that a database breach doesn't hand over everyone's password.",
      why:
        "Password storage is where developers most often get crypto wrong, and the consequences are severe. As a builder, this is the single most important crypto habit you'll apply.",
      concepts: [
        {
          title: "Never plaintext, never plain hashes",
          body:
            "Storing passwords in plaintext is catastrophic. Plain SHA-256 is almost as bad — fast hashes fall to wordlists and rainbow tables quickly.",
        },
        {
          title: "Salt + slow hashing",
          body:
            "A unique random salt per password defeats rainbow tables. A deliberately slow algorithm (bcrypt, scrypt, Argon2) makes brute-forcing each password expensive.",
        },
        {
          title: "Argon2 / bcrypt",
          body:
            "These are designed for passwords: tunable cost, built-in salting. Argon2 is the modern recommendation; bcrypt remains solid and widely available.",
        },
      ],
      steps: [
        "See how fast a plain hash is computed (and therefore cracked).",
        "Hash a password with bcrypt and observe the embedded salt and cost.",
        "In your own app, confirm you use bcrypt/Argon2, never a bare hash.",
        "Understand why login should take a noticeable fraction of a second.",
      ],
      commands: [
        { cmd: "htpasswd -bnBC 12 '' 'password' | tr -d ':\\n'", desc: "Produce a bcrypt hash (note the salt + cost prefix)" },
        { cmd: "# Node (your app): use bcrypt or argon2", desc: "await bcrypt.hash(password, 12)" },
        { cmd: "# Verify:", desc: "await bcrypt.compare(input, storedHash)" },
      ],
      tools: ["john", "hashcat"],
      defense: [
        "Hash passwords with Argon2 or bcrypt, with a per-password salt and a sensible cost factor.",
        "Never store plaintext or fast/unsalted hashes.",
        "Add MFA so a cracked password alone isn't enough.",
      ],
      practice: [
        { title: "OWASP — Password Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html" },
      ],
      quiz: [
        {
          q: "Why is a per-password salt important?",
          options: [
            "It speeds up login",
            "It defeats rainbow tables and makes identical passwords hash differently",
            "It encrypts the password",
            "It shortens the hash",
          ],
          answer: 1,
          explain: "Unique salts stop precomputed tables and reuse detection.",
        },
        {
          q: "Why use a deliberately slow hash for passwords?",
          options: [
            "To annoy users",
            "To make brute-forcing each password expensive",
            "To save storage",
            "To support more users",
          ],
          answer: 1,
          explain: "Slow hashing raises the cost of guessing each password.",
        },
        {
          q: "Which is a password-appropriate algorithm?",
          options: ["Plain SHA-256", "MD5", "Argon2 or bcrypt", "Base64"],
          answer: 2,
          explain: "Argon2/bcrypt are designed for password storage.",
        },
      ],
    },
    {
      id: "cr3-tls-pki",
      title: "TLS, Certificates & PKI",
      minutes: 60,
      xp: 150,
      objective: "Understand how TLS establishes an encrypted, authenticated channel.",
      why:
        "TLS is what makes HTTPS trustworthy, and you configure it on every app you ship. Understanding certificates and the trust chain lets you deploy it correctly and debug it when it breaks.",
      concepts: [
        {
          title: "What TLS provides",
          body:
            "Confidentiality (encryption), integrity (tamper detection) and authentication (you're talking to the real server). All three matter.",
        },
        {
          title: "The certificate chain",
          body:
            "A server presents a certificate signed by a Certificate Authority your system trusts. The chain of signatures up to a trusted root is what establishes authenticity.",
        },
        {
          title: "The handshake",
          body:
            "Client and server agree on parameters and derive session keys. Modern TLS 1.3 is faster and drops legacy weak options.",
        },
      ],
      steps: [
        "Inspect the certificate a site you own presents.",
        "Follow its chain up to a trusted root.",
        "Check the TLS version and cipher in use.",
        "Confirm your own deployment uses TLS 1.2+/1.3 and valid certs.",
      ],
      commands: [
        { cmd: "openssl s_client -connect example.com:443 -servername example.com </dev/null", desc: "View the presented certificate and chain" },
        { cmd: "echo | openssl s_client -connect example.com:443 2>/dev/null | openssl x509 -noout -dates", desc: "Check certificate validity dates" },
        { cmd: "nmap --script ssl-enum-ciphers -p 443 example.com", desc: "Enumerate supported TLS versions/ciphers (your host)" },
      ],
      tools: ["openssl", "nmap"],
      defense: [
        "Use TLS 1.2 or 1.3 only; disable legacy protocols and weak ciphers.",
        "Automate certificate renewal (e.g. ACME/Let's Encrypt) so certs never expire unexpectedly.",
        "Enable HSTS so clients always use HTTPS.",
      ],
      practice: [
        { title: "SSL Labs Server Test", url: "https://www.ssllabs.com/ssltest/" },
      ],
      quiz: [
        {
          q: "What three things does TLS provide?",
          options: [
            "Speed, caching, compression",
            "Confidentiality, integrity, authentication",
            "DNS, routing, NAT",
            "Backup, logging, metrics",
          ],
          answer: 1,
          explain: "TLS gives encryption, tamper-detection and server authentication.",
        },
        {
          q: "What establishes that a certificate is trustworthy?",
          options: [
            "Its file size",
            "A chain of signatures up to a trusted root CA",
            "Its color",
            "The domain length",
          ],
          answer: 1,
          explain: "Trust flows from a root CA down the signing chain.",
        },
        {
          q: "Which TLS versions should you allow today?",
          options: ["SSLv3 only", "TLS 1.0 and 1.1", "TLS 1.2 and 1.3", "Any version"],
          answer: 2,
          explain: "Only TLS 1.2 and 1.3 are considered secure.",
        },
      ],
    },
    {
      id: "cr4-common-mistakes",
      title: "Common Cryptographic Mistakes",
      minutes: 45,
      xp: 150,
      objective: "Recognise the implementation errors that break otherwise-sound cryptography.",
      why:
        "Attacks rarely break the algorithm; they break how it's used. Knowing the recurring mistakes lets you review code and avoid them in your own apps.",
      concepts: [
        {
          title: "Weak randomness",
          body:
            "Keys, tokens and IVs must come from a cryptographically secure random source. Math.random() and predictable seeds have broken real systems.",
        },
        {
          title: "ECB mode & IV reuse",
          body:
            "The ECB block mode leaks patterns; reusing an IV/nonce can destroy confidentiality. Use authenticated modes (AES-GCM) with unique nonces.",
        },
        {
          title: "Hardcoded keys & missing integrity",
          body:
            "Keys committed to code, or encryption without authentication (no MAC), are classic failures. Encrypt-then-authenticate, and keep keys in a secrets manager.",
        },
      ],
      steps: [
        "Audit your code for insecure randomness (Math.random for tokens).",
        "Confirm any encryption uses an authenticated mode like AES-GCM.",
        "Check that keys come from a secrets manager, not source code.",
        "Make sure tokens are generated with a CSPRNG.",
      ],
      commands: [
        { cmd: "# Insecure (JS):", desc: "Math.random().toString(36)  // predictable — never for tokens" },
        { cmd: "# Secure (Node):", desc: "crypto.randomBytes(32).toString('hex')" },
        { cmd: "openssl rand -hex 32", desc: "Generate a cryptographically secure random value" },
      ],
      tools: ["openssl"],
      defense: [
        "Use a CSPRNG for all keys, tokens, IVs and nonces.",
        "Prefer authenticated encryption (AES-GCM); never reuse a nonce with the same key.",
        "Keep keys in a secrets manager and rotate them; never hardcode.",
      ],
      practice: [
        { title: "OWASP — Cryptographic Failures", url: "https://owasp.org/Top10/A02_2021-Cryptographic_Failures/" },
      ],
      quiz: [
        {
          q: "Why is Math.random() unsafe for security tokens?",
          options: [
            "It's slow",
            "It's not cryptographically secure and can be predicted",
            "It returns strings",
            "It needs a seed file",
          ],
          answer: 1,
          explain: "It's not a CSPRNG; its output can be predicted.",
        },
        {
          q: "What's wrong with ECB mode?",
          options: [
            "It's too slow",
            "It leaks patterns in the plaintext",
            "It needs two keys",
            "It can't encrypt text",
          ],
          answer: 1,
          explain: "ECB reveals structure; identical blocks encrypt identically.",
        },
        {
          q: "Where should encryption keys live?",
          options: [
            "In source code",
            "In a secrets manager, rotated regularly",
            "In the database as plaintext",
            "In the URL",
          ],
          answer: 1,
          explain: "Keys belong in a managed secret store, never in code.",
        },
      ],
    },
  ],
};
