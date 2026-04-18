import { Link } from "react-router-dom";
import { useReveal } from "@/components/site/useReveal";
import { HeroSection } from "@/components/HeroSection";
// Import images
import team2 from "@/assets/team-2.png";
import residential from "@/assets/residential.jpeg";
import office from "@/assets/office.jpeg";
import cleaningOffice from "@/assets/images/cleaning-office.jpeg";
import cleaningInstitutional from "@/assets/images/cleaning-institutional.jpeg";
import cleaningPostConstruction from "@/assets/images/cleaning-post-construction.jpeg";
import hygieneGarbage from "@/assets/images/hygiene-garbage.jpeg";
import hygieneExhauster from "@/assets/images/hygiene-exhauster.jpeg";
import supportCatering from "@/assets/images/support-catering.jpeg";
import projectWFP from "@/assets/images/work/project-wfp.jpeg";
import projectNRC from "@/assets/images/work/project-nrc.jpeg";
import projectUNON from "@/assets/images/work/project-unon.jpeg";
import projectTurkanaCounty from "@/assets/images/work/project-turkana-county.jpeg";
import projectKMTC from "@/assets/images/work/project-kmtc.jpeg";
import projectTurkanaUniversity from "@/assets/images/work/project-turkana-university.jpeg";
import projectDCA from "@/assets/images/work/project-dca.jpeg";
import projectPostConstruction from "@/assets/images/work/project-post-construction.jpeg";

