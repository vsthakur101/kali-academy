"use client";

import { useEffect, useRef, useState } from "react";

export function LabNotes({ lessonId, lessonTitle }: { lessonId: string; lessonTitle: string }) {
  const key = `kali-academy-notes-${lessonId}`;
  const [value, setValue] = useState("");
  const [saved, setSaved] = useState(false);
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) setValue(raw);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, [key]);

  const onChange = (v: string) => {
    setValue(v);
    setSaved(false);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      try {
        localStorage.setItem(key, v);
        setSaved(true);
        setTimeout(() => setSaved(false), 1500);
      } catch {
        /* ignore */
      }
    }, 500);
  };

  const download = () => {
    const stamp = new Date().toISOString().slice(0, 10);
    const body = `# Lab notes — ${lessonTitle}\nDate: ${stamp}\n\n${value}\n`;
    const blob = new Blob([body], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `notes-${lessonId}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="block">
      <h2>
        <span className="marker">✎</span> Your lab notes
        <span style={{ fontSize: "0.78rem", color: "var(--text-faint)", fontWeight: 400, marginLeft: 8 }}>
          {ready && saved ? "saved ✓" : "autosaves locally"}
        </span>
      </h2>
      <p style={{ color: "var(--text-dim)", fontSize: "0.9rem", marginBottom: 12 }}>
        Record what you found, the commands that worked, and the fix. This is the habit that turns into
        real pentest reports — write it as if someone else has to act on it.
      </p>
      <textarea
        className="notes-area"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={"What I tried:\n\nWhat I found:\n\nImpact:\n\nFix / remediation:"}
        spellCheck={false}
      />
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
        <button className="btn" onClick={download} disabled={!value.trim()}>
          ↓ Export as .md
        </button>
      </div>
    </div>
  );
}
