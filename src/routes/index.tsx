import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useReveal } from "@/components/site/useReveal";
import slider1 from "@/assets/slider1.jpeg";
import slider2 from "@/assets/slider2.jpeg";
import slider3 from "@/assets/slider3.jpeg";
import office from "@/assets/office.jpg";
import residential from "@/assets/residential.jpg";
import team1 from "@/assets/team-1.png";
import team2 from "@/assets/team-2.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NATOOT Cleaning & Facility Management | Kenya's Trusted Cleaners" },
      { name: "description", content: "Professional cleaning for homes, offices, schools, hospitals, churches and construction sites. Serving Kakuma, Lodwar and Nairobi." },
      { property: "og:title", content: "NATOOT — You Name It, We'll Clean It" },
      { property: "og:description", content: "Trusted cleaning & facility management across Kakuma, Lodwar and Nairobi." },
    ],
  }),
  component: HomePage,
});

const SLIDES = [
  {
    image: slider1,
    eyebrow: "Professional Cleaning Services",
    title: "You Name It,\nWe'll Clean It.",
    subtitle: "NATOOT delivers professional cleaning and facility management across Kakuma, Lodwar and Nairobi, Kenya — trusted by residential, commercial and institutional clients.",
  },
  {
    image: slider2,
    eyebrow: "Commercial & Office Cleaning",
    title: "Spotless Workspaces,\nProductive Teams.",
    subtitle: "Industry-standard equipment, eco-friendly products and trained teams keeping your office hygienic and inspiring.",
  },
  {
    image: slider3,
    eyebrow: "Institutional Grade Hygiene",
    title: "Healthcare-Grade\nSanitation Standards.",
    subtitle: "From hospitals and schools to high-traffic facilities — we follow strict protocols for spotless, safe environments.",
  },
];

function HeroSlider() {
  const [i, setI] = useState(0);
  
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);
  
  const nextSlide = () => setI((i + 1) % SLIDES.length);
  const prevSlide = () => setI((i - 1 + SLIDES.length) % SLIDES.length);
  
  return (
    <section className="relative h-[80vh] min-h-[550px] w-full overflow-hidden">
      {SLIDES.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${idx === i ? "opacity-100" : "opacity-0"}`}
        >
          <img src={s.image} alt="" className={`h-full w-full object-cover ${idx === i ? "scale-105 transition-transform duration-[7000ms] ease-out" : "scale-100"}`} />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>
      ))}

      <div className="container-x relative z-10 flex h-full flex-col items-center justify-center text-white">
        {SLIDES.map((s, idx) => (
          <div key={idx} className={`max-w-4xl text-center ${idx === i ? "block animate-fade-up" : "hidden"}`}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] backdrop-blur">
              <i className="fa-solid fa-sparkles text-[var(--accent-glow)]" /> {s.eyebrow}
            </span>
            <h1 className="mt-6 whitespace-pre-line text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {s.title}
            </h1>
            <p className="mt-6 max-w-3xl text-base font-light text-white/90 sm:text-lg">{s.subtitle}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="btn-accent">
                <i className="fa-brands fa-whatsapp text-lg" /> Chat on WhatsApp
              </a>
              <Link to="/services" className="btn-ghost-white">
                <i className="fa-solid fa-broom" /> View Services
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm font-light text-white/85">
              <span className="inline-flex items-center gap-2"><i className="fa-solid fa-location-dot text-[var(--accent-glow)]" /> Kakuma · Lodwar · Nairobi</span>
              <span className="inline-flex items-center gap-2"><i className="fa-solid fa-people-group text-[var(--accent-glow)]" /> Trained Professional Teams</span>
              <span className="inline-flex items-center gap-2"><i className="fa-solid fa-shield-halved text-[var(--accent-glow)]" /> Eco-Friendly Products</span>
            </div>
          </div>
        ))}
      </div>

      {/* Left Navigation Button */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur transition-all hover:bg-white/30 hover:scale-110 md:left-8"
        aria-label="Previous slide"
      >
        <i className="fa-solid fa-chevron-left text-xl" />
      </button>

      {/* Right Navigation Button */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur transition-all hover:bg-white/30 hover:scale-110 md:right-8"
        aria-label="Next slide"
      >
        <i className="fa-solid fa-chevron-right text-xl" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-3">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all duration-500 ${idx === i ? "w-10 bg-[var(--accent)]" : "w-2.5 bg-white/50 hover:bg-white"}`}
          />
        ))}
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-7 right-8 z-10 hidden text-white/70 md:block">
        <i className="fa-solid fa-computer-mouse text-2xl animate-float" />
      </div>
    </section>
  );
}

