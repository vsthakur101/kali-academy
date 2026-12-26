"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { glossary } from "@/lib/content/glossary";

export function GlossaryView() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(glossary.map((t) => t.category)))],
    []
  );

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return glossary
      .filter((t) => cat === "All" || t.category === cat)
      .filter(
        (t) =>
          query.length === 0 ||
          t.term.toLowerCase().includes(query) ||
          t.definition.toLowerCase().includes(query)
      )
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [q, cat]);

  return (
    <div className="container">
      <div className="lesson-hero">
        <div className="breadcrumb">
          <Link href="/">Dashboard</Link>
          <span>/</span>
          <span>Glossary</span>
        </div>
        <h1>Security Glossary</h1>
        <p style={{ color: "var(--text-dim)" }}>
          {glossary.length} terms you&apos;ll meet across the path — search or filter by area.
        </p>
      </div>

      <input
        className="search-input"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search terms and definitions…"
        spellCheck={false}
      />

      <div className="tag-row" style={{ margin: "16px 0 8px" }}>
        {categories.map((c) => (
          <button
            key={c}
            className="tag"
            onClick={() => setCat(c)}
            style={
              cat === c
                ? { borderColor: "var(--accent)", color: "var(--accent)", cursor: "pointer" }
                : { cursor: "pointer" }
            }
          >
            {c}
          </button>
        ))}
      </div>

      <div className="section-title" style={{ marginTop: 16 }}>
        {filtered.length} {filtered.length === 1 ? "term" : "terms"}
      </div>

      {filtered.map((t) => (
        <div className="concept" key={t.term}>
          <h3 style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {t.term}
            <span className="t-cat" style={{ fontSize: "0.68rem" }}>{t.category}</span>
          </h3>
          <p>{t.definition}</p>
        </div>
      ))}
      {filtered.length === 0 && (
        <p style={{ color: "var(--text-faint)" }}>No terms match that.</p>
      )}
      <div style={{ height: 50 }} />
    </div>
  );
}
