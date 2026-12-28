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
    // data-scroll-behavior="smooth": mantém o scroll suave nos links âncora (#projetos...)
    // e deixa o Next.js usar scroll instantâneo ao trocar de página.
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      // O script abaixo adiciona a classe "js" antes do React carregar;
      // isso avisa o React que a diferença na classe é esperada.
      suppressHydrationWarning
    >
      <head>
        {/* Marca que o JavaScript está ativo. Roda antes de a página aparecer,
            para o CSS esconder os itens do Hero só quando a animação vai rodar. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen bg-bg font-sans text-text">{children}</body>
    </html>
  );
}
