"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import SmoothScroll from "@/components/smooth-scroll";
import Reveal from "@/components/Reveal";
import SectionNav from "@/components/SectionNav";
import SeasonPicker from "@/components/SeasonPicker";
import LanguagePicker from "@/components/LanguagePicker";
import ProjectModal, {
  type ProjectDetail,
} from "@/components/ProjectModal";
import CopyEmail from "@/components/CopyEmail";
import ReducedMotionToggle from "@/components/ReducedMotionToggle";
import { useReducedMotion } from "@/components/ReducedMotionProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { useIsMobile } from "@/lib/useIsMobile";
import { SKILLS_FLAT } from "@/lib/skills";
import type { Lang } from "@/lib/i18n";

const FrozenKeyboard = dynamic(() => import("@/components/FrozenKeyboard"), {
  ssr: false,
});

const GITHUB_URL = "https://github.com/mhamad7dev";
const INSTAGRAM_URL = "https://www.instagram.com/mhamad.adil.dev/";
const TELEGRAM_URL = "https://t.me/Mhamad7Dev";
const EMAIL = "mohamadinocraft12@gmail.com";
const CV_URL = "/mohamed-adel-cv.pdf";

// Localised content lives in `{ ar, en }` objects inside these arrays so the
// page can be a straightforward array.map() at render time. Tech names stay
// as plain strings (they're brand names, not localised).
type Project = ProjectDetail & {
  align: "left" | "right";
  section: "project1" | "project2" | "project3";
};

const projects: Project[] = [
  {
    num: "01",
    name: {
      ar: "لوحة الطقس المتقدمة",
      en: "Advanced Weather Dashboard",
    },
    stack: ["HTML5", "CSS3", "JavaScript", "Chart.js", "Font Awesome", "Open-Meteo API"],
    desc: {
      ar: "لوحة تعرض حالة الطقس الحالية والتوقعات بالساعة ولأسبوع، مع رسوم بيانية وبيانات جودة الهواء.",
      en: "A weather dashboard with current conditions, hourly and weekly forecasts, charts, and air-quality data.",
    },
    details: {
      ar: "تجمع هذه اللوحة حالة الطقس الحالية، ورسماً بيانياً للتوقعات بالساعة، وتوقعات الأيام السبعة القادمة، ومؤشرات جودة الهواء. تستخدم Open-Meteo كمصدر مجاني وموثوق لبيانات الطقس وجودة الهواء، وChart.js لعرض التغيرات بالساعة، وFont Awesome للأيقونات.",
      en: "A weather experience bringing together current conditions, an hourly forecast chart, a seven-day outlook, and air-quality metrics. It uses Open-Meteo as a free source for weather and air-quality data, Chart.js for hourly visualisation, and Font Awesome for icons.",
    },
    features: [
      { ar: "عرض حالة الطقس الحالية.", en: "Current weather conditions." },
      { ar: "توقعات الطقس بالساعة ولسبعة أيام.", en: "Hourly and seven-day forecasts." },
      { ar: "مؤشرات جودة الهواء.", en: "Air-quality indicators." },
    ],
    url: "https://mhamad7dev.github.io/Advanced-Weather-Dashboard-/",
    github: "https://github.com/mhamad7dev/Advanced-Weather-Dashboard-",
    media: [
      "/projects/weather-dashboard/overview.png",
      "/projects/weather-dashboard/forecast.png",
    ],
    highlights: ["html5", "css", "javascript", "chartdotjs", "fontawesome"],
    align: "left",
    section: "project1",
  },
  {
    num: "02",
    name: {
      ar: "الموقع الشخصي لمحمد عادل",
      en: "Mohamed Adel Portfolio",
    },
    stack: ["HTML5", "CSS3", "JavaScript", "Node.js"],
    desc: {
      ar: "موقع شخصي للتعريف بي واستعراض مشاريعي والتقنيات التي أستخدمها وطرق التواصل معي.",
      en: "A personal website showcasing my profile, projects, technologies, and ways to get in touch.",
    },
    details: {
      ar: "موقع شخصي يعرض نبذة عني وملفي كمطور ومشاريعي وبيانات التواصل. بُنيت الواجهة باستخدام HTML وCSS وJavaScript، ويستخدم خادماً مطوراً باستخدام Node.js. يتوفر مستودع الواجهة ومستودع منفصل لكود الخادم.",
      en: "A web portfolio built to share my introduction, developer profile, projects, and contact details. The interface uses HTML, CSS, and JavaScript, with a Node.js server.",
    },
    features: [
      { ar: "نبذة تعريفية وملف المطور.", en: "Personal introduction and developer profile." },
      { ar: "عرض المشاريع وروابطها.", en: "Project showcase with links." },
      { ar: "قسم للتواصل.", en: "Contact section." },
    ],
    url: "https://mhamad7dev.github.io/Mhamad-Dev-Portfolio/",
    github: "https://github.com/mhamad7dev/Mhamad-Dev-Portfolio",
    serverGithub: "https://github.com/mhamad7dev/Secure-Portfolio",
    media: [
      "/projects/portfolio/home.png",
      "/projects/portfolio/contact.png",
      "/projects/portfolio/profile.png",
    ],
    highlights: ["html5", "css", "javascript", "nodedotjs"],
    align: "right",
    section: "project2",
  },
  {
    num: "03",
    name: {
      ar: "الساعة الرقمية",
      en: "Digital Clock",
    },
    stack: ["HTML5", "CSS3", "JavaScript"],
    desc: {
      ar: "ساعة رقمية تدعم تنسيق 12 أو 24 ساعة، وساعة إيقاف ومؤقتاً، مع واجهة قابلة للتخصيص.",
      en: "A digital clock with 12- or 24-hour time, a stopwatch, and a timer in a customisable interface.",
    },
    details: {
      ar: "تطبيق ساعة مبني باستخدام HTML وCSS وJavaScript. يتضمن ساعة مباشرة، وخيار عرض الوقت بنظام 12 أو 24 ساعة، وساعة إيقاف ومؤقتاً، بالإضافة إلى خيارات المظهر والصوت.",
      en: "A clock app made with HTML, CSS, and JavaScript. It includes a live clock, 12- or 24-hour format selection, a stopwatch, and a timer, plus theme and sound controls.",
    },
    features: [
      { ar: "عرض الوقت بنظام 12 أو 24 ساعة.", en: "12- or 24-hour time display." },
      { ar: "ساعة إيقاف ومؤقت.", en: "Stopwatch and timer." },
      { ar: "خيارات للمظهر والصوت.", en: "Theme and sound controls." },
    ],
    url: "https://mhamad7dev.github.io/Digital-Clock/",
    github: "https://github.com/mhamad7dev/Digital-Clock",
    media: [
      "/projects/digital-clock/clock.png",
      "/projects/digital-clock/stopwatch.png",
      "/projects/digital-clock/timer.png",
    ],
    highlights: ["html5", "css", "javascript"],
    align: "right",
    section: "project3",
  },
];

