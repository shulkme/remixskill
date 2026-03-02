import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RemixSkill",
  description:
    "Remix your skills. Redefine your future. Embrace the wave of AI, reshape your capabilities, and then stay ahead in the era of artificial intelligence.",
  keywords: [
    "RemixSkill",
    "AI",
    "skills",
    "future",
    "artificial intelligence",
    "remix your skills",
    "redefine your future",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} font-serif antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
