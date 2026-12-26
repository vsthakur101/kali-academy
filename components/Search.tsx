"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { phases } from "@/lib/content";

type Hit = {
  id: string;
  title: string;
  phaseTitle: string;
  phaseNumber: number;
  accent: string;
  snippet: string;
};

const index = phases.flatMap((phase) =>
  phase.lessons.map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    phaseTitle: phase.title,
    phaseNumber: phase.number,
    accent: phase.accent,
    haystack: [
      lesson.title,
      lesson.objective,
      lesson.why,
      ...lesson.concepts.map((c) => `${c.title} ${c.body}`),
      ...lesson.tools,
      ...lesson.commands.map((c) => c.cmd),
    ]
      .join(" ")
      .toLowerCase(),
    objective: lesson.objective,
  }))
);

export function Search() {
  const [q, setQ] = useState("");

  const results: Hit[] = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (query.length < 2) return [];
    const terms = query.split(/\s+/);
    return index
      .filter((item) => terms.every((t) => item.haystack.includes(t)))
      .map((item) => ({
        id: item.id,
        title: item.title,
        phaseTitle: item.phaseTitle,
        phaseNumber: item.phaseNumber,
        accent: item.accent,
        snippet: item.objective,
      }));
  }, [q]);

  return (
    <div className="container">
      <div className="lesson-hero">
        <div className="breadcrumb">
          <Link href="/">Dashboard</Link>
          <span>/</span>
          <span>Search</span>
        </div>
        <h1>Search lessons</h1>
        <p style={{ color: "var(--text-dim)" }}>
          Find any lesson by topic, tool or command — e.g. &quot;sql&quot;, &quot;nmap&quot;, &quot;privilege&quot;, &quot;jwt&quot;.
        </p>
      </div>

      <input
        className="search-input"
        autoFocus
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Type to search…"
        spellCheck={false}
      />

      <div style={{ marginTop: 20 }}>
        {q.trim().length >= 2 && (
          <div className="section-title" style={{ marginTop: 0 }}>
            {results.length} {results.length === 1 ? "result" : "results"}
          </div>
        )}
        {results.map((r) => (
          <Link
            key={r.id}
            href={`/lesson/${r.id}`}
            className="lesson-row"
            style={{ ["--phase-accent" as string]: r.accent }}
          >
            <span className="check" style={{ borderColor: r.accent, color: r.accent, fontSize: "0.7rem" }}>
              P{r.phaseNumber}
            </span>
            <div style={{ flex: 1 }}>
              <div className="l-title">{r.title}</div>
              <div className="l-meta">{r.phaseTitle} · {r.snippet}</div>
            </div>
            <span style={{ color: "var(--text-faint)" }}>→</span>
          </Link>
        ))}
        {q.trim().length >= 2 && results.length === 0 && (
          <p style={{ color: "var(--text-faint)" }}>No lessons match that. Try a different term.</p>
        )}
      </div>
      <div style={{ height: 50 }} />
    </div>
  );
}
