// Runtime validation coverage for portfolio contact, accessibility, and project details.
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import CopyEmail from "@/components/CopyEmail";
import LanguageProvider from "@/components/LanguageProvider";
import ProjectModal from "@/components/ProjectModal";
import ReducedMotionProvider from "@/components/ReducedMotionProvider";
import ReducedMotionToggle from "@/components/ReducedMotionToggle";

vi.mock("lenis/react", () => ({ useLenis: () => null }));
vi.mock("@/components/Carousel", () => ({ default: () => null }));

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
  );
});

afterEach(() => {
  cleanup();
  Reflect.deleteProperty(navigator, "clipboard");
  vi.unstubAllGlobals();
});

describe("portfolio features", () => {
  it("copies the email and announces success", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(
      <LanguageProvider>
        <CopyEmail email="hello@example.com">نسخ البريد</CopyEmail>
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /نسخ البريد/ }));

    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toContain("تم نسخ البريد")
    );
    expect(writeText).toHaveBeenCalledWith("hello@example.com");
  });

  it("announces when clipboard access fails", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
    });

    render(
      <LanguageProvider>
        <CopyEmail email="hello@example.com">نسخ البريد</CopyEmail>
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: /نسخ البريد/ }));

    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toContain("تعذر نسخ البريد")
    );
  });

  it("persists the reduced-motion preference when toggled", async () => {
    render(
      <ReducedMotionProvider>
        <LanguageProvider>
          <ReducedMotionToggle />
        </LanguageProvider>
      </ReducedMotionProvider>
    );

    const toggle = screen.getByRole("button", { name: "تقليل الحركة" });
    fireEvent.click(toggle);

    await waitFor(() => expect(toggle.getAttribute("aria-pressed")).toBe("true"));
    expect(document.documentElement.dataset.reducedMotion).toBe("true");
    expect(localStorage.getItem("portfolio-reduced-motion")).toBe("true");
  });

  it("shows scannable project features in the details dialog", () => {
    render(
      <LanguageProvider>
        <ProjectModal
          project={{
            num: "01",
            name: { ar: "مشروع تجريبي", en: "Sample project" },
            stack: ["JavaScript"],
            desc: { ar: "وصف مختصر", en: "Short description" },
            details: { ar: "تفاصيل", en: "Details" },
            features: [{ ar: "توقعات الطقس", en: "Weather forecast" }],
          }}
          onClose={() => {}}
        />
      </LanguageProvider>
    );

    expect(screen.getByText("أبرز الميزات")).not.toBeNull();
    expect(screen.getByText("توقعات الطقس")).not.toBeNull();
  });
});
