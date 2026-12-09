import { site } from "@/config";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Categories } from "@/components/Categories";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Gallery } from "@/components/Gallery";
import { WhyUs } from "@/components/WhyUs";
import { Kpis } from "@/components/Kpis";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function Home() {
  const s = site.sections;
  // Secciones del cuerpo: las "band" se intercalan blanco / gris según las que estén
  // prendidas; las "full" (kpis) van a ancho completo con su propio fondo.
  const parts: { key: string; node: React.ReactNode; full?: boolean }[] = [
    s.categories && { key: "categories", node: <Categories /> },
    s.beforeAfter && { key: "beforeAfter", node: <BeforeAfter /> },
    s.gallery && { key: "gallery", node: <Gallery /> },
    s.whyUs && { key: "whyUs", node: <WhyUs /> },
    s.kpis && { key: "kpis", node: <Kpis />, full: true },
    s.reviews && site.reviews.length > 0 && { key: "reviews", node: <Reviews /> },
    s.contact && { key: "contact", node: <Contact />, full: true },
  ].filter(Boolean) as { key: string; node: React.ReactNode; full?: boolean }[];
  let band = 0;
  return (
    <>
      {s.header && <Header />}
      <main className="flex-1">
        {s.hero && <Hero />}
        {s.marquee && <Marquee />}
        {parts.map((p) =>
          p.full ? (
            <div key={p.key}>{p.node}</div>
          ) : (
            <div key={p.key} className={band++ % 2 === 0 ? "bg-bg" : "bg-surface"}>
              {p.node}
            </div>
          ),
        )}
      </main>
      {s.footer && <Footer />}
      {s.floatingWhatsapp && <FloatingWhatsApp />}
    </>
  );
}
