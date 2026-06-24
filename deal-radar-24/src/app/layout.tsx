import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Deal-Radar-24 – Finde die besten Deals in Echtzeit",
  description:
    "Deal-Radar-24 ist deine SaaS-Plattform für Echtzeit-Deals, Rabatte und Angebote. Nie wieder ein Top-Deal verpassen.",
  keywords: "deals, rabatte, angebote, preisvergleich, gutscheine, deal radar",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
