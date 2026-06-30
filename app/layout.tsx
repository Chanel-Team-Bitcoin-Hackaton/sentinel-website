import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeContext";
import { LanguageProvider } from "./components/LanguageContext";

export const metadata: Metadata = {
  title: "Sentinel — Votre héritage numérique protégé par Bitcoin",
  description:
    "Transmettez automatiquement vos informations essentielles grâce à une preuve de vie cryptographique sur le réseau Lightning. Sans tiers de confiance, sans frais de garde.",
  keywords: ["bitcoin", "testament numérique", "héritage crypto", "lightning network", "zero knowledge", "succession numérique"],
  openGraph: {
    title: "Sentinel — Testament numérique Bitcoin",
    description: "Protégez votre héritage numérique avec une preuve de vie cryptographique sur Lightning.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Inter:wght@400;450;500;600&family=JetBrains+Mono:wght@400;500&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider><LanguageProvider>{children}</LanguageProvider></ThemeProvider>
      </body>
    </html>
  );
}
