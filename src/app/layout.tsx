import type { Metadata } from "next";
import { Libre_Baskerville } from "next/font/google";
import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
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
    <html lang="en" className={`${libreBaskerville.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
