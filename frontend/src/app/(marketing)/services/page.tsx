import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ServicePitchBlock } from "@/components/sections/service-pitch-block";
import { ServicesVisualStrip } from "@/components/sections/services-visual-strip";
import {
  servicePitchBlocks,
  servicesFooterCta,
  servicesHero,
  servicesIntro,
  servicesWhyUs
} from "@/content/services-page";
import { makeMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

export const metadata = makeMetadata(
  "Our Services",
  "Enterprise asset management, fixed asset tagging, warehouse automation, document and workflow management, systems integration, field operations, GRC, and managed services.",
  "/services",
  "/og/services-og.jpg"
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title={servicesHero.title}
        supportingLine={servicesHero.supportingLine}
        overlayClassName="absolute inset-0 bg-gradient-to-b from-brand-900/75 via-brand-900/45 to-brand-900/70"
        actions={
          <Link
            href={routes.contact}
            className="inline-flex items-center justify-center rounded-lg border-2 border-white bg-white px-8 py-3 text-sm font-semibold text-brand-900 shadow-md transition hover:bg-brand-50"
          >
            Talk to an Expert
          </Link>
        }
      />

      <section className="border-b border-slate-200 bg-white">
        <Container className="py-16 pb-20 sm:py-20 sm:pb-24">
          <p className="mx-auto max-w-4xl text-center text-lg leading-relaxed text-slate-700">
            {servicesIntro.body}
          </p>
        </Container>
        <ServicesVisualStrip />
      </section>

      <section className="border-b border-slate-200 bg-white py-24">
        <Container>
          <div className="mb-14 text-center">
            <SectionHeading>What we deliver</SectionHeading>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {servicePitchBlocks.map((block) => (
              <ServicePitchBlock
                key={block.id}
                title={block.title}
                description={block.description}
                capabilities={block.capabilities}
                icon={block.icon}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-24">
        <Container>
          <SectionHeading className="mb-12">{servicesWhyUs.heading}</SectionHeading>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <p className="text-base leading-relaxed text-slate-600">{servicesWhyUs.lead}</p>
            <ul className="space-y-4">
              {servicesWhyUs.bullets.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-brand-900 py-20 text-white">
        <Container className="text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">{servicesFooterCta.headline}</h2>
          <p className="mt-3 text-lg text-white/90">{servicesFooterCta.subline}</p>
          <div className="mt-10">
            <Link
              href={routes.contact}
              className="inline-flex items-center justify-center rounded-lg border-2 border-white bg-white px-10 py-3 text-sm font-semibold text-brand-900 shadow-lg transition hover:bg-brand-50"
            >
              {servicesFooterCta.primaryLabel}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
