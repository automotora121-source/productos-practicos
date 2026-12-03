import { site } from "@/config";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

export function WhyUs() {
  const { whyUs } = site;
  return (
    <section id="nosotros" className="container-site py-16 md:py-24">
      <SectionHeading title={whyUs.title} intro={whyUs.intro} />
      <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
        {whyUs.items.map((it, i) => (
          <Reveal
            as="li"
            delay={i * 80}
            key={it.title}
            className="rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-8"
          >
            <Icon name={it.icon} className="mb-6 h-12 w-12 text-accent" />
            <h3 className="font-display text-2xl font-bold">{it.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{it.text}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
