import { useReveal } from "@/components/site/useReveal";
import { HeroSection } from "@/components/HeroSection";
import heroContact from "@/assets/images/team-field.jpeg";

export default function ContactPage() {
  useReveal();
  return (
    <div>
      <HeroSection
        title="Contact Us"
        subtitle="Get in touch with us for a free consultation"
        breadcrumbs={[{ name: "Contact", path: "/contact" }]}
        image={heroContact}
      />

      <section className="container-x py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Information */}
          <div className="space-y-6 reveal">
            <div>
              <span className="section-eyebrow">Get in Touch</span>
              <h2 className="heading-display mt-4">Let's Discuss Your Facility Needs</h2>
              <p className="mt-4 text-muted-foreground">
                Ready for a spotless space? Reach out to us today for a free consultation and quote.
              </p>
            </div>

            <div className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]">
              <span className="icon-chip-accent !h-14 !w-14"><i className="fa-solid fa-phone" /></span>
              <div>
                <h3 className="font-semibold text-lg">Call Us</h3>
                <a href="tel:+254726064147" className="text-muted-foreground hover:text-[var(--primary)]">+254 726 064 147</a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]">
              <span className="icon-chip-accent !h-14 !w-14"><i className="fa-solid fa-envelope" /></span>
              <div>
                <h3 className="font-semibold text-lg">Email Us</h3>
                <a href="mailto:natootcfms21@gmail.com" className="text-muted-foreground hover:text-[var(--primary)] break-all">natootcfms21@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]">
              <span className="icon-chip-accent !h-14 !w-14"><i className="fa-brands fa-whatsapp" /></span>
              <div>
                <h3 className="font-semibold text-lg">WhatsApp</h3>
                <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-[var(--primary)]">Chat with us on WhatsApp</a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]">
              <span className="icon-chip-accent !h-14 !w-14"><i className="fa-solid fa-location-dot" /></span>
              <div>
                <h3 className="font-semibold text-lg">Office Address</h3>
                <p className="text-muted-foreground">P.O Box 86-30501, Kakuma, Kenya</p>
                <p className="text-sm text-muted-foreground mt-1">Service Centers: Kakuma · Lodwar · Nairobi</p>
              </div>
            </div>

            {/* Business Hours */}
            <div className="rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-semibold text-lg mb-3">Business Hours</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday - Friday:</span>
                  <span className="font-semibold">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday:</span>
                  <span className="font-semibold">9:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday:</span>
                  <span className="font-semibold">Closed (Emergency services available)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl bg-white p-8 shadow-[var(--shadow-card)] reveal">
            <h3 className="text-2xl font-semibold">Send us a message</h3>
            <p className="mt-2 text-sm text-muted-foreground">We'll get back to you within 24 hours.</p>
            <form action="https://formspree.io/f/your-form-id" method="POST" className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Your Name *</label>
                <input type="text" name="name" placeholder="John Doe" className="w-full rounded-xl border border-input p-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email Address *</label>
                <input type="email" name="email" placeholder="john@example.com" className="w-full rounded-xl border border-input p-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone Number</label>
                <input type="tel" name="phone" placeholder="+254 XXX XXX XXX" className="w-full rounded-xl border border-input p-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Service Interested In *</label>
                <select name="service" className="w-full rounded-xl border border-input p-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]" required>
                  <option value="">Select a service</option>
                  <option>Professional Cleaning</option>
                  <option>Facility Management</option>
                  <option>Sanitary Bin Services</option>
                  <option>Garbage Collection</option>
                  <option>Exhauster Services</option>
                  <option>Fumigation & Pest Control</option>
                  <option>Catering Services</option>
                  <option>Car Wash</option>
                  <option>Gardening & Landscaping</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Your Location *</label>
                <select name="location" className="w-full rounded-xl border border-input p-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]" required>
                  <option value="">Select your city</option>
                  <option>Kakuma</option>
                  <option>Lodwar</option>
                  <option>Nairobi</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message *</label>
                <textarea name="message" rows={4} placeholder="Tell us about your cleaning or facility management needs..." className="w-full rounded-xl border border-input p-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]" required></textarea>
              </div>
              <button type="submit" className="btn-primary w-full">Send Message <i className="fa-solid fa-paper-plane" /></button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-[2rem] p-10 text-white sm:p-14 lg:p-16" style={{ background: "var(--gradient-brand)" }}>
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[var(--accent)]/40 blur-3xl animate-float" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="relative text-center">
            <span className="section-eyebrow !bg-white/15 !text-white">Emergency?</span>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">Need Immediate Assistance?</h2>
            <p className="mt-4 max-w-xl mx-auto text-base font-light text-white/85">
              Call us directly for urgent cleaning or facility management needs.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="tel:+254726064147" className="btn-accent"><i className="fa-solid fa-phone" /> Call +254 726 064 147</a>
              <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="btn-ghost-white"><i className="fa-brands fa-whatsapp text-lg" /> WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
