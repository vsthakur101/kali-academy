import type { Phase } from "../types";

export const cloudPhase: Phase = {
  id: "cloud",
  number: 6,
  title: "Cloud & Container Security",
  tagline: "Where modern apps actually run — and how they get breached",
  icon: "☁",
  accent: "#60a5fa",
  weeks: "6 weeks",
  summary:
    "Most breaches today involve cloud misconfiguration, not exotic exploits. As someone shipping Next.js apps, this is directly relevant: exposed storage, over-permissive IAM, leaked keys and insecure containers. You'll learn to find these on infrastructure you own and to build cloud apps that resist them.",
  outcomes: [
    "Explain the shared-responsibility model and common cloud misconfigurations",
    "Find and fix exposed storage and over-permissive access",
    "Understand IAM, secrets handling and metadata-service risks",
    "Secure Docker containers and understand Kubernetes basics",
  ],
  lessons: [
    {
      id: "c1-cloud-fundamentals",
      title: "Cloud Fundamentals & Shared Responsibility",
      minutes: 45,
      xp: 100,
      objective: "Understand who secures what in the cloud, and where misconfigurations creep in.",
      why:
        "Cloud providers secure the infrastructure; you secure what you put on it. Most cloud breaches happen on the customer's side of that line — misconfigured services, not provider failures.",
      concepts: [
        {
          title: "Shared responsibility",
          body:
            "The provider secures the hardware, network and managed services. You secure your data, access controls, configurations and code. The boundary shifts depending on the service type.",
        },
        {
          title: "Why misconfig dominates",
          body:
            "Cloud makes it one click to expose a database or storage bucket to the world. Defaults, copy-pasted policies and 'temporary' open rules cause most incidents.",
        },
        {
          title: "Identity is the new perimeter",
          body:
            "In the cloud there's no network edge to hide behind — identity and access management (IAM) is the control that matters most.",
        },
      ],
      steps: [
        "Map the shared-responsibility boundary for a service you use.",
        "List the cloud resources your own projects use.",
        "Identify which of them are internet-reachable.",
        "Note which controls are yours to configure.",
      ],
      commands: [
        { cmd: "aws sts get-caller-identity", desc: "Confirm which cloud identity you're using (your own account)" },
        { cmd: "aws configure list", desc: "See your configured credentials/region" },
      ],
      tools: ["awscli"],
      defense: [
        "Know exactly which security controls are yours vs the provider's.",
        "Treat identity and access management as your primary perimeter.",
        "Review defaults — they favour convenience, not security.",
      ],
      practice: [
        { title: "AWS Shared Responsibility Model", url: "https://aws.amazon.com/compliance/shared-responsibility-model/" },
      ],
      quiz: [
        {
          q: "In the shared-responsibility model, who secures your data and access config?",
          options: ["The provider", "You, the customer", "Nobody", "The ISP"],
          answer: 1,
          explain: "The customer always owns their data and access configuration.",
        },
        {
          q: "What causes most cloud breaches?",
          options: [
            "Provider hardware failures",
            "Customer-side misconfiguration",
            "Physical theft",
            "Expired certs",
          ],
          answer: 1,
          explain: "Misconfiguration on the customer side dominates cloud incidents.",
        },
        {
          q: "What is 'the new perimeter' in cloud?",
          options: ["The firewall", "Identity and access management", "The VPN", "The data center"],
          answer: 1,
          explain: "With no network edge, IAM is the key control.",
        },
      ],
    },
    {
      id: "c2-storage-exposure",
      title: "Exposed Storage & Data",
      minutes: 60,
      xp: 150,
      objective: "Find and fix publicly-exposed object storage and data stores.",
      why:
        "Public storage buckets are behind countless breaches — customer data, backups, source code left world-readable. It's the single most common cloud mistake, and the fix is straightforward once you can spot it.",
      concepts: [
        {
          title: "Object storage basics",
          body:
            "Services like S3 store files in buckets. Access is governed by bucket policies and ACLs. A single wrong setting can make everything public.",
        },
        {
          title: "How exposure is found",
          body:
            "Attackers guess bucket names from company/app names and check if they're listable or readable. On your own assets, you audit the same way.",
        },
        {
          title: "Defense in depth",
          body:
            "Block public access at the account level, encrypt at rest, enable access logging, and apply least-privilege policies — not just 'not public'.",
        },
      ],
      steps: [
        "List the storage buckets in an account you own.",
        "Check each bucket's public-access settings.",
        "Enable account-level 'block public access' where appropriate.",
        "Turn on encryption and access logging.",
      ],
      commands: [
        { cmd: "aws s3 ls", desc: "List buckets in your own account" },
        { cmd: "aws s3api get-public-access-block --bucket <your-bucket>", desc: "Check public-access settings" },
        { cmd: "aws s3api get-bucket-encryption --bucket <your-bucket>", desc: "Confirm encryption at rest" },
      ],
      tools: ["awscli"],
      defense: [
        "Enable 'block all public access' at the account level by default.",
        "Encrypt data at rest and enable access logging.",
        "Apply least-privilege bucket policies; review them regularly.",
      ],
      practice: [
        { title: "AWS — S3 security best practices", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html" },
      ],
      quiz: [
        {
          q: "What's the most common cloud storage mistake?",
          options: [
            "Too much encryption",
            "Buckets left publicly readable/listable",
            "Small bucket names",
            "Too many regions",
          ],
          answer: 1,
          explain: "Public buckets are the classic cloud data breach.",
        },
        {
          q: "What's the strongest baseline control for buckets?",
          options: [
            "A long bucket name",
            "Account-level block-public-access",
            "A robots.txt",
            "A CDN",
          ],
          answer: 1,
          explain: "Blocking public access at the account level stops accidental exposure.",
        },
        {
          q: "Beyond 'not public', what else matters?",
          options: [
            "Nothing",
            "Encryption, logging and least-privilege policies",
            "Bucket color",
            "Faster uploads",
          ],
          answer: 1,
          explain: "Defense in depth: encryption, logging and tight policies.",
        },
      ],
    },
    {
      id: "c3-iam-secrets",
      title: "IAM, Secrets & the Metadata Service",
      minutes: 60,
      xp: 175,
      objective: "Understand how over-permissive identities and leaked keys lead to cloud compromise.",
      why:
        "Once an attacker has any credential, IAM decides how far they get. Over-broad permissions turn a small leak into full account takeover. This ties directly to the SSRF you learned in web security.",
      concepts: [
        {
          title: "Least privilege IAM",
          body:
            "Every identity should have only the permissions it needs. Wildcard permissions (Action: *) are the cloud equivalent of running everything as root.",
        },
        {
          title: "Leaked keys",
          body:
            "Access keys committed to code, baked into mobile apps, or left in logs are a top breach cause. Short-lived roles beat long-lived keys.",
        },
        {
          title: "The metadata service & SSRF",
          body:
            "Cloud instances expose a metadata endpoint that can hand out credentials. An SSRF bug in your app can be used to reach it — which is why SSRF is so dangerous in cloud, and why IMDSv2 exists.",
        },
      ],
      steps: [
        "Review the IAM policies attached to an identity you own.",
        "Look for wildcard permissions and tighten them.",
        "Confirm your app fetches short-lived role credentials, not static keys.",
        "Ensure instances use the hardened metadata service (IMDSv2).",
      ],
      commands: [
        { cmd: "aws iam list-attached-user-policies --user-name <you>", desc: "See what an identity can do" },
        { cmd: "aws iam get-policy-version --policy-arn <arn> --version-id <v>", desc: "Inspect a policy for wildcards" },
        { cmd: "# Defense: require IMDSv2 on instances", desc: "Blocks simple SSRF-to-credentials attacks" },
      ],
      tools: ["awscli"],
      defense: [
        "Grant least privilege; avoid Action:* and Resource:* in policies.",
        "Use short-lived role credentials instead of long-lived access keys.",
        "Enforce IMDSv2 so an SSRF bug can't trivially steal instance credentials.",
      ],
      practice: [
        { title: "AWS IAM best practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" },
        { title: "flaws.cloud (hands-on lab)", url: "http://flaws.cloud/" },
      ],
      quiz: [
        {
          q: "What's the cloud equivalent of 'running as root'?",
          options: [
            "Using two regions",
            "Wildcard IAM permissions (Action: *)",
            "A long password",
            "A public bucket",
          ],
          answer: 1,
          explain: "Wildcard permissions grant far more than needed.",
        },
        {
          q: "Why is SSRF especially dangerous in the cloud?",
          options: [
            "It slows the app",
            "It can reach the metadata service and steal credentials",
            "It deletes buckets",
            "It changes DNS",
          ],
          answer: 1,
          explain: "SSRF can hit the instance metadata endpoint for credentials.",
        },
        {
          q: "What beats long-lived access keys?",
          options: [
            "Longer keys",
            "Short-lived role credentials",
            "Storing keys in the app",
            "Emailing keys",
          ],
          answer: 1,
          explain: "Short-lived, auto-rotating role credentials limit exposure.",
        },
      ],
    },
    {
      id: "c4-docker",
      title: "Container Security (Docker)",
      minutes: 60,
      xp: 150,
      objective: "Build and run containers securely, avoiding the common image and runtime pitfalls.",
      why:
        "You already used Docker to run Juice Shop. Containers are everywhere in modern deployment, and insecure images or privileged containers are a real risk — especially since container escape can reach the host.",
      concepts: [
        {
          title: "Image hygiene",
          body:
            "Images often ship with vulnerable packages, secrets baked in, or run as root. Minimal base images and scanning reduce this.",
        },
        {
          title: "Runtime privileges",
          body:
            "Running containers as root, with --privileged, or with the Docker socket mounted gives a container dangerous power — potentially full host access.",
        },
        {
          title: "Isolation isn't a VM",
          body:
            "Containers share the host kernel. They're lighter than VMs but weaker isolation — which is exactly why you chose a VM for Kali, and why container hardening matters.",
        },
      ],
      steps: [
        "Scan a container image you use for known vulnerabilities.",
        "Check whether your containers run as root.",
        "Rewrite a Dockerfile to use a minimal base and a non-root user.",
        "Confirm no secrets are baked into the image.",
      ],
      commands: [
        { cmd: "docker scout cves <image>", desc: "Scan an image for known vulnerabilities" },
        { cmd: "trivy image <image>", desc: "Alternative image vulnerability scanner" },
        { cmd: "# Dockerfile hardening:", desc: "FROM node:22-slim  →  USER node  (don't run as root)" },
        { cmd: "docker history <image>", desc: "Inspect image layers for baked-in secrets" },
      ],
      tools: ["trivy", "docker"],
      defense: [
        "Use minimal base images, run as a non-root user, and never bake secrets into images.",
        "Scan images in CI and rebuild to pick up patches.",
        "Never mount the Docker socket into a container you don't fully trust.",
      ],
      practice: [
        { title: "OWASP Docker Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html" },
      ],
      quiz: [
        {
          q: "Why is container isolation weaker than a VM's?",
          options: [
            "Containers are bigger",
            "Containers share the host kernel",
            "Containers can't network",
            "Containers have no storage",
          ],
          answer: 1,
          explain: "Shared-kernel isolation is weaker than full virtualization.",
        },
        {
          q: "What's a key Dockerfile hardening step?",
          options: [
            "Run as root",
            "Use a non-root USER and a minimal base image",
            "Bake in the API key",
            "Expose all ports",
          ],
          answer: 1,
          explain: "Non-root user + minimal base shrinks the attack surface.",
        },
        {
          q: "Why avoid mounting the Docker socket into a container?",
          options: [
            "It's slow",
            "It can grant effective control of the host",
            "It uses disk",
            "It breaks networking",
          ],
          answer: 1,
          explain: "Socket access can be escalated to host control.",
        },
      ],
    },
    {
      id: "c5-kubernetes",
      title: "Kubernetes Security Basics",
      minutes: 60,
      xp: 150,
      objective: "Understand the main security concerns when apps run on Kubernetes.",
      why:
        "Kubernetes orchestrates containers at scale and introduces its own attack surface: the API server, RBAC, secrets and pod permissions. Even a working familiarity helps you ship and review cloud-native apps safely.",
      concepts: [
        {
          title: "The control plane",
          body:
            "The API server is the brain of a cluster. Exposing it, or weak authentication to it, is a top risk. Access is governed by RBAC (role-based access control).",
        },
        {
          title: "Pod security",
          body:
            "Pods running as root, as privileged, or with host mounts can break out to the node. Pod Security Standards and security contexts constrain them.",
        },
        {
          title: "Secrets",
          body:
            "Kubernetes Secrets are base64-encoded, not encrypted by default. Enable encryption at rest and limit who can read them via RBAC.",
        },
      ],
      steps: [
        "On a local test cluster (minikube/kind), list pods and their security contexts.",
        "Review the RBAC roles in your namespace.",
        "Check whether any pod runs as root or privileged.",
        "Apply a restrictive security context to a test deployment.",
      ],
      commands: [
        { cmd: "kubectl get pods -A", desc: "List pods across namespaces (your test cluster)" },
        { cmd: "kubectl auth can-i --list", desc: "See what your current identity can do (RBAC)" },
        { cmd: "kubectl get secret <name> -o jsonpath='{.data}'", desc: "Note Secrets are only base64, not encrypted" },
        { cmd: "# Harden: set securityContext runAsNonRoot: true", desc: "Constrain pods in your manifests" },
      ],
      tools: ["kubectl", "trivy"],
      defense: [
        "Never expose the API server publicly; lock it down with strong auth and RBAC.",
        "Enforce Pod Security Standards; run workloads as non-root, non-privileged.",
        "Encrypt Secrets at rest and restrict read access via RBAC.",
      ],
      practice: [
        { title: "Kubernetes — Security concepts", url: "https://kubernetes.io/docs/concepts/security/" },
      ],
      quiz: [
        {
          q: "What governs who can do what in a Kubernetes cluster?",
          options: ["DNS", "RBAC (role-based access control)", "The Dockerfile", "The SSID"],
          answer: 1,
          explain: "RBAC controls permissions in the cluster.",
        },
        {
          q: "Are Kubernetes Secrets encrypted by default?",
          options: [
            "Yes, always",
            "No — they're only base64-encoded unless you enable encryption at rest",
            "Only in the cloud",
            "Only in production",
          ],
          answer: 1,
          explain: "Secrets are base64 by default; enable encryption at rest.",
        },
        {
          q: "What's a key pod-hardening control?",
          options: [
            "Run as root",
            "runAsNonRoot and no privileged mode",
            "Mount the host filesystem",
            "Expose the API server",
          ],
          answer: 1,
          explain: "Non-root, non-privileged pods resist container breakout.",
        },
      ],
    },
    {
      id: "c6-container-escape",
      title: "Container Escape & Runtime Threats",
      minutes: 60,
      xp: 175,
      objective: "Understand how an attacker breaks out of a container to the host, and how to prevent it.",
      why:
        "A container is meant to isolate a workload, but misconfigurations let an attacker 'escape' to the host — turning one compromised app into control of the whole node. Knowing the escape routes tells you exactly what to lock down.",
      concepts: [
        {
          title: "Why escape is possible",
          body:
            "Containers share the host kernel, so isolation is weaker than a VM. Dangerous settings — running as root, --privileged, mounting the host filesystem or the Docker socket, or excess Linux capabilities — give a container enough power to reach the host.",
        },
        {
          title: "Common escape routes",
          body:
            "A mounted Docker socket lets a container start new privileged containers on the host; a privileged container can access host devices; a mounted host path exposes host files; kernel vulnerabilities can be exploited from inside.",
        },
        {
          title: "Defense in depth",
          body:
            "Run as non-root, drop capabilities, never mount the Docker socket into untrusted containers, use read-only filesystems, and add runtime restrictions (seccomp, AppArmor). Treat the container boundary as helpful but not absolute.",
        },
      ],
      steps: [
        "On a lab you own, check a container for dangerous settings (privileged, socket mount, host mounts).",
        "Understand how each would let an attacker reach the host.",
        "Harden a deployment: non-root user, dropped capabilities, read-only root filesystem.",
        "Add seccomp/AppArmor profiles and remove any Docker-socket mounts.",
      ],
      commands: [
        { cmd: "docker inspect <container> | grep -iE 'privileged|Binds|CapAdd'", desc: "Spot risky runtime settings (your lab)" },
        { cmd: "# Dangerous mount to avoid:", desc: "-v /var/run/docker.sock:/var/run/docker.sock" },
        { cmd: "# Hardened run:", desc: "docker run --user 1000 --cap-drop ALL --read-only --security-opt no-new-privileges <img>" },
      ],
      tools: ["docker", "trivy"],
      defense: [
        "Never mount the Docker socket into a container you don't fully trust.",
        "Run non-root, drop all capabilities, use read-only filesystems and no-new-privileges.",
        "Apply seccomp/AppArmor and keep the host kernel patched.",
      ],
      practice: [
        { title: "OWASP Docker Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html" },
      ],
      quiz: [
        {
          q: "Why is container escape possible at all?",
          options: [
            "Containers are large",
            "Containers share the host kernel, so isolation is weaker than a VM",
            "Containers can't network",
            "Containers have no storage",
          ],
          answer: 1,
          explain: "Shared-kernel isolation can be broken by dangerous configurations.",
        },
        {
          q: "Which setting is a classic escape route?",
          options: [
            "A read-only filesystem",
            "Mounting the Docker socket into the container",
            "Dropping capabilities",
            "Running as non-root",
          ],
          answer: 1,
          explain: "Socket access lets a container control the host's Docker daemon.",
        },
        {
          q: "A strong hardening measure is to…",
          options: [
            "Run as root for convenience",
            "Run non-root, drop capabilities, read-only FS, no-new-privileges",
            "Mount the whole host filesystem",
            "Use --privileged",
          ],
          answer: 1,
          explain: "Least privilege at runtime closes the common escape routes.",
        },
      ],
    },
    {
      id: "c7-serverless",
      title: "Serverless Security",
      minutes: 50,
      xp: 150,
      objective: "Understand the security model and risks of serverless functions (Lambda, Cloud Functions).",
      why:
        "Serverless shifts more to the provider, but the risks that remain are yours — and they map directly to web and cloud lessons you've done. As someone shipping Next.js, your API routes often run as serverless functions.",
      concepts: [
        {
          title: "What changes, what doesn't",
          body:
            "The provider runs and patches the servers, so OS patching largely goes away. But your code, its dependencies, its permissions and its handling of input are still entirely your responsibility.",
        },
        {
          title: "Over-privileged function roles",
          body:
            "Each function runs with an IAM role. A common mistake is giving it broad permissions 'to be safe' — so a code bug (like injection) becomes access to far more of the cloud than needed. Least privilege per function is key.",
        },
        {
          title: "Event-data injection & secrets",
          body:
            "Functions are triggered by events (HTTP, queue, file upload) — treat all event data as untrusted input, exactly like web requests. Keep secrets in a secrets manager and injected at runtime, never in code or env dumps.",
        },
      ],
      steps: [
        "List the functions in an account you own and the IAM role each uses.",
        "Check whether any role is broader than the function needs.",
        "Confirm event input is validated and secrets come from a secrets manager.",
        "Scan function dependencies for known vulnerabilities.",
      ],
      commands: [
        { cmd: "aws lambda list-functions", desc: "Enumerate your own functions" },
        { cmd: "aws lambda get-function --function-name <fn>", desc: "Inspect a function's role and config" },
        { cmd: "# Least privilege:", desc: "scope each function's IAM role to only what it needs" },
      ],
      tools: ["awscli", "trivy"],
      defense: [
        "Give each function a least-privilege IAM role; never a broad catch-all.",
        "Treat all event/trigger data as untrusted input and validate it.",
        "Keep secrets in a secrets manager; scan dependencies in CI.",
      ],
      practice: [
        { title: "OWASP Serverless Top 10", url: "https://owasp.org/www-project-serverless-top-10/" },
      ],
      quiz: [
        {
          q: "In serverless, what mostly becomes the provider's job?",
          options: [
            "Your code's security",
            "Running and patching the underlying servers",
            "Your IAM permissions",
            "Input validation",
          ],
          answer: 1,
          explain: "The provider runs/patches the infra; your code, perms and input remain yours.",
        },
        {
          q: "Why are over-privileged function roles dangerous?",
          options: [
            "They cost more",
            "A code bug can then reach far more of the cloud than needed",
            "They run slower",
            "They need more memory",
          ],
          answer: 1,
          explain: "Broad roles turn a small bug into wide cloud access.",
        },
        {
          q: "How should you treat event/trigger data?",
          options: [
            "As trusted",
            "As untrusted input, validated like any web request",
            "Ignore it",
            "Log it as-is",
          ],
          answer: 1,
          explain: "Event data is attacker-influenceable; validate it.",
        },
      ],
    },
  ],
};
