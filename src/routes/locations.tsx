import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useReveal } from "@/components/site/useReveal";

export const Route = createFileRoute("/locations")({
  head: () => ({
    meta: [
      { title: "Service Locations | NATOOT — Kakuma, Lodwar & Nairobi" },
      { name: "description", content: "NATOOT operates across Kakuma, Lodwar and Nairobi, Kenya — providing cleaning and facility management to residential, commercial and humanitarian clients." },
      { property: "og:title", content: "NATOOT Service Locations" },
      { property: "og:description", content: "We operate across three strategic locations in Kenya." },
    ],
  }),
  component: LocationsPage,
});

const LOCATIONS = [
  {
    name: "Kakuma",
    region: "Turkana West",
    icon: "fa-tents",
    desc: "Professional cleaning services for homes, offices and humanitarian facilities in Kakuma refugee camp and surrounding areas.",
    highlights: ["Humanitarian facilities", "Office complexes", "Residential homes"],
  },
  {
    name: "Lodwar",
    region: "Turkana County",
    icon: "fa-mountain-sun",
    desc: "Reliable cleaning and facility management for residential and commercial clients in Lodwar, Turkana County.",
    highlights: ["Commercial premises", "Residential cleaning", "Institutional facilities"],
  },
  {
    name: "Nairobi",
    region: "Capital City",
    icon: "fa-city",
    desc: "Comprehensive cleaning solutions for Nairobi's commercial, residential and institutional spaces.",
    highlights: ["Corporate offices", "Hospitals & schools", "Apartments & estates"],
  },
];

function LocationsPage() {
  useReveal();
  return (
    <div>
      <PageHero
        eyebrow="Service Locations"
        title="Operating across three cities in Kenya."
        subtitle="From the heart of Nairobi to Lodwar and Kakuma — wherever you are, NATOOT brings the same standard of professional cleaning."
        crumbs={[{ label: "Home", to: "/" }, { label: "Locations" }]}
      />

      <section className="container-x py-24">
        <div className="grid gap-7 md:grid-cols-3">
          {LOCATIONS.map((l, i) => (
            <div key={l.name} className="fancy-card reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className={i === 1 ? "icon-chip-accent" : "icon-chip"}>
                <i className={`fa-solid ${l.icon}`} />
              </div>
              <h3 className="mt-6 text-2xl font-semibold">{l.name}</h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">{l.region}</p>
              <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">{l.desc}</p>
              <ul className="mt-5 space-y-2 text-sm font-light">
                {l.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <i className="fa-solid fa-location-dot text-[var(--accent)]" /> {h}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="link-underline mt-6 text-sm">Request service <i className="fa-solid fa-arrow-right" /></Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/60 py-24">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div className="reveal">
            <span className="section-eyebrow">Coverage</span>
            <h2 className="heading-display mt-4">One company, <span className="text-gradient-brand">three regions</span>, consistent excellence.</h2>
            <p className="mt-5 font-light leading-relaxed text-muted-foreground">
              Whether you operate in remote Turkana or central Nairobi, our trained teams deliver the same disciplined cleaning programmes,
              the same eco-friendly products and the same attention to detail.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a href="tel:+254726064147" className="btn-primary"><i className="fa-solid fa-phone" /> Call Us</a>
              <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="btn-accent"><i className="fa-brands fa-whatsapp" /> WhatsApp</a>
            </div>
          </div>
          <div className="reveal grid grid-cols-2 gap-4">
            {[
              { icon: "fa-route", value: "3", label: "Service Cities" },
              { icon: "fa-clock", value: "24/7", label: "Support Lines" },
              { icon: "fa-people-group", value: "50+", label: "Trained Staff" },
              { icon: "fa-handshake", value: "500+", label: "Happy Clients" },
            ].map((s, i) => (
              <div key={s.label} className="fancy-card text-center">
                <div className={`mx-auto ${i % 2 ? "icon-chip-accent" : "icon-chip"}`}>
                  <i className={`fa-solid ${s.icon}`} />
                </div>
                <div className="mt-5 text-3xl font-bold text-[var(--primary)]">{s.value}</div>
                <div className="text-xs font-light text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
