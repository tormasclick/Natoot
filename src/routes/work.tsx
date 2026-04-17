import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useReveal } from "@/components/site/useReveal";
import office from "@/assets/office.jpg";
import residential from "@/assets/residential.jpg";
import team1 from "@/assets/team-1.png";
import team2 from "@/assets/team-2.png";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Our Work | NATOOT Cleaning Projects in Kenya" },
      { name: "description", content: "Real cleaning projects from NATOOT — corporate offices, residential moves, hospital sanitation and post-construction cleanups across Kenya." },
      { property: "og:title", content: "NATOOT — Our Work in Action" },
      { property: "og:description", content: "Real projects, real results. See how NATOOT delivers quality cleaning services." },
    ],
  }),
  component: WorkPage,
});

const PROJECTS = [
  {
    img: office,
    tag: "Commercial",
    title: "Corporate Office Deep Clean",
    problem: "Dusty workstations and stained carpets after 2 years without deep cleaning.",
    work: "Full office deep clean including carpet shampooing, desk sanitization and window washing.",
    result: "Spotless, fresh workspace with improved air quality.",
  },
  {
    img: residential,
    tag: "Residential",
    title: "Residential Move-In Cleaning",
    problem: "New apartment with construction residue and dust throughout.",
    work: "Complete move-in cleaning including floor scrubbing, window cleaning and kitchen sanitization.",
    result: "Ready-to-live-in home for the new occupants.",
  },
  {
    img: team1,
    tag: "Institutional",
    title: "Hospital Ward Sanitation",
    problem: "Healthcare facility needed enhanced sanitation protocols.",
    work: "Hospital-grade disinfection of patient wards, corridors and restrooms.",
    result: "Fully sanitized environment meeting healthcare standards.",
  },
  {
    img: team2,
    tag: "Construction",
    title: "Post-Construction Site Cleanup",
    problem: "Newly built commercial space covered in debris and dust.",
    work: "Debris removal, floor polishing, window cleaning and final sanitation.",
    result: "Construction site transformed into a clean, occupancy-ready space.",
  },
];

function WorkPage() {
  useReveal();
  return (
    <div>
      <PageHero
        eyebrow="Our Work"
        title="Real projects. Real results."
        subtitle="See how NATOOT delivers quality cleaning across commercial, residential, institutional and construction projects."
        crumbs={[{ label: "Home", to: "/" }, { label: "Our Work" }]}
      />

      <section className="container-x py-24">
        <div className="grid gap-8 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <article key={p.title} className="fancy-card reveal !p-0 overflow-hidden" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="relative h-64 overflow-hidden">
                <img src={p.img} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/70 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-[var(--shadow-accent)]">{p.tag}</span>
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-semibold">{p.title}</h3>
                <div className="mt-4 space-y-3 text-sm font-light leading-relaxed text-muted-foreground">
                  <p><span className="font-semibold text-[var(--primary)]"><i className="fa-solid fa-triangle-exclamation text-[var(--accent)]" /> Problem:</span> {p.problem}</p>
                  <p><span className="font-semibold text-[var(--primary)]"><i className="fa-solid fa-broom text-[var(--accent)]" /> Work:</span> {p.work}</p>
                  <p><span className="font-semibold text-[var(--primary)]"><i className="fa-solid fa-circle-check text-[var(--accent)]" /> Result:</span> {p.result}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-[2rem] p-10 text-white sm:p-14" style={{ background: "var(--gradient-brand)" }}>
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[var(--accent)]/40 blur-3xl animate-float" />
          <div className="relative grid items-center gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">Have a project in mind?</h2>
              <p className="mt-3 max-w-xl font-light text-white/85">Let's craft a cleaning plan that fits your space, schedule and standards.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to="/contact" className="btn-accent"><i className="fa-solid fa-paper-plane" /> Start a Project</Link>
              <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="btn-ghost-white"><i className="fa-brands fa-whatsapp" /> WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
