import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Lumen Store — Tecnologia & Lifestyle | Frete grátis",
  description: "Loja online de produtos premium: fones, smartwatches, acessórios e gadgets. Frete grátis, parcelamento sem juros e 30 dias de troca.",
  keywords: ["loja online", "e-commerce", "tecnologia", "gadgets", "fones", "smartwatch"],
  openGraph: { title: "Lumen Store — Tecnologia & Lifestyle", siteName: "Lumen Store", type: "website", locale: "pt_BR" },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: "#4F46E5", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
