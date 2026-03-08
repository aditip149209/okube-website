import type { Metadata } from "next";
import Link from "next/link";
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
  title: "Okube Orchestrator Info",
  description: "Informational site for a network-aware container orchestrator",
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
        <div className="min-h-screen bg-background text-foreground">
          <header className="border-b border-black/10 dark:border-white/20">
            <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
              <Link href="/" className="text-lg font-semibold">
                Okube
              </Link>
              <nav className="flex flex-wrap items-center gap-4 text-sm">
                <Link href="/" className="hover:underline">
                  Home
                </Link>
                <Link href="/about" className="hover:underline">
                  About
                </Link>
                <Link href="/features" className="hover:underline">
                  Features
                </Link>
                <Link href="/architecture" className="hover:underline">
                  Architecture
                </Link>
                <Link href="/docs" className="hover:underline">
                  Docs
                </Link>
                <Link href="/contact" className="hover:underline">
                  Contact
                </Link>
              </nav>
            </div>
          </header>
          <main className="mx-auto w-full max-w-5xl px-6 py-10">{children}</main>
          <footer className="border-t border-black/10 dark:border-white/20">
            <div className="mx-auto w-full max-w-5xl px-6 py-4 text-sm text-black/65 dark:text-white/65">
              © 2026 Okube · Network-aware container orchestration
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
