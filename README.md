# Portfólio — Jorge Lopes

Site pessoal de portfólio feito com **Next.js 16**, **Tailwind CSS 4** e TypeScript, exportado como site estático e hospedado no **Netlify**.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Editar o conteúdo

Textos, projetos, experiência e skills ficam em [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Publicar

```bash
npm run build   # gera o site em out/
```

O passo a passo completo do deploy está em [GUIA-DEPLOY-NETLIFY.md](GUIA-DEPLOY-NETLIFY.md).

## Pastas fora do site

- `assets/`: foto original e recorte usados no design
- `curriculo/`: fonte HTML do currículo. Depois de alterar, gere o PDF de novo e copie para `public/`.
