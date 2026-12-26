import Link from "next/link";
import { masterGuideIntro, masterGuideSections } from "@/lib/content/masterguide";
import { Checklist } from "@/components/Checklist";

export default function GuidePage() {
  return (
    <div className="container">
      <div className="lesson-hero">
        <div className="breadcrumb">
          <Link href="/">Dashboard</Link>
          <span>/</span>
          <span>Master Guide</span>
        </div>
        <h1>How to Learn Everything Here</h1>
        <div className="lesson-objective">{masterGuideIntro}</div>
      </div>

      {masterGuideSections.map((s, i) => (
        <div className="block" key={i}>
          <h2>
            <span className="marker">{String(i + 1).padStart(2, "0")}</span> {s.heading}
          </h2>
          <p style={{ color: "var(--text-dim)", marginBottom: s.points ? 12 : 0 }}>{s.body}</p>
          {s.points && (
            <div className="concept">
              <ul style={{ listStyle: "none" }}>
                {s.points.map((p, j) => (
                  <li
                    key={j}
                    style={{ paddingLeft: 20, position: "relative", color: "var(--text-dim)", marginBottom: 8 }}
                  >
                    <span style={{ position: "absolute", left: 0, color: "var(--accent)" }}>›</span> {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}

      <div className="section-title">Your to-do checklist</div>
      <p style={{ color: "var(--text-dim)", marginBottom: 16 }}>
        A concrete, tickable path from zero to job-ready. It saves in your browser, so your progress
        is here when you come back.
      </p>
      <Checklist />

      <div style={{ height: 50 }} />
    </div>
  );
}
