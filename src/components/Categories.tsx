"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { site } from "@/config";
import { productMessage, waLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

const cardClass =
  "group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-sm transition-shadow hover:shadow-md lg:flex-row";

function CategoryImageCarousel({
  images,
  position,
}: {
  images: { src: string; alt: string }[];
  position?: string;
}) {
  const [active, setActive] = useState(0);
  const touchStart = useRef<number | null>(null);
  const multiple = images.length > 1;
  const move = (direction: number) =>
    setActive((current) => (current + direction + images.length) % images.length);

  return (
    <div
      className="absolute inset-0"
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null || !multiple) return;
        const distance = event.changedTouches[0]?.clientX - touchStart.current;
        touchStart.current = null;
        if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1);
      }}
    >
      {images.map((image, index) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width:1024px) 50vw, 100vw"
          style={{ objectPosition: position }}
          className={`object-cover transition-opacity duration-500 ${index === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {multiple && (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              move(-1);
            }}
            aria-label="Ver imagen anterior"
            className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-xl text-white transition-colors hover:bg-black/70"
          >
            <span aria-hidden>‹</span>
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              move(1);
            }}
            aria-label="Ver imagen siguiente"
            className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-xl text-white transition-colors hover:bg-black/70"
          >
            <span aria-hidden>›</span>
          </button>
          <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-2">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setActive(index);
                }}
                aria-label={`Ver imagen ${index + 1}`}
                aria-current={index === active}
                className={`h-2.5 rounded-full transition-all ${index === active ? "w-7 bg-white" : "w-2.5 bg-white/60"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function Categories() {
  const { categories } = site;
  return (
    <section id="productos" className="container-site py-16 md:py-24">
      <SectionHeading title={categories.title} intro={categories.intro} />
      <ul className="flex flex-col gap-5 md:gap-7">
        {categories.items.map((item, i) => (
          <Reveal
            as="li"
            delay={(i % 4) * 80}
            key={item.name}
            className="h-full"
          >
            <div className={`${cardClass} ${i % 2 === 1 ? "lg:flex-row-reverse" : ""} ${i === 0 ? "lg:min-h-[30rem]" : "lg:min-h-[24rem]"}`}>
              <div className={`relative aspect-[4/5] shrink-0 overflow-hidden bg-surface-alt lg:aspect-auto lg:w-1/2 ${i === 0 ? "lg:min-h-[30rem]" : "lg:min-h-[24rem]"}`}>
                <CategoryImageCarousel
                  images={item.images ?? [item.image]}
                  position={item.position}
                />
              </div>
              <div className={`flex flex-1 flex-col justify-center px-5 py-7 sm:p-8 lg:w-1/2 ${i === 0 ? "lg:p-12" : ""}`}>
                <h3 className={`font-display line-clamp-2 font-bold leading-none text-ink sm:leading-tight ${i === 0 ? "text-3xl sm:text-5xl" : "text-2xl sm:text-4xl"}`}>
                  {item.name}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                  {item.description}
                </p>
                <ul className="mt-5 grid max-w-2xl gap-2 text-sm text-ink sm:grid-cols-2">
                  {item.products.map((product) => (
                    <li key={product} className="flex items-start gap-2">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{product}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(item.message ?? productMessage(item.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-1 self-end text-xs font-semibold uppercase tracking-wider text-accent sm:text-sm"
                >
                  {categories.cardCta}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
