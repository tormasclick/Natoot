import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logo from "@/assets/natoot-logo.png";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Our Work" },
  { to: "/locations", label: "Locations" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="hidden w-full text-white md:block" style={{ background: "var(--gradient-brand)" }}>
        <div className="container-x flex items-center justify-between py-2 text-xs font-light">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2"><i className="fa-solid fa-phone text-[var(--accent-glow)]" /> +254 726 064 147</span>
            <span className="inline-flex items-center gap-2"><i className="fa-solid fa-envelope text-[var(--accent-glow)]" /> natootcfms21@gmail.com</span>
            <span className="inline-flex items-center gap-2"><i className="fa-solid fa-location-dot text-[var(--accent-glow)]" /> Kakuma · Lodwar · Nairobi</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-semibold transition hover:bg-white/25">
              <i className="fa-brands fa-whatsapp" /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-white/90 shadow-[var(--shadow-soft)] backdrop-blur-xl" : "bg-white/70 backdrop-blur-md"}`}>
        <div className="container-x flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="NATOOT Cleaning & Facility Management Services" className="h-12 w-auto md:h-14" />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="nav-link" activeOptions={{ exact: n.to === "/" }}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/contact" className="btn-accent text-sm">
              <i className="fa-solid fa-calendar-check" /> Get a Quote
            </Link>
          </div>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full bg-[var(--primary)] text-white lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="border-t border-border bg-white lg:hidden">
            <div className="container-x flex flex-col gap-1 py-4">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 font-semibold text-[var(--primary)] transition hover:bg-secondary"
                  activeProps={{ className: "rounded-xl px-4 py-3 font-semibold bg-secondary text-[var(--accent)]" }}
                  activeOptions={{ exact: n.to === "/" }}
                >
                  {n.label}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setOpen(false)} className="btn-accent mt-2 text-sm">
                <i className="fa-solid fa-calendar-check" /> Get a Quote
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
