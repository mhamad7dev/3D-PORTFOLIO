"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type ReducedMotionContextValue = {
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
};

const STORAGE_KEY = "portfolio-reduced-motion";
const ReducedMotionContext = createContext<ReducedMotionContextValue | null>(
  null
);

export const REDUCED_MOTION_BOOT_SCRIPT = `(function(){try{var p=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});var r=p==="true"||p==="false"?p==="true":window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.documentElement.dataset.reducedMotion=String(r)}catch(e){document.documentElement.dataset.reducedMotion=String(window.matchMedia("(prefers-reduced-motion: reduce)").matches)}})();`;

export default function ReducedMotionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [enabled, setEnabledState] = useState(false);
  const userChoiceRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      // The OS preference remains available when storage is disabled.
    }

    const apply = (next: boolean) => {
      setEnabledState(next);
      document.documentElement.dataset.reducedMotion = String(next);
    };

    if (stored === "true" || stored === "false") {
      apply(stored === "true");
      return;
    }

    apply(media.matches);
    const onPreferenceChange = (event: MediaQueryListEvent) => {
      if (userChoiceRef.current) return;
      apply(event.matches);
    };
    media.addEventListener("change", onPreferenceChange);
    return () => media.removeEventListener("change", onPreferenceChange);
  }, []);

  const setEnabled = useCallback((next: boolean) => {
    userChoiceRef.current = true;
    setEnabledState(next);
    document.documentElement.dataset.reducedMotion = String(next);
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // The selection still applies for the current page view.
    }
  }, []);

  return (
    <ReducedMotionContext.Provider value={{ enabled, setEnabled }}>
      {children}
    </ReducedMotionContext.Provider>
  );
}

export function useReducedMotion() {
  const context = useContext(ReducedMotionContext);
  if (!context) {
    throw new Error(
      "useReducedMotion must be used within ReducedMotionProvider"
    );
  }
  return context;
}
