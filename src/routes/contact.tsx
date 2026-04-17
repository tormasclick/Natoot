import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { PageHero } from "@/components/site/PageHero";
import { useReveal } from "@/components/site/useReveal";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact NATOOT | Free Cleaning Consultation in Kenya" },
      { name: "description", content: "Get in touch with NATOOT for a free cleaning consultation. Call +254 726 064 147 or send an inquiry online. Serving Kakuma, Lodwar & Nairobi." },
      { property: "og:title", content: "Contact NATOOT Cleaning Services" },
      { property: "og:description", content: "Get in touch for a free cleaning consultation." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please tell us a bit more").max(4000),
});

function ContactPage() {
  useReveal();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { errs[String(i.path[0])] = i.message; });
      setErrors(errs);
      return;
    }
    setStatus("loading");
    const { error } = await supabase.from("contact_inquiries").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      message: parsed.data.message,
    });
    if (error) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div>
      <PageHero
        eyebrow="Contact Us"
        title="Let's clean it together."
        subtitle="Get in touch for a free cleaning consultation. Our team will reach back within one business day."
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />

      <section className="container-x py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* Contact info */}
          <div className="space-y-5 reveal">
            {[
              { icon: "fa-phone", title: "Phone", value: "+254 726 064 147", href: "tel:+254726064147" },
              { icon: "fa-envelope", title: "Email", value: "natootcfms21@gmail.com", href: "mailto:natootcfms21@gmail.com" },
              { icon: "fa-location-dot", title: "Locations", value: "Kakuma · Lodwar · Nairobi, Kenya" },
              { icon: "fa-clock", title: "Working Hours", value: "Mon – Sat: 7:00 AM – 6:00 PM" },
            ].map((c, i) => (
              <div key={c.title} className="fancy-card flex items-start gap-5 !p-6">
                <span className={i % 2 ? "icon-chip-accent" : "icon-chip"}>
                  <i className={`fa-solid ${c.icon}`} />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">{c.title}</div>
                  {c.href ? (
                    <a href={c.href} className="mt-1 inline-block text-lg font-semibold text-[var(--primary)] hover:text-[var(--accent)] break-all">{c.value}</a>
                  ) : (
                    <div className="mt-1 text-lg font-semibold text-[var(--primary)]">{c.value}</div>
                  )}
                </div>
              </div>
            ))}

            <a href="https://wa.me/254726064147" target="_blank" rel="noreferrer" className="btn-accent w-full">
              <i className="fa-brands fa-whatsapp text-xl" /> Chat on WhatsApp
            </a>
          </div>

          {/* Form */}
          <div className="fancy-card reveal">
            <span className="section-eyebrow">Send an Inquiry</span>
            <h2 className="mt-4 text-3xl font-bold">We'd love to <span className="text-gradient-accent">hear from you</span>.</h2>
            <p className="mt-2 text-sm font-light text-muted-foreground">Fill the form below and we'll respond within one business day.</p>

            <form onSubmit={onSubmit} className="mt-7 grid gap-5">
              <Field label="Name" name="name" icon="fa-user" value={form.name} onChange={onChange} error={errors.name} required />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Email" name="email" type="email" icon="fa-envelope" value={form.email} onChange={onChange} error={errors.email} required />
                <Field label="Phone" name="phone" icon="fa-phone" value={form.phone} onChange={onChange} error={errors.phone} />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-[var(--primary)]">
                  <i className="fa-solid fa-comment-dots text-[var(--accent)]" /> Message <span className="text-[var(--accent)]">*</span>
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                  required
                  className="w-full rounded-2xl border border-input bg-white px-5 py-3 font-light shadow-[var(--shadow-soft)] outline-none transition focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary)]/15"
                  placeholder="Tell us about the space you'd like cleaned..."
                />
                {errors.message && <p className="mt-1.5 text-xs font-semibold text-[var(--accent)]">{errors.message}</p>}
              </div>

              <button type="submit" disabled={status === "loading"} className="btn-accent justify-center disabled:opacity-70">
                {status === "loading" ? (
                  <><i className="fa-solid fa-spinner fa-spin" /> Sending...</>
                ) : (
                  <><i className="fa-solid fa-paper-plane" /> Send Inquiry</>
                )}
              </button>

              {status === "success" && (
                <div className="flex items-start gap-3 rounded-2xl bg-green-50 p-4 text-sm text-green-800">
                  <i className="fa-solid fa-circle-check mt-0.5 text-lg" />
                  <div><div className="font-semibold">Thank you!</div>Your inquiry has been received. We'll respond within one business day.</div>
                </div>
              )}
              {status === "error" && (
                <div className="flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-800">
                  <i className="fa-solid fa-triangle-exclamation mt-0.5 text-lg" />
                  <div><div className="font-semibold">Something went wrong.</div>Please try again or contact us via WhatsApp.</div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({
  label, name, icon, value, onChange, error, type = "text", required,
}: {
  label: string; name: string; icon: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string; type?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[var(--primary)]">
        <i className={`fa-solid ${icon} text-[var(--accent)]`} /> {label} {required && <span className="text-[var(--accent)]">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-full border border-input bg-white px-5 py-3 font-light shadow-[var(--shadow-soft)] outline-none transition focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary)]/15"
      />
      {error && <p className="mt-1.5 text-xs font-semibold text-[var(--accent)]">{error}</p>}
    </div>
  );
}
