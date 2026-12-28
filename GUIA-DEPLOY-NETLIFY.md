# Guia: criar um site Next.js e publicar no Netlify (passo a passo manual)

Este guia refaz, do zero, tudo o que foi feito neste projeto. Siga na ordem.

---

## 1. Pré-requisitos

| Ferramenta | Para quê | Como conferir |
|---|---|---|
| **Node.js 20.9+** (recomendado 22 LTS) | Rodar o Next.js | `node -v` |
| **Git** | Versionar e enviar o código ao GitHub | `git --version` |
| **Conta no GitHub** | Guardar o código | github.com |
| **Conta no Netlify** (plano grátis) | Hospedar o site | app.netlify.com |

---

## 2. Criar o projeto

```bash
npx create-next-app@latest meu-portfolio --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
cd meu-portfolio
```

O que cada opção faz:

- `--ts` usa TypeScript
- `--tailwind` já instala e configura o Tailwind CSS
- `--eslint` instala o verificador de código (`npm run lint`)
- `--app` usa o **App Router** (pasta `src/app/`), o padrão atual do Next
- `--src-dir` coloca o código dentro de `src/`
- `--import-alias "@/*"` permite importar com `@/components/...` em vez de `../../components/...`

> O nome da pasta precisa seguir as regras do npm: tudo minúsculo, sem espaços e sem começar com `_` ou `.`.

Rodar em modo de desenvolvimento:

```bash
npm run dev
```

Abra http://localhost:3000. Cada arquivo salvo atualiza o navegador na hora.

---

## 3. Estrutura do projeto

```
src/
  app/
    layout.tsx     → "moldura" de todas as páginas: <html>, fontes, título (SEO)
    page.tsx       → a página inicial (/)
    globals.css    → Tailwind + tokens de cor do tema
  components/
    ui.tsx         → peças pequenas: botão, tag, cabeçalho de seção
    sections.tsx   → as seções: Nav, Hero, Sobre, Projetos, Experiência, Contato
  data/
    portfolio.ts   → TODO o conteúdo (textos, projetos, skills). Edite aqui.
public/            → arquivos servidos como estão (foto, PDF do currículo)
next.config.ts     → configuração do Next
netlify.toml       → configuração do deploy no Netlify
```

Tudo o que está em `public/` fica acessível pela raiz do site:
`public/Jorge-Lopes-Curriculo.pdf` vira `https://seusite/Jorge-Lopes-Curriculo.pdf`.

### Cores do tema (Tailwind v4)

No Tailwind v4 não existe mais `tailwind.config.js`: as cores ficam no CSS, dentro de `@theme`:

```css
@theme {
  --color-bg: #0a0a0f;
  --color-accent: #8b5cf6;
}
```

Cada `--color-NOME` vira as classes `bg-NOME`, `text-NOME`, `border-NOME`...
Por exemplo, `bg-bg`, `text-accent`.

---

## 4. Configurar a exportação estática

Um portfólio não precisa de servidor: dá para gerar só HTML, CSS e JS. Isso é mais rápido, mais barato e funciona em qualquer hospedagem.

Em `next.config.ts`:

```ts
const nextConfig: NextConfig = {
  output: "export",          // gera o site na pasta out/
  images: { unoptimized: true }, // o otimizador de imagens precisa de servidor
};
```

> **Atenção (Next.js 16):** o template vem com `cacheComponents: true` e `partialPrefetching: true`. Esses dois recursos **ainda não funcionam com `output: "export"`**, então apague as duas linhas.

Como o otimizador de imagens fica desligado, deixe as imagens de `public/` já no tamanho certo. Neste projeto, a foto foi recortada para 1140×1320, o triplo do card de 380×440, para ficar nítida em telas retina.

---

## 5. Testar o build localmente

```bash
npm run build      # gera a pasta out/
npx serve out      # serve a pasta out/ em http://localhost:3000
```

Se o `npm run build` terminar mostrando `○ (Static)`, a exportação funcionou.
A pasta `out/` é exatamente o que o Netlify vai publicar.

