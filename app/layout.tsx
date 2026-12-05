import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Doable — Imagine it, do it",
  description:
    "Imagine it, do it. A Doable transforma uma ideia numa obra: design, materiais à porta e instruções passo a passo.",
};

export const viewport: Viewport = {
  themeColor: "#0E1A33",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-PT" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
