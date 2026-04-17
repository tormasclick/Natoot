import { useReveal } from "@/components/site/useReveal";
import { HeroSection } from "@/components/HeroSection";
import heroLocations from "@/assets/images/hero-slider-facility.jpeg";

const LOCATIONS_DATA = [
  { 
    name: "Kakuma", 
    description: "Cleaning for homes, offices and humanitarian facilities in Kakuma and surrounding areas.", 
    features: ["Residential cleaning", "Office sanitation", "Humanitarian facility maintenance"],
    icon: "fa-location-dot"
  },
  { 
    name: "Lodwar", 
    description: "Reliable services for residential and commercial clients across Lodwar town, Turkana County.", 
    features: ["Home cleaning", "Commercial services", "Regular maintenance"],
    icon: "fa-location-dot"
  },
  { 
    name: "Nairobi", 
    description: "Comprehensive cleaning across Kenya's capital city for corporate and institutional clients.", 
    features: ["Corporate cleaning", "Institutional services", "Post-construction cleanup"],
    icon: "fa-location-dot"
  },
];

export default function LocationsPage() {
  useReveal();
  return (
    <div>
      <HeroSection
        title="Service Locations"
        subtitle="Operating across three strategic locations in Kenya"
        breadcrumbs={[{ name: "Locations", path: "/locations" }]}
        image={heroLocations}
      />

      <section className="container-x py-20">
        <div className="text-center reveal mb-12">
          <span className="section-eyebrow">Where We Serve</span>
          <h2 className="heading-display mt-4">We Operate Across <span className="text-gradient-accent">Three Cities</span> in Kenya</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Wherever you are, we're ready to provide professional cleaning and facility management services.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {LOCATIONS_DATA.map((location, i) => (
            <div key={location.name} className="fancy-card reveal text-center" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="mx-auto icon-chip">
                <i className={`fa-solid ${location.icon} text-2xl`} />
              </div>
              <h3 className="mt-6 text-2xl font-semibold">{location.name}</h3>
              <p className="mt-2 text-sm font-light text-muted-foreground">{location.description}</p>
              <ul className="mt-4 space-y-2 text-left text-sm">
                {location.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[var(--accent)]" /> {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-[var(--border)]">
                <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="btn-accent text-sm inline-flex">
                  <i className="fa-brands fa-whatsapp" /> Request Service in {location.name}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Coverage Map Section */}
      <section className="bg-secondary/60 py-20">
        <div className="container-x text-center">
          <span className="section-eyebrow">Coverage Area</span>
          <h2 className="heading-display mt-4">We're Expanding Our Reach</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Currently serving Kakuma, Lodwar, and Nairobi. Contact us to inquire about services in other locations.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {["Kakuma", "Lodwar", "Nairobi"].map((city) => (
              <span key={city} className="px-4 py-2 bg-white rounded-full shadow-[var(--shadow-soft)] text-sm font-semibold text-[var(--primary)]">
                <i className="fa-solid fa-map-marker-alt text-[var(--accent)] mr-2" /> {city}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
