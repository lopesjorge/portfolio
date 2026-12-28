import Image from "next/image";
import { experience, navLinks, profile, projects, skillGroups, stats, type Project } from "@/data/portfolio";
import { ButtonLink, CodeIcon, SectionHeader, Tag, external } from "./ui";

// Largura do conteúdo: 1120px centralizado (igual ao Figma: 1440 - 2 × 160).
const container = "mx-auto w-full max-w-[1120px] px-6 md:px-8 xl:px-0";

export function Nav() {
  return (
    <header data-anim="nav" className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <nav aria-label="Principal" className={`${container} flex items-center justify-between py-5`}>
        <a href="#inicio" className="font-mono text-lg font-medium">
          jorge<span className="text-accent">.dev</span>
        </a>
        <div className="flex items-center gap-9">
          <ul className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-body-sm text-muted transition-colors hover:text-text">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink variant="secondary" href={profile.resume} download>
            Currículo
          </ButtonLink>
        </div>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section id="inicio" className={`${container} flex flex-col items-center gap-16 py-20 md:py-28 lg:flex-row lg:gap-20`}>
      <div className="flex flex-1 flex-col gap-7">
        <p
          data-anim="hero"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 font-mono text-caption"
        >
          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
          {profile.role} · {profile.location}
        </p>
        <h1 data-anim="hero-title" className="text-4xl leading-[1.1] font-semibold tracking-tight md:text-display">
          {/* Uma string só: com o nome separado em outro trecho de texto, o SplitText
              podia quebrar a linha entre "Lopes" e o ponto final. */}
          {`Olá, sou ${profile.name}. Crio interfaces web rápidas, acessíveis e bem construídas.`}
        </h1>
        <p data-anim="hero" className="max-w-[620px] text-lg leading-relaxed text-muted md:text-lead-lg">
          Há mais de 4 anos transformo layouts em produtos reais com React, Vue.js, TypeScript, Astro e Tailwind,
          do protótipo no Figma até o deploy.
        </p>
        <div data-anim="hero" className="flex flex-wrap gap-3.5">
          <ButtonLink href="#projetos">Ver projetos</ButtonLink>
          <ButtonLink variant="secondary" href="#contato">
            Entrar em contato
          </ButtonLink>
        </div>
        <dl data-anim="hero" className="grid grid-cols-3 gap-4 pt-3 sm:flex sm:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-sm text-muted">{stat.label}</dt>
              {/* data-count: o número final do contador animado. O HTML já sai
                  com o valor final, então sem JavaScript o número aparece igual. */}
              <dd data-count={parseInt(stat.value, 10)} className="text-stat font-semibold tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Foto com o mesmo tratamento do Figma: tom roxo + degradê escuro embaixo */}
      <div data-anim="hero-photo" className="relative aspect-[380/440] w-full max-w-[380px] shrink-0 overflow-hidden rounded-3xl border border-border shadow-[0_20px_60px_-10px_rgba(139,92,246,0.25)]">
        <Image
          src={profile.photo}
          alt={`Foto de ${profile.name}`}
          width={1140}
          height={1320}
          preload
          className="size-full object-cover brightness-[0.92] contrast-[1.05] saturate-[0.9]"
        />
        <div className="absolute inset-0 bg-accent/20 mix-blend-multiply" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-linear-to-t from-bg/90 via-bg/20 via-45% to-transparent"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="sobre" className={`${container} flex scroll-mt-20 flex-col gap-10 py-20 md:py-28 lg:flex-row lg:gap-20`}>
      <div data-anim="reveal" className="flex flex-col gap-3 lg:w-[360px] lg:shrink-0">
        <p className="font-mono text-sm text-accent-2">{"// sobre mim"}</p>
        <h2 className="text-3xl leading-[1.15] font-semibold tracking-tight md:text-section">
          Código limpo, interface caprichada.
        </h2>
      </div>
      <div data-anim="stagger" className="flex flex-col gap-5 text-lg leading-[1.65] text-muted">
        <p>
          Sou desenvolvedor front-end, bacharel em Tecnologia da Informação e em Engenharia de Software pela UFERSA.
          Desde agosto de 2022 atuo profissionalmente criando sites, lojas virtuais e aplicações web, cuidando da
          ponte entre o design e o código.
        </p>
        <p>
          Gosto de componentes reutilizáveis, performance e acessibilidade. Trabalho bem com CMS headless e back-ends
          em Django, o que me permite entregar o front-end integrado de ponta a ponta.
        </p>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    // Hover em CSS puro: sobe 4px e a borda fica roxa. `motion-safe:` desliga o
    // movimento para quem pediu "reduzir movimento" no sistema.
    <article className="group relative flex flex-col gap-4 rounded-2xl border border-border bg-surface p-7 transition-[border-color,translate] duration-300 ease-out hover:border-accent/60 motion-safe:hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <CodeIcon />
        <span className="font-mono text-caption text-muted transition-colors group-hover:text-accent-text">
          GitHub ↗
        </span>
      </div>
      <h3 className="text-xl font-semibold">
        {/* O link cobre o card inteiro (truque do ::after) */}
        <a href={project.repo} {...external} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent">
          {project.title}
        </a>
      </h3>
      <p className="text-body-sm leading-[1.55] text-muted">{project.description}</p>
      <ul className="mt-auto flex flex-wrap gap-2" aria-label="Tecnologias">
        {project.tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projetos" className="scroll-mt-20 bg-surface py-20 md:py-28">
      <div className={`${container} flex flex-col gap-12`}>
        <SectionHeader
          kicker="// projetos"
          title="Projetos em destaque"
          subtitle="Uma seleção dos meus repositórios pessoais no GitHub."
        />
        <div data-anim="stagger" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.repo} project={project} />
          ))}
        </div>
        <div data-anim="reveal" className="flex justify-center">
          <ButtonLink variant="secondary" href={profile.github} {...external}>
            Ver todos no GitHub ↗
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experiencia" className={`${container} flex scroll-mt-20 flex-col gap-12 py-20 md:py-28`}>
      <SectionHeader kicker="// experiência" title="Experiência e habilidades" />
      <div className="flex flex-col gap-12 lg:flex-row">
        <article data-anim="reveal" className="flex flex-1 flex-col gap-5 rounded-2xl border border-border bg-surface p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-col gap-1">
              <h3 className="text-title-sm font-semibold">{experience.role}</h3>
              <p className="text-accent-text">{experience.company}</p>
            </div>
            <p className="font-mono text-caption text-muted">{experience.period}</p>
          </div>
          <ul data-anim="stagger" data-stagger="0.08" className="flex flex-col gap-5">
            {experience.items.map((item) => (
              <li key={item} className="flex gap-3 leading-[1.55] text-muted">
                <span className="font-mono text-accent" aria-hidden="true">
                  →
                </span>
                {item}
              </li>
            ))}
          </ul>
        </article>

        <div className="flex flex-col gap-7 lg:w-[440px] lg:shrink-0">
          {skillGroups.map((group) => (
            <div key={group.title} data-anim="reveal" className="flex flex-col gap-3">
              <h3 className="text-body-sm font-medium">{group.title}</h3>
              <ul data-anim="stagger" data-stagger="0.04" className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contato" className={`${container} scroll-mt-20 pt-20 md:pt-28`}>
      <div data-anim="reveal" className="flex flex-col items-center gap-5 rounded-3xl border border-border bg-accent-soft px-6 py-16 text-center md:px-12 md:py-[72px]">
        <p className="font-mono text-sm text-accent-2">{"// contato"}</p>
        <h2 className="text-3xl font-semibold tracking-tight md:text-contact">Vamos construir algo juntos?</h2>
        <p className="text-lg text-muted">Estou aberto a novas oportunidades e projetos. Me mande uma mensagem.</p>
        <div className="flex flex-wrap justify-center gap-3.5 pt-3">
          <ButtonLink href={`mailto:${profile.email}`}>{profile.email}</ButtonLink>
          <ButtonLink variant="secondary" href={profile.linkedin} {...external}>
            LinkedIn ↗
          </ButtonLink>
          <ButtonLink variant="secondary" href={profile.github} {...external}>
            GitHub ↗
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className={`${container} flex flex-wrap justify-between gap-2 py-10 text-sm text-muted`}>
      <p>© 2027 {profile.name}</p>
      <p className="font-mono text-caption">Feito com Next.js + Tailwind</p>
    </footer>
  );
}
