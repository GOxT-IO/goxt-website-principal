"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { methodSteps } from "@/lib/venture-lab";
import { polar } from "./cycle-geometry";
import { cn } from "@/lib/utils";

// Inspirado en el Krebs Cycle of Creativity de Neri Oxman: cada etapa
// transforma algo y se lo entrega a la siguiente (causa), y devuelve feedback a
// la anterior para mejorarla o consolidarla. Escalar vuelve a Descubrir.

const R_OUT = 200; // borde exterior
const R_MID = 138; // anillo de transformaciones
const R_IN = 78; // núcleo: el equipo

const N = methodSteps.length;
const STEP = 360 / N;
const centerAngle = (i: number) => -90 + i * STEP;

// Lo que cada etapa produce y entrega a la siguiente.
const outputs = ["hipótesis", "evidencia", "producto", "clientes", "nuevos desafíos"];
// Feedback: lo que cada etapa devuelve a la anterior para mejorarla o consolidarla.
const feedback = [
  "foco sobre qué vale la pena seguir escalando",
  "aprendizajes que afinan el problema",
  "límites técnicos y costos reales",
  "uso real y mejoras para el producto",
  "datos para consolidar el modelo",
];
const verbs = ["Exploración", "Experimento", "Creación", "Conexión", "Crecimiento"];
// Cinco casillas del núcleo: la capacidad que mueve cada etapa (mismo sector).
const core = [
  { label: "Consultoría", angle: -90 }, // Descubrir
  { label: "Personas", angle: -18 }, // Validar e iterar
  { label: "Tecnología", angle: 54 }, // Construir
  { label: "Negocios", angle: 126 }, // Lanzar
  { label: "Redes", angle: 198 }, // Escalar
];

// Geometría recta: un pentágono con un lado por etapa (vértices en los límites entre etapas).
const boundary = (i: number) => centerAngle(i) + STEP / 2;
const APOTHEM = Math.cos(Math.PI / N);

function pentagon(r: number) {
  return Array.from({ length: N }, (_, i) => {
    const p = polar(r, boundary(i));
    return `${p.x.toFixed(2)},${p.y.toFixed(2)}`;
  }).join(" ");
}

// Recorrido cerrado en sentido de la causa (horario), partiendo del centro del lado de Descubrir.
function track(r: number) {
  const start = polar(r * APOTHEM, centerAngle(0));
  const pts = Array.from({ length: N }, (_, i) => polar(r, boundary(i)));
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} ` + pts.map((p) => `L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ") + " Z";
}

// Del centro del lado `i` al centro del lado siguiente (o anterior), pasando por el vértice.
function hop(r: number, i: number, dir: 1 | -1) {
  const a = polar(r * APOTHEM, centerAngle(i));
  const v = polar(r, dir === 1 ? boundary(i) : boundary(i - 1));
  const b = polar(r * APOTHEM, centerAngle(i + dir));
  return `M ${a.x} ${a.y} L ${v.x} ${v.y} L ${b.x} ${b.y}`;
}

// Sector recto de una etapa entre dos pentágonos.
function wedge(r0: number, r1: number, a0: number, a1: number) {
  const p0 = polar(r1, a0);
  const p1 = polar(r1, a1);
  const p2 = polar(r0, a1);
  const p3 = polar(r0, a0);
  return `M ${p0.x} ${p0.y} L ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} Z`;
}

const R_FWD = 122; // recorrido de la causa
const R_BACK = 100; // recorrido del feedback

