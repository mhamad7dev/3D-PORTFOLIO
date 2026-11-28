"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

type Props = {
  email: string;
  className?: string;
  children: React.ReactNode;
};

export default function CopyEmail({ email, className, children }: Props) {
  const [status, setStatus] = useState<"copied" | "failed" | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const { t } = useLanguage();

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    },
    []
  );

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setStatus(null), 2400);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        data-cursor="hover"
        className={className}
        aria-label={`${t("contact.copyEmail")} ${email}`}
      >
        {children}
      </button>
      <div
        className="toast"
        data-show={status !== null}
        role="status"
        aria-live="polite"
      >
        {status === "copied"
          ? `${t("contact.emailToast")} · ${email}`
          : status === "failed"
            ? t("contact.emailCopyFailed")
            : null}
      </div>
    </>
  );
}
