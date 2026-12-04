"use client";

import { useState } from "react";
import { ArrowUp, Sparkles } from "lucide-react";

// Caja de chat tipo asistente: abre el widget de IA de NETGROW ("Agente Web GOXT")
// y le envía lo que escribió la persona, para orientarla de inmediato.
type Profile = { key: string; label: string; prefix: string; options: string[] };

const profiles: Profile[] = [
  {
    key: "institucion",
    label: "Institución",
    prefix: "Represento a una institución educativa y quiero",
    options: [
      "un programa de emprendimiento para estudiantes",
      "incubar los mejores proyectos",
      "organizar un Demo Day",
      "un laboratorio de innovación abierta con empresas",
    ],
  },
  {
    key: "empresa",
    label: "Empresa",
    prefix: "Soy una empresa y quiero",
    options: [
      "un taller de Power Skills para mi equipo",
      "un programa de innovación con desafíos reales",
      "desarrollar una solución o software",
      "un departamento de innovación externo",
      "entrenar talento interno para innovar",
    ],
  },
  {
    key: "emprendedor",
    label: "Emprendedor",
    prefix: "Soy emprendedor y quiero",
    options: ["validar mi idea", "construir mi MVP", "entrar a un programa de incubación"],
  },
];

function sendToWidget(text: string, tries = 0) {
  const launcher = document.querySelector<HTMLButtonElement>(".goxt-widget-launcher");
  const container = document.querySelector(".goxt-widget-container");
  if (!launcher || !container) {
    if (tries < 15) {
      window.setTimeout(() => sendToWidget(text, tries + 1), 200);
    } else {
      window.location.href = `/diagnostico?mensaje=${encodeURIComponent(text)}`;
    }
    return;
  }
  if (!container.classList.contains("open")) launcher.click();
  window.setTimeout(() => {
    const input = document.getElementById("goxt-input") as HTMLInputElement | HTMLTextAreaElement | null;
    const send = document.getElementById("goxt-send-btn") as HTMLButtonElement | null;
    if (input && send) {
      input.value = text;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      send.click();
    }
  }, 150);
}

export function HeroChat() {
  const [text, setText] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);

  function submit(value: string) {
    const v = value.trim();
    if (!v) return;
    setText("");
    (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "hero_chat", message_length: v.length });
    sendToWidget(v);
  }

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-5 shadow-[0_24px_60px_-30px_rgba(1,22,39,0.35)] md:p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-noche text-cian">
          <Sparkles size={18} />
        </span>
        <div className="flex flex-col">
          <span className="font-medium">Habla con GOXT ahora</span>
          <span className="text-sm text-muted-foreground">Cuéntanos tu desafío y te orientamos al instante.</span>
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(text);
        }}
        className="relative"
      >
        <label htmlFor="hero-chat" className="sr-only">
          Escribe tu desafío
        </label>
        <textarea
          id="hero-chat"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit(text);
            }
          }}
          rows={3}
          placeholder="Ej.: necesitamos ordenar nuestras ventas y no sabemos por dónde partir"
          className="w-full resize-none rounded-2xl border border-border bg-background px-4 py-3 pr-14 text-[15px] outline-none transition focus:border-cian"
        />
        <button
          type="submit"
          aria-label="Enviar"
          disabled={!text.trim()}
          className="absolute bottom-4 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition hover:opacity-85 disabled:opacity-30"
        >
          <ArrowUp size={18} />
        </button>
      </form>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="¿Quién eres?">
          <span className="text-sm text-muted-foreground">Soy:</span>
          {profiles.map((p) => (
            <button
              key={p.key}
              type="button"
              aria-pressed={profile?.key === p.key}
              onClick={() => setProfile(profile?.key === p.key ? null : p)}
              className={
                profile?.key === p.key
                  ? "rounded-full bg-noche px-3 py-1.5 text-sm font-medium text-white"
                  : "rounded-full border border-border px-3 py-1.5 text-sm transition hover:border-cian"
              }
            >
              {p.label}
            </button>
          ))}
        </div>
        {profile && (
          <div className="flex flex-wrap gap-2">
            {profile.options.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => submit(`${profile.prefix} ${o}.`)}
                className="rounded-full border border-cian/40 bg-cian/5 px-3 py-1.5 text-left text-sm transition hover:border-cian hover:bg-cian/10"
              >
                {o.charAt(0).toUpperCase() + o.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="text-xs text-muted-foreground">Respuesta inmediata con IA · disponible 24/7</p>
    </div>
  );
}
