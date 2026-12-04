// Gráficas propias de GOXT Venture Lab: diagramas de datos y redes, no arte decorativo.
// Cada una explica algo: desafíos que convergen en resultados, un programa que produce
// ventures, un KPI que mejora, las fases de una startup y la red que lo conecta todo.

const CIAN = "#00b5d8";
const AMBAR = "#f5a524";

// Pseudoaleatorio determinista para que el servidor y el cliente dibujen lo mismo.
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* ───────────── Portada: desafíos → resultado → impacto ───────────── */

const inputs = ["Una idea", "Ventas estancadas", "Procesos manuales", "Datos dispersos", "Talento sin desafíos", "Un nuevo mercado"];
const outputs = [
  { label: "Más ventas", color: CIAN },
  { label: "Más eficiencia", color: CIAN },
  { label: "Un negocio nuevo", color: AMBAR },
];

export function HeroGraphic() {
  const r = rand(7);
  const cx = 700;
  const cy = 270;
  const ys = inputs.map((_, i) => 70 + i * 80);
  const outYs = [150, 270, 390];
  return (
    <svg viewBox="0 0 1200 540" className="h-full w-full" role="img" aria-label="Distintos desafíos convergen en un resultado: más ventas, más eficiencia o un negocio nuevo">
      <defs>
        <pattern id="hg-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#ffffff" opacity="0.08" />
        </pattern>
        <radialGradient id="hg-glow">
          <stop offset="0" stopColor={CIAN} stopOpacity="0.45" />
          <stop offset="1" stopColor={CIAN} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="540" fill="url(#hg-grid)" />

      {/* haces de líneas: cada desafío llega por varios caminos */}
      {ys.map((y, i) =>
        Array.from({ length: 9 }, (_, k) => {
          const j = (r() - 0.5) * 36;
          const c1 = 330 + r() * 120;
          const c2 = 520 + r() * 80;
          return (
            <path
              key={`${i}-${k}`}
              d={`M250 ${y + j * 0.4} C ${c1} ${y + j}, ${c2} ${cy + j * 0.6}, ${cx} ${cy}`}
              fill="none"
              stroke={CIAN}
              strokeWidth={k === 0 ? 1.6 : 0.8}
              opacity={k === 0 ? 0.85 : 0.12 + r() * 0.2}
              className={k === 0 ? "vl-flow" : undefined}
              strokeDasharray={k === 0 ? "6 10" : undefined}
            />
          );
        })
      )}

      {/* del resultado al impacto */}
      {outYs.map((y, i) => (
        <path
          key={y}
          d={`M${cx} ${cy} C 800 ${cy}, 840 ${y}, 930 ${y}`}
          fill="none"
          stroke={outputs[i].color}
          strokeWidth="1.6"
          strokeDasharray="6 10"
          className="vl-flow"
        />
      ))}

      {/* desafíos */}
      {inputs.map((t, i) => (
        <g key={t} transform={`translate(40 ${ys[i] - 18})`}>
          <rect width="210" height="36" rx="18" fill="#ffffff" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.18" />
          <circle cx="20" cy="18" r="4" fill="#ffffff" opacity="0.6" />
          <text x="34" y="23" fill="#ffffff" fillOpacity="0.85" fontSize="15">{t}</text>
        </g>
      ))}

      {/* núcleo */}
      <circle cx={cx} cy={cy} r="90" fill="url(#hg-glow)" />
      <circle cx={cx} cy={cy} r="46" fill="none" stroke={CIAN} strokeOpacity="0.3" />
      <circle cx={cx} cy={cy} r="28" fill="none" stroke={CIAN} strokeOpacity="0.6" />
      <circle cx={cx} cy={cy} r="11" fill={CIAN} />
      <image href="/assets/brand/goxt-isotipo-blanco.svg" x={cx - 74} y={cy + 63} width="17" height="16" />
      <text x={cx - 52} y={cy + 76} fill="#ffffff" fontSize="15" fontWeight="500">GOXT Venture Lab</text>
      <text x={cx} y={cy + 96} textAnchor="middle" fill="#ffffff" fillOpacity="0.55" fontSize="13">consultoría · tecnología · redes</text>

      {/* resultados */}
      {outputs.map((o, i) => (
        <g key={o.label} transform={`translate(930 ${outYs[i] - 22})`}>
          <rect width="230" height="44" rx="22" fill={o.color} />
          <text x="115" y="28" textAnchor="middle" fill="#011627" fontSize="16" fontWeight="600">{o.label}</text>
        </g>
      ))}

      <text x="40" y="530" fill="#ffffff" fillOpacity="0.4" fontSize="12" letterSpacing="1.5">DESAFÍOS</text>
      <text x="930" y="530" fill="#ffffff" fillOpacity="0.4" fontSize="12" letterSpacing="1.5">RESULTADOS</text>
    </svg>
  );
}

