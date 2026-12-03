import Image from "next/image";
import { site } from "@/config";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

export function Gallery() {
  const { gallery } = site;
  return (
    <section id="trabajos">
      <div className="container-site py-16 md:py-24">
        <SectionHeading title={gallery.title} intro={gallery.intro} />
        <ul className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-4">
          {gallery.items.map((img, i) => (
            <Reveal
              as="li"
              delay={(i % 4) * 80}
              key={img.src}
              className={`relative overflow-hidden rounded-xl bg-surface-alt ${
                i === 0
                  ? "col-span-2 row-span-2 aspect-square"
                  : "aspect-square"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={
                  i === 0
                    ? "(min-width:768px) 50vw, 100vw"
                    : "(min-width:768px) 25vw, 50vw"
                }
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
