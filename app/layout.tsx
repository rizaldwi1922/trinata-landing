import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import clsx from "clsx";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CV. Tri Nata Teknikindo - Business Management Solution",
    template: "%s | CV. Tri Nata Teknikindo"
  },
  description: "CV. Tri Nata Teknikindo (TNT) - Solusi IT, Sistem Informasi, Pengadaan Barang, dan Konsultasi Manajemen Profesional untuk Instansi Pemerintah & Swasta.",
  keywords: ["CV. Tri Nata Teknikindo", "Solusi IT", "Pengadaan Barang", "Konsultan Manajemen", "Sidoarjo", "Jawa Timur", "Tender Pemerintah"],
  authors: [{ name: "CV. Tri Nata Teknikindo" }],
  creator: "CV. Tri Nata Teknikindo",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://trinata-teknikindo.co.id", // Placeholder URL
    title: "CV. Tri Nata Teknikindo - Business Management Solution",
    description: "Mitra terpercaya untuk solusi IT, sistem enterprise, dan pengadaan barang instansi pemerintahan & swasta.",
    siteName: "CV. Tri Nata Teknikindo",
  },
  twitter: {
    card: "summary_large_image",
    title: "CV. Tri Nata Teknikindo",
    description: "Solusi IT & Pengadaan Barang Profesional.",
  },
  metadataBase: new URL("https://trinata-teknikindo.co.id"), // Placeholder
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={clsx(
          inter.variable,
          outfit.variable,
          "antialiased min-h-screen flex flex-col font-sans"
        )}
      >
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