/* ───────────── Segmentos ───────────── */

const ink = "#011627";

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={label}>
      <defs>
        <pattern id={`sg-${label.length}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke={ink} strokeOpacity="0.05" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#sg-${label.length})`} />
      {children}
    </svg>
  );
}

// Instituciones: muchos participantes → proyectos → ventures.
export function ProgramGraphic() {
  const r = rand(11);
  const people = Array.from({ length: 24 }, (_, i) => ({ x: 50 + (i % 4) * 22, y: 60 + Math.floor(i / 4) * 32 }));
  const projects = [80, 130, 180, 230].map((y) => ({ x: 220, y }));
  const ventures = [{ x: 340, y: 115 }, { x: 340, y: 195 }];
  return (
    <Frame label="Un programa convierte participantes en proyectos y ventures">
      {people.map((p, i) => {
        const t = projects[Math.floor(r() * projects.length)];
        return <line key={i} x1={p.x} y1={p.y} x2={t.x} y2={t.y} stroke={ink} strokeOpacity="0.1" />;
      })}
      {projects.map((p, i) => (
        <line key={i} x1={p.x} y1={p.y} x2={ventures[i < 2 ? 0 : 1].x} y2={ventures[i < 2 ? 0 : 1].y} stroke={CIAN} strokeWidth="1.5" strokeDasharray="4 6" className="vl-flow" />
      ))}
      {people.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="4" fill={ink} fillOpacity="0.35" />)}
      {projects.map((p, i) => <rect key={i} x={p.x - 9} y={p.y - 9} width="18" height="18" rx="4" fill={ink} />)}
      {ventures.map((v, i) => (
        <g key={i}>
          <circle cx={v.x} cy={v.y} r="18" fill={CIAN} fillOpacity="0.15" />
          <circle cx={v.x} cy={v.y} r="9" fill={CIAN} />
        </g>
      ))}
      <text x="50" y="270" fontSize="12" fill={ink} fillOpacity="0.55">Participantes</text>
      <text x="220" y="270" fontSize="12" fill={ink} fillOpacity="0.55" textAnchor="middle">Proyectos</text>
      <text x="340" y="270" fontSize="12" fill={ink} fillOpacity="0.55" textAnchor="middle">Ventures</text>
    </Frame>
  );
}

// Empresas: un indicador que mejora tras el piloto.
export function KpiGraphic() {
  const before = [150, 158, 146, 154, 150, 156];
  const after = [140, 120, 104, 86, 70, 58];
  const xs = (i: number) => 50 + i * 28;
  const pts = [...before, ...after].map((y, i) => `${xs(i)},${y}`).join(" ");
  return (
    <Frame label="Un indicador de la empresa mejora después del piloto">
      <line x1="50" y1="230" x2="360" y2="230" stroke={ink} strokeOpacity="0.25" />
      {[...before, ...after].map((y, i) => (
        <rect key={i} x={xs(i) - 7} y={230 - (230 - y) * 0.45} width="14" height={(230 - y) * 0.45} rx="2" fill={ink} fillOpacity={i < 6 ? 0.12 : 0.22} />
      ))}
      <line x1={xs(6) - 14} y1="40" x2={xs(6) - 14} y2="230" stroke={ink} strokeOpacity="0.3" strokeDasharray="3 5" />
      <text x={xs(6) - 8} y="52" fontSize="12" fill={ink} fillOpacity="0.55">Piloto GOXT</text>
      <polyline points={pts} fill="none" stroke={CIAN} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx={xs(11)} cy={58} r="6" fill={CIAN} />
      <g transform="translate(250 78)">
        <rect width="110" height="30" rx="15" fill={ink} />
        <text x="55" y="20" textAnchor="middle" fontSize="13" fill="#ffffff" fontWeight="500">+ eficiencia</text>
      </g>
      <text x="50" y="256" fontSize="12" fill={ink} fillOpacity="0.55">Antes</text>
      <text x="360" y="256" fontSize="12" fill={ink} fillOpacity="0.55" textAnchor="end">Después</text>
    </Frame>
  );
}

