"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { usePathname } from "next/navigation";

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: pathname }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message);
      setState("ok");
      setEmail("");
      (window as any).dataLayer?.push({ event: "newsletter_signup" });
    } catch (err: any) {
      setState("error");
      setMessage(err?.message || "No pudimos suscribirte. Intenta de nuevo.");
    }
  }

  if (state === "ok") {
    return <p className={dark ? "text-white" : "text-foreground"}>¡Listo! Te llegará el próximo newsletter.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-2">
      <div className="flex flex-col gap-2 min-[400px]:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Correo electrónico
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@correo.com"
          className={
            dark
              ? "h-11 min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-4 text-[15px] text-white placeholder:text-white/50 outline-none focus:border-cian"
              : "h-11 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-[15px] outline-none focus:border-cian"
          }
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className={
            dark
              ? "h-11 shrink-0 rounded-full bg-white px-5 text-[15px] font-medium text-black transition hover:opacity-85 disabled:opacity-60"
              : "h-11 shrink-0 rounded-full bg-primary px-5 text-[15px] font-medium text-primary-foreground transition hover:opacity-85 disabled:opacity-60"
          }
        >
          {state === "sending" ? "Enviando…" : "Suscribirme"}
        </button>
      </div>
      {state === "error" && <p className="text-sm text-red-500">{message}</p>}
      <p className={dark ? "text-xs text-white/60" : "text-xs text-muted-foreground"}>
        Un correo al mes con desafíos, aprendizajes y convocatorias del lab. Puedes darte de baja cuando quieras.
      </p>
    </form>
  );
}
