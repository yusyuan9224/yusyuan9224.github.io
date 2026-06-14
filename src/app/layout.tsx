import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yusyuan9224.github.io"),
  title: "Justin Liu · 劉宇軒 — Full-Stack & Local-AI Developer",
  description:
    "Full-Stack Developer building for web, iOS & automation, with a growing focus on local-first AI — offline RAG tools that make small models trustworthy.",
  openGraph: {
    title: "Justin Liu · 劉宇軒",
    description:
      "Full-Stack Developer · local-first AI. A living particle field seeded by the embedding clusters of my open-source work.",
    url: "https://yusyuan9224.github.io",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
