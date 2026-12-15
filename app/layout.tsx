import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/providers/ThemeProvider";
import Effects from "@/components/common/Effects";

// Inter loads as a variable font (no fixed weights), so the hero name can
// animate smoothly between weights.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const SITE_URL = "https://sanikagoyal28.github.io/portfolio/";

const description =
  "Software engineer at Eka Care in Bangalore, building web and desktop apps and the AI features inside them: voice AI, agentic workflows, MCP and offline-first experiences.";

export const metadata: Metadata = {
  title: "Sanika Goyal · Software Engineer",
  description,
  // The favicon is app/icon.svg (Next.js file convention).
  openGraph: {
    title: "Sanika Goyal · Software Engineer",
    description,
    type: "website",
    url: SITE_URL,
    // Link-preview image for LinkedIn, Slack, X… (1200×630, public/og.png).
    images: [{ url: `${SITE_URL}og.png`, width: 1200, height: 630, alt: "Sanika Goyal — portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_URL}og.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="isolate">
        <ThemeProvider>
          <Effects />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