const FACILITIES = [
  { icon: "fa-house-chimney", title: "Homes", desc: "Residential deep & regular cleaning" },
  { icon: "fa-building", title: "Offices", desc: "Corporate workspace cleaning" },
  { icon: "fa-school", title: "Schools", desc: "Educational facility sanitation" },
  { icon: "fa-hospital", title: "Hospitals", desc: "Healthcare-grade cleaning" },
  { icon: "fa-church", title: "Churches", desc: "Place of worship cleaning" },
  { icon: "fa-helmet-safety", title: "Construction Sites", desc: "Post-construction cleanup" },
];

const SERVICES = [
  { icon: "fa-house-chimney-window", title: "Residential Cleaning", desc: "Complete home cleaning solutions for a spotless living space." },
  { icon: "fa-briefcase", title: "Office Cleaning", desc: "Keep your workplace clean, healthy and productive." },
  { icon: "fa-building-columns", title: "Institutional Cleaning", desc: "Schools, hospitals and public facility sanitation." },
  { icon: "fa-trowel-bricks", title: "Post-Construction", desc: "Thorough cleanup after construction or renovation." },
  { icon: "fa-spray-can-sparkles", title: "Specialized Cleaning", desc: "Carpet, window, upholstery and deep cleaning services." },
];

const LOCATIONS = [
  { name: "Kakuma", desc: "Cleaning for homes, offices and humanitarian facilities." },
  { name: "Lodwar", desc: "Reliable services for residential and commercial clients." },
  { name: "Nairobi", desc: "Comprehensive cleaning across the capital city." },
];

