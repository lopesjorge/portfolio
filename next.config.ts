import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera o site como arquivos estáticos (HTML/CSS/JS) na pasta `out/`.
  // É isso que o Netlify publica — não precisa de servidor.
  output: "export",

  // O otimizador de imagens do Next precisa de servidor, então é desligado
  // na exportação estática. As imagens em /public já estão no tamanho certo.
  images: {
    unoptimized: true,
  },

  // `cacheComponents` e `partialPrefetching` vêm ligados no template, mas
  // ainda não funcionam com `output: "export"` (ver guia static-exports).
  // Por isso foram removidos daqui.

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
