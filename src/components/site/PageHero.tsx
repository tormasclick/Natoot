import { Link } from "@tanstack/react-router";

interface Crumb { label: string; to?: string }

export function PageHero({
  eyebrow,
  title,
  subtitle,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden text-white" style={{ background: "var(--gradient-brand)" }}>
      <div className="absolute inset-0 opacity-40" style={{ background: "var(--gradient-mesh)" }} />
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--accent)]/30 blur-3xl animate-float" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      <div className="container-x relative py-20 sm:py-24 lg:py-28">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
            <i className="fa-solid fa-sparkles text-[var(--accent-glow)]" /> {eyebrow}
          </span>
        )}
        <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-base font-light text-white/85 sm:text-lg">{subtitle}</p>}
        {crumbs && (
          <nav className="mt-8 flex flex-wrap items-center gap-2 text-sm font-light text-white/70">
            {crumbs.map((c, i) => (
              <span key={i} className="inline-flex items-center gap-2">
                {i > 0 && <i className="fa-solid fa-angle-right text-[var(--accent-glow)]" />}
                {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