function pick<T>(loc: { ar: T; en: T }, lang: Lang): T {
  return loc[lang];
}

// Hero name split per word so each can rise independently. Whitespace
// preserved as its own span so the line wraps naturally if needed.
function HeroWord({
  text,
  delay,
  className = "",
}: {
  text: string;
  delay: number;
  className?: string;
}) {
  return (
    <span className={`hero-word ${className}`}>
      <span style={{ animationDelay: `${delay}ms` }}>{text}</span>
    </span>
  );
}

export default function Home() {
  const { t, lang } = useLanguage();
  const { enabled: reducedMotion } = useReducedMotion();
  const isMobile = useIsMobile();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <SmoothScroll>
      <div className="relative">
        {/* Desktop: persistent 3D scene fullscreen behind content. On mobile
            the canvas lives inside the hero instead (see below) so it scrolls
            away and the rest of the page is clean, fast 2D. */}
        {!isMobile && !reducedMotion && (
          <div className="fixed inset-0 z-0">
            <FrozenKeyboard />
          </div>
        )}

        {/* Header */}
        <header className="fixed top-0 inset-x-0 z-50 px-6 sm:px-10 md:px-14 py-5 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-3 pointer-events-auto">
            <span
              data-cursor="hover"
              className="text-sm font-semibold tracking-tight text-ice-100 whitespace-nowrap"
            >
              Mohamed Adel
            </span>
            {/* Wrapper (not the pill itself) carries the hide: .status-pill
                hard-sets display:inline-flex, which beats Tailwind's .hidden
                due to CSS source order, so hiding must happen on a parent. */}
            <span className="hidden md:inline-flex">
              <span className="status-pill">{t("header.availability")}</span>
            </span>
          </div>
          <div className="flex items-center gap-2 pointer-events-auto">
            <SeasonPicker />
            <ReducedMotionToggle />
            <span className="hidden md:inline-flex">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="frost-btn py-1.5! px-3! text-xs!"
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden>
                <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              <span>GitHub</span>
            </a>
            </span>
            <LanguagePicker />
          </div>
        </header>

        <SectionNav />

        <main className="relative z-10 pointer-events-none">
          {/* Hero */}
          <section
            data-kb-section="hero"
            className="min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14"
          >
            {/* Mobile-only 3D centerpiece. Lives inside the hero (scrolls away
                with it) and takes pointer events so keycaps are tappable. */}
            {isMobile && !reducedMotion && (
              <div className="w-full h-[34vh] mt-12 -mb-4 pointer-events-auto">
                <FrozenKeyboard mobile />
              </div>
            )}
            <div className="mt-2 md:mt-20">
              <p
                className="text-[11px] uppercase tracking-[0.3em] text-ice-300 mb-5 fade-in-up"
                style={{ ["--d" as string]: "0ms" }}
              >
                {t("hero.greeting")}
              </p>
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[8.5rem] font-bold tracking-[-0.03em] text-ice-50 leading-[0.92] whitespace-nowrap">
                <HeroWord text="Mohamed" delay={120} />
                <br />
                <HeroWord text="Adel" delay={260} className="text-ice-400" />
              </h1>
              <p
                className="mt-8 text-base sm:text-lg md:text-xl text-ice-200 max-w-xl leading-relaxed fade-in-up"
                style={{ ["--d" as string]: "520ms" }}
              >
                {t("hero.roleLine")}
                <br />
                {t("hero.tagline")}
              </p>

              {/* CTAs */}
              <div
                className="mt-10 flex flex-wrap items-center gap-3 pointer-events-auto fade-in-up"
                style={{ ["--d" as string]: "700ms" }}
              >
                <a
                  href={CV_URL}
                  download="Mohamed-Adel-CV.pdf"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn frost-btn--primary"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
                    <path d="M14 3v5h5" />
                  </svg>
                  {t("hero.cv")}
                </a>
                <button
                  type="button"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn"
                  onClick={() =>
                    document
                      .querySelector<HTMLElement>(
                        '[data-kb-section="contact"]'
                      )
                      ?.scrollIntoView({
                        behavior: reducedMotion ? "auto" : "smooth",
                        block: "start",
                      })
                  }
                >
                  {t("hero.hire")}
                </button>
                {/* Mobile-only full-width break: forces the social icons onto
                    their own row below the two primary buttons. Hidden on md+
                    so desktop keeps everything on a single line. */}
                <div className="basis-full h-0 md:hidden" aria-hidden />
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="Email"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Animated scroll indicator at bottom */}
            <div
              className="mt-10 md:mt-auto flex items-center gap-3 fade-in-up"
              style={{ ["--d" as string]: "900ms" }}
            >
              <span className="scroll-indicator">
                <span>{t("hero.scroll")}</span>
                <span className="scroll-indicator__rail" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.25em] text-ice-400 hidden sm:inline">
                {t("hero.keysHint")}
              </span>
            </div>
          </section>

          {/* Stack — desktop relies on the 200vh scroll + sticky title while
              the keyboard does the talking on hover. On mobile (md:) that
              choreography is gone, so we drop the tall scroll and render a
              real, legible skills grid with the same taglines. */}
          <section
            data-kb-section="stack"
            className="relative md:min-h-[200vh] p-6 sm:p-10 md:p-14"
          >
            <div className="relative md:h-[150vh]">
              <div className="md:sticky md:top-28 text-center">
                <Reveal>
                  <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                    {t("stack.title")}
                  </h2>
                </Reveal>
                <Reveal delay={120}>
                  <p className="mt-3 text-sm sm:text-base text-ice-400">
                    <span className="hidden md:inline">{t("stack.hint")}</span>
                    <span className="md:hidden">{t("stack.hintMobile")}</span>
                  </p>
                </Reveal>
              </div>

              {/* Mobile skills grid (recovers the hover interaction as static
                  content the keyboard can't surface on touch). */}
              {isMobile && (
                <div className="md:hidden mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 pointer-events-auto">
                  {SKILLS_FLAT.map((s) => (
                    <div
                      key={s.slug}
                      className="flex items-start gap-3 rounded-xl bg-ink-1/70 backdrop-blur-sm border border-ink-3 p-4"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill={`#${s.hex}`}
                        className="flex-none mt-0.5"
                        aria-hidden
                      >
                        <path d={s.path} />
                      </svg>
                      <div>
                        <p className="text-ice-50 font-medium text-sm">
                          {s.title}
                        </p>
                        <p className="text-ice-400 text-xs mt-0.5 leading-snug">
                          {t(`keyboard.taglines.${s.slug}`)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* About — preserves the original section layout and reveal animation. */}
          <section
            data-kb-section="experience"
            className="relative p-6 sm:p-10 md:p-14 pb-24"
          >
            <div className="sticky top-24 sm:top-28 text-center mb-12 sm:mb-16 z-0">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("about.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("about.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <Reveal
                as="article"
                className="relative rounded-2xl bg-ink-1/75 backdrop-blur-md border border-ink-3 p-6 sm:p-8 md:p-10 pointer-events-auto shadow-[0_8px_40px_-20px_rgba(0,0,0,0.6)]"
              >
                <h3 className="text-2xl sm:text-3xl font-bold text-ice-50 tracking-tight mb-5">
                  {t("about.role")}
                </h3>
                <p className="text-ice-200 leading-relaxed mb-6">
                  {t("about.bio")}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Node.js"].map(
                    (skill) => (
                      <span key={skill} data-cursor="hover" className="frost-chip">
                        {skill}
                      </span>
                    )
                  )}
                </div>
              </Reveal>
            </div>
          </section>

          {/* Projects */}
          {projects.map((p) => (
            <section
              key={p.num}
              data-kb-section={p.section}
              data-kb-highlights={(p.highlights ?? []).join(",")}
              className="relative py-20 md:min-h-screen flex items-center p-6 sm:p-10 md:p-14 overflow-hidden"
            >
              <span
                aria-hidden
                className={`watermark hidden md:block top-1/2 -translate-y-1/2 ${
                  p.align === "left" ? "right-[-2vw]" : "left-[-2vw]"
                }`}
              >
                {p.num}
              </span>

              <div
                className={
                  p.align === "left"
                    ? "max-w-xl relative"
                    : // Right-aligned cards get extra right padding on md+ so
                      // the action buttons ("Ver más") don't sit under the
                      // fixed SectionNav dots on the right edge. On mobile they
                      // collapse to a normal left-aligned full-width card.
                      "max-w-xl relative md:ml-auto md:text-right md:mr-16 lg:mr-24"
                }
              >
                <Reveal>
                  <p className="font-mono text-sm text-ice-400 mb-3">
                    {p.num} · {t("projects.kicker")}
                  </p>
                </Reveal>
                <Reveal delay={80}>
                  <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ice-50 leading-[1.05] mb-4">
                    {pick(p.name, lang)}
                  </h2>
                </Reveal>
                {p.badge ? (
                  <Reveal delay={140}>
                    <span className="inline-block text-[10px] uppercase tracking-widest text-ice-300 border border-ice-700 rounded-full px-2 py-0.5 mb-4">
                      {pick(p.badge, lang)}
                    </span>
                  </Reveal>
                ) : null}
                <Reveal delay={180}>
                  <p className="text-base sm:text-lg text-ice-200 leading-relaxed mb-6">
                    {pick(p.desc, lang)}
                  </p>
                </Reveal>
                <Reveal delay={260}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex flex-wrap gap-1.5 md:justify-end pointer-events-auto mb-5"
                        : "flex flex-wrap gap-1.5 pointer-events-auto mb-5"
                    }
                  >
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        data-cursor="hover"
                        className="frost-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={320}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex md:justify-end pointer-events-auto"
                        : "flex pointer-events-auto"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(p)}
                      data-cursor="hover"
                      data-magnetic
                      className="frost-btn"
                    >
                      {t("projects.viewMore")}
                      <svg
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden
                      >
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </Reveal>
              </div>
            </section>
          ))}

          {/* Contact — copy pinned to the left so the (large, hero-posed)
              keyboard on the right has room to bob its random keys. */}
          <section
            data-kb-section="contact"
            className="relative py-24 md:min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14 overflow-hidden"
          >
            <div className="max-w-xl relative">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">
                  {t("contact.kicker")}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ice-50 mb-6">
                  {t("contact.title")}
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="text-ice-200 mb-10">{t("contact.body")}</p>
              </Reveal>
              <Reveal delay={240}>
                <div className="flex flex-wrap gap-3 pointer-events-auto">
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn frost-btn--primary"
                  >
                    {t("contact.github")}
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.instagram")}
                  </a>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.telegram")}
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.email")}
                  </a>
                  <CopyEmail email={EMAIL} className="frost-btn">
                    {t("contact.copyEmail")}
                  </CopyEmail>
                </div>
              </Reveal>
            </div>
            <Reveal delay={320}>
              <p className="mt-14 text-[11px] uppercase tracking-[0.25em] text-ice-400">
                {t("contact.footer")}
              </p>
            </Reveal>
          </section>
        </main>

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </SmoothScroll>
  );
}
