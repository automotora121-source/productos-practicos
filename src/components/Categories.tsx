import Image from "next/image";
import { site } from "@/config";
import { productMessage, waLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

const cardClass =
  "group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-sm transition-shadow hover:shadow-md";

export function Categories() {
  const { categories } = site;
  return (
    <section id="productos" className="container-site py-16 md:py-24">
      <SectionHeading title={categories.title} intro={categories.intro} />
      <ul className="grid grid-cols-1 items-stretch sm:grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {categories.items.map((item, i) => (
          <Reveal
            as="li"
            delay={(i % 4) * 80}
            key={item.name}
            className="h-full"
          >
            <a
              href={waLink(item.message ?? productMessage(item.name))}
              target="_blank"
              rel="noopener noreferrer"
              className={cardClass}
            >
              <div className="relative aspect-[4/5] shrink-0 overflow-hidden bg-surface-alt">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                  style={{ objectPosition: item.position }}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col px-3 py-2 sm:p-5">
                <h3 className="font-display line-clamp-2 text-2xl font-bold leading-none text-ink sm:min-h-[2.5em] sm:leading-tight">
                  {item.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-snug text-muted">
                  {item.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 self-end pt-1 text-xs sm:self-start sm:pt-3 font-semibold uppercase tracking-wider text-accent sm:text-sm">
                  {categories.cardCta}
                  <span
                    aria-hidden
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
