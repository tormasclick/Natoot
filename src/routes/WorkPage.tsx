import { useReveal } from "@/components/site/useReveal";
import team2 from "@/assets/team-2.png";
import residential from "@/assets/residential.jpg";
import office from "@/assets/office.jpg";

const WORK_ITEMS = [
  { img: team2, title: "Corporate Office Deep Clean", category: "Commercial", desc: "Complete office sanitation for a Nairobi-based company." },
  { img: residential, title: "Residential Move-In Cleaning", category: "Residential", desc: "Deep cleaning for a family home in Kakuma." },
  { img: office, title: "Healthcare Facility Sanitation", category: "Institutional", desc: "Hospital-grade cleaning for a medical center." },
];

export default function WorkPage() {
  useReveal();
  return (
    <div className="container-x py-24">
      <div className="mx-auto max-w-2xl text-center reveal">
        <span className="section-eyebrow">Our Work</span>
        <h1 className="heading-display mt-4">See the NATOOT difference</h1>
        <p className="mt-6 text-lg font-light text-muted-foreground">Real projects, real results from our satisfied clients.</p>
      </div>
      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {WORK_ITEMS.map((item, i) => (
          <div key={i} className="group relative overflow-hidden rounded-3xl shadow-[var(--shadow-card)] reveal">
            <img src={item.img} alt={item.title} className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)] via-[var(--primary)]/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold uppercase tracking-wider">{item.category}</span>
              <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
              <p className="mt-1 text-sm text-white/80">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
