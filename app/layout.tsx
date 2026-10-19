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
  title: "S M Rubaeit Ferdus | Aspiring Full Stack Web Developer",
  description: "Portfolio of S M Rubaeit Ferdus (Himel), an aspiring full-stack web developer specializing in Next.js 16, React 19, TypeScript, Tailwind CSS, Node.js, and MongoDB. Production-grade deployed projects and architecture case studies.",
  keywords: [
    "Rubaeit Ferdous",
    "S M Rubaeit Ferdus",
    "Himel",
    "Full Stack Web Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "MERN Stack",
    "BazarDor",
    "Bangladesh Web Developer"
  ],
  authors: [{ name: "S M Rubaeit Ferdus", url: "https://github.com/rubaeitferdous" }],
  creator: "S M Rubaeit Ferdus",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/rubaeitferdous",
    title: "S M Rubaeit Ferdus | Aspiring Full Stack Web Developer",
    description: "Production-grade full-stack portfolio engineered with Next.js 16, React 19, TypeScript, and MongoDB.",
    siteName: "Rubaeit Ferdous Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "S M Rubaeit Ferdus | Full Stack Developer",
    description: "Production web applications, clean architecture, and proof over promises.",
    creator: "@rubaeitf",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#07090e] text-slate-100 selection:bg-indigo-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
