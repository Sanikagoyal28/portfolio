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

const description =
  "Software engineer at Eka Care in Bangalore, building web and desktop apps and the AI features inside them: voice AI, agentic workflows, MCP and offline-first experiences.";

export const metadata: Metadata = {
  title: "Sanika Goyal · Software Engineer",
  description,
  openGraph: {
    title: "Sanika Goyal · Software Engineer",
    description,
    type: "website",
  },
  twitter: {
    card: "summary",
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%23111114'/><text x='50' y='66' font-family='Arial,sans-serif' font-size='46' font-weight='700' fill='%239d8cff' text-anchor='middle'>SG</text></svg>",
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