> A pasta `out/` não vai para o Git, porque está no `.gitignore`. O Netlify gera a dele no próprio build.

---

## 6. O arquivo `netlify.toml`

```toml
[build]
  command = "npm run build"   # o que o Netlify executa
  publish = "out"             # a pasta que ele publica

[build.environment]
  NODE_VERSION = "22"         # versão do Node usada no build
```

Com esse arquivo no repositório, você não precisa configurar nada no painel do Netlify: ele lê tudo daqui.

---

## 7. Enviar o código para o GitHub

1. Em github.com, clique em **New repository**.
   - Nome: `portfolio-2027`, por exemplo.
   - Visibilidade: **Public**, para recrutadores verem o código, ou Private.
   - **Não** marque "Add a README" nem ".gitignore", porque o projeto já tem os dois.
2. No terminal, dentro da pasta do projeto:

```bash
git add .
git commit -m "Portfólio: primeira versão"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/portfolio-2027.git
git push -u origin main
```

> O `create-next-app` já roda `git init` e faz um primeiro commit, por isso não precisa de `git init`.

---

## 8. Publicar no Netlify (deploy contínuo)

1. Entre em **app.netlify.com**.
2. Clique em **Add new project**, depois em **Import an existing project** e escolha **GitHub**.
3. Autorize o Netlify a acessar o GitHub. Você pode liberar só o repositório do portfólio.
4. Escolha o repositório `portfolio-2027`.
5. Confira as configurações, que vêm preenchidas pelo `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `out`
6. Clique em **Deploy**.

Em 1 ou 2 minutos o site fica no ar em um endereço como `nome-aleatorio.netlify.app`.

- **Trocar o nome:** vá em **Project configuration**, depois **Change project name**. Por exemplo, `jorgelopes.netlify.app`.
- **Atualizar o site:** basta dar `git push`. Cada push na `main` dispara um novo deploy.
- **Deploy Previews:** se você abrir um Pull Request, o Netlify cria um link de prévia só para ele.

---

## 9. Alternativas sem GitHub

**Arrastar e soltar (Netlify Drop):** rode `npm run build`, abra app.netlify.com/drop e arraste a pasta `out/`. É ótimo para testar, mas não atualiza sozinho.

**Netlify CLI (pelo terminal):**

```bash
npm install -g netlify-cli
netlify login
netlify deploy --dir=out           # publica uma prévia
netlify deploy --dir=out --prod    # publica em produção
```

---

## 10. Domínio próprio (opcional)

1. Compre um domínio, por exemplo `jorgelopes.dev`, no Registro.br, Cloudflare ou Namecheap.
2. No Netlify, abra **Domain management**, clique em **Add a domain** e siga as instruções de DNS.
3. O HTTPS, com o cadeado, é ativado automaticamente e de graça.

---

## 11. Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| Build falha com erro de versão do Node | Node antigo no Netlify | Confira `NODE_VERSION = "22"` no `netlify.toml` |
| Erro sobre `cacheComponents` ao fazer o build | Recurso incompatível com `output: "export"` | Remova `cacheComponents` e `partialPrefetching` do `next.config.ts` |
| Erro de "Image Optimization" | Otimizador de imagens ligado | `images: { unoptimized: true }` |
| Site no ar, mas a foto ou o PDF não aparecem | Arquivo fora de `public/` ou caminho com letra maiúscula errada | O servidor do Netlify diferencia maiúsculas de minúsculas: `Foto.jpg` não é `foto.jpg` |
| Aviso "ignored package-lock.json in C:\Users\..." | Existe um `package-lock.json` solto na sua pasta de usuário | É só um aviso; pode apagar esse arquivo solto, se ele não for de outro projeto |

---

## Comandos do dia a dia

```bash
npm run dev     # desenvolver (http://localhost:3000)
npm run lint    # verificar o código
npm run build   # gerar o site estático em out/
git add . && git commit -m "mensagem" && git push   # publicar (o Netlify faz o deploy)
```
