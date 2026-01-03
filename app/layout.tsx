import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "운동 기록",
  description: "간편한 운동 기록 앱",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
