"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

const preferenceKey = "fld:pause-home-motion";
const preferenceEvent = "fld:home-motion-change";
const MotionPaused = createContext(false);
let pausedInMemory = false;

function subscribe(callback: () => void) {
  window.addEventListener(preferenceEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(preferenceEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

function readPreference() {
  try {
    return localStorage.getItem(preferenceKey) === "true";
  } catch {
    return pausedInMemory;
  }
}

export function useHomeMotionPaused() {
  return useContext(MotionPaused);
}

export function HomeMotion({ children }: { children: React.ReactNode }) {
  const paused = useSyncExternalStore(subscribe, readPreference, () => false);

  return (
    <MotionPaused.Provider value={paused}>
      <div className="studio-home" data-motion-paused={paused || undefined}>{children}</div>
    </MotionPaused.Provider>
  );
}

export function HomeMotionControl() {
  const paused = useHomeMotionPaused();

  const toggle = () => {
    pausedInMemory = !paused;
    try {
      localStorage.setItem(preferenceKey, String(pausedInMemory));
    } catch {
      // The preference stays active for the current page when storage is blocked.
    }
    window.dispatchEvent(new Event(preferenceEvent));
  };

  return (
    <button className="home-motion-control" type="button" aria-label="Movimento pausado" aria-pressed={paused} onClick={toggle}>
      <span aria-hidden="true">Movimento <span className="home-motion-status">{paused ? "pausado" : "ativo"}</span><span className="home-motion-system">reduzido</span></span>
    </button>
  );
}
