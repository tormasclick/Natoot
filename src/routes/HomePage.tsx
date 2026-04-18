import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "@/components/site/useReveal";
// Existing images
import office from "@/assets/office.jpg";
import residential from "@/assets/residential.jpg";
import team1 from "@/assets/team-1.png";
import team2 from "@/assets/team-2.png";
// New generated images
import heroSliderCleaning from "@/assets/images/hero-slider-cleaning.jpeg";
import heroSliderFacility from "@/assets/images/hero-slider-facility.jpeg";
import heroSliderTeam from "@/assets/images/hero-slider-team.jpeg";
import fmPlumbing from "@/assets/images/fm-plumbing.jpeg";
import fmElectrical from "@/assets/images/fm-electrical.jpeg";
import fmCarpentry from "@/assets/images/fm-carpentry.jpeg";
import fmMasonry from "@/assets/images/fm-masonry.jpeg";
import fmAcFridge from "@/assets/images/fm-ac-fridge.jpeg";
import hygieneSanitaryBins from "@/assets/images/hygiene-sanitary-bins.jpeg";
import hygieneGarbage from "@/assets/images/hygiene-garbage.jpeg";
import hygieneExhauster from "@/assets/images/hygiene-exhauster.jpeg";
import hygieneFumigation from "@/assets/images/hygiene-fumigation.jpeg";
import supportCatering from "@/assets/images/support-catering.jpeg";
import supportCarWash from "@/assets/images/support-car-wash.jpeg";
import supportGardening from "@/assets/images/support-gardening.jpeg";
import supportLaundry from "@/assets/images/support-laundry.jpeg";
import cleaningResidential from "@/assets/images/cleaning-residential.jpeg";
import cleaningOffice from "@/assets/images/cleaning-office.jpeg";
import cleaningInstitutional from "@/assets/images/cleaning-institutional.jpeg";
import cleaningPostConstruction from "@/assets/images/cleaning-post-construction.jpeg";
import cleaningSchool from "@/assets/images/cleaning-school.jpeg";
import cleaningChurch from "@/assets/images/cleaning-church.jpeg";
import teamManagement from "@/assets/images/team-management.jpeg";
import teamField from "@/assets/images/team-field.jpeg";
import serviceAirstrip from "@/assets/images/work/service-airstrip.jpeg";

const HERO_SLIDES = [
  {
    image: heroSliderCleaning,
    eyebrow: "Complete Facility Management",
    title: "You Name It,\nWe'll Clean It.",
    subtitle: "Professional Cleaning | Facility Management | Sanitary Bins | Garbage Collection | Exhauster Services | Fumigation | Catering | Car Wash | Gardening | Laundry",
  },
  {
    image: heroSliderFacility,
    eyebrow: "One Stop Solution",
    title: "All Services Under\nOne Roof.",
    subtitle: "From plumbing, electrical and carpentry to catering, car wash and landscaping — we handle everything.",
  },
  {
    image: heroSliderTeam,
    eyebrow: "Trusted Since 2010",
    title: "Serving UN Agencies,\nGovernment & Corporates.",
    subtitle: "WFP | NRC | UNON | Turkana County | KMTC | Turkana University — we're their trusted partner.",
  },
];

