import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { segments, pillars, methodSteps, ventures, collaborations, programInstitutions, phases, networkGroups, type Segment, type Venture } from "@/lib/venture-lab";
import { CtaLink, Eyebrow, PageHero, Section, SectionHeading, FinalCta } from "./primitives";
import MethodCycle from "./method-cycle";
import { KpiGraphic, NetworkGraphic, NetworkLegend, PhasesGraphic, ProgramGraphic } from "./illustrations";
import { Brand } from "@/components/venture-lab/brand";

const segmentGraphics: Record<Segment["slug"], () => React.ReactElement> = {
  instituciones: ProgramGraphic,
  empresas: KpiGraphic,
  emprendedores: PhasesGraphic,
};

export function SegmentSelector({ title = "¿Desde dónde partes?" }: { title?: string }) {
  return (
    <div className="flex flex-col gap-8">
      <Eyebrow>{title}</Eyebrow>
      <div className="grid gap-6 md:grid-cols-3">
        {segments.map((s) => (
          <a key={s.slug} href={`/${s.slug}`} className="group flex flex-col gap-5">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_24px_60px_-30px_rgba(1,22,39,0.35)]">
              {(() => {
                const G = segmentGraphics[s.slug];
                return <G />;
              })()}
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-2xl font-medium tracking-tight">{s.selector}</span>
              <span className="text-muted-foreground">{s.eyebrow}</span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-medium">
                Ver cómo te ayudamos
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function Pillars() {
  return (
    <section className="bg-noche text-white">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-24 md:py-36">
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="text-sm text-white/55">Por qué <Brand /></p>
          <h2 className="text-3xl md:text-[44px] md:leading-[1.1] font-medium tracking-[-0.02em] text-balance">
            Un socio que se arremanga
          </h2>
          <p className="text-lg text-white/65">
            Las aceleradoras eligen pocas startups. Las consultoras entregan informes. Nosotros construimos el resultado
            contigo.
          </p>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {pillars.map((p, i) => (
            <div key={p.title} className="flex flex-col gap-3 border-t border-white/15 pt-6">
              <span className="text-sm text-white/45">0{i + 1}</span>
              <h3 className="text-xl font-medium tracking-tight">{p.title}</h3>
              <p className="text-white/65">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MethodSteps({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="grid border-t border-border">
      {methodSteps.map((step, i) => (
        <li key={step.name} className="grid gap-2 border-b border-border py-8 md:grid-cols-[80px_1fr_1.4fr_1fr] md:gap-8">
          <span className="text-sm text-muted-foreground">0{i + 1}</span>
          <h3 className="text-xl font-medium tracking-tight">{step.name}</h3>
          <p className="text-muted-foreground">{step.text}</p>
          {detailed && <p className="text-sm text-foreground md:text-right">{step.deliverable}</p>}
        </li>
      ))}
    </ol>
  );
}

export function MethodPreview() {
  return (
    <Section>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="Un ciclo, no una línea"
          lead="Cada etapa transforma algo y se lo entrega a la siguiente. Escalar abre nuevos desafíos y el ciclo vuelve a empezar."
        />
        <CtaLink href="/metodo" variant="secondary">
          Conoce el método
        </CtaLink>
      </div>
      <div className="mt-14">
        <MethodCycle />
      </div>
    </Section>
  );
}

function PhaseTrack({ venture, dark = false }: { venture: Venture; dark?: boolean }) {
  const steps = phases[venture.kind];
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-1" aria-hidden>
        {steps.map((st, i) => (
          <span
            key={st}
            className={
              "h-1 w-7 rounded-full " +
              (i <= venture.phase ? "bg-cian" : dark ? "bg-white/20" : "bg-border")
            }
          />
        ))}
      </div>
      <span className={"text-sm " + (dark ? "text-white/60" : "text-muted-foreground")}>
        {venture.kind === "startup" ? "Startup" : "Proyecto"} · {steps[venture.phase]}
      </span>
    </div>
  );
}

// Cada proyecto tiene su propia web e identidad: aquí se presenta, se clasifica por fase y se enlaza.
const domain = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export function PortfolioList() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {collaborations.map((c) => (
        <a
          key={c.name}
          href={c.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative grid overflow-hidden rounded-2xl bg-noche text-white transition duration-300 hover:-translate-y-1 sm:col-span-2 lg:col-span-3 lg:grid-cols-2"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "20px 20px" }}
        >
          <div className="flex flex-col gap-4 p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-ambar">Startup mundial apoyada por <Brand /></span>
              <ArrowUpRight size={18} className="shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <span className="text-4xl font-medium tracking-[-0.03em]">{c.name}</span>
            <span className="text-sm text-white/60">{c.category}</span>
            <p className="max-w-xl text-white/80">{c.text}</p>
            <span className="mt-auto text-sm font-medium text-cian underline-offset-4 group-hover:underline">{domain(c.url)}</span>
          </div>
          {c.image && (
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[320px]">
              <Image
                src={c.image}
                alt={`Captura de ${c.name}`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-left-top transition duration-700 group-hover:scale-[1.03]"
              />
            </div>
          )}
        </a>
      ))}
      {ventures.map((v) => (
        <a
          key={v.name}
          href={v.url || undefined}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)]"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-muted">
            {v.image ? (
              <Image
                src={v.image}
                alt={`Captura de ${v.name}`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-left-top transition duration-700 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full flex-col bg-noche">
                <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="ml-3 truncate rounded-full bg-white/10 px-3 py-0.5 text-xs text-white/70">{domain(v.url)}</span>
                </div>
                <div className="flex flex-1 items-end p-6">
                  <span className="text-4xl font-medium tracking-[-0.03em] text-white">{v.name}</span>
                </div>
              </div>
            )}
          </div>
          <div className="flex flex-1 flex-col gap-4 p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-xl font-medium tracking-tight">{v.name}</span>
                <span className="text-sm text-muted-foreground">{v.category}</span>
              </div>
              {v.url && <ArrowUpRight size={18} className="mt-1 shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
            </div>
            <p className="text-muted-foreground">{v.text}</p>
            {v.url ? (
              <span className="text-sm font-medium text-cian underline-offset-4 group-hover:underline">{domain(v.url)}</span>
            ) : (
              <span className="text-sm text-muted-foreground">Web en preparación</span>
            )}
            <div className="mt-auto pt-2">
              <PhaseTrack venture={v} />
            </div>
          </div>
        </a>
      ))}
      <div className={`flex flex-col justify-end gap-3 rounded-2xl border border-dashed border-border p-6 sm:col-span-2 ${["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][ventures.length % 3]}`}>
        <span className="text-xl font-medium tracking-tight">Y otros más en fase de idea</span>
        <span className="text-muted-foreground">Nuevos proyectos que hoy se están gestando dentro del lab.</span>
      </div>
    </div>
  );
}

export function PhaseLegend() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {(["startup", "proyecto"] as const).map((k) => (
        <div key={k} className="flex flex-col gap-3">
          <Eyebrow>{k === "startup" ? "Fases de una startup" : "Fases de un proyecto"}</Eyebrow>
          <p className="text-lg">{phases[k].join(" → ")}</p>
        </div>
      ))}
    </div>
  );
}

export function PortfolioPreview() {
  return (
    <Section>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Portafolio"
          title="Ideas que ya son producto"
          lead="Startups y proyectos incubados en el lab, cada uno con su propia marca y su propia web. Algunos ya están en producción y otros avanzan fase a fase."
        />
        <CtaLink href="/portafolio" variant="secondary">
          Ver el portafolio
        </CtaLink>
      </div>
      <div className="mt-14">
        <PortfolioList />
      </div>
    </Section>
  );
}

export function OpenLabBanner() {
  return (
    <Section>
      <div className="grid overflow-hidden rounded-3xl bg-muted md:grid-cols-2">
        <div className="flex flex-col justify-between gap-4 bg-noche p-6 md:p-10">
          <div className="aspect-[4/3] w-full">
            <NetworkGraphic dark />
          </div>
          <NetworkLegend dark />
        </div>
        <div className="flex flex-col gap-5 p-8 md:p-14">
          <Eyebrow>Lanzamiento 2027</Eyebrow>
          <h2 className="text-3xl md:text-[40px] md:leading-[1.1] font-medium tracking-[-0.02em] text-balance">
            Laboratorio de innovación abierta junto a NODO
          </h2>
          <p className="text-muted-foreground">
            Empresas que traen retos reales, equipos de universidades que los resuelven y el equipo de GOXT que
            construye los prototipos. El primer laboratorio se realiza junto a NODO Centro de Innovación.
          </p>
          <ol className="grid border-t border-foreground/15">
            {[
              "Tu empresa plantea un desafío",
              "Equipos universitarios lo trabajan con mentores",
              "GOXT prototipa las mejores soluciones",
              "Demo Day frente a la empresa",
            ].map((t, i) => (
              <li key={t} className="flex gap-6 border-b border-foreground/15 py-3">
                <span className="text-sm text-muted-foreground">0{i + 1}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          <CtaLink href="/diagnostico?service=Desarrollo" variant="secondary">
            Quiero plantear un desafío
          </CtaLink>
        </div>
      </div>
    </Section>
  );
}

export function NetworkGrid() {
  return (
    <div className="grid gap-x-10 border-t border-border sm:grid-cols-2">
      {networkGroups.map((g) => (
        <div key={g.title} className="flex flex-col gap-3 border-b border-border py-10">
          <h3 className="text-xl font-medium tracking-tight">{g.title}</h3>
          <p className="text-muted-foreground">{g.text}</p>
        </div>
      ))}
    </div>
  );
}

function TextList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-5">
      <Eyebrow>{title}</Eyebrow>
      <ul className="flex flex-col gap-3">
        {items.map((it) => (
          <li key={it} className="text-lg leading-snug">
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SegmentPage({ segment }: { segment: Segment }) {
  const others = segments.filter((s) => s.slug !== segment.slug);
  return (
    <>
      <PageHero eyebrow={segment.eyebrow} title={segment.title} lead={segment.lead}>
        <CtaLink href={segment.cta.href}>{segment.cta.label}</CtaLink>
        <CtaLink href="/metodo" variant="secondary">
          Cómo trabajamos
        </CtaLink>
      </PageHero>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex aspect-[16/9] md:aspect-[21/9] items-center justify-center overflow-hidden rounded-3xl border border-border bg-muted p-4">
          <div className="h-full aspect-[4/3]">
            {(() => {
              const G = segmentGraphics[segment.slug];
              return <G />;
            })()}
          </div>
        </div>
      </div>

      <Section>
        <div className="grid gap-12 border-t border-border pt-12 md:grid-cols-3 md:gap-10">
          <TextList title="Lo que necesitas lograr" items={segment.jobs} />
          <TextList title="Lo que hoy lo frena" items={segment.pains} />
          <TextList title="Lo que ganas" items={segment.gains} />
        </div>
      </Section>

      <Section className="pt-0 md:pt-0">
        <SectionHeading eyebrow="Qué hacemos contigo" title="Una oferta pensada para tu realidad" />
        <div className="mt-14 grid border-t border-border">
          {segment.offer.map((o) => (
            <div key={o.name} className="grid gap-2 border-b border-border py-8 md:grid-cols-[1fr_1.6fr] md:gap-8">
              <h3 className="text-xl font-medium tracking-tight">{o.name}</h3>
              <p className="text-muted-foreground">{o.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      {segment.slug === "instituciones" && <ProgramInstitutions />}

      <Section className="bg-muted">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-5">
            <Eyebrow>Tu primer resultado · {segment.valueMoment.days}</Eyebrow>
            <h2 className="text-3xl md:text-[44px] md:leading-[1.1] font-medium tracking-[-0.02em] text-balance">
              {segment.valueMoment.label}
            </h2>
            <p className="text-muted-foreground">
              Con un responsable de GOXT con nombre y apellido, un canal directo por WhatsApp y revisión a los 30 y 90
              días.
            </p>
          </div>
          <ol className="grid self-end border-t border-foreground/15">
            {segment.valueMoment.steps.map((step, i) => (
              <li key={step} className="flex gap-6 border-b border-foreground/15 py-4">
                <span className="text-sm text-muted-foreground">0{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <FinalCta
        title="Del desafío al resultado"
        lead="Hablemos de lo que quieres lograr. En 30 minutos entendemos dónde estás y te proponemos el siguiente paso."
        href={segment.cta.href}
        label={segment.cta.label}
      />

      <section className="mx-auto max-w-6xl px-5 md:px-8 pb-20">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-8">
          <span className="text-sm text-muted-foreground">¿No eres {segmentNoun(segment.slug)}?</span>
          {others.map((o) => (
            <CtaLink key={o.slug} href={`/${o.slug}`} variant="secondary">
              {o.selector}
            </CtaLink>
          ))}
        </div>
      </section>
    </>
  );
}

function segmentNoun(slug: Segment["slug"]) {
  if (slug === "instituciones") return "una institución";
  if (slug === "empresas") return "una empresa";
  return "emprendedor";
}

export function ProgramInstitutions() {
  return (
    <Section className="pt-0 md:pt-0">
      <SectionHeading
        eyebrow="Dónde ya lo hicimos"
        title="Programas de emprendimiento en Chile, México y Colombia"
        lead="Universidades, institutos y centros de innovación que ya trabajan con el método del lab."
      />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {programInstitutions.map((p) => (
          <figure key={p.name} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
            <div className="relative aspect-[16/10] overflow-hidden bg-noche">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={`Programa de emprendimiento con ${p.name}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <div
                  className="flex h-full items-end p-6"
                  style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "20px 20px" }}
                >
                  <span className="text-2xl font-medium tracking-[-0.02em] text-white">{p.name}</span>
                </div>
              )}
            </div>
            <figcaption className="flex flex-col gap-2 p-6">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-cian">{p.place}</span>
              <span className="text-xl font-medium tracking-tight">{p.name}</span>
              <span className="text-muted-foreground">{p.text}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
