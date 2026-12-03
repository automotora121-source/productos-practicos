"use client";

import { useEffect, useRef, useState } from "react";

type State = "idle" | "hidden" | "shown";

/**
 * Fade-in + subida (24px) cuando entra en pantalla. Una sola vez.
 * - Sin JS: queda visible (el estado oculto solo se aplica tras montar).
 * - prefers-reduced-motion: queda visible, sin animación.
 * - delay (ms): para escalonar items de una grilla.
 */
export function Reveal({
  as = "div",
  delay = 0,
  className = "",
  children,
}: {
  as?: "div" | "li" | "section";
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const Tag = as as React.ElementType;
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Ya está a la vista al montar: se muestra directo, sin animar
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    setState("hidden");
    const thresholds = Array.from({ length: 21 }, (_, i) => i / 20);
    const io = new IntersectionObserver(
      ([e]) => {
        // 15% del elemento, o 15% del alto de pantalla si el elemento es muy alto
        const enough =
          e.intersectionRatio >= 0.15 ||
          e.intersectionRect.height >= window.innerHeight * 0.15;
        if (e.isIntersecting && enough) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: thresholds },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const motion =
    state === "hidden"
      ? "opacity-0 translate-y-6"
      : state === "shown"
        ? "opacity-100 translate-y-0 transition-[opacity,translate] duration-700 ease-out"
        : "";

  return (
    <Tag
      ref={ref}
      className={`${className} ${motion}`}
      style={
        state === "shown" && delay
          ? { transitionDelay: `${delay}ms` }
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
