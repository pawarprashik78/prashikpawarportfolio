import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Caveat } from "next/font/google";
import "./globals.css";
import { personalInfo } from "@/data/personal";
import { getBaseUrl } from "@/lib/utils";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["600", "700"],
  display: "swap",
});

const siteUrl = getBaseUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personalInfo.name} | Java Full Stack Developer & Software Engineer`,
    template: `%s | ${personalInfo.name}`,
  },
  description:
    "Editorial creative developer portfolio of Prashik — a Computer Engineering graduate building software applications with Java, Spring Boot, React, Next.js, databases, AI/ML and GIS technologies.",
  keywords: [
    "Prashik",
    "Java Full Stack Developer",
    "Software Engineer",
    "Spring Boot",
    "Next.js Portfolio",
    "React Developer",
    "Backend Developer",
    "AI ML GIS",
  ],
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: `${personalInfo.name} Portfolio`,
    title: `${personalInfo.name} | Java Full Stack Developer & Software Engineer`,
    description:
      "I turn ideas into digital experiences. Explore projects across Java, Spring Boot, React, Next.js, MySQL, AI/ML and GIS.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} | Java Full Stack Developer & Software Engineer`,
    description:
      "Creative editorial developer portfolio featuring Java Full Stack, AI/ML and GIS software projects.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0789A5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-cream text-ink antialiased selection:bg-yellow selection:text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:border-2 focus:border-ink focus:bg-yellow focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-bold focus:text-ink"
        >
          Skip to main content
        </a>
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
