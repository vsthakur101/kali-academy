import Link from "next/link";
import { caseStudies, aiAttackTrends, aiDefenseTrends } from "@/lib/content/casestudies";

const catColor: Record<string, string> = {
  "Supply chain": "#38bdf8",
  Espionage: "#f472b6",
  "AI-powered": "#a78bfa",
  "Social engineering": "#fb923c",
  Extortion: "#f87171",
};

export default function CaseStudiesPage() {
  return (
    <div className="container">
      <div className="lesson-hero">
        <div className="breadcrumb">
          <Link href="/">Dashboard</Link>
          <span>/</span>
          <span>Case Studies</span>
        </div>
        <h1>Case Studies &amp; Threat Intel</h1>
        <p style={{ color: "var(--text-dim)", maxWidth: 680 }}>
          Real attacks on major technology companies — what happened, how they were caught, how the
          defenders responded, and what to learn. Then a look at how AI is reshaping both sides.
          Studying real incidents is how you build the instincts the rest of this course trains.
        </p>
      </div>

      <div className="disclaimer">
        <b>How to read these:</b> each case is condensed from public reporting (sources linked). The
        goal isn&apos;t to copy techniques — it&apos;s to understand the chain of events and the controls that
        would have broken it.
      </div>

      {caseStudies.map((c) => {
        const accent = catColor[c.category] ?? "#38bdf8";
        return (
          <div
            key={c.id}
            id={c.id}
            className="block"
            style={{ ["--phase-accent" as string]: accent }}
          >
            <div
              className="phase-card"
              style={{ ["--phase-accent" as string]: accent, cursor: "default" }}
            >
              <div className="phase-head" style={{ marginBottom: 8 }}>
                <div>
                  <div className="phase-num" style={{ color: accent }}>
                    {c.category} · {c.year}
                  </div>
                  <div className="phase-title">{c.name}</div>
                </div>
              </div>
              <p style={{ color: "var(--text-dim)", fontSize: "0.85rem", marginBottom: 10 }}>
                <b style={{ color: "var(--text)" }}>Target:</b> {c.target}
                <br />
                <b style={{ color: "var(--text)" }}>Attributed to:</b> {c.actor}
              </p>
              <p style={{ marginBottom: 16 }}>{c.summary}</p>

              <h3 style={{ fontSize: "0.95rem", marginBottom: 8 }}>How the attack worked</h3>
              <ol className="steps" style={{ marginBottom: 16 }}>
                {c.attack.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ol>

              <h3 style={{ fontSize: "0.95rem", marginBottom: 6 }}>How it was detected</h3>
              <p style={{ color: "var(--text-dim)", marginBottom: 16 }}>{c.detection}</p>

              <div
                className="defense"
                style={{ marginBottom: 16, ["--phase-accent" as string]: "#34d399" }}
              >
                <h3 style={{ fontSize: "0.95rem", marginBottom: 8, color: "var(--green)" }}>
                  🛡 How they defended / responded
                </h3>
                <ul style={{ listStyle: "none" }}>
                  {c.defense.map((d, i) => (
                    <li
                      key={i}
                      style={{ paddingLeft: 22, position: "relative", color: "var(--text-dim)", marginBottom: 8 }}
                    >
                      <span style={{ position: "absolute", left: 0 }}>🛡</span> {d}
                    </li>
                  ))}
                </ul>
              </div>

              <h3 style={{ fontSize: "0.95rem", marginBottom: 8 }}>Lessons</h3>
              <ul style={{ listStyle: "none", marginBottom: 16 }}>
                {c.lessons.map((l, i) => (
                  <li
                    key={i}
                    style={{ paddingLeft: 22, position: "relative", color: "var(--text-dim)", marginBottom: 6 }}
                  >
                    <span style={{ position: "absolute", left: 0, color: accent }}>→</span> {l}
                  </li>
                ))}
              </ul>

              <div className="tag-row">
                {c.sources.map((s, i) => (
                  <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="tag">
                    {s.title} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>
        );
      })}

      <div className="section-title">AI in cybersecurity — the double-edged sword</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="ai-grid">
        <div className="block" style={{ margin: 0 }}>
          <h2 style={{ color: "var(--red)" }}>
            <span className="marker" style={{ color: "var(--red)" }}>⚔</span> How attackers use AI
          </h2>
          {aiAttackTrends.map((t, i) => (
            <div className="concept" key={i}>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </div>
          ))}
        </div>
        <div className="block" style={{ margin: 0 }}>
          <h2 style={{ color: "var(--green)" }}>
            <span className="marker" style={{ color: "var(--green)" }}>🛡</span> How defenders use AI
          </h2>
          {aiDefenseTrends.map((t, i) => (
            <div className="concept" key={i}>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: 50 }} />
    </div>
  );
}
