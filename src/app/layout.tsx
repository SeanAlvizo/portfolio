import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sean Alvizo - Full Stack Developer Portfolio",
  description: "Portfolio showcasing my development projects and skills. Explore my journey through what I know, what I've learned, and what I aspire to build.",
  keywords: ["developer", "portfolio", "React", "Next.js", "TypeScript", "full-stack"],
  authors: [{ name: "Sean Alvizo" }],
  openGraph: {
    title: "Sean Alvizo - Full Stack Developer Portfolio",
    description: "Discover my development projects and technical expertise",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
