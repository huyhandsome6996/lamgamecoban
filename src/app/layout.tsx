import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PythonKids — Học lập trình Python cùng Judge0",
  description:
    "Trang web học lập trình Python cho học sinh: lý thuyết, code mẫu, bài tập và chạy code trực tiếp trên trình duyệt nhờ Judge0.",
  keywords: [
    "Python",
    "học lập trình",
    "Judge0",
    "code online",
    "học sinh",
    "Python cơ bản",
  ],
  authors: [{ name: "PythonKids" }],
  openGraph: {
    title: "PythonKids — Học lập trình Python cùng Judge0",
    description:
      "Trang web học lập trình Python cho học sinh với phần chạy code thử trực tiếp.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
