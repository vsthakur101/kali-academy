"use client";

import { useState } from "react";
import type { Command } from "@/lib/types";

export function CommandBlock({ command }: { command: Command }) {
  const [copied, setCopied] = useState(false);
  const isComment = command.cmd.trim().startsWith("#");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command.cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard may be blocked; ignore */
    }
  };

  return (
    <div className="cmd">
      <div className="cmd-top">
        <code>{command.cmd}</code>
        {!isComment && (
          <button className={`copy-btn ${copied ? "copied" : ""}`} onClick={copy}>
            {copied ? "✓ Copied" : "Copy"}
          </button>
        )}
      </div>
      <div className="cmd-desc">{command.desc}</div>
    </div>
  );
}
