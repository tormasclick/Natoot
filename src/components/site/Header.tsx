import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/natoot-logo.png";
import { useState } from "react";

export function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/work", label: "Our Work" },
    { to: "/locations", label: "Locations" },
    { to: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-[var(--shadow-soft)]">
      <div className="container-x flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="NATOOT" className="h-12 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nav-link"
              data-active={isActive(item.to)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://wa.me/254726064147"
            target="_blank"
            rel="noreferrer"
            className="btn-accent !px-5 !py-2 text-sm"
          >
            <i className="fa-brands fa-whatsapp" /> Get Quote
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-[var(--primary)]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          <i className={`fa-solid ${mobileMenuOpen ? "fa-times" : "fa-bars"}`} />
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-white shadow-[var(--shadow-card)] p-4 flex flex-col gap-3 border-t border-[var(--border)]">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileMenuOpen(false)}
              className="nav-link py-2 block"
              data-active={isActive(item.to)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://wa.me/254726064147"
            target="_blank"
            rel="noreferrer"
            className="btn-accent text-center"
          >
            <i className="fa-brands fa-whatsapp" /> Get Quote
          </a>
        </div>
      )}
    </header>
  );
}
