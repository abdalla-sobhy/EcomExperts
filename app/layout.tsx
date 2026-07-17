import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

// The design uses Gilroy, which is paid, so this is Outfit, the closest free match.
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wyze Bundle Builder",
  description: "Build your Wyze security system and review it as you go.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
