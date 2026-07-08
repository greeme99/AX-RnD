import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AX-PLM R&D Portal",
  description: "R&D 과제, 문서, 시험, 승인, 변경, 이슈를 통합 관리하는 AX-PLM 포털",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
