"use client";

import Link from "next/link";
import { useProgress } from "./Progress";
import { totalXP } from "@/lib/content";

export function Nav() {
  const { xp, streak, ready } = useProgress();
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link href="/" className="nav-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Kali Academy logo" width={30} height={30} className="nav-logo-img" />
          <span>Kali Academy</span>
        </Link>
        <div className="nav-links">
          <Link href="/" className="nav-link hide-sm">Dashboard</Link>
          <Link href="/guide" className="nav-link hide-sm">Guide</Link>
          <Link href="/command-reference" className="nav-link hide-sm">Commands</Link>
          <Link href="/case-studies" className="nav-link hide-sm">Case Studies</Link>
          <Link href="/cheatsheets" className="nav-link hide-sm">Cheat Sheets</Link>
          <Link href="/glossary" className="nav-link hide-sm">Glossary</Link>
          <Link href="/search" className="nav-link hide-sm">Search</Link>
          <span className="xp-badge streak" title="Day streak">
            <span className="dot">◆</span>
            {ready ? streak : 0}d
          </span>
          <span className="xp-badge" title="Experience points">
            <span className="dot">★</span>
            {ready ? xp : 0}
            <span style={{ color: "var(--text-faint)", fontWeight: 500 }}>/{totalXP}</span>
          </span>
        </div>
      </div>
    </nav>
  );
}
