import type { Phase } from "../types";

export const phase1: Phase = {
  id: "web-app",
  number: 2,
  title: "Web Application Security",
  tagline: "Find and fix the OWASP Top 10 — your fastest path, thanks to your React background",
  icon: "❖",
  accent: "#a78bfa",
  weeks: "8 weeks",
  summary:
    "This is where your frontend experience pays off. You already understand requests, state, auth and APIs — now you'll learn where developers trust the client too much, and how to fix every bug in your own Next.js code.",
  outcomes: [
    "Test for and explain the OWASP Top 10 on authorized lab apps",
    "Use Burp Suite to intercept and modify requests",
    "Find injection, broken access control and XSS in a safe lab",
    "Write secure Next.js code that closes each class of bug",
  ],
  lessons: [
    {
      id: "w1-recon-mapping",
      title: "Mapping a Web App",
      minutes: 60,
      xp: 100,
      objective: "Discover an app's pages, endpoints and technologies before testing.",
      why:
        "You can't test what you can't see. Mapping reveals hidden endpoints, admin panels and API routes — the real attack surface behind a polished UI.",
      concepts: [
        {
          title: "Content discovery",
          body:
            "Apps have pages and endpoints with no links pointing to them: /admin, /api/internal, backup files. Wordlist-based tools request thousands of common paths to find them.",
        },
        {
          title: "Fingerprinting the stack",
          body:
            "Response headers, cookies and error pages reveal the framework, server and versions. Knowing it's Next.js or Express tells you what bugs to look for.",
        },
        {
          title: "Reading client-side JavaScript",
          body:
            "As a React dev, you know bundles hold API routes, feature flags and sometimes secrets. Attackers read the JS to map the backend — exactly how you'll find Juice Shop's score board.",
        },
      ],
      steps: [
        "Start OWASP Juice Shop locally (see commands) and browse it normally first.",
        "Open DevTools and read the main JS bundle for route names and API paths.",
        "Run a content-discovery scan against your local lab to find hidden paths.",
        "Fingerprint the response headers.",
      ],
      commands: [
        { cmd: "sudo apt install -y docker.io", desc: "Install Docker to run practice targets" },
        { cmd: "sudo systemctl enable --now docker", desc: "Start the Docker service" },
        { cmd: "sudo docker run -d --name juice-shop -p 3000:3000 bkimminich/juice-shop", desc: "Run OWASP Juice Shop at http://localhost:3000" },
        { cmd: "ffuf -w /usr/share/wordlists/dirb/common.txt -u http://localhost:3000/FUZZ", desc: "Brute-force hidden paths on your local lab" },
        { cmd: "curl -I http://localhost:3000", desc: "Read response headers to fingerprint the stack" },
      ],
      tools: ["burp", "ffuf", "curl"],
      defense: [
        "Don't rely on 'hidden' URLs for security — assume every endpoint will be found.",
        "Remove backup files and debug endpoints before production.",
        "Keep secrets out of client-side bundles; use server-only environment variables.",
      ],
      practice: [
        { title: "OWASP Juice Shop (runs locally)", url: "https://owasp.org/www-project-juice-shop/" },
        { title: "PortSwigger — Information disclosure", url: "https://portswigger.net/web-security/information-disclosure" },
      ],
      quiz: [
        {
          q: "Why read an app's JavaScript bundle during testing?",
          options: [
            "To improve performance",
            "It can reveal API routes and hidden features",
            "To change the UI",
            "It's required by Burp",
          ],
          answer: 1,
          explain: "Bundles often expose backend routes, flags and occasionally secrets.",
        },
        {
          q: "What does a content-discovery tool like ffuf do?",
          options: [
            "Scans ports",
            "Requests many common paths to find hidden ones",
            "Cracks passwords",
            "Decompiles apps",
          ],
          answer: 1,
          explain: "It fuzzes the URL with a wordlist to discover unlinked endpoints.",
        },
        {
          q: "Where should API secrets live in a Next.js app?",
          options: [
            "In the client bundle",
            "In a public env var (NEXT_PUBLIC_)",
            "In server-only environment variables",
            "In localStorage",
          ],
          answer: 2,
          explain: "Anything shipped to the client is readable. Secrets stay server-side only.",
        },
      ],
    },
    {
      id: "w2-burp",
      title: "Burp Suite: Intercept & Modify",
      minutes: 60,
      xp: 100,
      objective: "Use Burp as a proxy to pause, read and change requests between browser and server.",
      why:
        "Burp sits between your browser and the app, letting you change any request after the frontend has sent it. It's the single most important web testing tool and makes the 'never trust the client' idea concrete.",
      concepts: [
        {
          title: "Proxy & intercept",
          body:
            "Burp's proxy catches each request so you can edit it before it reaches the server — changing prices, IDs, roles or any field the frontend thought was fixed.",
        },
        {
          title: "Repeater",
          body:
            "Send a request to Repeater to tweak and resend it over and over. This is where you test payloads by hand.",
        },
        {
          title: "Intruder",
          body:
            "Automates sending many variations of a request — useful for testing lists of inputs against a parameter on your lab.",
        },
      ],
      steps: [
        "Launch Burp (Community edition ships with Kali).",
        "Configure Firefox to use Burp's proxy, or use Burp's built-in browser.",
        "Browse your local lab and watch requests appear in the proxy history.",
        "Send a request to Repeater and change a field, then resend.",
      ],
      commands: [
        { cmd: "burpsuite &", desc: "Launch Burp Suite" },
        { cmd: "sudo docker start juice-shop", desc: "Restart your practice target if it's stopped" },
      ],
      tools: ["burp"],
      defense: [
        "Because clients can modify any request, enforce all validation and authorization server-side.",
        "Never send security decisions (like price or role) from the client and trust them back.",
      ],
      practice: [
        { title: "PortSwigger — Getting started with Burp", url: "https://portswigger.net/burp/documentation/desktop/getting-started" },
      ],
      quiz: [
        {
          q: "What does Burp's proxy let you do?",
          options: [
            "Speed up the app",
            "Edit requests after the browser sends them",
            "Decompile JavaScript",
            "Scan ports",
          ],
          answer: 1,
          explain: "The proxy intercepts requests so you can modify them in transit.",
        },
        {
          q: "Which Burp tool is best for hand-tweaking and resending one request?",
          options: ["Intruder", "Repeater", "Proxy", "Decoder"],
          answer: 1,
          explain: "Repeater is built for manually editing and resending a single request.",
        },
        {
          q: "What's the lesson Burp teaches about the client?",
          options: [
            "Clients are fast",
            "Clients can change any request, so trust the server only",
            "Clients validate correctly",
            "Clients encrypt everything",
          ],
          answer: 1,
          explain: "If the client can change it, the server must re-check it.",
        },
      ],
    },
    {
      id: "w3-injection",
      title: "Injection Flaws (SQLi)",
      minutes: 75,
      xp: 150,
      objective: "Understand how untrusted input reaches a query, and how parameterization stops it.",
      why:
        "Injection happens when user input is mixed into a command or query as code instead of data. It's one of the oldest and most damaging bug classes — and as a developer, the fix is squarely in your hands.",
      concepts: [
        {
          title: "Code vs data confusion",
          body:
            "When input is concatenated straight into an SQL string, a crafted value can change the query's meaning. The database can't tell your intent from the attacker's.",
        },
        {
          title: "How testers detect it",
          body:
            "On authorized labs, testers submit inputs that would break or change a query and watch for errors or changed behavior — a signal the input is being treated as code.",
        },
        {
          title: "The fix: parameterized queries",
          body:
            "Prepared statements send the query and the data separately, so input can never become code. This is the single most important secure-coding habit for backends.",
        },
      ],
      steps: [
        "On Juice Shop, explore the login form as your authorized target.",
        "Use Burp Repeater to observe how the login request is structured.",
        "Read PortSwigger's SQL injection labs to see the detection methodology safely.",
        "Then switch hats: write a vulnerable query in Node, and rewrite it with parameters.",
      ],
      commands: [
        { cmd: "sudo docker start juice-shop", desc: "Start your authorized practice target" },
        { cmd: "# In your own Node code — VULNERABLE (never do this):", desc: "db.query(`SELECT * FROM users WHERE email='${input}'`)" },
        { cmd: "# SECURE — parameterized:", desc: "db.query('SELECT * FROM users WHERE email = ?', [input])" },
      ],
      tools: ["burp", "sqlmap"],
      defense: [
        "Always use parameterized queries or an ORM; never concatenate input into SQL.",
        "Apply least-privilege to the database account the app uses.",
        "Validate input types and lengths as defense in depth.",
      ],
      practice: [
        { title: "PortSwigger — SQL injection labs", url: "https://portswigger.net/web-security/sql-injection" },
      ],
      quiz: [
        {
          q: "What is the root cause of injection?",
          options: [
            "Slow databases",
            "Input being treated as code instead of data",
            "Weak passwords",
            "Missing HTTPS",
          ],
          answer: 1,
          explain: "Injection happens when untrusted input is interpreted as part of a command or query.",
        },
        {
          q: "What's the primary fix for SQL injection?",
          options: [
            "Hiding error messages",
            "Parameterized queries / prepared statements",
            "A faster server",
            "Client-side validation",
          ],
          answer: 1,
          explain: "Parameterization keeps data and query structure separate, so input can't become code.",
        },
        {
          q: "Why limit the database account's privileges?",
          options: [
            "To speed up queries",
            "To reduce the damage if injection does occur",
            "To save storage",
            "It's required by SQL",
          ],
          answer: 1,
          explain: "Least privilege limits what an attacker can reach even if a bug slips through.",
        },
      ],
    },
    {
      id: "w4-access-control",
      title: "Broken Access Control & IDOR",
      minutes: 60,
      xp: 150,
      objective: "Understand why missing authorization checks are the most common web bug today.",
      why:
        "Broken access control tops the OWASP list. It's simple: the app checks who you are but not whether you're allowed to do a specific thing. As a developer, this is a mindset you build into every route.",
      concepts: [
        {
          title: "Authentication vs authorization",
          body:
            "Authentication is 'who are you'. Authorization is 'are you allowed to do this'. Many apps do the first and forget the second on each action.",
        },
        {
          title: "IDOR",
          body:
            "Insecure Direct Object Reference: if /orders/1001 shows your order, does changing it to 1002 show someone else's? If the server doesn't check ownership, yes.",
        },
        {
          title: "Forced browsing & role checks",
          body:
            "Hiding an admin button in the UI isn't a control — the endpoint must verify the user's role on the server for every request.",
        },
      ],
      steps: [
        "On your lab, note how object IDs appear in URLs and API calls.",
        "In Burp, observe how changing an ID in a request affects the response on the authorized target.",
        "Switch hats: in your Next.js app, add an ownership check to an API route handler.",
        "Add a server-side role check to a protected route.",
      ],
      commands: [
        { cmd: "# VULNERABLE route handler:", desc: "return db.order.findUnique({ where: { id } })" },
        { cmd: "# SECURE — check ownership:", desc: "where: { id, userId: session.user.id }" },
      ],
      tools: ["burp"],
      defense: [
        "Check authorization on the server for every request, scoped to the logged-in user.",
        "Deny by default; grant access explicitly.",
        "Never rely on hidden UI elements or client-side role checks.",
      ],
      practice: [
        { title: "PortSwigger — Access control labs", url: "https://portswigger.net/web-security/access-control" },
      ],
      quiz: [
        {
          q: "What's the difference between authentication and authorization?",
          options: [
            "They're the same",
            "Authentication is 'who are you', authorization is 'are you allowed'",
            "Authorization comes first",
            "Authentication is only for admins",
          ],
          answer: 1,
          explain: "Auth-n identifies you; auth-z decides what you may do.",
        },
        {
          q: "What is IDOR?",
          options: [
            "A password attack",
            "Accessing others' objects by changing an ID the server doesn't check",
            "A type of XSS",
            "A DNS flaw",
          ],
          answer: 1,
          explain: "Insecure Direct Object Reference: the server returns an object without verifying ownership.",
        },
        {
          q: "Is hiding the admin button in the UI an access control?",
          options: ["Yes", "Only in React", "No — the server must enforce it", "Yes, with HTTPS"],
          answer: 2,
          explain: "The endpoint itself must verify the role; UI hiding is bypassable.",
        },
      ],
    },
    {
      id: "w5-xss",
      title: "Cross-Site Scripting (XSS)",
      minutes: 60,
      xp: 150,
      objective: "Understand how untrusted input becomes executable in a victim's browser, and how frameworks prevent it.",
      why:
        "XSS lets an attacker run script in another user's browser — stealing sessions or acting as them. You'll recognise it instantly because it's about how React does (and doesn't) escape output.",
      concepts: [
        {
          title: "The three types",
          body:
            "Reflected (payload in the request echoed back), Stored (saved and served to others), and DOM-based (client-side JS writes untrusted data into the page).",
        },
        {
          title: "Why React usually protects you",
          body:
            "React escapes values in JSX by default. The danger is dangerouslySetInnerHTML, injecting into href/src, or building DOM manually — exactly where XSS creeps back in.",
        },
        {
          title: "Impact",
          body:
            "Running in the victim's session, script can read non-HttpOnly cookies, make authenticated requests, or rewrite the page. That's why cookie flags and CSP matter.",
        },
      ],
      steps: [
        "On your lab, find an input that reflects back into the page.",
        "Read PortSwigger's XSS labs to learn safe detection methodology.",
        "Switch hats: audit your React code for dangerouslySetInnerHTML and unsanitized href/src.",
        "Add a Content-Security-Policy header to your Next.js app.",
      ],
      commands: [
        { cmd: "# RISKY in React:", desc: "<div dangerouslySetInnerHTML={{ __html: userInput }} />" },
        { cmd: "# SAFER: render as text, or sanitize with DOMPurify first", desc: "DOMPurify.sanitize(userInput)" },
        { cmd: "# Next.js: set a CSP header in next.config or middleware", desc: "Content-Security-Policy: default-src 'self'" },
      ],
      tools: ["burp"],
      defense: [
        "Let your framework escape output; avoid dangerouslySetInnerHTML, and sanitize with DOMPurify when you must use it.",
        "Set a strict Content-Security-Policy.",
        "Mark session cookies HttpOnly so script can't read them.",
      ],
      practice: [
        { title: "PortSwigger — XSS labs", url: "https://portswigger.net/web-security/cross-site-scripting" },
      ],
      quiz: [
        {
          q: "What does XSS let an attacker do?",
          options: [
            "Read database files",
            "Run script in another user's browser",
            "Open ports",
            "Crack passwords",
          ],
          answer: 1,
          explain: "XSS executes attacker script in a victim's browser session.",
        },
        {
          q: "Where does XSS most often sneak back into React apps?",
          options: [
            "useState",
            "dangerouslySetInnerHTML and unsanitized href/src",
            "CSS modules",
            "Server components",
          ],
          answer: 1,
          explain: "React escapes JSX by default; manual HTML injection reopens the hole.",
        },
        {
          q: "Which header most directly limits XSS impact?",
          options: ["Cache-Control", "Content-Security-Policy", "Accept", "ETag"],
          answer: 1,
          explain: "A strict CSP restricts what scripts can run, blunting XSS.",
        },
      ],
    },
    {
      id: "w6-auth-session",
      title: "Authentication & Session Flaws",
      minutes: 60,
      xp: 150,
      objective: "Spot weak authentication, session and JWT handling — and build it correctly.",
      why:
        "If login or session handling is weak, every other control fails. Modern apps lean on JWTs and OAuth, which have their own sharp edges you should know as a builder.",
      concepts: [
        {
          title: "Weak authentication",
          body:
            "Username enumeration, no rate limiting, weak password rules and guessable resets all let attackers in without any exotic exploit.",
        },
        {
          title: "Session management",
          body:
            "Session tokens must be random, expire, rotate on login, and be invalidated on logout. Cookies carrying them need HttpOnly, Secure and SameSite.",
        },
        {
          title: "JWT pitfalls",
          body:
            "JSON Web Tokens are signed, not encrypted. Classic mistakes: accepting 'alg: none', weak signing secrets, or trusting claims without verifying the signature server-side.",
        },
      ],
      steps: [
        "Read how username enumeration and missing rate limits are tested on labs.",
        "Decode a JWT (it's just base64) to see its header and claims.",
        "Switch hats: add rate limiting to your login route.",
        "Review how your app signs and verifies JWTs — strong secret, verified signature, sensible expiry.",
      ],
      commands: [
        { cmd: "echo 'eyJhbGciOi...' | cut -d. -f2 | base64 -d 2>/dev/null", desc: "Decode a JWT payload (base64) to read its claims" },
        { cmd: "# Secure session cookie flags:", desc: "Set-Cookie: session=...; HttpOnly; Secure; SameSite=Lax" },
      ],
      tools: ["burp", "hydra"],
      defense: [
        "Rate-limit and lock out repeated failed logins; avoid messages that confirm a username exists.",
        "Use strong, random, expiring session tokens; rotate on login, destroy on logout.",
        "Sign JWTs with a strong secret, verify the signature, reject 'none', set short expiry.",
      ],
      practice: [
        { title: "PortSwigger — Authentication labs", url: "https://portswigger.net/web-security/authentication" },
        { title: "PortSwigger — JWT attacks", url: "https://portswigger.net/web-security/jwt" },
      ],
      quiz: [
        {
          q: "A JWT is signed but not encrypted. What does that mean?",
          options: [
            "Nobody can read it",
            "Anyone can read its claims, but can't forge it without the secret",
            "It's useless",
            "It must be stored encrypted",
          ],
          answer: 1,
          explain: "Signing proves integrity/authenticity; the payload is readable base64.",
        },
        {
          q: "Which is a session-management best practice?",
          options: [
            "Reuse the same token forever",
            "Rotate tokens on login and destroy on logout",
            "Store tokens in the URL",
            "Use sequential token IDs",
          ],
          answer: 1,
          explain: "Rotating and invalidating tokens limits hijacking windows.",
        },
        {
          q: "Why rate-limit login attempts?",
          options: [
            "To save bandwidth",
            "To slow down password guessing",
            "To improve UX",
            "To cache responses",
          ],
          answer: 1,
          explain: "Rate limiting blunts brute-force and credential-stuffing attacks.",
        },
      ],
    },
    {
      id: "w7-ssrf-misc",
      title: "SSRF, CSRF & Insecure Design",
      minutes: 60,
      xp: 150,
      objective: "Round out the OWASP Top 10 with server-side request forgery, CSRF and design-level flaws.",
      why:
        "The last common web bugs are about trust: trusting a URL the user supplied, trusting that a request came from your own page, or trusting a flawed workflow. These matter especially in API-heavy Next.js apps.",
      concepts: [
        {
          title: "SSRF",
          body:
            "If your server fetches a URL the user controls, an attacker can point it at internal services or cloud metadata endpoints the user could never reach directly.",
        },
        {
          title: "CSRF",
          body:
            "A victim's browser is tricked into sending an authenticated request to your app from another site. SameSite cookies and anti-CSRF tokens stop it.",
        },
        {
          title: "Insecure design",
          body:
            "Some flaws are in the workflow itself — a checkout that trusts a client-sent price, a coupon with no server limit. No single line fixes these; the design must assume hostile input.",
        },
      ],
      steps: [
        "Read how SSRF is identified against authorized labs.",
        "Review whether any of your API routes fetch user-supplied URLs.",
        "Add anti-CSRF protection (SameSite cookies and/or tokens) to state-changing routes.",
        "Threat-model one feature in your app: list what it must never trust from the client.",
      ],
      commands: [
        { cmd: "# SSRF-risky pattern — validate/allowlist the host:", desc: "fetch(userProvidedUrl)" },
        { cmd: "# CSRF defense: SameSite cookies", desc: "Set-Cookie: session=...; SameSite=Lax; Secure; HttpOnly" },
      ],
      tools: ["burp"],
      defense: [
        "For SSRF: allowlist destinations, block internal IP ranges, don't follow redirects blindly.",
        "For CSRF: SameSite cookies and anti-CSRF tokens on state-changing requests.",
        "For insecure design: re-validate prices, quantities and permissions on the server.",
      ],
      practice: [
        { title: "PortSwigger — SSRF labs", url: "https://portswigger.net/web-security/ssrf" },
        { title: "PortSwigger — CSRF labs", url: "https://portswigger.net/web-security/csrf" },
      ],
      quiz: [
        {
          q: "What is SSRF?",
          options: [
            "Making the server fetch a URL an attacker controls",
            "A password attack",
            "A browser bug",
            "A DNS flaw",
          ],
          answer: 0,
          explain: "Server-Side Request Forgery abuses a server's ability to make requests on the attacker's behalf.",
        },
        {
          q: "Which cookie setting helps prevent CSRF?",
          options: ["Path", "SameSite", "Max-Age", "Domain"],
          answer: 1,
          explain: "SameSite stops the cookie being sent on cross-site requests.",
        },
        {
          q: "How do you fix a checkout that trusts a client-sent price?",
          options: [
            "Minify the JS",
            "Recalculate the price on the server",
            "Hide the price field",
            "Use HTTPS",
          ],
          answer: 1,
          explain: "Never trust client-sent values for security- or money-relevant decisions.",
        },
      ],
    },
    {
      id: "w8-file-upload",
      title: "File Upload & Path Traversal",
      minutes: 60,
      xp: 150,
      objective: "Understand how file handling and path construction go wrong, and how to do them safely.",
      why:
        "Apps that accept uploads or build file paths from user input are a rich source of bugs — from serving malicious files to reading files far outside the intended directory. As a builder, safe file handling is a concrete skill.",
      concepts: [
        {
          title: "Unrestricted upload",
          body:
            "If an app lets a user upload an executable script and then serves it back, the attacker can run code on the server. Checking only the client-sent file extension or MIME type is not enough.",
        },
        {
          title: "Path traversal",
          body:
            "When a filename from the user is joined to a path, input like ../../etc/passwd can escape the intended folder and read arbitrary files. The fix is to never trust the path.",
        },
        {
          title: "Safe handling",
          body:
            "Validate type by content, generate your own filenames, store uploads outside the web root, and resolve+confirm paths stay within an allowed base directory.",
        },
      ],
      steps: [
        "On an authorized lab, note how an upload form validates files.",
        "Understand how a path parameter could be manipulated to escape its folder.",
        "In your own app, generate server-side filenames and store uploads outside the web root.",
        "Add a check that any resolved path stays within the intended base directory.",
      ],
      commands: [
        { cmd: "# Risky (Node): path from user input", desc: "fs.readFile(path.join(base, req.query.file))" },
        { cmd: "# Safer: resolve then verify it stays under base", desc: "const p = path.resolve(base, name); if(!p.startsWith(base)) reject()" },
        { cmd: "file uploaded_thing", desc: "Check a file's real type by content, not its name" },
      ],
      tools: ["burp"],
      defense: [
        "Validate file type by content; generate your own filenames; cap size.",
        "Store uploads outside the web root and serve them through a controlled handler.",
        "Resolve any user-influenced path and confirm it stays within an allowlisted base directory.",
      ],
      practice: [
        { title: "PortSwigger — File upload vulnerabilities", url: "https://portswigger.net/web-security/file-upload" },
        { title: "PortSwigger — Path traversal", url: "https://portswigger.net/web-security/file-path-traversal" },
      ],
      quiz: [
        {
          q: "Why isn't checking the client-sent MIME type enough for uploads?",
          options: [
            "It's slow",
            "The client controls it and can lie",
            "MIME types don't exist",
            "It needs HTTPS",
          ],
          answer: 1,
          explain: "Anything the client sends can be forged; validate by content server-side.",
        },
        {
          q: "What does `../../etc/passwd` in a filename attempt?",
          options: [
            "A faster read",
            "Path traversal out of the intended directory",
            "An SQL injection",
            "A redirect",
          ],
          answer: 1,
          explain: "The ../ sequences try to escape the intended folder.",
        },
        {
          q: "Where should uploaded files be stored?",
          options: [
            "In the web root",
            "Outside the web root, served via a controlled handler",
            "In the database as code",
            "In the URL",
          ],
          answer: 1,
          explain: "Keeping uploads out of the web root prevents direct execution/serving.",
        },
      ],
    },
    {
      id: "w9-command-injection-xxe",
      title: "Command Injection & XXE",
      minutes: 60,
      xp: 150,
      objective: "Understand two more injection classes: OS command injection and XML external entities.",
      why:
        "Any time your app passes input to a shell or parses XML, there's a chance for injection. Both are high-impact and both have clean, well-known fixes you can apply directly.",
      concepts: [
        {
          title: "OS command injection",
          body:
            "If user input is concatenated into a shell command, an attacker can chain their own commands. The fix is to avoid the shell entirely — pass arguments to the program directly.",
        },
        {
          title: "XXE (XML External Entities)",
          body:
            "XML parsers can be told to fetch external resources. A malicious XML document can read local files or trigger SSRF. The fix is to disable external entity processing.",
        },
        {
          title: "The common thread",
          body:
            "Both are 'input becomes instructions' bugs, like SQL injection. The durable fix is always the same: keep data and instructions separate, and disable dangerous features you don't need.",
        },
      ],
      steps: [
        "On an authorized lab, see how command injection is detected safely.",
        "Audit your own code for anywhere input reaches a shell.",
        "Replace shell calls with direct argument-passing APIs.",
        "If you parse XML, disable external entities in the parser config.",
      ],
      commands: [
        { cmd: "# Risky (Node):", desc: "exec(`ping ${host}`)  // host can inject ; rm -rf" },
        { cmd: "# Safer:", desc: "execFile('ping', ['-c', '1', host])  // no shell, args passed directly" },
        { cmd: "# XXE fix: disable external entities in your XML parser", desc: "noent:false, resolveExternals:false (library-dependent)" },
      ],
      tools: ["burp"],
      defense: [
        "Avoid invoking a shell; pass arguments directly to the program (execFile, parameter arrays).",
        "Disable XML external entity resolution in parsers.",
        "Validate and allowlist input; never build commands by string concatenation.",
      ],
      practice: [
        { title: "PortSwigger — OS command injection", url: "https://portswigger.net/web-security/os-command-injection" },
        { title: "PortSwigger — XXE injection", url: "https://portswigger.net/web-security/xxe" },
      ],
      quiz: [
        {
          q: "What's the durable fix for OS command injection?",
          options: [
            "Escaping quotes",
            "Avoid the shell; pass arguments directly to the program",
            "Hiding errors",
            "Using sudo",
          ],
          answer: 1,
          explain: "Not invoking a shell removes the injection path entirely.",
        },
        {
          q: "What can an XXE attack do?",
          options: [
            "Crack passwords",
            "Read local files or trigger SSRF via XML entities",
            "Scan ports",
            "Change DNS",
          ],
          answer: 1,
          explain: "External entities can fetch files or internal URLs.",
        },
        {
          q: "What's the common thread between SQLi, command injection and XXE?",
          options: [
            "They need HTTPS",
            "Input is treated as instructions instead of data",
            "They're browser bugs",
            "They affect only old apps",
          ],
          answer: 1,
          explain: "All are 'data becomes instructions' injection flaws.",
        },
      ],
    },
    {
      id: "w10-api-graphql",
      title: "API & GraphQL Security",
      minutes: 60,
      xp: 150,
      objective: "Secure the REST and GraphQL APIs behind modern apps.",
      why:
        "Your Next.js apps are mostly APIs. API-specific risks — broken object-level authorization, excessive data exposure, and GraphQL's unique quirks — are now the dominant web attack surface.",
      concepts: [
        {
          title: "Broken object-level authorization",
          body:
            "The API version of IDOR, and the #1 API risk: an endpoint returns or modifies an object without checking the caller owns it. Every object access must be authorized.",
        },
        {
          title: "Excessive data exposure",
          body:
            "APIs often return full objects and rely on the client to hide fields. Attackers read the raw response. Return only what's needed, shaped on the server.",
        },
        {
          title: "GraphQL specifics",
          body:
            "Introspection can reveal the whole schema; nested queries can cause denial of service; a single endpoint needs per-field authorization. Disable introspection in production and add depth/complexity limits.",
        },
      ],
      steps: [
        "Review one of your API routes for an object-level authorization check.",
        "Check whether responses return more fields than the client needs.",
        "If you use GraphQL, confirm introspection is off in production.",
        "Add query depth/complexity limits to any GraphQL endpoint.",
      ],
      commands: [
        { cmd: "# BOLA-safe handler: scope every query to the caller", desc: "where: { id, ownerId: session.user.id }" },
        { cmd: "# Shape responses on the server", desc: "select only the fields the client needs" },
        { cmd: "# GraphQL: disable introspection in prod", desc: "introspection: process.env.NODE_ENV !== 'production'" },
      ],
      tools: ["burp"],
      defense: [
        "Authorize every object access against the caller — the top API risk.",
        "Return minimal, server-shaped responses; don't rely on the client to hide fields.",
        "For GraphQL: disable introspection in prod, add depth/complexity limits, authorize per field.",
      ],
      practice: [
        { title: "OWASP API Security Top 10", url: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/" },
      ],
      quiz: [
        {
          q: "What's the #1 API security risk?",
          options: [
            "Slow responses",
            "Broken object-level authorization (unchecked object access)",
            "Large payloads",
            "Missing caching",
          ],
          answer: 1,
          explain: "BOLA — returning/modifying objects without checking ownership — tops the API list.",
        },
        {
          q: "Why is 'the client hides the field' not real protection?",
          options: [
            "Clients are slow",
            "Attackers read the raw API response directly",
            "Fields can't be hidden",
            "It breaks caching",
          ],
          answer: 1,
          explain: "The raw response is visible; shape data on the server.",
        },
        {
          q: "What should you do with GraphQL introspection in production?",
          options: [
            "Leave it on",
            "Disable it so the schema isn't fully exposed",
            "Cache it",
            "Log it",
          ],
          answer: 1,
          explain: "Disabling introspection in prod hides the full schema from attackers.",
        },
      ],
    },
    {
      id: "w11-deserialization",
      title: "Insecure Deserialization",
      minutes: 60,
      xp: 150,
      objective: "Understand how turning attacker-controlled data back into objects can lead to code execution.",
      why:
        "Apps serialize objects to store or transmit them, then deserialize them back. If the data is attacker-controlled and the deserializer is unsafe, it can be abused to tamper with logic or even run code — a high-impact bug that's easy to introduce.",
      concepts: [
        {
          title: "Serialization vs deserialization",
          body:
            "Serialization turns an object into a storable/transmittable format (JSON, a language-native binary blob, etc.); deserialization rebuilds the object. The danger is rebuilding objects from data an attacker controls.",
        },
        {
          title: "Why it's dangerous",
          body:
            "Native deserializers (Java, Python pickle, PHP, .NET) can instantiate arbitrary types and trigger code during reconstruction. A crafted payload can change object fields (privilege escalation) or chain 'gadgets' into remote code execution.",
        },
        {
          title: "The fix",
          body:
            "Never deserialize untrusted data with a native/unsafe deserializer. Prefer plain data formats (JSON) parsed into known structures, validate strictly, and sign/verify any serialized data you must round-trip through the client.",
        },
      ],
      steps: [
        "On an authorized lab, identify where the app accepts serialized objects (cookies, hidden fields, tokens).",
        "Understand how changing a serialized field could change the app's decision (e.g. a role).",
        "In your own code, avoid pickle/native deserialization of untrusted input; use JSON into typed structures.",
        "Add an integrity signature to any serialized data that travels via the client.",
      ],
      commands: [
        { cmd: "# Dangerous (Python):", desc: "pickle.loads(user_supplied_bytes)  # can execute code" },
        { cmd: "# Safer:", desc: "json.loads(data) → validate into a known schema/dataclass" },
        { cmd: "# If you must round-trip via client, sign it:", desc: "verify an HMAC before trusting the data" },
      ],
      tools: ["burp"],
      defense: [
        "Don't deserialize untrusted data with native/unsafe deserializers — use plain data formats.",
        "Validate deserialized data against a strict schema.",
        "Sign-and-verify (HMAC) any serialized state that passes through the client.",
      ],
      practice: [
        { title: "PortSwigger — Insecure deserialization", url: "https://portswigger.net/web-security/deserialization" },
      ],
      quiz: [
        {
          q: "What's the core risk of insecure deserialization?",
          options: [
            "Slower responses",
            "Rebuilding objects from attacker-controlled data can alter logic or run code",
            "Larger payloads",
            "Broken CSS",
          ],
          answer: 1,
          explain: "Unsafe deserialization of untrusted data can lead to tampering or RCE.",
        },
        {
          q: "Which is a safe practice?",
          options: [
            "pickle.loads on user input",
            "Parse JSON into a known, validated schema",
            "Trust signed-looking data without verifying",
            "Deserialize cookies natively",
          ],
          answer: 1,
          explain: "Plain data formats parsed into known structures avoid the danger.",
        },
        {
          q: "If serialized state must travel via the client, you should…",
          options: [
            "Base64-encode it",
            "Sign it and verify the signature server-side",
            "Compress it",
            "Hide it in a cookie",
          ],
          answer: 1,
          explain: "An HMAC lets the server detect tampering before trusting the data.",
        },
      ],
    },
    {
      id: "w12-cache-smuggling",
      title: "Cache Poisoning & Request Smuggling",
      minutes: 60,
      xp: 150,
      objective: "Understand two attacks that exploit how caches and chained servers interpret requests.",
      why:
        "Modern apps sit behind CDNs, caches and proxies. When these disagree with the back-end about what a request means, attackers can poison cached responses for everyone or smuggle hidden requests — subtle, high-impact bugs worth recognizing.",
      concepts: [
        {
          title: "Web cache poisoning",
          body:
            "If a cache stores a response keyed on part of the request but the response actually varies on an unkeyed input (a header), an attacker can craft a request that caches a malicious response served to all later visitors.",
        },
        {
          title: "HTTP request smuggling",
          body:
            "When a front-end proxy and back-end server disagree about where one request ends and the next begins (e.g. conflicting Content-Length vs Transfer-Encoding), an attacker can 'smuggle' a hidden request that the back-end processes — bypassing controls or poisoning other users' traffic.",
        },
        {
          title: "Why chains cause this",
          body:
            "Each hop (CDN, proxy, app server) may parse requests slightly differently. Security depends on them agreeing; discrepancies are the vulnerability.",
        },
      ],
      steps: [
        "On an authorized lab, learn how a cache's 'key' is determined and what inputs are unkeyed.",
        "Understand how an unkeyed header could change a cached response.",
        "Read PortSwigger's labs to see smuggling detection methodology safely.",
        "On your own stack, ensure front-end and back-end agree on request parsing and cache keys.",
      ],
      commands: [
        { cmd: "# Cache poisoning check (concept):", desc: "Does the response vary on a header the cache ignores?" },
        { cmd: "# Smuggling arises from:", desc: "conflicting Content-Length vs Transfer-Encoding handling" },
        { cmd: "# Defense:", desc: "normalize requests at the edge; reject ambiguous ones" },
      ],
      tools: ["burp"],
      defense: [
        "Include all response-affecting inputs in the cache key; be careful what you cache.",
        "Make the front-end normalize/reject ambiguous requests so it and the back-end agree.",
        "Use HTTP/2 end-to-end where possible and keep proxies/CDNs patched.",
      ],
      practice: [
        { title: "PortSwigger — Web cache poisoning", url: "https://portswigger.net/web-security/web-cache-poisoning" },
        { title: "PortSwigger — HTTP request smuggling", url: "https://portswigger.net/web-security/request-smuggling" },
      ],
      quiz: [
        {
          q: "What enables web cache poisoning?",
          options: [
            "A slow server",
            "A response that varies on an input the cache doesn't include in its key",
            "Too much RAM",
            "Missing HTTPS",
          ],
          answer: 1,
          explain: "Unkeyed-but-influential inputs let a malicious response get cached for all.",
        },
        {
          q: "HTTP request smuggling exploits…",
          options: [
            "Weak passwords",
            "Front-end and back-end disagreeing on where a request ends",
            "DNS errors",
            "Large images",
          ],
          answer: 1,
          explain: "Parsing discrepancies between hops let a hidden request slip through.",
        },
        {
          q: "A key defense is to…",
          options: [
            "Cache everything",
            "Make hops agree on request parsing and cache keys",
            "Disable TLS",
            "Use longer URLs",
          ],
          answer: 1,
          explain: "Consistency across the chain removes the ambiguity attackers exploit.",
        },
      ],
    },
    {
      id: "w13-file-inclusion",
      title: "File Inclusion (LFI & RFI)",
      minutes: 60,
      xp: 150,
      objective: "Understand how including files based on user input exposes data or runs code.",
      why:
        "Some apps build a file path from user input to include a page or template. If that input isn't controlled, an attacker can read sensitive local files (LFI) or even pull in remote code (RFI). It's closely related to the path-traversal you already learned.",
      concepts: [
        {
          title: "Local File Inclusion (LFI)",
          body:
            "The app includes a local file chosen by user input (e.g. ?page=about). An attacker supplies a path like ../../../../etc/passwd to read files far outside the intended directory.",
        },
        {
          title: "Remote File Inclusion (RFI)",
          body:
            "If the include function will fetch a URL, an attacker points it at their own hosted file — causing the server to execute attacker-controlled code. Rarer today, but devastating when present.",
        },
        {
          title: "Escalation to code execution",
          body:
            "LFI can become code execution by including files an attacker can influence (logs with injected content, uploaded files, session files) — which is why read-only LFI is still serious.",
        },
      ],
      steps: [
        "On an authorized lab, find a parameter that selects a page/template.",
        "Understand how traversal sequences change which file is included.",
        "In your own code, never build an include path from raw input.",
        "Use an allowlist mapping of permitted pages instead of a path.",
      ],
      commands: [
        { cmd: "# Vulnerable (PHP-style):", desc: "include($_GET['page'])  // attacker controls the path" },
        { cmd: "# Safer:", desc: "map input to an allowlist: pages[input] or 404" },
        { cmd: "# Config: disable remote includes", desc: "e.g. allow_url_include=Off" },
      ],
      tools: ["burp", "ffuf"],
      defense: [
        "Never build an include/require path from user input; use an allowlist of permitted views.",
        "Disable remote file includes; restrict file access to an intended directory.",
        "Validate and canonicalize paths; reject traversal sequences.",
      ],
      practice: [
        { title: "PortSwigger — Path traversal (related)", url: "https://portswigger.net/web-security/file-path-traversal" },
        { title: "OWASP — File Inclusion", url: "https://owasp.org/www-community/attacks/Path_Traversal" },
      ],
      quiz: [
        {
          q: "What does LFI let an attacker do?",
          options: [
            "Crack passwords",
            "Read local files outside the intended directory via a crafted path",
            "Scan ports",
            "Spoof DNS",
          ],
          answer: 1,
          explain: "Local File Inclusion reads unintended local files through path manipulation.",
        },
        {
          q: "Why is RFI especially dangerous?",
          options: [
            "It's slow",
            "The server may execute attacker-hosted remote code",
            "It needs no network",
            "It only affects CSS",
          ],
          answer: 1,
          explain: "Including a remote URL can run attacker-controlled code on the server.",
        },
        {
          q: "What's the robust fix?",
          options: [
            "Hide the parameter",
            "Map input to an allowlist of permitted files, never a raw path",
            "Use a longer filename",
            "Base64 the input",
          ],
          answer: 1,
          explain: "An allowlist removes attacker control over which file is included.",
        },
      ],
    },
    {
      id: "w14-ssti",
      title: "Server-Side Template Injection (SSTI)",
      minutes: 60,
      xp: 150,
      objective: "Understand how rendering user input as a template can lead to code execution.",
      why:
        "Template engines (Jinja2, Twig, Handlebars, ERB) build HTML from templates plus data. If user input is placed into the template itself rather than passed in as data, the engine evaluates it — which can escalate all the way to remote code execution.",
      concepts: [
        {
          title: "Data vs template",
          body:
            "Safe use passes user input as a variable into a fixed template. SSTI happens when input becomes part of the template string, so the engine executes it as template code.",
        },
        {
          title: "Detection",
          body:
            "A classic probe is a math expression like {{7*7}}; if the response shows 49, the input is being evaluated as a template. The exact syntax identifies the engine.",
        },
        {
          title: "Impact and fix",
          body:
            "Many engines expose objects that reach the OS, so SSTI often becomes RCE. The fix: never build templates from user input — pass it as data, use sandboxed/logic-less templates, and escape output.",
        },
      ],
      steps: [
        "On an authorized lab, find where user input appears in rendered output.",
        "Probe with a harmless expression (e.g. {{7*7}}) to see if it evaluates.",
        "In your own code, confirm you pass input as data, never concatenate it into a template.",
        "Prefer logic-less/sandboxed templating and keep output escaping on.",
      ],
      commands: [
        { cmd: "# Dangerous (Python/Jinja):", desc: "render_template_string('Hi ' + user_input)  // input becomes template" },
        { cmd: "# Safe:", desc: "render_template('hi.html', name=user_input)  // input is data" },
        { cmd: "# Probe (lab):", desc: "{{7*7}} → if it renders 49, SSTI is present" },
      ],
      tools: ["burp", "tplmap"],
      defense: [
        "Never render user input as a template; pass it strictly as data to a fixed template.",
        "Use logic-less or sandboxed template engines where possible.",
        "Keep context-aware output escaping enabled.",
      ],
      practice: [
        { title: "PortSwigger — Server-side template injection", url: "https://portswigger.net/web-security/server-side-template-injection" },
      ],
      quiz: [
        {
          q: "What causes SSTI?",
          options: [
            "Slow templates",
            "User input becoming part of the template the engine evaluates",
            "Large pages",
            "Missing HTTPS",
          ],
          answer: 1,
          explain: "When input is treated as template code, the engine executes it.",
        },
        {
          q: "What's a classic SSTI probe?",
          options: [
            "' OR 1=1",
            "{{7*7}} rendering as 49",
            "../../etc/passwd",
            "<script>alert(1)</script>",
          ],
          answer: 1,
          explain: "If the math expression is evaluated, the input is a template.",
        },
        {
          q: "The robust fix is to…",
          options: [
            "Escape quotes",
            "Pass input as data into a fixed template, never build templates from input",
            "Hide the field",
            "Use a longer template",
          ],
          answer: 1,
          explain: "Keeping input as data removes the engine's chance to execute it.",
        },
      ],
    },
  ],
};
