import Link from "next/link";
import { tools } from "@/lib/content";
import type { Tool } from "@/lib/types";

export default function ToolsPage() {
  const categories = Array.from(new Set(tools.map((t) => t.category)));

  return (
    <div className="container">
      <div className="lesson-hero">
        <div className="breadcrumb">
          <Link href="/">Dashboard</Link>
          <span>/</span>
          <span>Tools</span>
        </div>
        <h1>Tool Reference</h1>
        <p style={{ color: "var(--text-dim)", maxWidth: 620 }}>
          The core tools you&apos;ll use across the path, grouped by job. Each shows a one-line
          example to get you started. Use them only on authorized targets.
        </p>
      </div>

      {categories.map((cat) => (
        <div key={cat}>
          <div className="section-title">{cat}</div>
          <div className="tool-grid">
            {tools
              .filter((t: Tool) => t.category === cat)
              .map((t) => (
                <div className="tool-card" key={t.id} id={t.id}>
                  <div className="t-name">
                    {t.name}
                    <span className="t-cat">{t.category}</span>
                  </div>
                  <div className="t-what">{t.what}</div>
                  <div className="t-ex">{t.example}</div>
                </div>
              ))}
          </div>
        </div>
      ))}
      <div style={{ height: 50 }} />
    </div>
  );
}
