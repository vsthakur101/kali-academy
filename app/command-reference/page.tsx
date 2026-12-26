import Link from "next/link";
import { CommandRefView } from "@/components/CommandRefView";

export default function CommandReferencePage() {
  return (
    <div className="container">
      <div className="lesson-hero">
        <div className="breadcrumb">
          <Link href="/">Dashboard</Link>
          <span>/</span>
          <span>Command Reference</span>
        </div>
        <h1>Deep Command Reference</h1>
        <p style={{ color: "var(--text-dim)", maxWidth: 700 }}>
          Not just a list of commands — how each tool actually works, what every important flag does,
          how it behaves, and the gotchas. For each tool: what it does, the mechanism, full syntax,
          a flag table, worked examples with copy buttons, and notes. Search or filter by category.
          Use only on authorized targets.
        </p>
      </div>
      <CommandRefView />
    </div>
  );
}
