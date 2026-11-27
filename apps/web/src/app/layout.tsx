import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";

export const metadata: Metadata = {
  title: "R&D Hub",
  description: "R&D Hub — R&D 과제·문서·승인·시험·변경·이슈 관리",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <AuthProvider>{children}</AuthProvider>
      <Script src="http://localhost:3010/ax-common.js" strategy="afterInteractive" /></body>
    </html>
  );
}
