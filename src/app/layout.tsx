import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Revenue Sentence — Turn CA Activities Into CFO Language",
  description:
    "Corporate Affairs leaders describe what they do. CFOs want to know what the business receives. This tool makes the translation in 30 seconds. Built for mining and energy.",
  openGraph: {
    title: "The Revenue Sentence — Turn CA Activities Into CFO Language",
    description:
      "Most CA leaders describe what they do. The CFO wants to know what the business receives. This tool makes the translation in 30 seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
