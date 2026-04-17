import { useReveal } from "@/components/site/useReveal";
import team1 from "@/assets/team-1.png";

export default function AboutPage() {
  useReveal();
  return (
    <div className="container-x py-24">
      <div className="mx-auto max-w-3xl text-center reveal">
        <span className="section-eyebrow">About NATOOT</span>
        <h1 className="heading-display mt-4">Your trusted cleaning partner in Kenya</h1>
        <p className="mt-6 text-lg font-light leading-relaxed text-muted-foreground">
          NATOOT Cleaning &amp; Facility Management Services is a professional cleaning company serving Kakuma, Lodwar and Nairobi. 
          We deliver high-quality cleaning solutions for residential, commercial and institutional clients using industry-standard
          equipment and eco-friendly products that keep environments spotless and hygienic.
        </p>
      </div>
      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <img src={team1} alt="NATOOT Team" className="rounded-3xl shadow-[var(--shadow-card)]" />
        <div>
          <h2 className="text-3xl font-bold">Why choose NATOOT?</h2>
          <ul className="mt-6 space-y-4">
            {["Trained & certified professionals", "Eco-friendly cleaning products", "Affordable & transparent pricing", "Flexible scheduling", "100% satisfaction guaranteed"].map((item) => (
              <li key={item} className="flex items-center gap-3"><i className="fa-solid fa-check-circle text-[var(--accent)]" /> {item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
