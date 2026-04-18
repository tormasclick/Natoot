import { Link } from "react-router-dom";
import { useReveal } from "@/components/site/useReveal";
import { HeroSection } from "@/components/HeroSection";
import heroServices from "@/assets/images/hero-slider-team.jpeg";
import serviceAirstrip from "@/assets/images/work/service-airstrip.jpeg";

const SERVICE_CATEGORIES = [
  {
    title: "Professional Cleaning Services",
    icon: "fa-broom",
    gradient: "brand",
    services: [
      { name: "Residential Cleaning", desc: "Complete home cleaning solutions for a spotless living space." },
      { name: "Office Cleaning", desc: "Keep your workplace clean, healthy and productive." },
      { name: "Institutional Cleaning", desc: "Schools, hospitals and public facility sanitation." },
      { name: "Post-Construction Cleaning", desc: "Thorough cleanup after construction or renovation." },
      { name: "Carpet & Upholstery Cleaning", desc: "Deep cleaning for carpets, chairs and fabric surfaces." },
      { name: "Window & Glass Cleaning", desc: "Streak-free windows and glass surfaces." },
    ]
  },
  {
    title: "Facility Management Services",
    icon: "fa-building",
    gradient: "accent",
    services: [
      { name: "Plumbing Services", desc: "Installation, repair and maintenance of plumbing systems." },
      { name: "Electrical Services", desc: "Wiring, lighting, meter reading and electrical repairs." },
      { name: "Carpentry & Joinery", desc: "Doors, cabinets, furniture repair and installation." },
      { name: "Masonry Works", desc: "Repairs, renovations and structural maintenance." },
      { name: "AC & Refrigeration", desc: "Air conditioner and fridge maintenance, repair and servicing." },
      { name: "General Maintenance", desc: "Day-to-day upkeep of your facility." },
    ]
  },
  {
    title: "Hygiene & Waste Services",
    icon: "fa-trash-alt",
    gradient: "brand",
    services: [
      { name: "Sanitary Bin Services", desc: "Supply, regular servicing and hygienic disposal." },
      { name: "Garbage Collection", desc: "Daily collection and proper waste management." },
      { name: "Exhauster Services", desc: "Septic tank and waste evacuation services." },
      { name: "Fumigation & Pest Control", desc: "Approved, environmentally friendly chemicals." },
    ]
  },
  {
    title: "Support Services",
    icon: "fa-hand-sparkles",
    gradient: "accent",
    services: [
      { name: "Catering Services", desc: "Hygienic catering for institutions, offices and events." },
      { name: "Car Wash Services", desc: "Professional vehicle cleaning." },
      { name: "Gardening & Landscaping", desc: "Lawn mowing, pruning, weeding and tree maintenance." },
      { name: "Laundry Services", desc: "Professional laundry for guest houses and institutions." },
      { name: "Supply of Cleaning Materials", desc: "Quality detergents, chemicals and equipment." },
    ]
  },
  {
    title: "Airstrip & Aviation Services",
    icon: "fa-plane",
    gradient: "brand",
    services: [
      { name: "Airstrip Grounds Operations", desc: "Runway maintenance, bush clearing, FOD removal, and grounds management for UNHAS operations in Kakuma." },
      { name: "UNHAS Support Services", desc: "Ground handling, passenger assistance, baggage handling, and security coordination for UN Humanitarian Air Service." },
      { name: "Airstrip Maintenance", desc: "Regular inspection, grass cutting, and ensuring operational readiness of airstrip facilities." },
      { name: "Emergency Response Support", desc: "Rapid deployment support for humanitarian aviation operations." },
    ]
  }
];

export default function ServicesPage() {
  useReveal();
  return (
    <div>
      <HeroSection
        title="Our Services"
        subtitle="Complete Facility Management Solutions Under One Roof"
        breadcrumbs={[{ name: "Services", path: "/services" }]}
        image={heroServices}
      />

      {/* Airstrip Operations Featured Section */}
      <section className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="reveal">
            <div className="icon-chip-accent inline-flex mb-4">
              <i className="fa-solid fa-plane text-2xl" />
            </div>
            <h2 className="heading-display">Airstrip & Aviation Services</h2>
            <p className="mt-4 text-muted-foreground">
              NATOOT is proud to be contracted with UN-WFP to run airstrip ground operations in Kakuma as 
              <strong className="text-[var(--accent)]"> UNHAS Operators</strong> (United Nations Humanitarian Air Service).
            </p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-check-circle text-[var(--accent)] mt-1" />
                <span>Runway maintenance and FOD (Foreign Object Debris) removal</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-check-circle text-[var(--accent)] mt-1" />
                <span>Bush clearing and grass cutting on airstrip grounds</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-check-circle text-[var(--accent)] mt-1" />
                <span>UNHAS passenger and baggage handling services</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-check-circle text-[var(--accent)] mt-1" />
                <span>Security coordination and ground support for humanitarian flights</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-check-circle text-[var(--accent)] mt-1" />
                <span>Emergency response and rapid deployment support</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-secondary/30 rounded-xl border-l-4 border-[var(--accent)]">
              <p className="text-sm font-semibold">🇺🇳 UN-WFP Contract Reference:</p>
              <p className="text-sm text-muted-foreground">Long-term agreement for airstrip ground operations in Kakuma, supporting UNHAS humanitarian missions.</p>
            </div>
          </div>
          <div className="reveal">
            <img 
              src={serviceAirstrip} 
              alt="UNHAS Airstrip Operations in Kakuma"
              className="rounded-3xl shadow-[var(--shadow-card)] w-full object-cover h-96"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* All Service Categories */}
      {SERVICE_CATEGORIES.map((category, catIndex) => (
        <section key={category.title} className={`container-x ${catIndex === SERVICE_CATEGORIES.length - 1 ? 'py-20' : 'py-16'} border-b border-[var(--border)] last:border-0`}>
          <div className="text-center reveal">
            <div className={`inline-flex items-center justify-center rounded-full p-4 ${category.gradient === 'brand' ? 'icon-chip' : 'icon-chip-accent'} mb-4`}>
              <i className={`fa-solid ${category.icon} text-2xl`} />
            </div>
            <h2 className="heading-display mt-2">{category.title}</h2>
            <div className="w-20 h-1 bg-[var(--accent)] mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {category.services.map((service, i) => (
              <div key={service.name} className="fancy-card reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <div className="flex items-start gap-4">
                  <div className="icon-chip !h-12 !w-12 !text-base flex-shrink-0">
                    <i className="fa-solid fa-check" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{service.name}</h3>
                    <p className="mt-1 text-sm font-light text-muted-foreground">{service.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-[2rem] p-10 text-white sm:p-14 lg:p-16" style={{ background: "var(--gradient-brand)" }}>
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[var(--accent)]/40 blur-3xl animate-float" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="relative text-center">
            <span className="section-eyebrow !bg-white/15 !text-white">Need a Custom Solution?</span>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">Let's Discuss Your Specific Needs</h2>
            <p className="mt-4 max-w-xl mx-auto text-base font-light text-white/85">
              Whether you need one service or a complete facility management package, we're here to help.
            </p>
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
