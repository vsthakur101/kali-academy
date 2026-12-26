"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";

type ProgressState = {
  completed: Record<string, boolean>;
  xp: number;
  streak: number;
  lastActive: string | null;
};

type Ctx = ProgressState & {
  toggleLesson: (id: string, xp: number) => void;
  isDone: (id: string) => boolean;
  reset: () => void;
  ready: boolean;
};

const KEY = "kali-academy-progress-v1";

const ProgressContext = createContext<Ctx | null>(null);

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string) {
  const d1 = new Date(a + "T00:00:00");
  const d2 = new Date(b + "T00:00:00");
  return Math.round((d2.getTime() - d1.getTime()) / 86400000);
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressState>({
    completed: {},
    xp: 0,
    streak: 0,
    lastActive: null,
  });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ProgressState;
        // recompute streak lapse on load
        if (parsed.lastActive) {
          const gap = daysBetween(parsed.lastActive, todayStr());
          if (gap > 1) parsed.streak = 0;
        }
        setState(parsed);
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const persist = useCallback((next: ProgressState) => {
    setState(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  const bumpStreak = useCallback((s: ProgressState): ProgressState => {
    const today = todayStr();
    if (s.lastActive === today) return s;
    let streak = s.streak;
    if (s.lastActive && daysBetween(s.lastActive, today) === 1) streak += 1;
    else streak = 1;
    return { ...s, streak, lastActive: today };
  }, []);

  const toggleLesson = useCallback(
    (id: string, xp: number) => {
      setState((prev) => {
        const done = !!prev.completed[id];
        const completed = { ...prev.completed };
        let nextXp = prev.xp;
        if (done) {
          delete completed[id];
          nextXp = Math.max(0, nextXp - xp);
        } else {
          completed[id] = true;
          nextXp += xp;
        }
        let next: ProgressState = { ...prev, completed, xp: nextXp };
        if (!done) next = bumpStreak(next);
        try {
          localStorage.setItem(KEY, JSON.stringify(next));
        } catch {
          /* ignore */
        }
        return next;
      });
    },
    [bumpStreak]
  );

  const isDone = useCallback((id: string) => !!state.completed[id], [state.completed]);

  const reset = useCallback(() => {
    persist({ completed: {}, xp: 0, streak: 0, lastActive: null });
  }, [persist]);

  return (
    <ProgressContext.Provider value={{ ...state, toggleLesson, isDone, reset, ready }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
