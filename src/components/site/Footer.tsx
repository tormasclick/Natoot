import { Link } from "@tanstack/react-router";
import logo from "@/assets/natoot-logo.png";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden text-white" style={{ background: "linear-gradient(135deg, oklch(0.20 0.08 274), oklch(0.30 0.12 274))" }}>
      <div className="absolute inset-0 opacity-30" style={{ background: "var(--gradient-mesh)" }} />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="rounded-2xl bg-white p-3 inline-block">
            <img src={logo} alt="NATOOT" className="h-12 w-auto" />
          </div>
          <p className="mt-5 text-sm font-light leading-relaxed text-white/80">
            Professional cleaning &amp; facility management services across Kakuma, Lodwar and Nairobi, Kenya.
            From homes to hospitals — you name it, we'll clean it.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { icon: "fa-facebook-f", href: "#" },
              { icon: "fa-instagram", href: "#" },
              { icon: "fa-x-twitter", href: "#" },
              { icon: "fa-linkedin-in", href: "#" },
            ].map((s) => (
              <a key={s.icon} href={s.href} aria-label="social" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-[var(--accent)] hover:scale-110">
                <i className={`fa-brands ${s.icon}`} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-base font-semibold uppercase tracking-wider">Quick Links</h4>
          <ul className="mt-5 space-y-3 text-sm font-light text-white/80">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About Us" },
              { to: "/services", label: "Services" },
              { to: "/work", label: "Our Work" },
              { to: "/locations", label: "Locations" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="inline-flex items-center gap-2 transition hover:text-[var(--accent-glow)]">
                  <i className="fa-solid fa-angle-right text-[var(--accent)]" /> {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-base font-semibold uppercase tracking-wider">Our Services</h4>
          <ul className="mt-5 space-y-3 text-sm font-light text-white/80">
            {["Residential Cleaning", "Office Cleaning", "Institutional Cleaning", "Post-Construction", "Specialized Cleaning"].map((s) => (
              <li key={s} className="inline-flex items-center gap-2"><i className="fa-solid fa-broom text-[var(--accent)]" /> {s}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-base font-semibold uppercase tracking-wider">Get in Touch</h4>
          <ul className="mt-5 space-y-4 text-sm font-light text-white/85">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 flex-none place-items-center rounded-xl bg-[var(--accent)]"><i className="fa-solid fa-phone" /></span>
              <a href="tel:+254726064147" className="hover:text-white">+254 726 064 147</a>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 flex-none place-items-center rounded-xl bg-[var(--accent)]"><i className="fa-solid fa-envelope" /></span>
              <a href="mailto:natootcfms21@gmail.com" className="hover:text-white break-all">natootcfms21@gmail.com</a>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 flex-none place-items-center rounded-xl bg-[var(--accent)]"><i className="fa-solid fa-location-dot" /></span>
              <span>Kakuma · Lodwar · Nairobi, Kenya</span>
            </li>
          </ul>
          <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="btn-accent mt-6 text-sm">
            <i className="fa-brands fa-whatsapp text-lg" /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs font-light text-white/70 md:flex-row">
          <p>© {new Date().getFullYear()} NATOOT Cleaning &amp; Facility Management Services. All rights reserved.</p>
          <p>Crafted with <i className="fa-solid fa-heart text-[var(--accent-glow)]" /> in Kenya</p>
        </div>
      </div>
    </footer>
  );
}
