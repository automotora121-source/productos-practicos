"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { site } from "@/config";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

function MobileGallery({ items }: { items: { src: string; alt: string }[] }) {
  const [active, setActive] = useState(0);
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null);

  const move = (direction: number) => {
    setActive((current) => (current + direction + items.length) % items.length);
  };

  return (
    <div
      className="relative touch-pan-y overflow-hidden rounded-xl"
      onPointerDown={(event) => {
        gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerUp={(event) => {
        const start = gesture.current;
        gesture.current = null;
        if (!start || start.id !== event.pointerId) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(dy)) return;
        move(dx < 0 ? 1 : -1);
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      }}
      onPointerCancel={() => {
        gesture.current = null;
      }}
    >
      <div
        className="flex transition-transform duration-300 ease-out"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {items.map((img) => (
          <div key={img.src} className="relative aspect-square w-full shrink-0 bg-surface-alt">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="100vw"
              draggable={false}
              className="pointer-events-none select-none object-cover"
            />
          </div>
        ))}
      </div>
      <button
        type="button"
        onPointerDown={(event) => event.stopPropagation()}
        onClick={() => move(-1)}
        aria-label="Trabajo anterior"
        className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-xl text-white"
      >
        ‹
      </button>
      <button
        type="button"
        onPointerDown={(event) => event.stopPropagation()}
        onClick={() => move(1)}
        aria-label="Trabajo siguiente"
        className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-xl text-white"
      >
        ›
      </button>
      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
        {items.map((img, index) => (
          <button
            key={img.src}
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => setActive(index)}
            aria-label={`Ver trabajo ${index + 1}`}
            aria-current={index === active}
            className={`h-2.5 rounded-full transition-all ${index === active ? "w-7 bg-white" : "w-2.5 bg-white/60"}`}
          />
        ))}
      </div>
    </div>
  );
}

export function Gallery() {
  const { gallery } = site;
  return (
    <section id="trabajos">
      <div className="container-site py-16 md:py-24">
        <SectionHeading title={gallery.title} intro={gallery.intro} />
        <div className="md:hidden">
          <MobileGallery items={gallery.items} />
        </div>
        <ul className="hidden grid-cols-2 gap-2 sm:gap-4 md:grid md:grid-cols-4">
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
                sizes={i === 0 ? "50vw" : "25vw"}
                draggable={false}
                className="pointer-events-none select-none object-cover transition-transform duration-700 hover:scale-105"
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
