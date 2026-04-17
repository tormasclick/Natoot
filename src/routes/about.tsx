import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useReveal } from "@/components/site/useReveal";
import team1 from "@/assets/team-1.png";
import team2 from "@/assets/team-2.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About NATOOT | Professional Cleaning Company in Kenya" },
      { name: "description", content: "Learn about NATOOT Cleaning & Facility Management Services — our mission, vision, board of directors and commitment to excellence across Kenya." },
      { property: "og:title", content: "About NATOOT — Cleaning & Facility Management" },
      { property: "og:description", content: "Trained teams, eco-friendly products and high-quality cleaning across Kakuma, Lodwar and Nairobi." },
    ],
  }),
  component: AboutPage,
});

const DIRECTORS = [
  { name: "Alex M. E. Ekuwam", role: "Director", icon: "fa-user-tie" },
  { name: "Maureen Arot Ekal", role: "Director", icon: "fa-user-tie" },
  { name: "Seline Akai Esinyen", role: "Director", icon: "fa-user-tie" },
];

const VALUES = [
  { icon: "fa-medal", title: "Excellence", desc: "We deliver consistently high standards on every job." },
  { icon: "fa-leaf", title: "Eco-Friendly", desc: "Safe, sustainable products that protect people and planet." },
  { icon: "fa-handshake", title: "Trust", desc: "Reliable, transparent service that earns long-term partnerships." },
  { icon: "fa-bolt", title: "Responsive", desc: "Fast turnarounds and flexible scheduling that fits your day." },
];

function AboutPage() {
  useReveal();
  return (
    <div>
      <PageHero
        eyebrow="About Us"
        title="A trusted cleaning partner across Kenya."
        subtitle="NATOOT Cleaning & Facility Management Services is a professional cleaning company serving Kakuma, Lodwar and Nairobi — committed to high-quality cleaning solutions for residential, commercial and institutional clients."
        crumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
      />

      {/* Story */}
      <section className="container-x py-24">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative reveal">
            <div className="absolute -inset-4 rounded-[2rem] opacity-30 blur-2xl" style={{ background: "var(--gradient-accent)" }} />
            <img src={team1} alt="NATOOT team" className="relative h-[28rem] w-full rounded-3xl object-cover shadow-[var(--shadow-card)]" />
          </div>
          <div className="reveal">
            <span className="section-eyebrow">Our Story</span>
            <h2 className="heading-display mt-4">Quality cleaning, <span className="text-gradient-brand">community impact</span>.</h2>
            <p className="mt-5 font-light leading-relaxed text-muted-foreground">
              We are committed to delivering high-quality cleaning solutions for residential, commercial and institutional clients.
              Our trained teams use industry-standard equipment and eco-friendly products to ensure spotless, hygienic environments.
            </p>
            <p className="mt-4 font-light leading-relaxed text-muted-foreground">
              From homes to hospitals, offices to construction sites — you name it, we'll clean it.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {VALUES.map((v, i) => (
                <div key={v.title} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-[var(--shadow-soft)]">
                  <span className={i % 2 ? "icon-chip-accent !h-11 !w-11 !text-base" : "icon-chip !h-11 !w-11 !text-base"}>
                    <i className={`fa-solid ${v.icon}`} />
                  </span>
                  <div>
                    <div className="font-semibold">{v.title}</div>
                    <div className="text-xs font-light text-muted-foreground">{v.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-secondary/60 py-24">
        <div className="container-x grid gap-8 md:grid-cols-2">
          {[
            { icon: "fa-bullseye", title: "Our Mission", text: "To provide reliable, affordable and high-quality cleaning and facility management services that exceed client expectations and promote healthier environments in every community we serve." },
            { icon: "fa-binoculars", title: "Our Vision", text: "To become the leading cleaning and facility management services provider in Kenya, recognized for excellence, professionalism and community impact." },
          ].map((m, i) => (
            <div key={m.title} className="fancy-card reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className={i ? "icon-chip-accent" : "icon-chip"}>
                <i className={`fa-solid ${m.icon}`} />
              </div>
              <h3 className="mt-6 text-2xl font-semibold">{m.title}</h3>
              <p className="mt-3 font-light leading-relaxed text-muted-foreground">{m.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Directors */}
      <section className="container-x py-24">
        <div className="mx-auto max-w-2xl text-center reveal">
          <span className="section-eyebrow">Leadership</span>
          <h2 className="heading-display mt-4">Board of <span className="text-gradient-brand">Directors</span></h2>
          <p className="mt-4 font-light text-muted-foreground">The leadership behind NATOOT's commitment to quality.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {DIRECTORS.map((d, i) => (
            <div key={d.name} className="fancy-card reveal text-center" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-full text-4xl text-white" style={{ background: i === 1 ? "var(--gradient-accent)" : "var(--gradient-brand)" }}>
                <i className={`fa-solid ${d.icon}`} />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{d.name}</h3>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">{d.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-cover bg-center p-10 text-white sm:p-14" style={{ backgroundImage: `url(${team2})` }}>
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-bold sm:text-4xl">Ready to experience the NATOOT difference?</h2>
            <p className="mt-3 font-light text-white/85">Get a no-obligation quote tailored to your facility today.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-accent"><i className="fa-solid fa-paper-plane" /> Send Inquiry</Link>
              <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="btn-ghost-white"><i className="fa-brands fa-whatsapp" /> Chat Now</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
