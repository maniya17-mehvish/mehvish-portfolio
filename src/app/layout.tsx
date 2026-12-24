import type { Metadata } from "next";
import { Jost, Caveat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mehvish Bhatti — Web Developer",
  description:
    "Modern web developer portfolio of Mehvish Bhatti — React.js, Next.js, Laravel, and WordPress.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jost.variable} ${caveat.variable} ${jetbrains.variable}`}
    >
      <body className="bg-page text-main antialiased">
        {children}
      </body>
    </html>
  );
}
