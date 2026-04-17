export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/254726064147"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full text-2xl text-white shadow-[var(--shadow-accent)] animate-pulse-glow"
      style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
    >
      <i className="fa-brands fa-whatsapp" />
    </a>
  );
}
