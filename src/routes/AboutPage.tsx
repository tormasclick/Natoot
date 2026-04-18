import { Link } from "react-router-dom";
import { useReveal } from "@/components/site/useReveal";
import { HeroSection } from "@/components/HeroSection";
import team1 from "@/assets/team-1.png";
import heroAbout from "@/assets/images/team-field.jpeg";

export default function AboutPage() {
  useReveal();
  return (
    <div>
      <HeroSection
        title="About NATOOT"
        subtitle="Kenya's Trusted Cleaning & Facility Management Partner Since 2010"
        breadcrumbs={[{ name: "About", path: "/about" }]}
        image={heroAbout}
      />

      {/* Company Story */}
      <section className="container-x py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal">
            <span className="section-eyebrow">Our Story</span>
            <h2 className="heading-display mt-4">From Humble Beginnings to Industry Leadership</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Natoot Cleaning & Facility Management Service (NCFMS) is a subsidiary of Natoot Group, a company that has been actively engaged in cleaning and general construction works since <strong className="text-[var(--primary)]">2010</strong>. Since its foundation, Natoot Group has earned a strong reputation for delivering reliable and professional services to government institutions, United Nations agencies, non-governmental organizations, corporate and multinational companies across Kenya.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              To meet the increasing demand for specialized and integrated facility solutions, the Directors of Natoot Group established NCFMS as a dedicated subsidiary focusing exclusively on cleaning, hygiene, and facility management services. Since <strong className="text-[var(--primary)]">2019</strong>, NCFMS has grown to become a regional leader, serving clients across Turkana County and beyond.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-[var(--accent)]">15+</div>
                <div className="text-xs text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[var(--accent)]">50+</div>
                <div className="text-xs text-muted-foreground">Trained Staff</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[var(--accent)]">3</div>
                <div className="text-xs text-muted-foreground">Service Cities</div>
              </div>
            </div>
          </div>
          <div className="reveal">
            <img 
              src={team1} 
              alt="NATOOT Team" 
              className="rounded-3xl shadow-[var(--shadow-card)] w-full object-cover h-96"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-secondary/60 py-20">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="fancy-card reveal text-center">
              <div className="icon-chip-accent mx-auto">
                <i className="fa-solid fa-eye text-2xl" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold">Our Vision</h3>
              <p className="mt-4 text-muted-foreground">
                To continually provide our clients with reliable and affordable cleaning facilities and management services.
              </p>
            </div>
            <div className="fancy-card reveal text-center">
              <div className="icon-chip mx-auto">
                <i className="fa-solid fa-bullseye text-2xl" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold">Our Mission</h3>
              <p className="mt-4 text-muted-foreground">
                We commit to provide reliable, innovative, efficient and quality service at least possible cost with maximum customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="container-x py-20">
        <div className="text-center reveal">
          <span className="section-eyebrow">What Drives Us</span>
          <h2 className="heading-display mt-4">Our Core Values</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { icon: "fa-lock", title: "Confidentiality", desc: "Strict adherence to privacy" },
            { icon: "fa-clock", title: "Reliability", desc: "Punctuality is our strength" },
            { icon: "fa-shield", title: "Security", desc: "Safety of your project" },
            { icon: "fa-chart-line", title: "Efficiency", desc: "Constant follow-up" },
            { icon: "fa-wallet", title: "Affordability", desc: "Services for all clients" },
          ].map((value, i) => (
            <div key={value.title} className="fancy-card text-center reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className={i % 2 === 0 ? "icon-chip mx-auto" : "icon-chip-accent mx-auto"}>
                <i className={`fa-solid ${value.icon} text-xl`} />
              </div>
              <h4 className="mt-4 font-semibold">{value.title}</h4>
              <p className="mt-1 text-xs text-muted-foreground">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="bg-secondary/60 py-20">
        <div className="container-x">
          <div className="text-center reveal">
            <span className="section-eyebrow">Our Leadership</span>
            <h2 className="heading-display mt-4">Meet Our <span className="text-gradient-accent">Management Team</span></h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              Experienced professionals dedicated to delivering excellence in facility management
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="fancy-card reveal text-center">
              <div className="icon-chip-accent mx-auto !h-20 !w-20">
                <i className="fa-solid fa-user-tie text-3xl" />
              </div>
              <h3 className="mt-6 text-xl font-bold">Alex Methodius Epem Ekuwam</h3>
              <p className="text-sm text-[var(--accent)] font-semibold">Group Managing Director / CEO</p>
              <div className="mt-2 inline-block px-3 py-1 bg-secondary rounded-full text-xs">15+ Years Experience</div>
              <p className="mt-4 text-sm text-muted-foreground">Over 15 years in commercial cleaning and facility management. Leads strategic direction and oversees all operations.</p>
            </div>
            <div className="fancy-card reveal text-center">
              <div className="icon-chip mx-auto !h-20 !w-20">
                <i className="fa-solid fa-user text-3xl" />
              </div>
              <h3 className="mt-6 text-xl font-bold">Maureen Arot Ekal</h3>
              <p className="text-sm text-[var(--accent)] font-semibold">Board Member / Operations Director</p>
              <div className="mt-2 inline-block px-3 py-1 bg-secondary rounded-full text-xs">Strategic Leadership</div>
              <p className="mt-4 text-sm text-muted-foreground">Responsible for operational excellence, client relations, and service delivery standards.</p>
            </div>
            <div className="fancy-card reveal text-center">
              <div className="icon-chip mx-auto !h-20 !w-20">
                <i className="fa-solid fa-user text-3xl" />
              </div>
              <h3 className="mt-6 text-xl font-bold">Seline Akai Esinyen</h3>
              <p className="text-sm text-[var(--accent)] font-semibold">Board Member / Compliance Director</p>
              <div className="mt-2 inline-block px-3 py-1 bg-secondary rounded-full text-xs">Compliance & Quality</div>
              <p className="mt-4 text-sm text-muted-foreground">Oversees regulatory compliance, quality assurance, and corporate governance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="container-x py-20">
        <div className="text-center reveal">
          <span className="section-eyebrow">Registered & Certified</span>
          <h2 className="heading-display mt-4">Our Credentials</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: "fa-certificate", label: "Registration No.", value: "BN-DBC5Y57" },
            { icon: "fa-building", label: "Established", value: "27th November 2019" },
            { icon: "fa-users", label: "Staff Strength", value: "50+ Trained Professionals" },
            { icon: "fa-clock", label: "Experience", value: "15+ Years" },
          ].map((cred, i) => (
            <div key={cred.label} className="fancy-card text-center reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className={i % 2 === 0 ? "icon-chip mx-auto" : "icon-chip-accent mx-auto"}>
                <i className={`fa-solid ${cred.icon} text-xl`} />
              </div>
              <div className="mt-4 text-xs uppercase text-muted-foreground">{cred.label}</div>
              <div className="text-base font-bold text-[var(--primary)] mt-1">{cred.value}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
