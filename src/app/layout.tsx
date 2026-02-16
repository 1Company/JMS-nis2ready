import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "NIS2Ready - Compliance self-service voor MKB",
  description: "Word NIS2-compliant zonder dure consultants. Assessment, checklist, evidence vault en rapportages. Start vandaag, deadline oktober 2026.",
  keywords: ["NIS2", "compliance", "cybersecurity", "MKB", "EU wetgeving", "NCSC"],
  authors: [{ name: "NIS2Ready" }],
  openGraph: {
    title: "NIS2Ready - Word compliant zonder gedoe",
    description: "De nieuwe EU-cybersecuritywet treft 100.000+ Nederlandse bedrijven. NIS2Ready helpt MKB'ers stap-voor-stap compliant te worden.",
    type: "website",
    locale: "nl_NL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