function HomePage() {
  useReveal();
  return (
    <div>
      <HeroSlider />

      {/* Stats strip */}
      <section className="relative -mt-12 z-10">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-3 rounded-3xl bg-white p-6 shadow-[var(--shadow-card)] sm:grid-cols-4 sm:p-8">
            {[
              { icon: "fa-trophy", value: "10+", label: "Years Experience" },
              { icon: "fa-handshake", value: "500+", label: "Happy Clients" },
              { icon: "fa-people-group", value: "50+", label: "Trained Staff" },
              { icon: "fa-map-location-dot", value: "3", label: "Service Cities" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-4">
                <span className="icon-chip-accent !h-14 !w-14 !text-xl"><i className={`fa-solid ${s.icon}`} /></span>
                <div>
                  <div className="text-2xl font-bold text-[var(--primary)] sm:text-3xl">{s.value}</div>
                  <div className="text-xs font-light text-muted-foreground sm:text-sm">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Clean */}
      <section className="container-x py-24">
        <div className="mx-auto max-w-2xl text-center reveal">
          <span className="section-eyebrow">What We Clean</span>
          <h2 className="heading-display mt-4">From homes to <span className="text-gradient-accent">construction sites</span> — we handle it all.</h2>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f, i) => (
            <div key={f.title} className={`fancy-card reveal`} style={{ transitionDelay: `${i * 60}ms` }}>
              <div className={i % 2 === 0 ? "icon-chip" : "icon-chip-accent"}>
                <i className={`fa-solid ${f.icon}`} />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">{f.desc}</p>
              <Link to="/services" className="link-underline mt-5 text-sm">Explore <i className="fa-solid fa-arrow-right" /></Link>
            </div>
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="relative overflow-hidden bg-secondary/60 py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal">
            <span className="section-eyebrow">About NATOOT</span>
            <h2 className="heading-display mt-4">Trained teams. <span className="text-gradient-brand">Eco-friendly</span> products. Spotless results.</h2>
            <p className="mt-5 text-base font-light leading-relaxed text-muted-foreground">
              NATOOT Cleaning &amp; Facility Management Services is a professional cleaning company serving Kakuma, Lodwar and Nairobi.
              We deliver high-quality cleaning solutions for residential, commercial and institutional clients using industry-standard
              equipment and eco-friendly products that keep environments spotless and hygienic.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Trained Professionals", "Eco-Friendly Products", "Reliable & Affordable", "Industry Equipment"].map((b) => (
                <li key={b} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-[var(--shadow-soft)]">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-xl text-white" style={{ background: "var(--gradient-accent)" }}>
                    <i className="fa-solid fa-check" />
                  </span>
                  <span className="text-sm font-semibold">{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/about" className="btn-primary"><i className="fa-solid fa-info-circle" /> Learn About Us</Link>
              <Link to="/contact" className="btn-outline"><i className="fa-solid fa-paper-plane" /> Get a Quote</Link>
            </div>
          </div>
          <div className="relative reveal">
            <div className="absolute -inset-4 rounded-[2rem] opacity-30 blur-2xl" style={{ background: "var(--gradient-brand)" }} />
            <div className="relative grid grid-cols-2 gap-4">
              <img src={team1} alt="NATOOT cleaning team" className="col-span-2 h-64 w-full rounded-3xl object-cover shadow-[var(--shadow-card)] sm:h-80" />
              <img src={office} alt="Office cleaning" className="h-44 w-full rounded-3xl object-cover shadow-[var(--shadow-card)] sm:h-56" />
              <img src={residential} alt="Residential cleaning" className="h-44 w-full rounded-3xl object-cover shadow-[var(--shadow-card)] sm:h-56" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-4 shadow-[var(--shadow-card)] sm:block">
              <div className="flex items-center gap-3">
                <span className="icon-chip-accent !h-12 !w-12 !text-lg"><i className="fa-solid fa-star" /></span>
                <div>
                  <div className="text-2xl font-bold text-[var(--primary)]">4.9/5</div>
                  <div className="text-xs font-light text-muted-foreground">Client satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-x py-24">
        <div className="mx-auto max-w-2xl text-center reveal">
          <span className="section-eyebrow">Our Services</span>
          <h2 className="heading-display mt-4">Comprehensive solutions, <span className="text-gradient-accent">tailored</span> to you.</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div key={s.title} className="fancy-card reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className={i % 2 ? "icon-chip-accent" : "icon-chip"}>
                <i className={`fa-solid ${s.icon}`} />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">{s.desc}</p>
              <Link to="/services" className="link-underline mt-5 text-sm">Learn more <i className="fa-solid fa-arrow-right" /></Link>
            </div>
          ))}
        </div>
      </section>

      {/* Work in action */}
      <section className="relative overflow-hidden py-24" style={{ background: "var(--gradient-mesh)" }}>
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="reveal">
              <span className="section-eyebrow">Our Work in Action</span>
              <h2 className="heading-display mt-4">See the <span className="text-gradient-brand">NATOOT</span> difference.</h2>
            </div>
            <Link to="/work" className="btn-primary reveal"><i className="fa-solid fa-images" /> View All Our Work</Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              { img: team2, title: "Corporate Office Deep Clean", tag: "Commercial" },
              { img: residential, title: "Residential Move-In Cleaning", tag: "Residential" },
            ].map((p, i) => (
              <div key={i} className="group relative overflow-hidden rounded-3xl shadow-[var(--shadow-card)] reveal">
                <img src={p.img} alt={p.title} className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)] via-[var(--primary)]/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold uppercase tracking-wider">{p.tag}</span>
                  <h3 className="mt-3 text-2xl font-bold">{p.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="container-x py-24">
        <div className="mx-auto max-w-2xl text-center reveal">
          <span className="section-eyebrow">Service Locations</span>
          <h2 className="heading-display mt-4">Operating across <span className="text-gradient-accent">three cities</span> in Kenya.</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {LOCATIONS.map((l, i) => (
            <div key={l.name} className="fancy-card reveal text-center" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="mx-auto icon-chip"><i className="fa-solid fa-map-location-dot" /></div>
              <h3 className="mt-6 text-2xl font-semibold">{l.name}</h3>
              <p className="mt-2 text-sm font-light text-muted-foreground">{l.desc}</p>
              <Link to="/locations" className="link-underline mt-5 text-sm">Explore <i className="fa-solid fa-arrow-right" /></Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-[2rem] p-10 text-white sm:p-14 lg:p-16" style={{ background: "var(--gradient-brand)" }}>
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[var(--accent)]/40 blur-3xl animate-float" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="section-eyebrow !bg-white/15 !text-white">Ready when you are</span>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">Get a free cleaning consultation today.</h2>
              <p className="mt-4 max-w-xl text-base font-light text-white/85">Tell us about your space and we'll tailor a cleaning programme that fits your schedule, standards and budget.</p>
            </div>
            <div className="flex flex-wrap gap-4 lg:justify-end">
              <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="btn-accent"><i className="fa-brands fa-whatsapp text-lg" /> WhatsApp Now</a>
              <Link to="/contact" className="btn-ghost-white"><i className="fa-solid fa-paper-plane" /> Send Inquiry</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
