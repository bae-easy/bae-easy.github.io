import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HEEJI'S WEB-PORTFOLIO",
  description: "풀스택 개발자 배희지의 포트폴리오",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