export default function MethodCycle() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % N), 6000);
    return () => window.clearInterval(id);
  }, [touched]);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  const step = methodSteps[active];
  const next = methodSteps[(active + 1) % N];
  const prev = methodSteps[(active - 1 + N) % N];

  return (
    <div
      className="grid items-center gap-10 rounded-3xl bg-noche p-6 text-white md:p-10 lg:grid-cols-[1.25fr_1fr]"
      style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "24px 24px" }}
    >
      <svg
        viewBox="-400 -262 800 530"
        className="w-full h-auto select-none max-sm:hidden"
        role="group"
        aria-label="Ciclo del método GOXT"
      >
        <defs>
          <radialGradient id="mc-out" cx="50%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#0f3550" />
            <stop offset="100%" stopColor="#06233a" />
          </radialGradient>
          <marker id="mc-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#ffffff" />
          </marker>
          <marker id="mc-arrow-back" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#f5a524" />
          </marker>
        </defs>

        {/* Anillos rectos */}
        <polygon points={pentagon(R_OUT)} fill="url(#mc-out)" stroke="#ffffff" strokeOpacity={0.18} />
        <polygon points={pentagon(R_MID)} fill="#011627" stroke="#ffffff" strokeOpacity={0.14} />
        <polygon points={pentagon(R_IN)} fill="#00b5d8" fillOpacity={0.06} stroke="#00b5d8" strokeOpacity={0.45} />

        {/* Sector activo */}
        <path
          d={wedge(R_MID, R_OUT, centerAngle(active) - STEP / 2, centerAngle(active) + STEP / 2)}
          fill="#00b5d8"
          fillOpacity={0.22}
          className="transition-all duration-700"
        />

        {/* Divisiones punteadas entre etapas, como en el ciclo de Krebs */}
        {methodSteps.map((_, i) => {
          const a = centerAngle(i) + STEP / 2;
          const p0 = polar(R_IN * 0.15, a);
          const p1 = polar(R_OUT, a);
          return <line key={i} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke="#ffffff" strokeOpacity={0.35} strokeDasharray="1.5 4" />;
        })}

        {/* Causa (adelante) y feedback (atrás) circulan por recorridos rectos */}
        <path d={track(R_FWD)} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="3 7" className="vl-flow" />
        <path d={track(R_BACK)} fill="none" stroke="#f5a524" strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="3 7" className="vl-flow-rev" />
        <path d={hop(R_FWD, active, 1)} fill="none" stroke="#ffffff" strokeWidth={2.2} markerEnd="url(#mc-arrow)" />
        <path d={hop(R_BACK, active, -1)} fill="none" stroke="#f5a524" strokeWidth={2.2} markerEnd="url(#mc-arrow-back)" />
        {motion &&
          [0, 1, 2, 3, 4].map((k) => (
            <g key={k}>
              <circle r={3.2} fill="#00b5d8">
                <animateMotion dur="12s" begin={`${-k * 2.4}s`} repeatCount="indefinite" path={track(R_FWD)} />
              </circle>
              <circle r={2.6} fill="#f5a524">
                <animateMotion dur="16s" begin={`${-k * 3.2}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path={track(R_BACK)} />
              </circle>
            </g>
          ))}

        {/* Transformaciones: lo que cada etapa entrega a la siguiente */}
        {outputs.map((o, i) => {
          const a = centerAngle(i) + STEP / 2;
          const p = polar((R_MID + R_OUT) / 2 - 4, a);
          const on = i === active;
          return (
            <text
              key={o}
              x={p.x}
              y={p.y + 4}
              textAnchor="middle"
              className={cn("text-[12px] transition-all duration-700 max-sm:hidden", on ? "font-semibold" : "")}
              fill={on ? "#00b5d8" : "#ffffff"}
              fillOpacity={on ? 1 : 0.75}
            >
              {o}
            </text>
          );
        })}

        {/* Núcleo: un solo equipo */}
        {core.map((c, i) => {
          const p = polar(R_IN * 0.62, c.angle);
          const on = i === active;
          return (
            <text
              key={c.label}
              x={p.x}
              y={p.y + 4}
              textAnchor="middle"
              className={cn("text-[10px] transition-all duration-700 max-sm:hidden", on && "font-semibold")}
              fill={on ? "#00b5d8" : "#ffffff"}
              fillOpacity={on ? 1 : 0.8}
            >
              {c.label}
            </text>
          );
        })}


        {/* Etapas alrededor del círculo */}
        {methodSteps.map((s, i) => {
          const a = centerAngle(i);
          const p = polar(R_OUT * APOTHEM + 44, a);
          const anchor = Math.abs(Math.cos((a * Math.PI) / 180)) < 0.3 ? "middle" : Math.cos((a * Math.PI) / 180) > 0 ? "start" : "end";
          const on = i === active;
          return (
            <g
              key={s.name}
              tabIndex={0}
              role="button"
              aria-label={s.name}
              aria-pressed={on}
              className="cursor-pointer outline-none"
              onMouseEnter={() => pick(i)}
              onFocus={() => pick(i)}
              onClick={() => pick(i)}
            >
              <path d={wedge(R_MID, R_OUT + 70, a - STEP / 2, a + STEP / 2)} fill="transparent" />
              <text
                x={p.x}
                y={p.y}
                textAnchor={anchor}
                className="text-[24px] transition-all duration-700"
                fill={on ? "#00b5d8" : "#ffffff"}
                fontWeight={on ? 600 : 400}
              >
                {s.name}
              </text>
              <text x={p.x} y={p.y + 20} textAnchor={anchor} className="text-[12px]" fill="#ffffff" fillOpacity={0.65}>
                {verbs[i]}
              </text>
            </g>
          );
        })}
      </svg>
      {/* Versión simple para celular: anillos, número de cada etapa y capacidades */}
      <svg viewBox="-205 -205 410 410" className="mx-auto w-full max-w-xs h-auto select-none sm:hidden" aria-hidden>
        <defs>
          <radialGradient id="mc-out-m" cx="50%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#0f3550" />
            <stop offset="100%" stopColor="#06233a" />
          </radialGradient>
        </defs>
        <polygon points={pentagon(R_OUT)} fill="url(#mc-out-m)" stroke="#ffffff" strokeOpacity={0.18} />
        <polygon points={pentagon(R_MID)} fill="#011627" stroke="#ffffff" strokeOpacity={0.14} />
        <polygon points={pentagon(R_IN)} fill="#00b5d8" fillOpacity={0.06} stroke="#00b5d8" strokeOpacity={0.45} />
        <path d={track(R_FWD)} fill="none" stroke="#ffffff" strokeOpacity={0.3} strokeDasharray="3 7" className="vl-flow" />
        {motion &&
          [0, 1, 2].map((k) => (
            <circle key={k} r={4} fill="#00b5d8">
              <animateMotion dur="12s" begin={`${-k * 4}s`} repeatCount="indefinite" path={track(R_FWD)} />
            </circle>
          ))}
        <path
          d={wedge(R_MID, R_OUT, centerAngle(active) - STEP / 2, centerAngle(active) + STEP / 2)}
          fill="#00b5d8"
          fillOpacity={0.3}
          className="transition-all duration-700"
        />
        {methodSteps.map((_, i) => {
          const a = centerAngle(i) + STEP / 2;
          const p1 = polar(R_OUT, a);
          const p0 = polar(R_IN, a);
          return <line key={i} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke="#ffffff" strokeOpacity={0.3} strokeDasharray="2 5" />;
        })}
        {methodSteps.map((_, i) => {
          const p = polar(((R_MID + R_OUT) / 2) * APOTHEM, centerAngle(i));
          return (
            <text key={i} x={p.x} y={p.y + 10} textAnchor="middle" className="text-[30px] font-semibold" fill={i === active ? "#00b5d8" : "#ffffff"}>
              {i + 1}
            </text>
          );
        })}
        {methodSteps.map((_, i) => {
          const p = polar((R_IN + R_MID) / 2, centerAngle(i));
          return (
            <text key={i} x={p.x} y={p.y + 7} textAnchor="middle" className="text-[20px]" fill={i === active ? "#00b5d8" : "#ffffff"}>
              {i === active ? "→" : ""}
            </text>
          );
        })}
        <text y={6} textAnchor="middle" className="text-[17px] font-semibold" fill="#00b5d8">
          {core[active].label}
        </text>
      </svg>
      <div className="-mt-4 flex flex-wrap justify-center gap-2 sm:hidden">
        {methodSteps.map((s, i) => (
          <button
            key={s.name}
            onClick={() => pick(i)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs transition",
              i === active ? "border-cian bg-cian/15 text-white" : "border-white/20 text-white/70"
            )}
          >
            {i + 1}. {s.name}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="flex flex-col gap-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cian">
          Etapa {active + 1} de {N}
        </p>
        <h3 className="text-3xl md:text-4xl font-medium tracking-tight">{step.name}</h3>
        <p className="text-white/75 md:text-lg">{step.text}</p>
        <p className="text-sm text-white/60">
          Capacidad que la mueve: <span className="text-white">{core[active].label}</span>
        </p>
        <p className="-mt-2 text-sm text-white/60">
          Entregable: <span className="text-white">{step.deliverable}</span>
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-white/15 p-4 text-sm">
          <span className="shrink-0 text-white/60">Esto activa</span>
          <ArrowRight size={16} className="shrink-0 text-white" />
          <span className="font-medium">
            {outputs[active]} para {next.name.toLowerCase()}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-white/15 p-4 text-sm">
          <span className="shrink-0 text-white/60">Devuelve a {prev.name}</span>
          <ArrowLeft size={16} className="shrink-0 text-ambar" />
          <span className="font-medium">{feedback[active]}</span>
        </div>
        <div className="flex flex-col gap-1 text-xs text-white/60">
          <span><span className="text-white">→</span> Causa: lo que una etapa provoca en la siguiente.</span>
          <span><span className="text-ambar">←</span> Feedback: lo que devuelve a la anterior para mejorarla o consolidarla.</span>
        </div>
        <div className="flex gap-2 pt-2">
          {methodSteps.map((s, i) => (
            <button
              key={s.name}
              onClick={() => pick(i)}
              aria-label={`Ver ${s.name}`}
              className={cn("h-1.5 rounded-full transition-all duration-500", i === active ? "w-8 bg-cian" : "w-4 bg-white/25 hover:bg-white/50")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