// Emprendedores: de la idea a la tracción, fase a fase.
export function PhasesGraphic() {
  const steps = ["Idea", "Validación", "MVP", "Tracción", "Escala"];
  const x = (i: number) => 50 + i * 75;
  return (
    <Frame label="Una idea avanza fase a fase hasta la tracción">
      <path d={`M${x(0)} 170 C ${x(1)} 168, ${x(2)} 160, ${x(2) + 20} 140 S ${x(3)} 80, ${x(4)} 50`} fill="none" stroke={CIAN} strokeWidth="2.5" />
      <path d={`M${x(0)} 170 C ${x(1)} 168, ${x(2)} 160, ${x(2) + 20} 140 S ${x(3)} 80, ${x(4)} 50 L ${x(4)} 215 L ${x(0)} 215 Z`} fill={CIAN} fillOpacity="0.08" />
      <line x1={x(0)} y1="215" x2={x(4)} y2="215" stroke={ink} strokeOpacity="0.2" strokeWidth="2" />
      <line x1={x(0)} y1="215" x2={x(3)} y2="215" stroke={ink} strokeWidth="2" />
      {steps.map((s, i) => (
        <g key={s}>
          <circle cx={x(i)} cy="215" r="8" fill={i <= 3 ? ink : "#ffffff"} stroke={ink} strokeWidth="2" />
          <text x={x(i)} y="245" textAnchor="middle" fontSize="12" fill={ink} fillOpacity={i <= 3 ? 0.8 : 0.4}>{s}</text>
        </g>
      ))}
      <g transform={`translate(${x(2) - 40} 40)`}>
        <rect width="124" height="30" rx="15" fill={ink} />
        <text x="62" y="20" textAnchor="middle" fontSize="13" fill="#ffffff" fontWeight="500">Primeras ventas</text>
      </g>
    </Frame>
  );
}

/* ───────────── Red: empresas, universidades y GOXT ───────────── */

export function NetworkGraphic({ dark = false }: { dark?: boolean }) {
  const r = rand(23);
  const fg = dark ? "#ffffff" : ink;
  const nodes = Array.from({ length: 34 }, (_, i) => {
    const a = r() * Math.PI * 2;
    const d = 70 + r() * 170;
    return { x: 300 + Math.cos(a) * d * 1.25, y: 230 + Math.sin(a) * d * 0.85, k: i % 3 };
  });
  return (
    <svg viewBox="0 0 600 460" className="h-full w-full" role="img" aria-label="Red de empresas, universidades y mentores conectada por GOXT">
      {nodes.map((n, i) => (
        <line key={`c${i}`} x1="300" y1="230" x2={n.x} y2={n.y} stroke={fg} strokeOpacity={dark ? 0.12 : 0.1} />
      ))}
      {nodes.map((n, i) => {
        const m = nodes[(i * 7 + 3) % nodes.length];
        return <line key={`n${i}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke={fg} strokeOpacity={dark ? 0.08 : 0.07} />;
      })}
      {nodes.slice(0, 6).map((n, i) => (
        <line key={`f${i}`} x1="300" y1="230" x2={n.x} y2={n.y} stroke={CIAN} strokeWidth="1.5" strokeDasharray="4 6" className="vl-flow" />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={n.k === 0 ? 6 : 4.5} fill={n.k === 0 ? AMBAR : n.k === 1 ? fg : CIAN} fillOpacity={n.k === 1 ? 0.6 : 1} />
      ))}
      <circle cx="300" cy="230" r="34" fill={CIAN} fillOpacity="0.15" />
      <circle cx="300" cy="230" r="16" fill={CIAN} />
    </svg>
  );
}

export function NetworkLegend({ dark = false }: { dark?: boolean }) {
  const items = [
    { c: AMBAR, t: "Empresas" },
    { c: dark ? "#ffffff" : ink, t: "Universidades y mentores" },
    { c: CIAN, t: "Equipos y ventures" },
  ];
  return (
    <ul className={"flex flex-wrap gap-x-5 gap-y-2 text-sm " + (dark ? "text-white/65" : "text-muted-foreground")}>
      {items.map((i) => (
        <li key={i.t} className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: i.c }} />
          {i.t}
        </li>
      ))}
    </ul>
  );
}
