import type { ComponentProps, ReactNode } from "react";

// Componentes pequenos e reutilizáveis — equivalem aos componentes
// "Button" e "Tag" criados no Figma.

type ButtonLinkProps = ComponentProps<"a"> & {
  variant?: "primary" | "secondary";
};

export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-[10px] px-[22px] py-[13px] text-body-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const variants = {
    primary: "bg-accent-strong text-white hover:bg-accent",
    secondary: "border border-border text-text hover:border-muted hover:bg-surface-2",
  };
  return <a className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-accent-2">
      {children}
    </span>
  );
}

export function SectionHeader({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return (
    <div data-anim="reveal" className="flex flex-col gap-3">
      <p className="font-mono text-sm text-accent-2">{kicker}</p>
      <h2 className="text-3xl font-semibold tracking-tight md:text-section">{title}</h2>
      {subtitle && <p className="max-w-[640px] text-lead leading-relaxed text-muted">{subtitle}</p>}
    </div>
  );
}

export function CodeIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#1F1733" />
      <path
        d="M16 15l-5 5 5 5M24 15l5 5-5 5"
        stroke="#8B5CF6"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Abre links externos em nova aba de forma segura. */
export const external = { target: "_blank", rel: "noopener noreferrer" } as const;
