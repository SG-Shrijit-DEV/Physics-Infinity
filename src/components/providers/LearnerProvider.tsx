"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_STATE,
  LearnerState,
  loadState,
  saveState,
  touchStreak,
} from "@/lib/state";

interface Ctx {
  state: LearnerState;
  ready: boolean;
  update: (fn: (s: LearnerState) => void) => void;
  setName: (n: string) => void;
  setTrack: (t: LearnerState["track"]) => void;
  reset: () => void;
}

const LearnerContext = createContext<Ctx | null>(null);

export function LearnerProvider({ children }: { children: React.ReactNode }) {
  // Stored progress is read lazily on the client, so the first paint already has it
  // and nothing is written back from an effect body.
  const [state, setState] = useState<LearnerState>(() =>
    typeof window === "undefined" ? DEFAULT_STATE : touchStreak(loadState()),
  );
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    saveState(state);
  }, [state]);

  const update = useCallback((fn: (s: LearnerState) => void) => {
    setState((prev) => {
      const next: LearnerState = JSON.parse(JSON.stringify(prev));
      fn(next);
      touchStreak(next);
      saveState(next);
      return next;
    });
  }, []);

  const setName = useCallback((name: string) => update((s) => { s.name = name.slice(0, 40) || "Explorer"; }), [update]);
  const setTrack = useCallback((track: LearnerState["track"]) => update((s) => { s.track = track; }), [update]);
  const reset = useCallback(() => {
    const fresh = { ...DEFAULT_STATE, joinedAt: Date.now(), lastActive: "" };
    setState(fresh);
    saveState(fresh);
  }, []);

  const value = useMemo<Ctx>(() => ({ state, ready, update, setName, setTrack, reset }), [state, ready, update, setName, setTrack, reset]);

  return <LearnerContext.Provider value={value}>{children}</LearnerContext.Provider>;
}

export function useLearner() {
  const ctx = useContext(LearnerContext);
  if (!ctx) throw new Error("useLearner must be used inside LearnerProvider");
  return ctx;
}
