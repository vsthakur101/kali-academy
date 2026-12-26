"use client";

import Link from "next/link";
import { useProgress } from "./Progress";
import type { Phase } from "@/lib/types";

export function PhaseView({ phase }: { phase: Phase }) {
  const { completed, ready } = useProgress();
  const done = phase.lessons.filter((l) => completed[l.id]).length;
  const pct = Math.round((done / phase.lessons.length) * 100);

  return (
    <div className="container" style={{ ["--phase-accent" as string]: phase.accent }}>
      <div className="lesson-hero">
        <div className="breadcrumb">
          <Link href="/">Dashboard</Link>
          <span>/</span>
          <span>Phase {phase.number}</span>
        </div>
        <div className="phase-head" style={{ marginBottom: 14 }}>
          <div className="phase-icon">{phase.icon}</div>
          <div>
            <div className="phase-num">Phase {phase.number} · {phase.weeks}</div>
            <h1 style={{ margin: 0, fontSize: "2rem", letterSpacing: "-0.03em" }}>{phase.title}</h1>
          </div>
        </div>
        <p style={{ color: "var(--text-dim)", fontSize: "1.02rem", maxWidth: 680 }}>{phase.summary}</p>
      </div>

      <div className="stat" style={{ margin: "20px 0" }}>
        <div className="label">Phase progress</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 8 }}>
          <div className="bar" style={{ flex: 1 }}>
            <span style={{ width: `${ready ? pct : 0}%`, background: phase.accent }} />
          </div>
          <span style={{ fontWeight: 700 }}>{ready ? done : 0}/{phase.lessons.length}</span>
        </div>
      </div>

      <div className="block">
        <h2><span className="marker">{">"}</span> What you'll be able to do</h2>
        <div className="defense" style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}>
          <ul style={{ listStyle: "none" }}>
            {phase.outcomes.map((o, i) => (
              <li key={i} style={{ paddingLeft: 22, position: "relative", color: "var(--text-dim)", marginBottom: 8 }}>
                <span style={{ position: "absolute", left: 0, color: phase.accent }}>✓</span> {o}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="section-title">Lessons</div>
      {phase.lessons.map((lesson, i) => {
        const isDone = ready && completed[lesson.id];
        return (
          <Link key={lesson.id} href={`/lesson/${lesson.id}`} className="lesson-row">
            <span className={`check ${isDone ? "done" : ""}`}>{isDone ? "✓" : i + 1}</span>
            <div style={{ flex: 1 }}>
              <div className="l-title">{lesson.title}</div>
              <div className="l-meta">{lesson.minutes} min · {lesson.xp} XP · {lesson.concepts.length} concepts · {lesson.quiz.length} quiz questions</div>
            </div>
            <span style={{ color: "var(--text-faint)" }}>→</span>
          </Link>
        );
      })}
      <div style={{ height: 50 }} />
    </div>
  );
}
