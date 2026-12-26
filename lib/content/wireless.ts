import type { Phase } from "../types";

export const wirelessPhase: Phase = {
  id: "wireless",
  number: 4,
  title: "Wireless & Network Infrastructure",
  tagline: "How Wi-Fi and local networks are attacked — and hardened",
  icon: "≋",
  accent: "#fb923c",
  weeks: "4 weeks",
  summary:
    "Wireless and local-network attacks target the layer most people forget. You'll learn how Wi-Fi security works, how man-in-the-middle attacks happen on a LAN, and how to lock both down. Practice only on your own network or a dedicated test router — never on networks you don't own.",
  outcomes: [
    "Explain WPA2/WPA3 and why older Wi-Fi security failed",
    "Understand how LAN man-in-the-middle attacks work (ARP, DNS)",
    "Capture and analyze wireless/handshake traffic on your own kit",
    "Harden a home or office wireless network",
  ],
  lessons: [
    {
      id: "wl1-wifi-fundamentals",
      title: "Wi-Fi Fundamentals & Monitor Mode",
      minutes: 60,
      xp: 125,
      objective: "Understand 802.11 basics and how wireless cards capture traffic.",
      why:
        "Wireless security starts with understanding how Wi-Fi actually works: channels, frames, SSIDs and the association process. Monitor mode lets a card see all traffic in range, which is the foundation of wireless analysis.",
      concepts: [
        {
          title: "802.11 basics",
          body:
            "Wi-Fi networks broadcast an SSID on a channel. Devices associate with an access point, then exchange data frames. Management frames (beacons, probes) are often unencrypted.",
        },
        {
          title: "Monitor mode",
          body:
            "Normally a card only receives traffic addressed to it. Monitor mode captures all frames in range — needed for analysis. It requires a compatible adapter; a VM usually needs a USB Wi-Fi dongle passed through.",
        },
        {
          title: "Legal boundary",
          body:
            "Capturing and especially injecting wireless frames is only legal on networks you own or are authorized to test. Treat the airwaves as someone else's property by default.",
        },
      ],
      steps: [
        "Confirm you have a monitor-mode-capable adapter (often a USB dongle for a VM).",
        "List your wireless interfaces.",
        "Enable monitor mode on your own adapter.",
        "Capture beacon frames from your own access point only.",
      ],
      commands: [
        { cmd: "iw dev", desc: "List wireless interfaces and their modes" },
        { cmd: "sudo airmon-ng start wlan0", desc: "Enable monitor mode on your adapter" },
        { cmd: "sudo airodump-ng wlan0mon", desc: "Survey nearby networks (observe your own)" },
        { cmd: "sudo airmon-ng stop wlan0mon", desc: "Return the adapter to normal mode" },
      ],
      tools: ["aircrack-ng", "wireshark"],
      defense: [
        "Management frames leak device presence — WPA3 and Protected Management Frames reduce this.",
        "Hidden SSIDs are not a security control; devices still broadcast the name when probing.",
        "Understand that anyone in radio range can observe your wireless metadata.",
      ],
      practice: [
        { title: "TryHackMe — Wifi Hacking 101", url: "https://tryhackme.com/room/wifihacking101" },
      ],
      quiz: [
        {
          q: "What does monitor mode let a wireless card do?",
          options: [
            "Transmit faster",
            "Capture all frames in range, not just its own",
            "Hide the SSID",
            "Encrypt traffic",
          ],
          answer: 1,
          explain: "Monitor mode captures all nearby frames, enabling analysis.",
        },
        {
          q: "Is hiding your SSID an effective security control?",
          options: [
            "Yes",
            "No — devices still reveal the name when probing",
            "Only on WPA3",
            "Only at home",
          ],
          answer: 1,
          explain: "Hidden SSIDs are trivially discovered; it's not real security.",
        },
        {
          q: "When is capturing wireless traffic legal?",
          options: [
            "Always",
            "Only on networks you own or are authorized to test",
            "If you don't save it",
            "On public Wi-Fi",
          ],
          answer: 1,
          explain: "Authorization is required — the airwaves aren't a free-for-all.",
        },
      ],
    },
    {
      id: "wl2-wpa-security",
      title: "WPA2, WPA3 & Handshakes",
      minutes: 60,
      xp: 150,
      objective: "Understand Wi-Fi encryption generations and where their weaknesses lie.",
      why:
        "Knowing why WEP and WPA2-PSK have weaknesses — and what WPA3 fixes — tells you exactly how to configure Wi-Fi securely. The handshake is where a weak passphrase becomes crackable offline.",
      concepts: [
        {
          title: "The evolution",
          body:
            "WEP (broken), WPA (weak), WPA2 (the long-time standard, vulnerable to offline passphrase cracking), WPA3 (adds forward secrecy and resistance to offline attacks).",
        },
        {
          title: "The 4-way handshake",
          body:
            "When a device joins a WPA2 network, a handshake proves it knows the passphrase. Capturing that handshake lets an attacker try passphrases offline against it.",
        },
        {
          title: "Why a strong passphrase matters",
          body:
            "WPA2-PSK security rests entirely on the passphrase. A long, random passphrase makes offline cracking infeasible; a dictionary word makes it trivial.",
        },
      ],
      steps: [
        "Check what security mode your own router uses.",
        "On your own network, capture a 4-way handshake by reconnecting a device you own.",
        "Understand (conceptually) how the captured handshake is tested against a wordlist offline.",
        "Upgrade your own network to WPA3 or a long WPA2 passphrase.",
      ],
      commands: [
        { cmd: "sudo airodump-ng -c <chan> --bssid <your-ap> -w cap wlan0mon", desc: "Capture handshake on YOUR access point" },
        { cmd: "aircrack-ng -w /usr/share/wordlists/rockyou.txt cap.cap", desc: "Test the handshake against a wordlist (your own network)" },
      ],
      tools: ["aircrack-ng", "hashcat"],
      defense: [
        "Use WPA3 where supported; otherwise WPA2 with a 15+ character random passphrase.",
        "Never use a dictionary word or anything guessable as a Wi-Fi passphrase.",
        "Use a separate network/VLAN for guests and IoT devices.",
      ],
      practice: [
        { title: "Aircrack-ng documentation", url: "https://www.aircrack-ng.org/documentation.html" },
      ],
      quiz: [
        {
          q: "What does WPA2-PSK security ultimately rest on?",
          options: [
            "The router brand",
            "The strength of the passphrase",
            "The channel number",
            "The SSID name",
          ],
          answer: 1,
          explain: "With WPA2-PSK, a weak passphrase is the whole weakness.",
        },
        {
          q: "What does capturing a 4-way handshake enable?",
          options: [
            "Instant access",
            "Offline testing of passphrase guesses",
            "Decrypting all past traffic",
            "Disabling the router",
          ],
          answer: 1,
          explain: "The handshake lets an attacker try passphrases offline.",
        },
        {
          q: "What's the main improvement of WPA3?",
          options: [
            "Faster speeds",
            "Resistance to offline passphrase attacks and forward secrecy",
            "Longer range",
            "Cheaper hardware",
          ],
          answer: 1,
          explain: "WPA3 resists offline cracking and adds forward secrecy.",
        },
      ],
    },
    {
      id: "wl3-mitm",
      title: "LAN Man-in-the-Middle",
      minutes: 60,
      xp: 150,
      objective: "Understand how ARP and DNS tricks let an attacker sit between devices on a LAN.",
      why:
        "Once on a local network, an attacker can try to intercept traffic between other devices and the gateway. Understanding ARP spoofing and rogue DNS shows why encryption and network segmentation matter so much.",
      concepts: [
        {
          title: "ARP spoofing",
          body:
            "ARP maps IPs to MAC addresses and has no authentication. By sending forged ARP replies, an attacker can make devices send traffic through them instead of the real gateway.",
        },
        {
          title: "What interception reveals",
          body:
            "Unencrypted traffic is fully readable in a MITM position. Encrypted traffic (HTTPS) is protected, which is exactly why TLS everywhere is the defense.",
        },
        {
          title: "Rogue DNS and captive portals",
          body:
            "An attacker in the middle can answer DNS queries falsely, redirecting victims. HSTS and certificate validation blunt this.",
        },
      ],
      steps: [
        "On your own test LAN, observe the ARP table of a device you control.",
        "Understand how a forged ARP reply would change that table.",
        "Observe that HTTPS traffic stays encrypted even in a MITM position.",
        "Apply the defenses on your own network.",
      ],
      commands: [
        { cmd: "arp -a", desc: "View the current IP-to-MAC mappings" },
        { cmd: "sudo ettercap -T -i eth0", desc: "Interactive MITM framework (your own lab LAN only)" },
        { cmd: "# Defense check: confirm HSTS on your site", desc: "curl -I https://yoursite | grep -i strict-transport" },
      ],
      tools: ["ettercap", "wireshark"],
      defense: [
        "Use TLS everywhere so intercepted traffic is unreadable.",
        "Enable HSTS so browsers refuse to downgrade to HTTP.",
        "Segment networks and use dynamic ARP inspection on managed switches.",
      ],
      practice: [
        { title: "TryHackMe — Network Services", url: "https://tryhackme.com/room/networkservices" },
      ],
      quiz: [
        {
          q: "Why is ARP spoofing possible?",
          options: [
            "ARP has no authentication",
            "ARP uses weak encryption",
            "Routers are slow",
            "DNS is broken",
          ],
          answer: 0,
          explain: "ARP trusts any reply, so forged mappings are accepted.",
        },
        {
          q: "What protects traffic even in a MITM position?",
          options: ["A firewall", "TLS/HTTPS encryption", "A strong password", "A VLAN name"],
          answer: 1,
          explain: "Properly validated TLS keeps intercepted traffic unreadable.",
        },
        {
          q: "What does HSTS do?",
          options: [
            "Speeds up the site",
            "Tells browsers to refuse HTTP downgrades",
            "Hides the server",
            "Encrypts DNS",
          ],
          answer: 1,
          explain: "HSTS forces HTTPS, preventing downgrade attacks.",
        },
      ],
    },
    {
      id: "wl4-harden-wireless",
      title: "Hardening Wireless Networks",
      minutes: 45,
      xp: 125,
      objective: "Configure a wireless network that resists the attacks you've studied.",
      why:
        "The payoff of learning the attacks is being able to shut them down. A well-configured network defeats almost all of the opportunistic wireless and LAN attacks you've seen.",
      concepts: [
        {
          title: "Configuration checklist",
          body:
            "WPA3 (or WPA2 with a strong passphrase), Protected Management Frames, a unique admin password, firmware kept current, and remote admin disabled.",
        },
        {
          title: "Segmentation",
          body:
            "Separate networks (VLANs/SSIDs) for guests, IoT and trusted devices limit how far one compromised device can reach.",
        },
        {
          title: "Enterprise auth",
          body:
            "WPA2/3-Enterprise (802.1X) uses per-user credentials and a RADIUS server instead of a shared passphrase — the right model for organizations.",
        },
      ],
      steps: [
        "Audit your own router against the configuration checklist.",
        "Set a strong, unique admin password and update firmware.",
        "Create a separate guest/IoT network.",
        "Document the final configuration as a hardening baseline.",
      ],
      commands: [
        { cmd: "# Router admin tasks (in the router's web UI):", desc: "Set WPA3 · strong passphrase · PMF on · remote admin off" },
        { cmd: "nmcli device wifi list", desc: "List visible networks and their security from Linux" },
      ],
      tools: [],
      defense: [
        "WPA3 + PMF, strong unique passphrase, current firmware, remote admin disabled.",
        "Separate guest and IoT networks from trusted devices.",
        "For organizations, use 802.1X/Enterprise with per-user credentials.",
      ],
      practice: [
        { title: "Wi-Fi Alliance — WPA3", url: "https://www.wi-fi.org/discover-wi-fi/security" },
      ],
      quiz: [
        {
          q: "What's the benefit of WPA2/3-Enterprise over PSK?",
          options: [
            "It's free",
            "Per-user credentials instead of one shared passphrase",
            "Faster Wi-Fi",
            "No router needed",
          ],
          answer: 1,
          explain: "Enterprise (802.1X) authenticates each user individually.",
        },
        {
          q: "Why separate IoT devices onto their own network?",
          options: [
            "They need more speed",
            "To limit how far a compromised device can reach",
            "They use different Wi-Fi",
            "It's required by law",
          ],
          answer: 1,
          explain: "Segmentation contains a compromise to one segment.",
        },
        {
          q: "Which belongs on a wireless hardening checklist?",
          options: [
            "Remote admin enabled",
            "Default admin password",
            "WPA3 with PMF and current firmware",
            "Hidden SSID as the main control",
          ],
          answer: 2,
          explain: "WPA3, PMF and up-to-date firmware are real controls.",
        },
      ],
    },
    {
      id: "wl5-evil-twin",
      title: "Evil Twin & Rogue Access Points",
      minutes: 50,
      xp: 150,
      objective: "Understand how fake access points trick devices, and how to defend against them.",
      why:
        "An 'evil twin' is a rogue access point impersonating a legitimate network. Devices and people connect to it, letting an attacker intercept traffic or harvest credentials — a potent social-engineering + wireless attack to understand defensively.",
      concepts: [
        {
          title: "How the evil twin works",
          body:
            "The attacker broadcasts an access point with the same name (SSID) as a trusted network, often with a stronger signal. Devices set to auto-connect, or users who don't check, join the fake AP.",
        },
        {
          title: "Captive-portal credential harvesting",
          body:
            "After connecting, victims may be shown a fake login/captive portal that collects Wi-Fi, email or corporate credentials — a blend of wireless and phishing.",
        },
        {
          title: "Why it's hard for users to spot",
          body:
            "SSIDs aren't authenticated in open/PSK networks, so a clone looks identical. This is exactly why enterprise Wi-Fi (802.1X) with server-certificate validation matters.",
        },
      ],
      steps: [
        "On your own equipment, understand how an AP advertises an SSID and why a clone is indistinguishable.",
        "See how auto-connect to remembered open networks enables the attack.",
        "Apply defenses on your devices and networks.",
        "For organizations, note how 802.1X with cert validation breaks the clone.",
      ],
      commands: [
        { cmd: "# Concept only — study on your own kit", desc: "An evil twin clones a trusted SSID to lure connections" },
        { cmd: "# Defense (devices):", desc: "disable auto-join for open networks; forget old open SSIDs" },
        { cmd: "# Defense (org):", desc: "WPA2/3-Enterprise (802.1X) with server-certificate validation" },
      ],
      tools: ["aircrack-ng"],
      defense: [
        "Disable auto-connect to open networks; remove saved open SSIDs.",
        "Use a VPN on untrusted Wi-Fi so intercepted traffic is encrypted.",
        "For organizations, deploy 802.1X with client-side server-certificate validation.",
      ],
      practice: [
        { title: "TryHackMe — Wifi / wireless rooms", url: "https://tryhackme.com/" },
      ],
      quiz: [
        {
          q: "What is an evil twin?",
          options: [
            "A duplicate password",
            "A rogue access point impersonating a trusted network's SSID",
            "A cloned SIM card",
            "A second router for range",
          ],
          answer: 1,
          explain: "It's a fake AP cloning a legitimate SSID to lure devices.",
        },
        {
          q: "Why can't users easily tell the difference?",
          options: [
            "SSIDs are encrypted",
            "SSIDs aren't authenticated in open/PSK networks, so a clone looks identical",
            "Phones warn them",
            "It's a different channel",
          ],
          answer: 1,
          explain: "Without 802.1X cert validation, a cloned SSID is indistinguishable.",
        },
        {
          q: "A strong organizational defense is…",
          options: [
            "A hidden SSID",
            "802.1X with server-certificate validation",
            "A longer PSK",
            "Turning off the guest network",
          ],
          answer: 1,
          explain: "Certificate validation lets clients verify the real network.",
        },
      ],
    },
  ],
};
