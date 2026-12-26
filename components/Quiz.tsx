"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/types";

function Question({ q, index }: { q: QuizQuestion; index: number }) {
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <div className="quiz-q">
      <div className="q">
        {index + 1}. {q.q}
      </div>
      {q.options.map((opt, i) => {
        let cls = "quiz-opt";
        if (picked !== null) {
          if (i === q.answer) cls += " correct";
          else if (i === picked) cls += " wrong";
        }
        return (
          <button
            key={i}
            className={cls}
            disabled={picked !== null}
            onClick={() => setPicked(i)}
          >
            {opt}
          </button>
        );
      })}
      {picked !== null && (
        <div className="quiz-explain">
          {picked === q.answer ? "✓ Correct. " : "✗ Not quite. "}
          {q.explain}
        </div>
      )}
    </div>
  );
}

export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  return (
    <div className="quiz">
      {questions.map((q, i) => (
        <Question key={i} q={q} index={i} />
      ))}
    </div>
  );
}
