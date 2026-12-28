"use client";

// Animações do site com GSAP.
//
// Como funciona: as seções marcam elementos com atributos `data-anim`, e este
// componente — o único que roda no navegador — encontra esses elementos e anima.
// Assim as seções continuam sendo componentes de servidor (HTML pronto, ótimo
// para SEO), e toda a lógica de animação fica num lugar só.
//
//   data-anim="nav"         → menu desce do topo ao carregar
//   data-anim="hero"        → itens do Hero entram em sequência ao carregar
//   data-anim="hero-title"  → título do Hero entra linha por linha (SplitText)
//   data-anim="hero-photo"  → foto aparece com leve zoom
//   data-count="16"         → número conta de 0 até o valor
//   data-anim="reveal"      → elemento sobe com fade ao rolar até ele
//   data-anim="stagger"     → os filhos entram um após o outro ao rolar
//   data-stagger="0.04"     → (opcional) intervalo entre os filhos, em segundos

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** Ponto em que a animação de rolagem dispara: quando o topo do elemento
 *  chega a 85% da altura da tela (um pouco antes de ele aparecer inteiro). */
const SCROLL_START = "top 85%";

export function Animations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Tudo aqui dentro só roda para quem NÃO pediu "reduzir movimento" no
    // sistema. Para os demais, o conteúdo simplesmente aparece, sem animação.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.defaults({ ease: "power3.out", duration: 0.7 });

      // ---------- Ao carregar a página ----------

      gsap.from("[data-anim='nav']", { y: -16, autoAlpha: 0, duration: 0.6 });

      // Itens do Hero em sequência. `fromTo` com autoAlpha também reverte o
      // `visibility: hidden` que o CSS aplica antes do JS carregar (evita que
      // o conteúdo "pisque" visível e depois suma).
      const heroItems = gsap.utils.toArray<HTMLElement>("[data-anim='hero']");
      const [badge, ...rest] = heroItems;
      const intro = gsap.timeline({ delay: 0.15 });
      if (badge) intro.fromTo(badge, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0 });
      intro.fromTo(rest, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, stagger: 0.1 }, 0.55);

      // Título: dividido em linhas, cada uma sobe de dentro de uma "máscara".
      // `autoSplit` refaz a divisão se a fonte terminar de carregar ou a tela
      // mudar de tamanho; a animação retornada em `onSplit` continua de onde
      // estava. O SplitText mantém o texto acessível para leitores de tela.
      const title = document.querySelector<HTMLElement>("[data-anim='hero-title']");
      if (title) {
        SplitText.create(title, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            gsap.set(title, { autoAlpha: 1 });
            return gsap.from(self.lines, { yPercent: 100, duration: 0.9, stagger: 0.1, delay: 0.3 });
          },
        });
      }

      gsap.fromTo(
        "[data-anim='hero-photo']",
        { autoAlpha: 0, scale: 1.05 },
        { autoAlpha: 1, scale: 1, duration: 1.1, delay: 0.45 },
      );

      // Contadores: o HTML já tem o número final; aqui ele volta a 0 e sobe.
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const suffix = el.textContent?.replace(/\d+/, "") ?? "";
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.4,
          delay: 0.9,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}${suffix}`;
          },
        });
      });

      // ---------- Ao rolar a página ----------

      gsap.utils.toArray<HTMLElement>("[data-anim='reveal']").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 30,
          clearProps: "transform", // devolve o controle do transform ao CSS
          scrollTrigger: { trigger: el, start: SCROLL_START, once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-anim='stagger']").forEach((group) => {
        gsap.from(group.children, {
          autoAlpha: 0,
          y: 24,
          stagger: Number(group.dataset.stagger ?? 0.1),
          clearProps: "transform",
          scrollTrigger: { trigger: group, start: SCROLL_START, once: true },
        });
      });
    });

    // Quem pediu "reduzir movimento": garante que nada fique escondido.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set("[data-anim^='hero']", { autoAlpha: 1 });
    });
  });

  return null;
}
