"use client";

import { useRef, useState } from "react";
import { site } from "@/config";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Section";

function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-accent" aria-hidden="true">
      <path
        d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.200 9.500l6.100-.9z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={dir === "prev" ? "m15 5-7 7 7 7" : "m9 5 7 7-7 7"} />
    </svg>
  );
}

export function Reviews() {
  const { reviews, reviewsUrl, reviewsSection: ui } = site;
  const scroller = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  if (!reviews.length) return null;

  const update = () => {
    const el = scroller.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  };
  const move = (dir: 1 | -1) => {
    const el = scroller.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.clientWidth + gap), behavior: "smooth" });
  };

  const btn =
    "hidden h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink shadow-sm transition-colors hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-40 md:flex";

  return (
    <section id="resenas" className="container-site py-16 md:py-24">
      <div className="mb-8 flex items-end justify-between gap-6 md:mb-12">
        <div className="[&>div]:mb-0 [&>div]:md:mb-0">
          <SectionHeading title={ui.title} intro={ui.intro} />
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            aria-label={ui.prevLabel}
            disabled={edge.start}
            onClick={() => move(-1)}
            className={btn}
          >
            <Arrow dir="prev" />
          </button>
          <button
            type="button"
            aria-label={ui.nextLabel}
            disabled={edge.end}
            onClick={() => move(1)}
            className={btn}
          >
            <Arrow dir="next" />
          </button>
        </div>
      </div>

      <ul
        ref={scroller}
        onScroll={update}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:gap-6 md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r, i) => (
          <Reveal
            as="li"
            delay={(i % 3) * 80}
            key={i}
            className="relative flex w-[82%] shrink-0 snap-start scroll-ml-5 flex-col rounded-2xl border border-line bg-card p-6 shadow-sm sm:w-[60%] md:w-[calc((100%-3rem)/3)] md:scroll-ml-0 md:p-8"
          >
            {r.ejemplo && (
              <span className="absolute right-4 top-4 rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-muted ring-1 ring-line">
                {ui.exampleLabel}
              </span>
            )}
            <div
              className="flex gap-0.5"
              role="img"
              aria-label={ui.starsLabel.replace("{n}", String(r.estrellas))}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} filled={n <= r.estrellas} />
              ))}
            </div>
            <p className="mt-4 flex-1 leading-relaxed text-ink">“{r.texto}”</p>
            <div className="mt-6 border-t border-line pt-4">
              <p className="font-semibold text-ink">{r.nombre}</p>
              <p className="text-sm text-muted">
                {r.localidad}
                {r.origen ? ` · ${r.origen}` : ""}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>

      {reviewsUrl && (
        <p className="mt-8 text-center">
          <a
            href={reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline-offset-4 hover:underline"
          >
            {ui.moreLabel}
          </a>
        </p>
      )}
    </section>
  );
}
