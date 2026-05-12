// src/app/layout.tsx
// Root layout — wraps every page.
// This is where we load Google Fonts and set global metadata.

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pintheca — Your Visual Archive",
  description:
    "A personal Pinterest organizer with AI-powered tagging and aesthetics analysis.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Google Fonts — Cormorant Garamond (display), Playfair Display (headings), DM Sans (body) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=DM+Mono:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg-primary text-parchment-100 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
