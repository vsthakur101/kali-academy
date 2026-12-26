"use client";

import Link from "next/link";
import { useProgress } from "./Progress";

export function LessonComplete({
  id,
  xp,
  nextId,
}: {
  id: string;
  xp: number;
  nextId: string | null;
}) {
  const { isDone, toggleLesson, ready } = useProgress();
  const done = ready && isDone(id);

  return (
    <div className="lesson-footer">
      <button
        className={`btn ${done ? "btn-done" : "btn-primary"}`}
        onClick={() => toggleLesson(id, xp)}
      >
        {done ? `✓ Completed  (+${xp} XP)` : `Mark complete  +${xp} XP`}
      </button>
      {nextId ? (
        <Link href={`/lesson/${nextId}`} className="btn">
          Next lesson →
        </Link>
      ) : (
        <Link href="/" className="btn">
          Back to dashboard →
        </Link>
      )}
    </div>
  );
}
