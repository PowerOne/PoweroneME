import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { AxiaCarbonIQVisualStrip } from "@/components/sections/axiacarboniq-visual-strip";
import { IndustryPitchIcon, type IndustryPitchIconName } from "@/components/icons/product-pitch-icons";
import { AxiaCarbonIQModuleIcon } from "@/components/icons/axia-carboniq-module-icons";
import {
  axiaCarbonIQArchitecture,
  axiaCarbonIQCapabilities,
  axiaCarbonIQFooterCta,
  axiaCarbonIQHero,
  axiaCarbonIQIndustries,
  axiaCarbonIQModules,
  axiaCarbonIQOutcomes,
  axiaCarbonIQStripImages,
  type AxiaCarbonIQPitchIndustry
} from "@/content/axia-carboniq-page";

const pitchIconMap: Record<AxiaCarbonIQPitchIndustry, IndustryPitchIconName> = {
  manufacturing: "manufacturing",
  logistics: "logistics",
  government: "government",
  corporate: "corporate",
  education: "education"
};

export function AxiaCarbonIQProductPage() {
  return (
    <>
      <section
        className="relative overflow-hidden bg-cover bg-center pb-16 pt-20 text-white sm:pb-20 sm:pt-24"
        style={{ backgroundImage: "url('/images/axiacarboniq/hero-bg.jpg')" }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-b from-brand-900/88 via-brand-900/78 to-brand-900/90"
          aria-hidden
        />
        <Container className="relative">
          <div className="max-w-[700px]">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-200">Product</p>
            <h1 className="mt-2 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {axiaCarbonIQHero.name}
            </h1>
            <p className="mt-3 text-xl font-medium text-white/95 sm:text-2xl">{axiaCarbonIQHero.tagline}</p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg">
              {axiaCarbonIQHero.subtext}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href={axiaCarbonIQHero.primaryCta.href}
                className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-sm font-semibold text-brand-900 shadow-lg transition hover:bg-brand-50"
              >
                {axiaCarbonIQHero.primaryCta.label}
              </Link>
              <Link
                href={axiaCarbonIQHero.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white/90 bg-transparent px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {axiaCarbonIQHero.secondaryCta.label}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <AxiaCarbonIQVisualStrip images={axiaCarbonIQStripImages} />

      <section className="border-t border-slate-200 bg-white py-20 lg:py-24">
        <Container>
          <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
            Core Capabilities
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {axiaCarbonIQCapabilities.map((cap) => (
              <article
                key={cap.title}
                className="flex h-full flex-col rounded-lg border border-slate-200/90 bg-white p-8 shadow-md ring-1 ring-black/[0.04] transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-brand-50">
                  {/* eslint-disable-next-line @next/next/no-img-element -- SVG assets in /public */}
                  <img src={cap.iconSrc} alt="" className="h-12 w-12" width={48} height={48} />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-brand-900">{cap.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{cap.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-20 lg:py-24">
        <Container>
          <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
            Platform Modules
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {axiaCarbonIQModules.map((mod, i) => (
              <article
                key={mod.title}
                className="flex gap-4 rounded-lg border border-slate-200/80 bg-white p-5 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-100 bg-white text-brand-600">
                  <AxiaCarbonIQModuleIcon moduleIndex={i} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-brand-900">{mod.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{mod.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-white py-20 lg:py-24">
        <Container>
          <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
            How AxiaCarbonIQ Works
          </h2>
          <div className="mx-auto my-12 max-w-5xl rounded-xl border border-slate-200 bg-slate-50/80 p-6 shadow-md sm:my-16 sm:p-10 lg:my-20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={axiaCarbonIQArchitecture.diagramSrc}
              alt={axiaCarbonIQArchitecture.diagramAlt}
              className="mx-auto block w-full max-w-5xl"
              width={960}
              height={680}
            />
          </div>
          <p className="mx-auto max-w-3xl text-center text-base leading-relaxed text-slate-600 sm:text-lg">
            {axiaCarbonIQArchitecture.body}
          </p>
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-20 lg:py-24">
        <Container>
          <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
            Industries We Support
          </h2>
          <div className="mt-12 flex flex-wrap justify-center gap-x-5 gap-y-8 sm:gap-x-8 lg:gap-x-10">
            {axiaCarbonIQIndustries.map((item) => (
              <div key={item.label} className="flex w-[8.5rem] flex-col items-center text-center sm:w-44">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-brand-50 text-brand-600 shadow-sm">
                  {item.kind === "pitch" ? (
                    <IndustryPitchIcon name={pitchIconMap[item.icon]} className="h-6 w-6" />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={item.iconSrc} alt={item.iconAlt} className="h-6 w-6" width={24} height={24} />
                  )}
                </span>
                <span className="mt-3 text-xs font-semibold leading-snug text-brand-900 sm:text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-white py-20 lg:py-24">
        <Container>
          <h2 className="text-center text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
            Sustainability Outcomes
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {axiaCarbonIQOutcomes.map((o) => (
              <article
                key={o.metric}
                className="rounded-lg border border-slate-200/90 bg-white p-6 shadow-md ring-1 ring-black/[0.04]"
              >
                <p className="text-lg font-semibold text-brand-900">{o.metric}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{o.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-brand-50 py-24 lg:py-28">
        <Container className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
            {axiaCarbonIQFooterCta.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {axiaCarbonIQFooterCta.subtext}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href={axiaCarbonIQFooterCta.primary.href}
              className="inline-flex items-center justify-center rounded-lg bg-brand-900 px-10 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-700"
            >
              {axiaCarbonIQFooterCta.primary.label}
            </Link>
            <Link
              href={axiaCarbonIQFooterCta.secondary.href}
              className="inline-flex items-center justify-center rounded-lg border-2 border-brand-600 bg-white px-10 py-3.5 text-sm font-semibold text-brand-900 transition hover:bg-brand-50"
            >
              {axiaCarbonIQFooterCta.secondary.label}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
