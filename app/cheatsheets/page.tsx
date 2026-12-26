import Link from "next/link";
import { cheatsheets } from "@/lib/content/cheatsheets";
import { CommandBlock } from "@/components/CommandBlock";

export default function CheatSheetsPage() {
  return (
    <div className="container">
      <div className="lesson-hero">
        <div className="breadcrumb">
          <Link href="/">Dashboard</Link>
          <span>/</span>
          <span>Cheat Sheets</span>
        </div>
        <h1>Cheat Sheets</h1>
        <p style={{ color: "var(--text-dim)", maxWidth: 640 }}>
          Fast command references for each area, with copy buttons. Use only on systems you own or
          are authorized to test.
        </p>
      </div>

      {cheatsheets.map((sheet) => (
        <div
          key={sheet.id}
          id={sheet.id}
          className="block"
          style={{ ["--phase-accent" as string]: sheet.accent }}
        >
          <h2>
            <span className="marker" style={{ color: sheet.accent }}>▚</span> {sheet.title}
          </h2>
          <p style={{ color: "var(--text-dim)", fontSize: "0.9rem", marginBottom: 14 }}>{sheet.intro}</p>
          {sheet.commands.map((c, i) => (
            <CommandBlock key={i} command={c} />
          ))}
        </div>
      ))}
      <div style={{ height: 50 }} />
    </div>
  );
}
