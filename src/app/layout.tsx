import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Barlow_Condensed, Inter, Montserrat } from "next/font/google";
import { site } from "@/config";
import "./globals.css";

const heading = Barlow_Condensed({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700"],
});

// Solo para el logo (ancha y pesada, distinta a la condensada de los títulos)
const brandFont = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["800"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: site.meta.title,
  description: site.meta.description,
  icons: { icon: site.brand.favicon },
  robots: !site.seo.indexar
    ? { index: false, follow: false, nocache: true }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: site.theme.background,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const t = site.theme;
  const vars = {
    "--c-bg": t.background,
    "--c-surface": t.surface,
    "--c-surface-alt": t.surfaceAlt,
    "--c-card": t.card,
    "--c-accent-light": t.accentLight,
    "--c-overlay": t.overlay,
    "--c-on-image": t.onImage,
    "--c-border": t.border,
    "--c-text": t.text,
    "--c-muted": t.muted,
    "--c-accent": t.accent,
    "--c-accent-hover": t.accentHover,
    "--c-on-accent": t.onAccent,
    "--c-footer": t.footer,
    "--c-on-footer": t.onFooter,
    "--c-on-footer-muted": t.onFooterMuted,
  } as CSSProperties;

  return (
    <html
      lang={site.meta.lang}
      style={vars}
      className={`${heading.variable} ${body.variable} ${brandFont.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
