"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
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

/**
 * True once the component has mounted on the client.
 *
 * `useSyncExternalStore` returns the server snapshot during hydration and the
 * client snapshot immediately after, which is exactly the "am I hydrated?" bit —
 * and it needs no effect that writes state during commit.
 */
const mountedStore = {
  subscribe: () => () => {},
  getClientSnapshot: () => true,
  getServerSnapshot: () => false,
};
function useMounted() {
  return useSyncExternalStore(mountedStore.subscribe, mountedStore.getClientSnapshot, mountedStore.getServerSnapshot);
}

export function LearnerProvider({ children }: { children: React.ReactNode }) {
  // Stored progress is read lazily on the client, so the first paint already has it
  // and nothing is written back from an effect body.
  const [state, setState] = useState<LearnerState>(() =>
    typeof window === "undefined" ? DEFAULT_STATE : touchStreak(loadState()),
  );
  // "ready" means "hydrated on the client", so progress UI never renders server-side.
  const ready = useMounted();

  // First visit: the streak is touched and the record is written once. This effect
  // writes to storage only — it never sets state, so it cannot cascade a render.
  useEffect(() => {
    saveState(state);
    // Only on mount: later changes are persisted inside `update`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Every mutation writes through to storage in the same update, so there is no
  // separate "persist the state" effect to keep in sync.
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
