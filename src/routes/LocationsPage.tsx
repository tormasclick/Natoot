import { useReveal } from "@/components/site/useReveal";

const LOCATIONS_DATA = [
  { name: "Kakuma", description: "Cleaning for homes, offices and humanitarian facilities in Kakuma and surrounding areas.", features: ["Residential cleaning", "Office sanitation", "Humanitarian facility maintenance"] },
  { name: "Lodwar", description: "Reliable services for residential and commercial clients across Lodwar town.", features: ["Home cleaning", "Commercial services", "Regular maintenance"] },
  { name: "Nairobi", description: "Comprehensive cleaning across Kenya's capital city.", features: ["Corporate cleaning", "Institutional services", "Post-construction cleanup"] },
];

export default function LocationsPage() {
  useReveal();
  return (
    <div className="container-x py-24">
      <div className="mx-auto max-w-2xl text-center reveal">
        <span className="section-eyebrow">Service Locations</span>
        <h1 className="heading-display mt-4">We operate across three cities in Kenya</h1>
        <p className="mt-6 text-lg font-light text-muted-foreground">Wherever you are, we're ready to clean.</p>
      </div>
      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {LOCATIONS_DATA.map((location, i) => (
          <div key={location.name} className="fancy-card reveal text-center" style={{ transitionDelay: `${i * 80}ms` }}>
            <div className="mx-auto icon-chip"><i className="fa-solid fa-map-location-dot" /></div>
            <h3 className="mt-6 text-2xl font-semibold">{location.name}</h3>
            <p className="mt-2 text-sm font-light text-muted-foreground">{location.description}</p>
            <ul className="mt-4 space-y-2 text-left text-sm">
              {location.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2"><i className="fa-solid fa-check text-[var(--accent)]" /> {feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
