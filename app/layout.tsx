import { origin, company } from "@content/site";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter/index.css";
import "@styles/globals.css";
import Header from "@components/layout/Header";
import Footer from "@components/layout/Footer";
import CookieConsent from "@components/shared/CookieConsent";

const THEME_BOOTSTRAP_SCRIPT = `(() => {
  let stored; try { stored = window.localStorage.getItem("theme"); } catch {}
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
  const resolved = stored === "light" || stored === "dark" ? stored : prefersDark ? "dark" : "light";
  document.documentElement.dataset.theme = resolved;
})();`;

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: company.fullName,
  keywords: [
    "торф на едро",
    "субстрати Durpeta",
    "тревни смески GlobalGrass",
    "саксии Soparco",
    "вносител градински продукти",
    "агро борса",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="bg" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
