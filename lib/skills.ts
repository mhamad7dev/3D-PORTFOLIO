import {
  siChartdotjs,
  siCss,
  siGit,
  siGithub,
  siGooglefonts,
  siFontawesome,
  siHtml5,
  siJavascript,
  siNodedotjs,
  siTailwindcss,
} from "simple-icons";

export type SkillIcon = {
  title: string;
  slug: string;
  path: string;
  hex: string;
};

// 3×5 grid — consumed by the 3D keyboard (one icon per keycap) and, on mobile,
// by the flat list below for the static skills grid that replaces the
// hover-driven keyboard interaction. Taglines live in the i18n dictionary
// under `keyboard.taglines.<slug>`.
export const SKILLS_GRID: readonly (readonly SkillIcon[])[] = [
  [siHtml5, siCss, siJavascript, siTailwindcss, siNodedotjs],
  [siChartdotjs, siFontawesome, siGooglefonts, siGithub, siGit],
  [
    { ...siNodedotjs, title: "Open-Meteo API", slug: "openmeteo" },
    { ...siCss, title: "Responsive Design", slug: "responsive" },
    { ...siHtml5, title: "Web Design", slug: "webdesign" },
    { ...siJavascript, title: "API Integration", slug: "apiintegration" },
    { ...siNodedotjs, title: "Back-end Learning", slug: "backendlearning" },
  ],
] as const;

export const SKILLS_FLAT: readonly SkillIcon[] = SKILLS_GRID.flat();
