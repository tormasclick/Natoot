import { useReveal } from "@/components/site/useReveal";

export default function ContactPage() {
  useReveal();
  return (
    <div className="container-x py-24">
      <div className="mx-auto max-w-2xl text-center reveal">
        <span className="section-eyebrow">Get in Touch</span>
        <h1 className="heading-display mt-4">Let's discuss your cleaning needs</h1>
        <p className="mt-6 text-lg font-light text-muted-foreground">Ready for a spotless space? Reach out to us today.</p>
      </div>
      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <div className="space-y-6 reveal">
          <div className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]">
            <span className="icon-chip-accent !h-14 !w-14"><i className="fa-solid fa-phone" /></span>
            <div>
              <h3 className="font-semibold">Call Us</h3>
              <a href="tel:+254726064147" className="text-muted-foreground hover:text-[var(--primary)]">+254 726 064 147</a>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]">
            <span className="icon-chip-accent !h-14 !w-14"><i className="fa-solid fa-envelope" /></span>
            <div>
              <h3 className="font-semibold">Email Us</h3>
              <a href="mailto:natootcfms21@gmail.com" className="text-muted-foreground hover:text-[var(--primary)] break-all">natootcfms21@gmail.com</a>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]">
            <span className="icon-chip-accent !h-14 !w-14"><i className="fa-brands fa-whatsapp" /></span>
            <div>
              <h3 className="font-semibold">WhatsApp</h3>
              <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-[var(--primary)]">Chat with us</a>
            </div>
          </div>
        </div>
        <div className="rounded-3xl bg-white p-8 shadow-[var(--shadow-card)] reveal">
          <h3 className="text-2xl font-semibold">Send us a message</h3>
          <p className="mt-2 text-sm text-muted-foreground">We'll get back to you within 24 hours.</p>
          <form action="https://formspree.io/f/your-form-id" method="POST" className="mt-6 space-y-4">
            <input type="text" name="name" placeholder="Your name" className="w-full rounded-xl border border-input p-3" required />
            <input type="email" name="email" placeholder="Email address" className="w-full rounded-xl border border-input p-3" required />
            <textarea name="message" rows={4} placeholder="Tell us about your cleaning needs" className="w-full rounded-xl border border-input p-3" required></textarea>
            <button type="submit" className="btn-primary w-full">Send Message <i className="fa-solid fa-paper-plane" /></button>
          </form>
        </div>
      </div>
    </div>
  );
}