// Project data from company profile
const PROJECTS = [
  {
    id: 1,
    title: "World Food Programme - Kakuma Sub Office",
    category: "UN Agency",
    client: "World Food Programme (WFP)",
    period: "2014 - Present",
    description: "Long-term cleaning and facility management services for WFP Kakuma and Lodwar offices. Services include daily office cleaning, guest house management, laundry services, catering, and compound maintenance. Contract Ref: KEN/PROC/112/2021",
    services: ["Office Cleaning", "Catering Services", "Laundry Services", "Gardening", "Vehicle Cleaning", "Generator Maintenance"],
    image: projectWFP,
    testimonial: "The company has provided us with good, honest hard working staff, who are trained and reliable.",
    testimonialAuthor: "Geoffrey Arasa, Head of Finance/Admin - WFP Lodwar",
    stats: { years: "10+", staff: "22+", contract: "Long-term" }
  },
  {
    id: 2,
    title: "Norwegian Refugee Council - Kakuma Area Office",
    category: "International NGO",
    client: "Norwegian Refugee Council (NRC)",
    period: "June - December 2023",
    description: "Seven-month service framework agreement for comprehensive facility management at NRC Kakuma Area Office. Services included office cleaning, guest house management, solid waste disposal, gardening, car wash, and full catering services for staff and visitors.",
    services: ["Office Cleaning", "Solid Waste Management", "Gardening", "Car Wash", "Catering Services", "Laundry Services"],
    image: projectNRC,
    testimonial: "The Company through its employees performed satisfactory service for NRC. The staff were professional, punctual, and thorough in their work.",
    testimonialAuthor: "Miriam Kuloba, Acting Area Programme Manager - NRC",
    stats: { duration: "7 months", staff: "15+", value: "KES 280,250/month" }
  },
  {
    id: 3,
    title: "UNON - Mandera UNDSS Liaison Office",
    category: "UN Agency",
    client: "United Nations Office at Nairobi (UNON)",
    period: "2024",
    description: "Provision of facility cleaning services at Mandera UNDSS Liaison Office. Successfully responded to RFQ 3200032801 with comprehensive cleaning solutions for UN security operations.",
    services: ["Office Cleaning", "Facility Sanitation", "Security Office Maintenance"],
    image: projectUNON,
    testimonial: "",
    testimonialAuthor: "",
    stats: { location: "Mandera", service: "Full Facility Cleaning" }
  },
  {
    id: 4,
    title: "Turkana County Government - County Assembly",
    category: "Government",
    client: "Turkana County Assembly",
    period: "2013 - Present",
    description: "Long-standing contract for compound maintenance, cleaning services, security guard services, and catering services for Turkana County Legislative Assembly. Contract Ref: TCA/CONF/3/VOL.2/2017-2018",
    services: ["Compound Maintenance", "Cleaning Services", "Security Services", "Catering Services"],
    image: projectWFP,
    testimonial: "The company has provided us with well trained, honest and hardworking staff, who are forthcoming and reliable.",
    testimonialAuthor: "Calline Kiapa, Principal Procurement Officer - Turkana County Assembly",
    stats: { since: "2013", status: "Active" }
  },
  {
    id: 5,
    title: "Kenya Medical Training College - Lodwar Campus",
    category: "Educational Institution",
    client: "KMTC Lodwar Campus",
    period: "2019 - Present",
    description: "Registered and pre-qualified provider of cleaning services for KMTC Lodwar Campus. Tender No: KMTC/PRQ/24/2019-2020",
    services: ["Institutional Cleaning", "Campus Sanitation", "Facility Maintenance"],
    image: projectUNON,
    testimonial: "",
    testimonialAuthor: "",
    stats: { status: "Pre-qualified", since: "2019" }
  },
  {
    id: 6,
    title: "Turkana University College",
    category: "Higher Education",
    client: "Turkana University College (Constituent of MMUST)",
    period: "2019 - Present",
    description: "Registered supplier for supply and delivery of cleaning materials, soaps and detergents, as well as provision of cleaning services. Registration TUC/024/2019-2020 and TUC/036/2019-2020",
    services: ["Cleaning Services", "Supply of Cleaning Materials", "Soaps and Detergents Supply"],
    image: projectUNON,
    testimonial: "",
    testimonialAuthor: "",
    stats: { status: "Registered Supplier", since: "2019" }
  },
  {
    id: 7,
    title: "DanChurchAid - Sanitary Bins Services",
    category: "International NGO",
    client: "DanChurchAid (DCA) Kenya",
    period: "2025 - 2026",
    description: "Service framework contract for servicing of sanitary bins in Turkana (Lodwar & Kakuma). Contract Reference: DCA/KA/09/10/2024, valid until December 2026.",
    services: ["Sanitary Bin Services", "Hygiene Management"],
    image: projectNRC,
    testimonial: "",
    testimonialAuthor: "",
    stats: { contract: "27 months", bins: "Lodwar & Kakuma" }
  },
  {
    id: 8,
    title: "Post-Construction & Residential Projects",
    category: "Commercial & Residential",
    client: "Various Corporate and Individual Clients",
    period: "2010 - Present",
    description: "Extensive experience in post-construction cleanup, residential deep cleaning, office renovation cleaning, and specialized cleaning services for commercial properties across Turkana County.",
    services: ["Post-Construction Cleanup", "Residential Deep Cleaning", "Office Renovation Cleaning", "Specialized Cleaning"],
    image: projectPostConstruction,
    testimonial: "",
    testimonialAuthor: "",
    stats: { projects: "500+", since: "2010" }
  }
];

