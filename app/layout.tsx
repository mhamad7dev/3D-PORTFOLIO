import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import FrozenBackground from "@/components/FrozenBackground";
import ScrollProgress from "@/components/ScrollProgress";
import MagneticTargets from "@/components/MagneticTargets";
import SeasonProvider, {
  SEASON_BOOT_SCRIPT,
} from "@/components/SeasonProvider";
import LanguageProvider, {
  LANG_BOOT_SCRIPT,
} from "@/components/LanguageProvider";
import ReducedMotionProvider, {
  REDUCED_MOTION_BOOT_SCRIPT,
} from "@/components/ReducedMotionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohamed Adel — Front-end Developer",
  description:
    "Mohamed Adel's web developer portfolio, featuring web projects built with HTML, CSS, JavaScript, and Node.js.",
  authors: [{ name: "Mohamed Adel" }],
  openGraph: {
    title: "Mohamed Adel — Front-end Developer",
    description: "Web developer portfolio and selected projects by Mohamed Adel.",
    type: "website",
    locale: "ar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Adel — Front-end Developer",
    description: "Web developer portfolio and selected projects by Mohamed Adel.",
  },
};

export const viewport: Viewport = {
  themeColor: "#060e1c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Run synchronously before hydration to apply the user's stored
            season + language — avoids a flash of the default values. */}
        <script dangerouslySetInnerHTML={{ __html: SEASON_BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT_SCRIPT }} />
        <script
          dangerouslySetInnerHTML={{ __html: REDUCED_MOTION_BOOT_SCRIPT }}
        />
      </head>
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        <ReducedMotionProvider>
          <LanguageProvider>
            <SeasonProvider>
              <FrozenBackground />
              <ScrollProgress />
              {children}
              <CustomCursor />
              <MagneticTargets />
            </SeasonProvider>
          </LanguageProvider>
        </ReducedMotionProvider>
      </body>
    </html>
  );
}
