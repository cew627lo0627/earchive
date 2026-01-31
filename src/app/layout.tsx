import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "음악 기록",
  description: "검색하고 별점·한줄평을 남기는 음악 기록 앱",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
      </head>
      <body className="min-h-screen bg-dark-bg text-white antialiased">
        {children}
      </body>
    </html>
  );
}
