import { Outlet, Link, createRootRoute, HeadContent, Scripts, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full text-3xl text-white" style={{ background: "var(--gradient-accent)" }}>
          <i className="fa-solid fa-broom" />
        </div>
        <h1 className="mt-6 text-7xl font-bold text-gradient-brand">404</h1>
        <h2 className="mt-2 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm font-light text-muted-foreground">The page you're looking for has been swept away.</p>
        <div className="mt-6">
          <Link to="/" className="btn-primary"><i className="fa-solid fa-house" /> Back home</Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "NATOOT Cleaning & Facility Management Services | Kakuma · Lodwar · Nairobi" },
      { name: "description", content: "Professional cleaning and facility management services across Kakuma, Lodwar and Nairobi, Kenya. Trusted by residential, commercial and institutional clients." },
      { name: "author", content: "NATOOT" },
      { name: "theme-color", content: "#393f88" },
      { property: "og:title", content: "NATOOT Cleaning & Facility Management Services | Kakuma · Lodwar · Nairobi" },
      { property: "og:description", content: "Professional cleaning and facility management services across Kakuma, Lodwar and Nairobi, Kenya. Trusted by residential, commercial and institutional clients." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "NATOOT Cleaning & Facility Management Services | Kakuma · Lodwar · Nairobi" },
      { name: "twitter:description", content: "Professional cleaning and facility management services across Kakuma, Lodwar and Nairobi, Kenya. Trusted by residential, commercial and institutional clients." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/07df4e3f-ce83-43ad-9825-4f1981f7e7a5/id-preview-e036428b--6240a8d2-e828-4f61-9744-6ebfceeb8e56.lovable.app-1776430316431.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/07df4e3f-ce83-43ad-9825-4f1981f7e7a5/id-preview-e036428b--6240a8d2-e828-4f61-9744-6ebfceeb8e56.lovable.app-1776430316431.png" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
