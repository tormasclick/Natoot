import { Link } from "react-router-dom";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  breadcrumbs: { name: string; path: string }[];
  image?: string;
}

export function HeroSection({ title, subtitle, breadcrumbs, image }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#2a2f66] text-white py-16 md:py-20">
      {image && (
        <div className="absolute inset-0 opacity-30">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      )}
      <div className="absolute inset-0 opacity-30" style={{ background: "var(--gradient-mesh)" }} />
      <div className="container-x relative">
        <div className="max-w-3xl">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-white/70 mb-4">
            <Link to="/" className="hover:text-white transition">Home</Link>
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.path}>
                <i className="fa-solid fa-chevron-right text-xs mx-2" />
                {index === breadcrumbs.length - 1 ? (
                  <span className="text-white">{crumb.name}</span>
                ) : (
                  <Link to={crumb.path} className="hover:text-white transition">{crumb.name}</Link>
                )}
              </span>
            ))}
          </div>
          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">{title}</h1>
          {subtitle && <p className="mt-4 text-lg text-white/85 max-w-2xl">{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}
