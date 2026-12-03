"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/config";
import { Reveal } from "./Reveal";

const DURATION = 1600;

// "+500" -> ["+", 500, ""]; "100%" -> ["", 100, "%"]; "[AÑOS]" -> null
function parse(valor: string) {
  const m = valor.match(/^(\D*?)(\d+)(\D*)$/);
  return m ? { prefix: m[1], n: Number(m[2]), suffix: m[3] } : null;
}

function Counter({ valor }: { valor: string }) {
  const parsed = parse(valor);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(parsed?.n ?? 0);

  useEffect(() => {
    if (
      !parsed ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const el = ref.current;
    if (!el) return;
    const target = parsed.n;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / DURATION, 1);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valor]);

  if (!parsed) return <span ref={ref}>{valor}</span>;
  return (
    <span ref={ref}>
      {parsed.prefix}
      {n}
      {parsed.suffix}
    </span>
  );
}

export function Kpis() {
  const items = site.kpis;
  const intro = site.kpisIntro;
  if (!items.length) return null;
  return (
    <section className="bg-accent py-1.5 text-on-accent">
      <div className="border-y-2 border-on-accent">
        {intro && (
          <Reveal className="container-site pt-12 text-center md:pt-16">
            <p className="mx-auto max-w-[65ch] text-base leading-relaxed sm:text-lg">
              {intro}
            </p>
          </Reveal>
        )}
        <ul
          className={`container-site grid grid-cols-2 gap-x-6 gap-y-10 pb-12 text-center md:pb-16 ${intro ? "pt-10" : "pt-12 md:pt-16"} lg:flex lg:justify-between`}
        >
          {items.map((k, i) => (
            <Reveal
              as="li"
              delay={i * 80}
              key={k.etiqueta}
              className="lg:flex-1"
            >
              <div className="font-display text-5xl font-bold leading-none tabular-nums sm:text-6xl md:text-7xl">
                <Counter valor={k.valor} />
              </div>
              <p className="mt-3 text-sm font-medium uppercase tracking-wider sm:text-base">
                {k.etiqueta}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
