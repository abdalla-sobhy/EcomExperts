import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

// The design wants Gilroy, which is paid, so I can't ship it. Outfit is the
// closest free 
const gilroy = Outfit({
  variable: "--font-gilroy",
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
    <html lang="en" className={`${gilroy.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
