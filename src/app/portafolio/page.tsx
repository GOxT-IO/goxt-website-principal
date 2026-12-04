import type { Metadata } from "next";
import { defaultOgImages } from "@/lib/metadata";
import PageShell from "@/components/venture-lab/page-shell";
import { PhaseLegend, PortfolioList } from "@/components/venture-lab/blocks";
import { FinalCta, PageHero, Section } from "@/components/venture-lab/primitives";
import { Brand } from "@/components/venture-lab/brand";

const description =
  "Startups y proyectos incubados en GOXT Venture Lab, clasificados por fase: NETGROW, CARGO, BI, Prohabla, NODO OMCPL, Respira y más.";

export const metadata: Metadata = {
  title: "Portafolio",
  description,
  openGraph: { title: "Portafolio | GOXT Venture Lab", description, url: "https://goxt.io/portafolio", images: defaultOgImages },
};

export default function PortafolioPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Portafolio"
        title="Ideas que ya son producto"
        lead={<>Startups y proyectos incubados en <Brand />. Cada uno tiene su propia marca y su propia web, donde encuentras sus precios y cómo empezar a usarlo.</>}
      />
      <Section className="pt-0 md:pt-0">
        <PhaseLegend />
        <div className="mt-14">
          <PortfolioList />
        </div>
      </Section>
      <FinalCta
        title="¿Tu idea puede ser la próxima?"
        lead="Si tienes un desafío o una idea, conversemos. La llevamos fase a fase, del desafío al resultado."
      />
    </PageShell>
  );
}
