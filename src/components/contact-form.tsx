"use client";

import { useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Formulario de contacto sin backend: compone el mensaje y lo envía por
 * correo (mailto) o WhatsApp. La validación es nativa del navegador.
 */
export function ContactForm({
  correo,
  telefono,
}: {
  correo: string;
  telefono: string;
}) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");

  const cuerpo = `Nombre: ${nombre}\nCorreo: ${email}\n\n${mensaje}`;
  const telefonoLimpio = telefono.replace(/[^\d+]/g, "");

  function enviarCorreo(e: React.FormEvent) {
    e.preventDefault();
    const asunto = encodeURIComponent(`Contacto web — ${nombre || "Visitante"}`);
    window.location.href = `mailto:${correo}?subject=${asunto}&body=${encodeURIComponent(
      cuerpo,
    )}`;
  }

  function enviarWhatsApp() {
    const texto = encodeURIComponent(cuerpo);
    window.open(
      `https://wa.me/${telefonoLimpio}?text=${texto}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const campo =
    "mt-1.5 w-full rounded-[var(--radius-md)] border border-border bg-surface px-4 py-3 text-[length:var(--font-size-base)] text-foreground outline-none transition-colors focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--ring)]";
  const etiqueta =
    "block text-[length:var(--font-size-sm)] font-medium text-foreground";

  return (
    <form onSubmit={enviarCorreo} className="space-y-5" noValidate={false}>
      <div>
        <label htmlFor="nombre" className={etiqueta}>
          Nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          required
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className={campo}
          autoComplete="name"
        />
      </div>
      <div>
        <label htmlFor="email" className={etiqueta}>
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={campo}
          autoComplete="email"
        />
      </div>
      <div>
        <label htmlFor="mensaje" className={etiqueta}>
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          className={`${campo} resize-y`}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" className="sm:flex-1">
          <Mail className="size-4" aria-hidden="true" />
          Enviar por correo
        </Button>
        <Button
          type="button"
          variante="secondary"
          onClick={enviarWhatsApp}
          className="sm:flex-1"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Enviar por WhatsApp
        </Button>
      </div>
      <p className="text-[length:var(--font-size-xs)] text-muted-foreground">
        Al enviar se abrirá tu aplicación de correo o WhatsApp con el mensaje
        listo. No se guarda ninguna información en este sitio.
      </p>
    </form>
  );
}
