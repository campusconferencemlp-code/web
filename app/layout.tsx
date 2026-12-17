import type { Metadata } from "next";
import "@qpokychuk/gilroy/index.css";
import "@fontsource/anek-malayalam/300.css";
import "@fontsource/anek-malayalam/400.css";
import "@fontsource/anek-malayalam/500.css";
import "@fontsource/anek-malayalam/600.css";
import "@fontsource/anek-malayalam/700.css";
import "@fontsource/anek-malayalam/800.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "msf Malappuram — Muslim Students Federation District Committee",
  description:
    "Official digital portal of msf Malappuram District Committee: campus units across 16 constituencies, Haritha women's wing, student rights advocacy, and Vidya academic support.",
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
