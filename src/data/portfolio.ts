// Todo o conteúdo do site fica aqui. Para atualizar textos, projetos ou
// skills, edite este arquivo — os componentes leem tudo dele.

export const profile = {
  name: "Jorge Lopes",
  role: "Desenvolvedor Front-end",
  location: "Rio Grande do Norte",
  email: "jorgelopeslopes@outlook.com",
  linkedin: "https://www.linkedin.com/in/jorge-lopes-19520b186/",
  github: "https://github.com/lopesjorge",
  resume: "/Jorge-Lopes-Curriculo.pdf",
  photo: "/images/jorge-lopes.jpg",
};

export const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
];

export const skillGroups = [
  {
    title: "Front-end",
    items: ["HTML", "CSS", "Sass", "Tailwind", "JavaScript", "TypeScript", "React", "Vue.js", "Astro"],
  },
  { title: "Back-end e CMS", items: ["Django", "Directus", "WordPress", "Shopify"] },
  { title: "Ferramentas", items: ["Figma", "Git", "Linux"] },
];

const techCount = skillGroups.reduce((total, group) => total + group.items.length, 0);

export const stats = [
  { value: "4+", label: "anos de experiência" },
  { value: String(techCount), label: "tecnologias" },
  { value: "21", label: "repositórios públicos" },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  repo: string;
};

export const projects: Project[] = [
  {
    title: "Chronos Pomodoro",
    description: "Timer Pomodoro com ciclos de foco e descanso, feito com React e TypeScript sobre Vite.",
    tags: ["React", "TypeScript", "Vite"],
    repo: "https://github.com/lopesjorge/Chronos-Pomodoro",
  },
  {
    title: "Loja Shopify",
    description: "Tema de e-commerce para Shopify com seções, snippets e templates personalizados em Liquid.",
    tags: ["Shopify", "Liquid", "JavaScript"],
    repo: "https://github.com/lopesjorge/library",
  },
  {
    title: "Projeto Receitas",
    description: "Aplicação web de receitas com área de autores, templates próprios e testes automatizados.",
    tags: ["Django", "Python", "Pytest"],
    repo: "https://github.com/lopesjorge/projeto-receitas",
  },
  {
    title: "Agenda Full Stack",
    description: "Agenda de contatos com cadastro, login, sessões e CRUD completo no servidor.",
    tags: ["Node.js", "Express", "MongoDB"],
    repo: "https://github.com/lopesjorge/Project-agenda-back-front",
  },
  {
    title: "Busca de Usuários GitHub",
    description: "Consulta perfis do GitHub pela API pública, com rotas e estado global.",
    tags: ["Vue", "Vuex", "GitHub API"],
    repo: "https://github.com/lopesjorge/Busca-Name-User-Github",
  },
  {
    title: "Forest",
    description: "Landing page responsiva construída do zero com Tailwind CSS.",
    tags: ["HTML", "Tailwind CSS"],
    repo: "https://github.com/lopesjorge/Forest",
  },
];

export const experience = {
  role: "Desenvolvedor Front-end",
  company: "Novadata",
  period: "ago 2022 — atual",
  items: [
    "Desenvolvimento de sites e aplicações web responsivas com React, Vue.js, TypeScript, Astro e Tailwind.",
    "Integração do front-end com CMS headless (Directus) e back-ends em Django.",
    "Criação e customização de sites em WordPress e de lojas virtuais na Shopify.",
    "Conversão de layouts do Figma em componentes reutilizáveis e acessíveis.",
    "Suporte técnico ao time de desenvolvimento, ajudando a investigar problemas e destravar entregas quando necessário.",
    "Versionamento com Git e rotina de trabalho em ambiente Linux.",
  ],
};
