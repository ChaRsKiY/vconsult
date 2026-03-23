import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "vconsult - Digitale Präzision für SAP-Systeme",
  description: "Beratung in Industriequalität, SAP Excellence Partner.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="light">
      <body className={`${inter.variable} antialiased font-display bg-background-light text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