function HeroSlider() {
  const [i, setI] = useState(0);
  
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);
  
  const nextSlide = () => setI((i + 1) % HERO_SLIDES.length);
  const prevSlide = () => setI((i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  
  return (
    <section className="relative h-[80vh] min-h-[550px] w-full overflow-hidden">
      {HERO_SLIDES.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${idx === i ? "opacity-100" : "opacity-0"}`}
        >
          <img loading="lazy" src={s.image} alt="" className={`h-full w-full object-cover ${idx === i ? "scale-105 transition-transform duration-[7000ms] ease-out" : "scale-100"}`} />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>
      ))}

      <div className="container-x relative z-10 flex h-full flex-col items-center justify-center text-white">
        {HERO_SLIDES.map((s, idx) => (
          <div key={idx} className={`max-w-5xl text-center ${idx === i ? "block animate-fade-up" : "hidden"}`}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] backdrop-blur">
              <i className="fa-solid fa-sparkles text-[var(--accent-glow)]" /> {s.eyebrow}
            </span>
            <h1 className="mt-6 whitespace-pre-line text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {s.title}
            </h1>
            <p className="mt-6 max-w-4xl text-base font-light text-white/90 sm:text-lg">{s.subtitle}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="btn-accent">
                <i className="fa-brands fa-whatsapp text-lg" /> Chat on WhatsApp
              </a>
              <Link to="/services" className="btn-ghost-white">
                <i className="fa-solid fa-list" /> View All Services
              </Link>
            </div>
          </div>
        ))}
      </div>

      <button onClick={prevSlide} className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur transition-all hover:bg-white/30 hover:scale-110 md:left-8">
        <i className="fa-solid fa-chevron-left text-xl" />
      </button>

      <button onClick={nextSlide} className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur transition-all hover:bg-white/30 hover:scale-110 md:right-8">
        <i className="fa-solid fa-chevron-right text-xl" />
      </button>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-3">
        {HERO_SLIDES.map((_, idx) => (
          <button key={idx} onClick={() => setI(idx)} className={`h-2.5 rounded-full transition-all duration-500 ${idx === i ? "w-10 bg-[var(--accent)]" : "w-2.5 bg-white/50 hover:bg-white"}`} />
        ))}
      </div>
    </section>
  );
}

// All Services Overview with images
const ALL_SERVICES = [
  { icon: "fa-broom", title: "Professional Cleaning", desc: "Residential, Office, Institutional", image: cleaningOffice, color: "brand" },
  { icon: "fa-wrench", title: "Facility Management", desc: "Plumbing, Electrical, Carpentry, Masonry", image: fmPlumbing, color: "accent" },
  { icon: "fa-trash-alt", title: "Waste Management", desc: "Garbage Collection, Sanitary Bins", image: hygieneGarbage, color: "brand" },
  { icon: "fa-tint", title: "Exhauster Services", desc: "Septic Tank & Waste Evacuation", image: hygieneExhauster, color: "accent" },
  { icon: "fa-bug", title: "Fumigation", desc: "Pest Control Services", image: hygieneFumigation, color: "brand" },
  { icon: "fa-utensils", title: "Catering Services", desc: "Institutional & Event Catering", image: supportCatering, color: "accent" },
  { icon: "fa-car", title: "Car Wash", desc: "Professional Vehicle Cleaning", image: supportCarWash, color: "brand" },
  { icon: "fa-leaf", title: "Gardening", desc: "Landscaping & Lawn Maintenance", image: supportGardening, color: "accent" },
  { icon: "fa-tshirt", title: "Laundry Services", desc: "Guest House & Institutional Laundry", image: supportLaundry, color: "brand" },
  { icon: "fa-plane", title: "Airstrip Operations", desc: "UNHAS Ground Operations & Runway Maintenance", image: serviceAirstrip, color: "brand" },


];

const FACILITIES = [
  { icon: "fa-house-chimney", title: "Homes", desc: "Residential deep & regular cleaning", image: cleaningResidential },
  { icon: "fa-building", title: "Offices", desc: "Corporate workspace cleaning", image: cleaningOffice },
  { icon: "fa-school", title: "Schools", desc: "Educational facility sanitation", image: cleaningSchool },
  { icon: "fa-hospital", title: "Hospitals", desc: "Healthcare-grade cleaning", image: cleaningInstitutional },
  { icon: "fa-church", title: "Churches", desc: "Place of worship cleaning", image: cleaningChurch },
  { icon: "fa-helmet-safety", title: "Construction Sites", desc: "Post-construction cleanup", image: cleaningPostConstruction },
];

const LOCATIONS = [
  { name: "Kakuma", desc: "Cleaning for homes, offices and humanitarian facilities." },
  { name: "Lodwar", desc: "Reliable services for residential and commercial clients." },
  { name: "Nairobi", desc: "Comprehensive cleaning across the capital city." },
];

export default function HomePage() {
  useReveal();
  return (
    <div>
      <HeroSlider />

      {/* Stats Strip */}
      <section className="relative -mt-12 z-10">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-3 rounded-3xl bg-white p-6 shadow-[var(--shadow-card)] sm:grid-cols-4 sm:p-8">
            {[
              { icon: "fa-trophy", value: "15+", label: "Years Experience" },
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

      {/* COMPREHENSIVE SERVICES OVERVIEW */}
      <section className="container-x py-20">
        <div className="text-center reveal">
          <span className="section-eyebrow">What We Offer</span>
          <h2 className="heading-display mt-4">Complete <span className="text-gradient-accent">Facility Management</span> Under One Roof</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            From cleaning to maintenance, waste management to catering — we provide end-to-end solutions for your facility.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_SERVICES.map((service, i) => (
            <div key={service.title} className="fancy-card p-0 overflow-hidden reveal group hover:scale-[1.02] transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img loading="lazy" src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className={`absolute bottom-3 left-3 ${service.color === "brand" ? "icon-chip" : "icon-chip-accent"} !h-10 !w-10`}>
                  <i className={`fa-solid ${service.icon} text-white`} />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg">{service.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{service.desc}</p>
                <Link to="/services" className="link-underline mt-3 inline-block text-sm">Learn More <i className="fa-solid fa-arrow-right" /></Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What We Clean */}
      <section className="bg-secondary/60 py-20">
        <div className="container-x">
          <div className="text-center reveal">
            <span className="section-eyebrow">What We Clean</span>
            <h2 className="heading-display mt-4">From homes to <span className="text-gradient-accent">construction sites</span> — we handle it all.</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map((f, i) => (
              <div key={f.title} className="fancy-card p-0 overflow-hidden reveal group">
                <div className="relative h-40 overflow-hidden">
                  <img loading="lazy" src={f.image} alt={f.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 icon-chip !h-10 !w-10">
                    <i className={`fa-solid ${f.icon} text-white`} />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-xl">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                  <Link to="/services" className="link-underline mt-3 inline-block text-sm">Explore <i className="fa-solid fa-arrow-right" /></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About NATOOT */}
      <section className="container-x py-20">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal">
            <span className="section-eyebrow">About NATOOT</span>
            <h2 className="heading-display mt-4">Trained teams. <span className="text-gradient-brand">Eco-friendly</span> products. Spotless results.</h2>
            <p className="mt-5 text-base font-light leading-relaxed text-muted-foreground">
              NATOOT Cleaning &amp; Facility Management Services (NCFMS) is a subsidiary of Natoot Group, established in 2010. 
              Since 2019, NCFMS has been delivering professional cleaning and integrated facility management solutions across Kakuma, Lodwar and Nairobi.
              We are registered under the Office of the Attorney General <strong>(BN-DBC5Y57)</strong> and trusted by UN agencies, government institutions, NGOs and corporate clients.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <span className="icon-chip-accent !h-12 !w-12"><i className="fa-solid fa-building" /></span>
                <div><div className="font-bold">BN-DBC5Y57</div><div className="text-xs text-muted-foreground">Registration No.</div></div>
              </div>
              <div className="flex items-center gap-3">
                <span className="icon-chip !h-12 !w-12"><i className="fa-solid fa-calendar" /></span>
                <div><div className="font-bold">Since 2010</div><div className="text-xs text-muted-foreground">15+ Years Experience</div></div>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/about" className="btn-primary"><i className="fa-solid fa-info-circle" /> Learn About Us</Link>
              <Link to="/contact" className="btn-outline"><i className="fa-solid fa-paper-plane" /> Get a Quote</Link>
            </div>
          </div>
          <div className="relative reveal">
            <div className="absolute -inset-4 rounded-[2rem] opacity-30 blur-2xl" style={{ background: "var(--gradient-brand)" }} />
            <div className="relative grid grid-cols-2 gap-4">
              <img loading="lazy" src={teamManagement} alt="NATOOT management team" className="col-span-2 h-64 w-full rounded-3xl object-cover shadow-[var(--shadow-card)] sm:h-80" />
              <img loading="lazy" src={teamField} alt="NATOOT field team" className="h-44 w-full rounded-3xl object-cover shadow-[var(--shadow-card)] sm:h-56" />
              <img loading="lazy" src={cleaningOffice} alt="Office cleaning" className="h-44 w-full rounded-3xl object-cover shadow-[var(--shadow-card)] sm:h-56" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-secondary/60 py-20">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="fancy-card reveal text-center">
              <div className="icon-chip-accent mx-auto">
                <i className="fa-solid fa-eye text-2xl" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold">Our Vision</h3>
              <p className="mt-4 text-muted-foreground">
                To continually provide our clients with reliable and affordable cleaning facilities and management services.
              </p>
            </div>
            <div className="fancy-card reveal text-center">
              <div className="icon-chip mx-auto">
                <i className="fa-solid fa-bullseye text-2xl" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold">Our Mission</h3>
              <p className="mt-4 text-muted-foreground">
                We commit to provide reliable, innovative, efficient and quality service at least possible cost with maximum customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="container-x py-20">
        <div className="text-center reveal">
          <span className="section-eyebrow">What Drives Us</span>
          <h2 className="heading-display mt-4">Our Core Values</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { icon: "fa-lock", title: "Confidentiality", desc: "Strict adherence to privacy" },
            { icon: "fa-clock", title: "Reliability", desc: "Punctuality is our strength" },
            { icon: "fa-shield", title: "Security", desc: "Safety of your project" },
            { icon: "fa-chart-line", title: "Efficiency", desc: "Constant follow-up" },
            { icon: "fa-wallet", title: "Affordability", desc: "Services for all clients" },
          ].map((value, i) => (
            <div key={value.title} className="fancy-card text-center reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className={i % 2 === 0 ? "icon-chip mx-auto" : "icon-chip-accent mx-auto"}>
                <i className={`fa-solid ${value.icon} text-xl`} />
              </div>
              <h4 className="mt-4 font-semibold">{value.title}</h4>
              <p className="mt-1 text-xs text-muted-foreground">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Service Locations */}
      <section className="bg-secondary/60 py-20">
        <div className="container-x">
          <div className="text-center reveal">
            <span className="section-eyebrow">Service Locations</span>
            <h2 className="heading-display mt-4">Operating across <span className="text-gradient-accent">three cities</span> in Kenya.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {LOCATIONS.map((l, i) => (
              <div key={l.name} className="fancy-card reveal text-center" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="mx-auto icon-chip"><i className="fa-solid fa-map-location-dot" /></div>
                <h3 className="mt-6 text-2xl font-semibold">{l.name}</h3>
                <p className="mt-2 text-sm font-light text-muted-foreground">{l.desc}</p>
                <Link to="/locations" className="link-underline mt-5 text-sm">Explore <i className="fa-solid fa-arrow-right" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Clients */}
      <section className="container-x py-20">
        <div className="text-center reveal">
          <span className="section-eyebrow">Trusted By</span>
          <h2 className="heading-display mt-4">Our Valued Clients</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">Proudly serving leading organizations across Kenya since 2010</p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {[
            { name: "World Food Programme", icon: "fa-un", short: "WFP" },
            { name: "Norwegian Refugee Council", icon: "fa-hand-holding-heart", short: "NRC" },
            { name: "UNON", icon: "fa-globe", short: "UNON" },
            { name: "Turkana County Govt", icon: "fa-building", short: "Turkana County" },
            { name: "KMTC", icon: "fa-graduation-cap", short: "KMTC" },
            { name: "Turkana University", icon: "fa-university", short: "Turkana University" },
          ].map((client, i) => (
            <div key={client.name} className="fancy-card text-center p-6 reveal" style={{ transitionDelay: `${i * 50}ms` }}>
              <div className="icon-chip !h-14 !w-14 mx-auto">
                <i className={`fa-solid ${client.icon} text-xl`} />
              </div>
              <p className="mt-3 font-semibold text-sm">{client.short}</p>
              <p className="text-xs text-muted-foreground mt-1">{client.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-[2rem] p-10 text-white sm:p-14 lg:p-16" style={{ background: "var(--gradient-brand)" }}>
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[var(--accent)]/40 blur-3xl animate-float" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="relative text-center">
            <span className="section-eyebrow !bg-white/15 !text-white">Ready when you are</span>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">Get a free consultation today.</h2>
            <p className="mt-4 max-w-xl mx-auto text-base font-light text-white/85">Tell us about your facility needs and we'll tailor a solution that fits your schedule, standards and budget.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="btn-accent"><i className="fa-brands fa-whatsapp text-lg" /> WhatsApp Now</a>
              <Link to="/contact" className="btn-ghost-white"><i className="fa-solid fa-paper-plane" /> Send Inquiry</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
