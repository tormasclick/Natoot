import { Link } from "react-router-dom";
import { useReveal } from "@/components/site/useReveal";

const SERVICES_LIST = [
  { icon: "fa-house-chimney-window", title: "Residential Cleaning", desc: "Complete home cleaning solutions for a spotless living space.", details: "Regular maintenance, deep cleaning, move-in/move-out services." },
  { icon: "fa-briefcase", title: "Office Cleaning", desc: "Keep your workplace clean, healthy and productive.", details: "Daily, weekly, or custom schedules for offices of all sizes." },
  { icon: "fa-building-columns", title: "Institutional Cleaning", desc: "Schools, hospitals and public facility sanitation.", details: "Healthcare-grade protocols for sensitive environments." },
  { icon: "fa-trowel-bricks", title: "Post-Construction", desc: "Thorough cleanup after construction or renovation.", details: "Dust removal, debris cleanup, final polishing." },
  { icon: "fa-spray-can-sparkles", title: "Specialized Cleaning", desc: "Carpet, window, upholstery and deep cleaning services.", details: "Targeted solutions for specific cleaning needs." },
];

export default function ServicesPage() {
  useReveal();
  return (
    <div className="container-x py-24">
      <div className="mx-auto max-w-2xl text-center reveal">
        <span className="section-eyebrow">Our Services</span>
        <h1 className="heading-display mt-4">Comprehensive cleaning solutions</h1>
        <p className="mt-6 text-lg font-light text-muted-foreground">Tailored to your specific needs, from homes to large facilities.</p>
      </div>
      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES_LIST.map((service, i) => (
          <div key={service.title} className="fancy-card reveal" style={{ transitionDelay: `${i * 70}ms` }}>
            <div className={i % 2 ? "icon-chip-accent" : "icon-chip"}>
              <i className={`fa-solid ${service.icon}`} />
            </div>
            <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">{service.desc}</p>
            <p className="mt-3 text-xs text-muted-foreground">{service.details}</p>
            <Link to="/contact" className="link-underline mt-5 inline-block text-sm">Request quote <i className="fa-solid fa-arrow-right" /></Link>
          </div>
        ))}
      </div>
    </div>
  );
}
