import type { Metadata } from "next";
import "@qpokychuk/gilroy/index.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "MSF Malappuram — Muslim Students Federation District Committee",
  description:
    "Official digital portal of MSF Malappuram District Committee: campus units across 16 constituencies, Haritha women's wing, student rights advocacy, and Vidya academic support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
