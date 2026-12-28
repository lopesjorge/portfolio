import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jorge Lopes — Desenvolvedor Front-end",
  description:
    "Portfólio de Jorge Lopes, desenvolvedor front-end com mais de 4 anos de experiência em React, Vue.js, TypeScript, Astro e Tailwind.",
  openGraph: {
    title: "Jorge Lopes — Desenvolvedor Front-end",
    description: "Interfaces web rápidas, acessíveis e bem construídas.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen bg-bg font-sans text-text">{children}</body>
    </html>
  );
}
