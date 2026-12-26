"use client";

import Link from "next/link";
import { useProgress } from "./Progress";
import { phases, totalLessons, totalXP } from "@/lib/content";

export function Dashboard() {
  const { completed, xp, streak, ready, reset } = useProgress();
  const doneCount = Object.keys(completed).length;
  const pct = Math.round((doneCount / totalLessons) * 100);

  return (
    <div className="container">
      <section className="hero">
        <h1>
          Learn <span className="grad">offensive security</span>,<br />
          one lab at a time.
        </h1>
        <p>
          A hands-on path from recon and web to network, wireless, mobile, cloud, crypto and
          blue-team defense — with the fix for everything you learn to attack. Built to use
          alongside your Kali VM.
        </p>
      </section>

      <div className="stats">
        <div className="stat">
          <div className="label">Overall progress</div>
          <div className="value">{ready ? pct : 0}%</div>
          <div className="bar" style={{ marginTop: 8 }}>
            <span
              style={{
                width: `${ready ? pct : 0}%`,
                background: "linear-gradient(90deg, var(--accent), var(--purple))",
              }}
            />
          </div>
        </div>
        <div className="stat">
          <div className="label">Lessons done</div>
          <div className="value">
            {ready ? doneCount : 0}
            <span style={{ fontSize: "1rem", color: "var(--text-faint)" }}>/{totalLessons}</span>
          </div>
          <div className="sub">across {phases.length} phases</div>
        </div>
        <div className="stat">
          <div className="label">XP earned</div>
          <div className="value" style={{ color: "var(--amber)" }}>
            {ready ? xp : 0}
          </div>
          <div className="sub">of {totalXP} total</div>
        </div>
        <div className="stat">
          <div className="label">Day streak</div>
          <div className="value" style={{ color: "var(--pink)" }}>
            {ready ? streak : 0}🔥
          </div>
          <div className="sub">keep it going</div>
        </div>
      </div>

      <div className="disclaimer">
        <b>⚠ One rule:</b> only attack systems you own or are explicitly authorized to test —
        your own VMs and lab apps, or platforms like TryHackMe, Hack The Box and PortSwigger.
        Everything here is for learning to build and defend secure systems.
      </div>

      <div className="quick-links">
        <Link href="/guide" className="quick-link">📘 Master Guide</Link>
        <Link href="/command-reference" className="quick-link">⌨ Command Reference</Link>
        <Link href="/case-studies" className="quick-link">🛡 Case Studies</Link>
        <Link href="/cheatsheets" className="quick-link">▚ Cheat Sheets</Link>
        <Link href="/glossary" className="quick-link">📖 Glossary</Link>
        <Link href="/tools" className="quick-link">🧰 Tools</Link>
        <Link href="/search" className="quick-link">🔍 Search</Link>
      </div>

      <div className="section-title">Your learning path</div>
      <div className="phase-grid">
        {phases.map((phase) => {
          const total = phase.lessons.length;
          const done = phase.lessons.filter((l) => completed[l.id]).length;
          const ppct = Math.round((done / total) * 100);
          return (
            <Link
              key={phase.id}
              href={`/phase/${phase.id}`}
              className="phase-card"
              style={{ ["--phase-accent" as string]: phase.accent }}
            >
              <div className="phase-head">
                <div className="phase-icon">{phase.icon}</div>
                <div>
                  <div className="phase-num">Phase {phase.number} · {phase.weeks}</div>
                  <div className="phase-title">{phase.title}</div>
                </div>
                {ready && done === total && <span className="pill done" style={{ marginLeft: "auto" }}>Complete</span>}
              </div>
              <div className="phase-tag">{phase.tagline}</div>
              <div className="phase-meta">
                <span className="chip">📚 {total} lessons</span>
                <div className="phase-progress">
                  <div className="bar">
                    <span style={{ width: `${ready ? ppct : 0}%`, background: phase.accent }} />
                  </div>
                </div>
                <span className="chip">{ready ? done : 0}/{total}</span>
              </div>
            </Link>
          );
        })}
      </div>

      {ready && doneCount > 0 && (
        <div style={{ marginTop: 28 }}>
          <button className="reset-btn" onClick={() => { if (confirm("Reset all progress, XP and streak?")) reset(); }}>
            Reset all progress
          </button>
        </div>
      )}
    </div>
  );
}
