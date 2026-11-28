"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { useReducedMotion } from "@/components/ReducedMotionProvider";

export default function ReducedMotionToggle() {
  const { t } = useLanguage();
  const { enabled, setEnabled } = useReducedMotion();
  const label = t("accessibility.reduceMotion");

  return (
    <button
      type="button"
      onClick={() => setEnabled(!enabled)}
      aria-label={label}
      aria-pressed={enabled}
      title={label}
      data-cursor="hover"
      className="frost-icon"
    >
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12h8" />
      </svg>
    </button>
  );
}
