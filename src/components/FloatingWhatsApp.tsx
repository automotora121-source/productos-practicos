"use client";

import { useEffect, useState } from "react";
import { site } from "@/config";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

const STORAGE_KEY = "wa-bubble-closed";

function bubbleClosed(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function FloatingWhatsApp() {
  const { whatsapp } = site;
  const f = whatsapp.floating;
  const [shown, setShown] = useState(false);
  const [bubbleReady, setBubbleReady] = useState(false);
  const [closed, setClosed] = useState(true); // true hasta leer sessionStorage (evita parpadeo)

  useEffect(() => {
    // Captura el scroll de la ventana y también el de contenedores internos
    // (algunas previews hacen scroll dentro de un wrapper, no en window)
    const read = (target?: EventTarget | null) => {
      const el = target instanceof HTMLElement ? target.scrollTop : 0;
      const doc = document.scrollingElement?.scrollTop ?? 0;
      return Math.max(window.scrollY, doc, el);
    };
    const onScroll = (e?: Event) =>
      setShown(read(e?.target) > f.showAfterScroll);
    onScroll();
    document.addEventListener("scroll", onScroll, {
      passive: true,
      capture: true,
    });
    return () =>
      document.removeEventListener("scroll", onScroll, { capture: true });
  }, [f.showAfterScroll]);

  useEffect(() => {
    if (bubbleClosed()) return;
    const closedTimer = setTimeout(() => setClosed(false), 0);
    const t = setTimeout(
      () => setBubbleReady(true),
      f.bubbleDelaySeconds * 1000,
    );
    return () => {
      clearTimeout(closedTimer);
      clearTimeout(t);
    };
  }, [f.bubbleDelaySeconds]);

  const closeBubble = () => {
    setClosed(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* sin storage: el globito solo se oculta en esta visita */
    }
  };

  const showBubble = shown && bubbleReady && !closed;

  return (
    <div
      className={`fixed right-4 z-50 flex flex-col items-end bottom-[max(1rem,env(safe-area-inset-bottom))] sm:right-5 sm:bottom-[max(1.25rem,env(safe-area-inset-bottom))] transition-all duration-500 ${
        shown
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      {showBubble && (
        <div
          role="status"
          className="relative mb-3 hidden w-64 max-w-[calc(100vw-2rem)] md:block rounded-2xl bg-card p-4 pr-9 text-sm text-ink shadow-xl ring-1 ring-line"
        >
          {f.bubbleText}
          <button
            type="button"
            onClick={closeBubble}
            aria-label={f.bubbleCloseLabel}
            className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full text-muted hover:text-ink"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <span
            aria-hidden
            className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 bg-card ring-1 ring-line [clip-path:polygon(100%_0,100%_100%,0_100%)]"
          />
        </div>
      )}

      <a
        href={waLink(whatsapp.messages.floating)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsapp.floatingAriaLabel}
        tabIndex={shown ? 0 : -1}
        className="group relative isolate flex h-14 w-14 items-center justify-center gap-3 rounded-full bg-[#25d366] text-white shadow-lg shadow-black/30 transition-[transform,box-shadow] duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-black/40 active:scale-95 md:w-auto md:px-6"
      >
        <span
          aria-hidden
          className="wa-ping absolute inset-0 -z-10 rounded-full bg-[#25d366]"
        />
        <WhatsAppIcon className="h-7 w-7 shrink-0" />
        <span className="hidden whitespace-nowrap text-base font-semibold md:inline">
          {f.pillLabel}
        </span>
      </a>
    </div>
  );
}
