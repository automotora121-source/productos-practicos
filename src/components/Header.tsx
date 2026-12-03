"use client";

import { useEffect, useState } from "react";
import { site } from "@/config";
import { waLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./Icons";

export function Header() {
  const { whatsapp, sections, nav } = site;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const links = [
    sections.categories && { href: "#productos", label: nav.productos },
    sections.gallery && { href: "#trabajos", label: nav.trabajos },
    sections.whyUs && { href: "#nosotros", label: nav.nosotros },
    sections.contact && { href: "#contacto", label: nav.contacto },
  ].filter(Boolean) as { href: string; label: string }[];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Link de la sección visible (franja fina alrededor del 45% del viewport)
  useEffect(() => {
    const hits = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => hits.set("#" + e.target.id, e.isIntersecting));
        setActive(links.find((l) => hits.get(l.href))?.href ?? null);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const cta = (extra: string) => (
    <a
      href={waLink(whatsapp.messages.general)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-accent font-semibold text-on-accent transition-colors hover:bg-accent-hover ${extra}`}
    >
      <WhatsAppIcon className="h-4 w-4" />
      {whatsapp.buttonLabel}
    </a>
  );

  const bar =
    "absolute left-1/2 top-1/2 h-0.5 w-6 -translate-x-1/2 rounded bg-current transition-all duration-300";

  return (
    <header
      className={`sticky top-0 z-40 bg-bg transition-shadow duration-300 ${
        scrolled || open ? "shadow-[0_2px_16px_rgba(0,0,0,0.1)]" : ""
      }`}
    >
      <div
        className={`container-site flex items-center justify-between gap-4 transition-[height] duration-300 md:grid md:grid-cols-[1fr_auto_1fr] ${
          scrolled ? "h-[3.75rem]" : "h-[4.5rem]"
        }`}
      >
        <a href="#" aria-label={site.brand.name} onClick={() => setOpen(false)}>
          <Logo variant="light" priority compact={scrolled} />
        </a>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label={nav.ariaLabel}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "true" : undefined}
              className={`relative py-1 text-sm font-medium transition-colors hover:text-ink after:absolute after:-bottom-0.5 after:left-1/2 after:h-px after:-translate-x-1/2 after:bg-accent after:transition-[width] after:duration-300 hover:after:w-full ${
                active === l.href
                  ? "text-ink after:w-full"
                  : "text-muted after:w-0"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden justify-self-end md:block">
          {cta("px-5 py-2.5 text-sm")}
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? nav.menuCloseLabel : nav.menuOpenLabel}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="relative h-11 w-11 rounded-lg text-ink md:hidden"
        >
          <span
            aria-hidden
            className={`${bar} ${open ? "rotate-45" : "-translate-y-[7px]"}`}
          />
          <span aria-hidden className={`${bar} ${open ? "opacity-0" : ""}`} />
          <span
            aria-hidden
            className={`${bar} ${open ? "-rotate-45" : "translate-y-[5px]"}`}
          />
        </button>
      </div>

      {/* Panel: desliza desde arriba, por detrás de la barra */}
      <div
        className={`absolute inset-x-0 top-full overflow-hidden md:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          id="mobile-menu"
          inert={!open}
          className={`border-t border-line bg-bg shadow-[0_8px_16px_rgba(0,0,0,0.1)] transition-transform duration-300 ease-out ${
            open ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <nav
            className="container-site flex flex-col py-4"
            aria-label={nav.ariaLabel}
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 text-center text-lg font-medium text-ink"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-5">{cta("w-full px-6 py-4 text-lg")}</div>
          </nav>
        </div>
      </div>
    </header>
  );
}
