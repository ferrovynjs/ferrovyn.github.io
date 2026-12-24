import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Martian_Mono } from "next/font/google";
import "@/styles/globals.css";

const sans = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-sans-src" });
const mono = Martian_Mono({ subsets: ["latin"], variable: "--font-mono-src" });

export const metadata: Metadata = {
  title: "ferrovyn.js: bots for end-to-end encrypted chat",
  description:
    "The JavaScript library for Ferrovyn, the end-to-end encrypted chat app. Build bots that hold their own keys.",
  applicationName: "ferrovyn.js",
};

export const viewport: Viewport = { themeColor: "#100e14" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
