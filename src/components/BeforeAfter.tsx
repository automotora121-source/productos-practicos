"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/config";
import { SectionHeading } from "./Section";

export function BeforeAfter() {
  const { beforeAfter } = site;
  const [position, setPosition] = useState(50);
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const animationFrame = useRef<number | null>(null);
  const animationStarted = useRef(false);
  const animating = useRef(false);

  const cancelAnimation = useCallback(() => {
    if (animationFrame.current !== null) {
      window.cancelAnimationFrame(animationFrame.current);
      animationFrame.current = null;
    }
    animating.current = false;
  }, []);

  useEffect(() => {
    if (!container) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.5 || animationStarted.current || reduceMotion.matches) return;
        animationStarted.current = true;
        animating.current = true;
        const startedAt = performance.now();
        const duration = 2800;
        const segments = [
          { from: 50, to: 30, duration: 700 },
          { from: 30, to: 70, duration: 1200 },
          { from: 70, to: 50, duration: 900 },
        ];
        const tick = (now: number) => {
          if (!animating.current) return;
          const elapsed = Math.min(now - startedAt, duration);
          let passed = 0;
          let value = 50;
          for (const segment of segments) {
            if (elapsed <= passed + segment.duration) {
              const progress = (elapsed - passed) / segment.duration;
              const eased = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;
              value = segment.from + (segment.to - segment.from) * eased;
              break;
            }
            passed += segment.duration;
            value = segment.to;
          }
          setPosition(value);
          if (elapsed < duration) {
            animationFrame.current = window.requestAnimationFrame(tick);
          } else {
            animationFrame.current = null;
            animating.current = false;
            setPosition(50);
          }
        };
        animationFrame.current = window.requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(container);
    return () => {
      observer.disconnect();
      cancelAnimation();
    };
  }, [cancelAnimation, container]);

  return (
    <section id="antes-despues" className="container-site py-16 md:py-24">
      <SectionHeading title={beforeAfter.title} intro={beforeAfter.intro} />

      <div ref={setContainer} className="relative mx-auto overflow-hidden rounded-2xl border border-line bg-surface-alt shadow-sm">
        <div className="relative aspect-[4/3] w-full select-none md:aspect-[16/9]">
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              src={beforeAfter.before.src}
              alt={beforeAfter.before.alt}
              fill
              priority
              draggable={false}
              sizes="(min-width:768px) 90vw, 100vw"
              className="pointer-events-none object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-[rgba(0,0,0,0.18)]" />
          </div>

          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 0 0 ${position}%)` }}
          >
            <Image
              src={beforeAfter.after.src}
              alt={beforeAfter.after.alt}
              fill
              draggable={false}
              sizes="(min-width:768px) 90vw, 100vw"
              className="pointer-events-none object-cover object-center"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.2),0_0_14px_rgba(0,0,0,0.45)]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-accent text-white shadow-lg">
              <span className="text-xl leading-none" aria-hidden>
                ↔
              </span>
            </div>
          </div>

          <span className="absolute left-4 top-4 z-10 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm sm:left-6 sm:top-6">
            {beforeAfter.beforeLabel}
          </span>
          <span className="absolute right-4 top-4 z-10 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm sm:right-6 sm:top-6">
            {beforeAfter.afterLabel}
          </span>

          <input
            type="range"
            min="0"
            max="100"
            value={position}
            onPointerDown={cancelAnimation}
            onTouchStart={cancelAnimation}
            onKeyDown={cancelAnimation}
            onChange={(event) => {
              cancelAnimation();
              setPosition(Number(event.target.value));
            }}
            aria-label="Comparar antes y después"
            aria-valuetext={`${position}% de comparación`}
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
        <p className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
          {beforeAfter.instruction}
        </p>
      </div>
    </section>
  );
}
