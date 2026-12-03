"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/config";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

const field =
  "block min-h-12 w-full rounded-xl border border-line bg-bg px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 aria-[invalid=true]:border-red-600";

export function Contact() {
  const { contact } = site;
  const f = contact.form;
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [errors, setErrors] = useState({ nombre: false, mensaje: false });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = { nombre: !nombre.trim(), mensaje: !mensaje.trim() };
    setErrors(next);
    if (next.nombre || next.mensaje) return;
    const values: Record<string, string> = {
      nombre: nombre.trim(),
      mensaje: mensaje.trim(),
    };
    const text = f.messageTemplate.replace(
      /\{(nombre|mensaje)\}/g,
      (_, k: string) => values[k],
    );
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contacto" className="grid bg-bg md:grid-cols-2">
      <Reveal className="relative aspect-[4/3] md:aspect-auto md:min-h-[520px]">
        <Image
          src={contact.foto.src}
          alt={contact.foto.alt}
          fill
          sizes="(min-width:768px) 50vw, 100vw"
          style={{ objectPosition: contact.foto.position }}
          className="object-cover"
        />
      </Reveal>

      <Reveal
        delay={100}
        className="flex flex-col justify-center px-5 py-12 sm:px-10 md:px-12 md:py-16 lg:px-16"
      >
        <h2 className="font-display text-4xl font-bold leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
          {contact.title}
        </h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
          {contact.text}
        </p>

        <form onSubmit={submit} noValidate className="mt-8 max-w-lg space-y-5">
          <div>
            <label
              htmlFor="c-nombre"
              className="mb-2 block text-sm font-semibold text-ink"
            >
              {f.nameLabel}
            </label>
            <input
              id="c-nombre"
              name="nombre"
              type="text"
              autoComplete="name"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              aria-invalid={errors.nombre || undefined}
              aria-describedby={errors.nombre ? "c-nombre-err" : undefined}
              className={field}
            />
            {errors.nombre && (
              <p
                id="c-nombre-err"
                role="alert"
                className="mt-1.5 text-sm text-red-700"
              >
                {f.requiredError}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="c-mensaje"
              className="mb-2 block text-sm font-semibold text-ink"
            >
              {f.messageLabel}
            </label>
            <textarea
              id="c-mensaje"
              name="mensaje"
              rows={3}
              required
              placeholder={f.messagePlaceholder}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              aria-invalid={errors.mensaje || undefined}
              aria-describedby={errors.mensaje ? "c-mensaje-err" : undefined}
              className={field}
            />
            {errors.mensaje && (
              <p
                id="c-mensaje-err"
                role="alert"
                className="mt-1.5 text-sm text-red-700"
              >
                {f.requiredError}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-lg font-semibold text-on-accent transition-colors hover:bg-accent-hover"
          >
            <WhatsAppIcon className="h-6 w-6" />
            {f.submit}
          </button>
        </form>
      </Reveal>
    </section>
  );
}
