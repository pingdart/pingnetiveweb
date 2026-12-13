import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "PingNative — Native AOT React & Next.js Framework + CLI Docs",
  description:
    "Compile standard React and Next.js applications into standalone native apps for Windows, macOS, Linux, Android, and iOS with zero WebView and zero embedded JS engine.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
