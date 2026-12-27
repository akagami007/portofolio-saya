import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Suppress known React 19 / Third-party library hydration warnings in the console
if (typeof window !== "undefined") {
  const suppressWarnings = (originalFn: (...args: unknown[]) => void) => {
    return (...args: unknown[]) => {
      const msg = args.join(" ");
      if (
        msg.includes("Can't perform a React state update") ||
        msg.includes("Encountered a script tag while rendering React component")
      ) {
        return;
      }
      originalFn(...args);
    };
  };
  console.error = suppressWarnings(console.error);
  console.warn = suppressWarnings(console.warn);
}

export const metadata: Metadata = {
  title: "Stefan Cornelius | QA Engineer & QA Analyst",
  description: "Portfolio of Stefan Cornelius, Quality Assurance Engineer & QA Analyst with 4+ years of banking and insurance testing experience plus software development background.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 dark:bg-[#050505] text-gray-900 dark:text-white transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <LanguageProvider>
            <Navbar />
            {children}
            <Analytics />
            <SpeedInsights />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
