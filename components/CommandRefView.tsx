"use client";

import { useMemo, useState } from "react";
import { toolRefs } from "@/lib/content/commandref";
import { CommandBlock } from "@/components/CommandBlock";

export function CommandRefView() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(toolRefs.map((t) => t.category))).sort()],
    []
  );

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return toolRefs.filter((t) => {
      if (cat !== "All" && t.category !== cat) return false;
      if (!query) return true;
      const hay = [
        t.name,
        t.category,
        t.whatItDoes,
        t.howItWorks,
        ...t.flags.map((f) => `${f.flag} ${f.what}`),
        ...t.examples.map((e) => `${e.cmd} ${e.desc}`),
      ]
        .join(" ")
        .toLowerCase();
      return query.split(/\s+/).every((term) => hay.includes(term));
    });
  }, [q, cat]);

  return (
    <div>
      <input
        className="search-input"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search tools, flags or commands… (e.g. 'scan', '-sV', 'handshake', 'TLS')"
        spellCheck={false}
      />

      <div className="tag-row" style={{ margin: "14px 0 6px" }}>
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

      <div className="section-title" style={{ marginTop: 14 }}>
        {filtered.length} {filtered.length === 1 ? "tool" : "tools"}
      </div>

      {filtered.map((t) => (
        <div key={t.id} id={t.id} className="block" style={{ ["--phase-accent" as string]: t.accent }}>
          <div className="phase-card" style={{ ["--phase-accent" as string]: t.accent, cursor: "default" }}>
            <div className="phase-head" style={{ marginBottom: 8 }}>
              <div>
                <div className="phase-num" style={{ color: t.accent }}>{t.category}</div>
                <div className="phase-title">{t.name}</div>
              </div>
            </div>

            <h3 style={{ fontSize: "0.95rem", margin: "4px 0 4px" }}>What it does</h3>
            <p style={{ color: "var(--text-dim)", marginBottom: 12 }}>{t.whatItDoes}</p>

            <h3 style={{ fontSize: "0.95rem", marginBottom: 4 }}>How it works</h3>
            <p style={{ color: "var(--text-dim)", marginBottom: 12 }}>{t.howItWorks}</p>

            <h3 style={{ fontSize: "0.95rem", marginBottom: 6 }}>Syntax</h3>
            <div className="t-ex" style={{ marginBottom: 14 }}>{t.syntax}</div>

            <h3 style={{ fontSize: "0.95rem", marginBottom: 8 }}>Key flags &amp; what they do</h3>
            <div className="flag-table" style={{ marginBottom: 16 }}>
              {t.flags.map((f, i) => (
                <div className="flag-row" key={i}>
                  <code className="flag-name">{f.flag}</code>
                  <span className="flag-what">{f.what}</span>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: "0.95rem", marginBottom: 8 }}>Worked examples</h3>
            {t.examples.map((c, i) => (
              <CommandBlock key={i} command={c} />
            ))}

            <h3 style={{ fontSize: "0.95rem", margin: "14px 0 8px" }}>How it behaves</h3>
            <ul style={{ listStyle: "none", marginBottom: 14 }}>
              {t.behaviour.map((b, i) => (
                <li key={i} style={{ paddingLeft: 20, position: "relative", color: "var(--text-dim)", marginBottom: 6 }}>
                  <span style={{ position: "absolute", left: 0, color: t.accent }}>›</span> {b}
                </li>
              ))}
            </ul>

            <div className="disclaimer" style={{ margin: 0 }}>
              <b>Watch out:</b>
              <ul style={{ listStyle: "none", marginTop: 6 }}>
                {t.gotchas.map((g, i) => (
                  <li key={i} style={{ paddingLeft: 18, position: "relative", marginBottom: 4 }}>
                    <span style={{ position: "absolute", left: 0 }}>•</span> {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
      {filtered.length === 0 && <p style={{ color: "var(--text-faint)" }}>No tools match that.</p>}
      <div style={{ height: 50 }} />
    </div>
  );
}
