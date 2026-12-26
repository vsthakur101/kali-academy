"use client";

import { useEffect, useState, useCallback } from "react";
import { masterGuideTodos } from "@/lib/content/masterguide";

const KEY = "kali-academy-todos-v1";

export function Checklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setDone(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const toggle = useCallback((id: string) => {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (!next[id]) delete next[id];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const total = masterGuideTodos.reduce((n, g) => n + g.items.length, 0);
  const completed = ready ? Object.keys(done).length : 0;
  const pct = Math.round((completed / total) * 100);

  return (
    <div>
      <div className="stat" style={{ marginBottom: 20 }}>
        <div className="label">Checklist progress</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 8 }}>
          <div className="bar" style={{ flex: 1 }}>
            <span
              style={{
                width: `${pct}%`,
                background: "linear-gradient(90deg, var(--accent), var(--green))",
              }}
            />
          </div>
          <span style={{ fontWeight: 700 }}>{completed}/{total}</span>
        </div>
      </div>

      {masterGuideTodos.map((g) => (
        <div key={g.group} className="block" style={{ marginTop: 20 }}>
          <h2>
            <span className="marker">☑</span> {g.group}
          </h2>
          {g.items.map((item) => {
            const isDone = ready && done[item.id];
            return (
              <button
                key={item.id}
                onClick={() => toggle(item.id)}
                className="lesson-row"
                style={{ width: "100%", textAlign: "left", cursor: "pointer", background: "var(--bg-card)" }}
              >
                <span className={`check ${isDone ? "done" : ""}`}>{isDone ? "✓" : ""}</span>
                <span
                  style={{
                    flex: 1,
                    color: isDone ? "var(--text-faint)" : "var(--text)",
                    textDecoration: isDone ? "line-through" : "none",
                  }}
                >
                  {item.text}
                </span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
