import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Hanken_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/data";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const description = profile.summary;

export const metadata: Metadata = {
  metadataBase: new URL("https://hammadahmad.dev"),
  title: "Hammad Ahmad - Full Stack Developer",
  description,
  keywords: [
    "Hammad Ahmad",
    "Full Stack Developer",
    "Python",
    "Django",
    "Node.js",
    "Express.js",
    "React.js",
    "Flutter",
    "Firebase",
    "WebSocket",
    "E-commerce",
    "Software Engineering Internship",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    title: "Hammad Ahmad - Full Stack Developer",
    description,
    siteName: "Hammad Ahmad",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hammad Ahmad - Full Stack Developer",
    description,
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%2308080a'/><text x='50' y='68' font-size='48' font-family='sans-serif' font-weight='700' fill='%23c8f14e' text-anchor='middle'>HA</text></svg>",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="grain font-sans antialiased">{children}</body>
    </html>
  );
}
