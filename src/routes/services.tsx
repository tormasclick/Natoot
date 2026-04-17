import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useReveal } from "@/components/site/useReveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Cleaning Services | NATOOT — Residential, Office & Institutional" },
      { name: "description", content: "Comprehensive cleaning services from NATOOT: residential, office, institutional, post-construction, and specialized cleaning across Kenya." },
      { property: "og:title", content: "NATOOT Cleaning Services" },
      { property: "og:description", content: "Comprehensive cleaning solutions tailored to your needs." },
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
  {
    icon: "fa-house-chimney-window",
    title: "Residential Cleaning",
    desc: "Complete home cleaning services including regular cleaning, deep cleaning, move-in/move-out cleaning, and more.",
    features: ["Regular & deep cleaning", "Move-in / Move-out", "Kitchen & bathroom sanitation", "Floor & window care"],
  },
  {
    icon: "fa-briefcase",
    title: "Office Cleaning",
    desc: "Professional workspace cleaning to keep your office environment healthy, organized and productive.",
    features: ["Workstation sanitization", "Restroom & break-room cleaning", "Carpet & upholstery", "Daily / weekly programmes"],
  },
  {
    icon: "fa-building-columns",
    title: "Institutional Cleaning",
    desc: "Specialized cleaning for schools, hospitals, churches and public facilities with strict sanitation standards.",
    features: ["Healthcare-grade disinfection", "Classroom & lab cleaning", "Place-of-worship care", "Public area sanitation"],
  },
  {
    icon: "fa-trowel-bricks",
    title: "Post-Construction Cleaning",
    desc: "Thorough cleanup services after construction or renovation projects, removing debris and preparing spaces.",
    features: ["Debris removal", "Floor polishing", "Window & glass cleaning", "Final hand-over sanitation"],
  },
  {
    icon: "fa-spray-can-sparkles",
    title: "Specialized Cleaning",
    desc: "Carpet cleaning, window cleaning, upholstery care and other specialized cleaning services.",
    features: ["Carpet shampooing", "High-rise window cleaning", "Upholstery & sofa care", "Deep stain removal"],
  },
  {
    icon: "fa-wand-magic-sparkles",
    title: "Facility Management",
    desc: "Full facility management programmes that keep your premises in pristine, ready-to-use condition year-round.",
    features: ["Scheduled maintenance", "Restroom hygiene programmes", "Waste handling", "On-site supervision"],
  },
];

function ServicesPage() {
  useReveal();
  return (
    <div>
      <PageHero
        eyebrow="Our Services"
        title="Comprehensive cleaning & facility management solutions."
        subtitle="Reliable, affordable and high-quality services tailored to homes, offices, schools, hospitals, churches and construction sites."
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
      />

      <section className="container-x py-24">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div key={s.title} className="fancy-card reveal flex flex-col" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className={i % 2 ? "icon-chip-accent" : "icon-chip"}>
                <i className={`fa-solid ${s.icon}`} />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">{s.desc}</p>
              <ul className="mt-5 space-y-2 text-sm font-light">
                {s.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <i className="fa-solid fa-circle-check mt-1 text-[var(--accent)]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="link-underline mt-6 text-sm">Request a quote <i className="fa-solid fa-arrow-right" /></Link>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-secondary/60 py-24">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center reveal">
            <span className="section-eyebrow">How We Work</span>
            <h2 className="heading-display mt-4">A simple, <span className="text-gradient-brand">professional</span> process.</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {[
              { icon: "fa-comments", title: "Consult", desc: "Tell us about your space and goals." },
              { icon: "fa-clipboard-list", title: "Customize", desc: "We design a tailored cleaning plan." },
              { icon: "fa-broom", title: "Clean", desc: "Trained teams deliver spotless results." },
              { icon: "fa-thumbs-up", title: "Confirm", desc: "Quality-checked and ready to enjoy." },
            ].map((p, i) => (
              <div key={p.title} className="fancy-card reveal text-center" style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="mx-auto icon-chip relative">
                  <i className={`fa-solid ${p.icon}`} />
                  <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-[var(--accent)] text-xs font-bold text-white shadow-[var(--shadow-accent)]">{i + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm font-light text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
