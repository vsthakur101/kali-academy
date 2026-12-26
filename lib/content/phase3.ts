import type { Phase } from "../types";

export const phase3: Phase = {
  id: "mobile",
  number: 5,
  title: "Mobile Application Security",
  tagline: "Take apart Android apps — where your React Native knowledge shines",
  icon: "▣",
  accent: "#fbbf24",
  weeks: "5 weeks",
  summary:
    "Mobile apps hide a surprising amount in plain sight: hard-coded secrets, insecure storage and sloppy API calls. You'll focus on Android (iOS testing needs a jailbroken device), and your React Native experience gives you a real edge in reading app bundles.",
  outcomes: [
    "Decompile an Android APK and read its contents",
    "Find hard-coded secrets and insecure data storage in lab apps",
    "Intercept an app's HTTPS traffic with Burp",
    "Understand the OWASP Mobile Top 10 and how to build against it",
  ],
  lessons: [
    {
      id: "m1-setup-apk",
      title: "Android Lab & APK Structure",
      minutes: 60,
      xp: 125,
      objective: "Set up an Android testing environment and understand what's inside an APK.",
      why:
        "An APK is just a zip file with a known structure. Once you can open one and read its parts, the whole platform stops being a black box — much like understanding a web bundle.",
      concepts: [
        {
          title: "What's in an APK",
          body:
            "An APK contains compiled code (classes.dex), native libraries, resources, assets and the AndroidManifest.xml, which declares permissions, components and entry points.",
        },
        {
          title: "The emulator",
          body:
            "Android Studio's emulator runs a virtual phone on your Mac — your legal, resettable test device. For React Native apps the JavaScript bundle ships inside the APK's assets.",
        },
        {
          title: "Deliberately vulnerable apps",
          body:
            "Practice on apps built to be broken: DIVA, InsecureBankv2 and the OWASP UnCrackable apps. Each demonstrates a specific class of mobile flaw safely.",
        },
      ],
      steps: [
        "Install Android Studio on your Mac and create an emulator (Apple Silicon ARM image).",
        "Download a deliberately-vulnerable practice APK (DIVA or UnCrackable).",
        "Unzip the APK to inspect its structure.",
        "Read the AndroidManifest to see permissions and components.",
      ],
      commands: [
        { cmd: "unzip -o app.apk -d app_extracted", desc: "APKs are zip files — extract to inspect" },
        { cmd: "ls app_extracted", desc: "See classes.dex, resources, assets, manifest" },
        { cmd: "find app_extracted/assets -name '*.bundle' -o -name 'index.android.*'", desc: "Locate a React Native JS bundle, if present" },
        { cmd: "adb devices", desc: "List connected emulators/devices (from Android platform-tools)" },
      ],
      tools: ["android-studio", "adb"],
      defense: [
        "Assume anything shipped in the APK is readable — never store secrets there.",
        "Request the minimum permissions in the manifest.",
        "Don't expose app components (activities, services) that don't need to be public.",
      ],
      practice: [
        { title: "OWASP MASTG (Mobile testing guide)", url: "https://mas.owasp.org/MASTG/" },
        { title: "DIVA / UnCrackable practice apps", url: "https://mas.owasp.org/crackmes/" },
      ],
      quiz: [
        {
          q: "What kind of file is an APK?",
          options: ["An image", "A zip archive", "A database", "A kernel"],
          answer: 1,
          explain: "APKs are zip archives you can unzip to inspect.",
        },
        {
          q: "Where does a React Native app's JS bundle live?",
          options: [
            "In the AndroidManifest",
            "In the APK's assets",
            "On the server only",
            "In classes.dex",
          ],
          answer: 1,
          explain: "The JS bundle ships inside the APK's assets folder.",
        },
        {
          q: "What does AndroidManifest.xml declare?",
          options: [
            "The UI theme",
            "Permissions, components and entry points",
            "The server URL",
            "The app's icon only",
          ],
          answer: 1,
          explain: "The manifest lists permissions, components and how the app starts.",
        },
      ],
    },
    {
      id: "m2-static",
      title: "Static Analysis & Decompilation",
      minutes: 75,
      xp: 150,
      objective: "Decompile an app to readable code and hunt for secrets and flaws without running it.",
      why:
        "Static analysis — reading the code without executing it — is where most mobile findings come from: hard-coded API keys, secrets, insecure logic. Your developer eye is exactly the right tool.",
      concepts: [
        {
          title: "Decompiling",
          body:
            "Tools like jadx turn compiled Dalvik bytecode back into readable Java-like code. For React Native apps, you can often read the JS bundle almost directly.",
        },
        {
          title: "Hunting for secrets",
          body:
            "Grep the decompiled code for keys, tokens, URLs and 'password'. Developers often embed API keys assuming nobody will look — they always do.",
        },
        {
          title: "Automated scanning",
          body:
            "MobSF runs a whole battery of static checks on an APK and produces a report — a fast way to triage before manual review.",
        },
      ],
      steps: [
        "Open a practice APK in jadx and browse the decompiled code.",
        "Grep for hard-coded secrets, API endpoints and credentials.",
        "For a React Native target, pretty-print and read the JS bundle.",
        "Run MobSF for an automated static report and compare with your manual findings.",
      ],
      commands: [
        { cmd: "jadx -d out app.apk", desc: "Decompile an APK to readable source in ./out" },
        { cmd: "grep -rniE 'api[_-]?key|secret|password|token' out/ | head", desc: "Hunt for hard-coded secrets" },
        { cmd: "grep -rnoE 'https?://[a-zA-Z0-9./?=_-]+' out/ | sort -u", desc: "Extract hard-coded URLs/endpoints" },
      ],
      tools: ["jadx", "mobsf"],
      defense: [
        "Never hard-code API keys or secrets in the app — fetch short-lived tokens from a backend.",
        "Obfuscation slows analysis but is not a substitute for keeping secrets server-side.",
        "Treat the mobile app as fully public code.",
      ],
      practice: [
        { title: "OWASP MASTG — static analysis", url: "https://mas.owasp.org/MASTG/" },
      ],
      quiz: [
        {
          q: "What is static analysis?",
          options: [
            "Running the app and watching it",
            "Reading the code without executing it",
            "Scanning ports",
            "Capturing traffic",
          ],
          answer: 1,
          explain: "Static analysis examines code without running it.",
        },
        {
          q: "What's the most common static finding in mobile apps?",
          options: [
            "Slow animations",
            "Hard-coded secrets and keys",
            "Large images",
            "Unused variables",
          ],
          answer: 1,
          explain: "Embedded API keys and secrets are the classic mobile finding.",
        },
        {
          q: "Is code obfuscation a substitute for keeping secrets off the device?",
          options: [
            "Yes",
            "No — it only slows analysis",
            "Yes, if minified",
            "Only for iOS",
          ],
          answer: 1,
          explain: "Obfuscation raises effort but determined analysts still recover secrets.",
        },
      ],
    },
    {
      id: "m3-dynamic-traffic",
      title: "Dynamic Analysis & Traffic Interception",
      minutes: 75,
      xp: 175,
      objective: "Watch an app at runtime and intercept its HTTPS API traffic.",
      why:
        "A mobile app is a client to your APIs. Intercepting its traffic shows exactly what it sends and trusts — and reuses everything you learned about web APIs in Phase 1.",
      concepts: [
        {
          title: "Proxying mobile traffic",
          body:
            "Point the emulator at Burp as its proxy and install Burp's CA certificate so you can read HTTPS. Now every API call is visible, just like a web app.",
        },
        {
          title: "SSL pinning",
          body:
            "Some apps pin a certificate so a proxy's cert is rejected. On your own test apps, tools like objection/Frida can bypass pinning for analysis — a key concept to understand as a defender.",
        },
        {
          title: "Insecure storage at runtime",
          body:
            "Apps cache data in databases, shared preferences and files on the device. Checking what's stored in the clear is a core dynamic test.",
        },
      ],
      steps: [
        "Set the emulator's proxy to Burp and install Burp's CA certificate.",
        "Browse your practice app and watch its API calls in Burp.",
        "Inspect on-device storage for data saved in the clear.",
        "On a pinned test app, use objection to bypass pinning and understand how pinning should be implemented.",
      ],
      commands: [
        { cmd: "adb shell", desc: "Open a shell on the emulator to inspect storage" },
        { cmd: "frida --version && objection --help", desc: "Check dynamic-analysis tooling is installed" },
        { cmd: "objection -g <package> explore", desc: "Dynamically inspect your own test app" },
      ],
      tools: ["burp", "frida", "objection"],
      defense: [
        "Implement certificate pinning correctly so traffic can't be trivially intercepted.",
        "Encrypt sensitive on-device data; don't store secrets in shared preferences in the clear.",
        "Re-validate everything server-side — the mobile client is untrusted, exactly like a browser.",
      ],
      practice: [
        { title: "OWASP MASTG — dynamic analysis", url: "https://mas.owasp.org/MASTG/" },
      ],
      quiz: [
        {
          q: "Why install Burp's CA certificate on the emulator?",
          options: [
            "To speed up the app",
            "So Burp can read the app's HTTPS traffic",
            "To root the device",
            "To sign the APK",
          ],
          answer: 1,
          explain: "The CA cert lets Burp decrypt and display HTTPS traffic.",
        },
        {
          q: "What does SSL pinning do?",
          options: [
            "Encrypts storage",
            "Makes the app reject certificates it doesn't expect",
            "Speeds up TLS",
            "Hides the APK",
          ],
          answer: 1,
          explain: "Pinning ties the app to a specific cert, resisting proxy interception.",
        },
        {
          q: "The core defense mindset for mobile APIs is…",
          options: [
            "Trust the app, it's compiled",
            "Re-validate everything server-side — the client is untrusted",
            "Only use GET requests",
            "Disable TLS",
          ],
          answer: 1,
          explain: "Like browsers, mobile clients are fully controllable by an attacker.",
        },
      ],
    },
    {
      id: "m4-mobile-top10",
      title: "OWASP Mobile Top 10 & Secure Building",
      minutes: 60,
      xp: 150,
      objective: "Tie mobile findings to the OWASP Mobile Top 10 and build apps that resist them.",
      why:
        "A framework turns scattered findings into a checklist you can apply to any app you build or test. As someone who ships React Native, this closes the loop from attack to secure design.",
      concepts: [
        {
          title: "The Mobile Top 10 themes",
          body:
            "Improper credential usage, insecure communication, inadequate data storage, insufficient cryptography, insecure authorization and poor code quality recur across almost every app.",
        },
        {
          title: "Build-time habits",
          body:
            "Keep secrets server-side, pin certificates, encrypt sensitive storage, enforce auth on the server, and minimize permissions. Each directly counters a Top 10 item.",
        },
        {
          title: "Reporting",
          body:
            "For each finding write: what it is, how you found it, the impact, and the fix. This is the deliverable — and great material for your tech blog.",
        },
      ],
      steps: [
        "Review your findings from earlier lessons and map each to a Mobile Top 10 category.",
        "For one of your own React Native apps, write a short threat model.",
        "Apply two build-time defenses (e.g. move a secret server-side, add pinning).",
        "Write a one-page report on a practice app in the standard format.",
      ],
      commands: [
        { cmd: "# Secret handling — wrong:", desc: "const API_KEY = 'sk_live_...'  // shipped in the bundle" },
        { cmd: "# Right:", desc: "fetch short-lived token from your backend after auth" },
      ],
      tools: [],
      defense: [
        "Map every app you build against the Mobile Top 10 before release.",
        "Secrets server-side, TLS + pinning, encrypted storage, server-enforced auth, least permissions.",
        "Write findings up clearly — a fix nobody understands doesn't get made.",
      ],
      practice: [
        { title: "OWASP Mobile Top 10", url: "https://owasp.org/www-project-mobile-top-10/" },
      ],
      quiz: [
        {
          q: "What's the point of a framework like the Mobile Top 10?",
          options: [
            "To rank app stores",
            "A repeatable checklist of common risks",
            "To speed up builds",
            "To market apps",
          ],
          answer: 1,
          explain: "It turns common risks into a checklist you apply to every app.",
        },
        {
          q: "Where should a live API key live?",
          options: [
            "In the APK",
            "In the JS bundle",
            "Server-side, exchanged for short-lived tokens",
            "In shared preferences",
          ],
          answer: 2,
          explain: "Keep secrets on the backend and hand the app short-lived tokens.",
        },
        {
          q: "What belongs in a finding report?",
          options: [
            "Only the exploit",
            "What it is, how found, impact, and the fix",
            "Just a screenshot",
            "The tool version only",
          ],
          answer: 1,
          explain: "A useful report explains the issue, its impact and how to fix it.",
        },
      ],
    },
    {
      id: "m5-ios-overview",
      title: "iOS Security Overview",
      minutes: 45,
      xp: 125,
      objective: "Understand how iOS security differs from Android and what testing it involves.",
      why:
        "Even if you focus on Android, knowing iOS rounds out your mobile knowledge. Its tighter model changes what's possible and what matters when you build cross-platform apps.",
      concepts: [
        {
          title: "A tighter platform",
          body:
            "iOS enforces strong app sandboxing, mandatory code signing and a curated App Store. This makes casual tampering harder than on Android.",
        },
        {
          title: "Why testing needs a jailbreak",
          body:
            "Deep dynamic analysis on iOS usually needs a jailbroken device to bypass protections — which is why it's a more specialized, hardware-dependent path. The same OWASP MASTG covers it.",
        },
        {
          title: "What still applies",
          body:
            "The app is still a client: insecure storage, hard-coded secrets, weak API authorization and missing certificate pinning are all just as relevant on iOS as Android.",
        },
      ],
      steps: [
        "Read how the iOS app sandbox and code signing work.",
        "Note which of your Android findings would still apply on iOS.",
        "Understand why dynamic testing typically needs a jailbroken test device.",
        "Review the iOS sections of the OWASP MASTG.",
      ],
      commands: [
        { cmd: "# IPA files are also zip archives", desc: "unzip app.ipa -d ipa_extracted" },
        { cmd: "# The same client-side rules apply:", desc: "no hard-coded secrets, pin certificates, authorize server-side" },
      ],
      tools: [],
      defense: [
        "Don't rely on the platform alone — insecure storage and weak API auth hurt on iOS too.",
        "Implement certificate pinning and keep secrets off the device on both platforms.",
        "Use the OWASP MASTG as a cross-platform checklist.",
      ],
      practice: [
        { title: "OWASP MASTG — iOS", url: "https://mas.owasp.org/MASTG/" },
      ],
      quiz: [
        {
          q: "Why is deep iOS dynamic testing more specialized?",
          options: [
            "iOS has no apps",
            "It usually requires a jailbroken device to bypass protections",
            "iOS is open source",
            "There are no tools",
          ],
          answer: 1,
          explain: "iOS protections generally require a jailbreak for deep dynamic analysis.",
        },
        {
          q: "Which Android findings still apply to iOS?",
          options: [
            "None",
            "Insecure storage, hard-coded secrets, weak API auth, missing pinning",
            "Only UI bugs",
            "Only crashes",
          ],
          answer: 1,
          explain: "Client-side and API issues are platform-independent.",
        },
        {
          q: "What kind of file is an IPA?",
          options: ["A database", "A zip archive", "An image", "A kernel"],
          answer: 1,
          explain: "Like APKs, IPA files are zip archives.",
        },
      ],
    },
    {
      id: "m6-ipc-deeplinks",
      title: "Deep Links & IPC Abuse",
      minutes: 50,
      xp: 150,
      objective: "Understand how exposed app components and deep links become an attack surface on mobile.",
      why:
        "Mobile apps expose entry points — deep links and inter-process components — so other apps and the OS can interact with them. If these are exposed carelessly, a malicious app can trigger actions or feed in untrusted data.",
      concepts: [
        {
          title: "Exported components (Android IPC)",
          body:
            "Activities, services and broadcast receivers can be 'exported' so other apps invoke them. If an exported component performs sensitive actions without checking the caller, any app on the device can trigger it.",
        },
        {
          title: "Deep links & URL schemes",
          body:
            "Apps register links (myapp://... or https links) that open specific screens. If the app trusts parameters in that link without validation, an attacker-crafted link can drive the app to unsafe actions or inject data.",
        },
        {
          title: "The familiar lesson",
          body:
            "It's the same principle as the web: any input crossing a trust boundary — from another app, the OS, or a link — is untrusted. Validate it and authorize the action on the server/app side.",
        },
      ],
      steps: [
        "Read a practice app's manifest to see which components are exported and which deep links it registers.",
        "Understand how another app or a crafted link could invoke them.",
        "In your own app, export only what must be, and verify the caller/parameters.",
        "Validate everything arriving via deep links before acting on it.",
      ],
      commands: [
        { cmd: "# Inspect exported components:", desc: "look in AndroidManifest.xml for android:exported=\"true\"" },
        { cmd: "adb shell am start -a android.intent.action.VIEW -d 'myapp://path?x=1'", desc: "Trigger a deep link on your own test app" },
        { cmd: "# Defense:", desc: "export only what's needed; validate caller + link parameters" },
      ],
      tools: ["jadx", "adb"],
      defense: [
        "Mark components non-exported unless they must be reachable by other apps.",
        "Validate and authorize anything arriving via deep links or IPC.",
        "Don't perform sensitive actions based solely on an incoming link/intent.",
      ],
      practice: [
        { title: "OWASP MASTG — platform interaction", url: "https://mas.owasp.org/MASTG/" },
      ],
      quiz: [
        {
          q: "What's the risk of an exported component that does sensitive work?",
          options: [
            "It's slower",
            "Any app on the device can trigger it if the caller isn't checked",
            "It uses more battery",
            "It can't be updated",
          ],
          answer: 1,
          explain: "Exported + unchecked means other apps can invoke sensitive actions.",
        },
        {
          q: "How should deep-link parameters be treated?",
          options: [
            "As trusted shortcuts",
            "As untrusted input to validate before acting",
            "Ignored",
            "Logged only",
          ],
          answer: 1,
          explain: "A crafted link is attacker input; validate it like any web request.",
        },
        {
          q: "A key defense is to…",
          options: [
            "Export everything for flexibility",
            "Export only what's needed and verify caller/parameters",
            "Disable deep links entirely always",
            "Trust the OS to validate",
          ],
          answer: 1,
          explain: "Minimize exposure and validate at the boundary.",
        },
      ],
    },
  ],
};