export default function WorkPage() {
  useReveal();
  return (
    <div>
      <HeroSection
        title="Our Work in Action"
        subtitle="Proudly serving UN agencies, government institutions, NGOs and corporate clients across Kenya since 2010"
        breadcrumbs={[{ name: "Our Work", path: "/work" }]}
        image={team2}
      />

      {/* Stats Summary */}
      <section className="container-x -mt-10 relative z-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { value: "10+", label: "Years Experience", icon: "fa-calendar-alt" },
            { value: "500+", label: "Projects Completed", icon: "fa-briefcase" },
            { value: "50+", label: "Trained Staff", icon: "fa-users" },
            { value: "8+", label: "Major Clients", icon: "fa-building" },
          ].map((stat) => (
            <div key={stat.label} className="fancy-card text-center p-4 reveal">
              <div className="icon-chip-accent mx-auto !h-12 !w-12">
                <i className={`fa-solid ${stat.icon}`} />
              </div>
              <div className="text-2xl font-bold text-[var(--primary)] mt-2">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="container-x py-20">
        <div className="text-center reveal mb-12">
          <span className="section-eyebrow">Our Portfolio</span>
          <h2 className="heading-display mt-4">Projects That Define <span className="text-gradient-accent">Our Excellence</span></h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            From UN agencies to local government, we've delivered quality services across Kenya
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <div key={project.id} className="fancy-card p-0 overflow-hidden reveal group" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="relative h-56 overflow-hidden">
                <img loading="lazy" src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="inline-block px-3 py-1 bg-[var(--accent)] text-white text-xs font-semibold rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="text-sm text-[var(--accent)] font-semibold mt-1">{project.client}</p>
                <p className="text-sm text-muted-foreground mt-2 flex items-center gap-2">
                  <i className="fa-regular fa-calendar" /> {project.period}
                </p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                
                {/* Services List */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.services.slice(0, 4).map((service) => (
                    <span key={service} className="text-xs bg-secondary px-2 py-1 rounded-full text-muted-foreground">
                      {service}
                    </span>
                  ))}
                  {project.services.length > 4 && (
                    <span className="text-xs bg-secondary px-2 py-1 rounded-full text-muted-foreground">
                      +{project.services.length - 4} more
                    </span>
                  )}
                </div>

                {/* Testimonial if exists */}
                {project.testimonial && (
                  <div className="mt-4 p-3 bg-secondary/30 rounded-xl border-l-4 border-[var(--accent)]">
                    <p className="text-xs italic text-muted-foreground">"{project.testimonial}"</p>
                    <p className="text-xs font-semibold mt-1">— {project.testimonialAuthor}</p>
                  </div>
                )}

                {/* Stats */}
                <div className="mt-4 flex flex-wrap gap-4 pt-3 border-t border-[var(--border)]">
                  {Object.entries(project.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-sm font-bold text-[var(--primary)]">{value}</div>
                      <div className="text-xs text-muted-foreground capitalize">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-[2rem] p-10 text-white sm:p-14 lg:p-16" style={{ background: "var(--gradient-brand)" }}>
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[var(--accent)]/40 blur-3xl animate-float" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="relative text-center">
            <span className="section-eyebrow !bg-white/15 !text-white">Ready to Work Together?</span>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">Let Us Handle Your Facility Needs</h2>
            <p className="mt-4 max-w-xl mx-auto text-base font-light text-white/85">
              Join our growing list of satisfied clients. Contact us for a free consultation.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="btn-accent"><i className="fa-brands fa-whatsapp text-lg" /> WhatsApp Now</a>
              <Link to="/contact" className="btn-ghost-white"><i className="fa-solid fa-paper-plane" /> Send Inquiry</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

      {/* Team in Action - Staff at Work Gallery */}
      <section className="bg-secondary/60 py-20">
        <div className="container-x">
          <div className="text-center reveal">
            <span className="section-eyebrow">Our Team in Action</span>
            <h2 className="heading-display mt-4">Professional Staff <span className="text-gradient-accent">At Work</span></h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              Our trained professionals in branded uniforms delivering excellence across all services
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Professional Cleaning", icon: "fa-broom", desc: "Office and residential cleaning", placeholder: true },
              { title: "Facility Management", icon: "fa-wrench", desc: "Plumbing, electrical, carpentry", placeholder: true },
              { title: "Airstrip Operations", icon: "fa-plane", desc: "UNHAS ground operations", placeholder: true },
              { title: "Sanitary & Hygiene", icon: "fa-trash-alt", desc: "Waste management services", placeholder: true },
              { title: "Gardening & Landscaping", icon: "fa-leaf", desc: "Grounds maintenance", placeholder: true },
              { title: "Catering Services", icon: "fa-utensils", desc: "Institutional catering", placeholder: true },
              { title: "Car Wash", icon: "fa-car", desc: "Vehicle cleaning", placeholder: true },
              { title: "Laundry Services", icon: "fa-tshirt", desc: "Guest house laundry", placeholder: true },
            ].map((service, i) => (
              <div key={service.title} className="fancy-card text-center p-6 reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="icon-chip mx-auto !h-16 !w-16">
                  <i className={`fa-solid ${service.icon} text-2xl`} />
                </div>
                <h3 className="mt-4 font-semibold">{service.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground">{service.desc}</p>
                <div className="mt-3 text-[10px] text-[var(--accent)]">
                  <i className="fa-regular fa-image" /> Photo coming soon
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground">
              <i className="fa-solid fa-camera" /> Professional team photos in branded uniforms coming soon
            </p>
          </div>
        </div>
      </section>
