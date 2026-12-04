import { BRAND } from "@/lib/venture-lab";
import { CtaLink } from "./primitives";
import { SegmentSelector } from "./blocks";
import { HeroGraphic } from "./illustrations";
import { HeroChat } from "./hero-chat";

export default function HomeHero() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 md:px-8 pt-20 md:pt-32 pb-20 md:pb-28">
        <div className="grid items-end gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div className="flex max-w-4xl flex-col gap-8">
            <h1 className="text-[48px] leading-[1.02] md:text-[80px] md:leading-[0.98] font-medium tracking-[-0.04em] text-balance">
              {BRAND.tagline}.
            </h1>
            <p className="max-w-2xl text-lg md:text-[22px] md:leading-snug text-muted-foreground text-pretty">
              {BRAND.promise}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              <CtaLink href="/diagnostico">Conversemos</CtaLink>
              <CtaLink href="/metodo" variant="secondary">
                Cómo trabajamos
              </CtaLink>
            </div>
          </div>
          <HeroChat />
        </div>
        <figure className="mt-16 md:mt-24">
          <div className="overflow-x-auto rounded-3xl bg-noche">
            <div className="min-w-[720px] px-4 py-6 md:px-8 md:py-10">
              <HeroGraphic />
            </div>
          </div>
          <figcaption className="mt-4 text-sm text-muted-foreground">
            Distintos desafíos, un mismo método y resultados que se pueden
            medir.
          </figcaption>
        </figure>
        <div className="mt-24 md:mt-32">
          <SegmentSelector />
        </div>
      </div>
    </section>
  );
}
