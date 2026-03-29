import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProductPitchIcon, IndustryPitchIcon } from "@/components/icons/product-pitch-icons";
import {
  IconHomeAI,
  IconHomeAssess,
  IconHomeAudit,
  IconHomeDeploy,
  IconHomeDesign,
  IconHomeExpertise,
  IconHomeFAR,
  IconHomeIntegration,
  IconHomeMobilitySolutions,
  IconHomeMobile
} from "@/components/icons/home-page-icons";
import {
  homeFinalCta,
  homeHero,
  homeHowWeWork,
  homeIndustries,
  homeSolutionsSnapshot,
  homeWhatWeDeliver,
  homeWhyPowerOneME
} from "@/content/home";
import { pageCopy } from "@/content/pages";
import { makeMetadata } from "@/lib/metadata";

export const metadata = makeMetadata(pageCopy.home.title, pageCopy.home.description, "/", "/og/home-og.jpg");

function WhyIcon({ id }: { id: (typeof homeWhyPowerOneME.items)[number]["id"] }) {
  const cls = "h-6 w-6 text-brand-600";
  switch (id) {
    case "integration":
      return <IconHomeIntegration className={cls} />;
    case "mobile":
      return <IconHomeMobile className={cls} />;
    case "ai":
      return <IconHomeAI className={cls} />;
    case "expertise":
      return <IconHomeExpertise className={cls} />;
    default:
      return null;
  }
}

function DeliverIcon({ id }: { id: (typeof homeWhatWeDeliver.items)[number]["id"] }) {
  const cls = "h-7 w-7 text-brand-600";
  switch (id) {
    case "mobility":
      return <IconHomeMobilitySolutions className={cls} />;
    case "far":
      return <IconHomeFAR className={cls} />;
    case "audit":
      return <IconHomeAudit className={cls} />;
    default:
      return null;
  }
}

function ProcessIcon({ id }: { id: (typeof homeHowWeWork.steps)[number]["id"] }) {
  const cls = "h-7 w-7 text-brand-600";
  switch (id) {
    case "assess":
      return <IconHomeAssess className={cls} />;
    case "design":
      return <IconHomeDesign className={cls} />;
    case "deploy":
      return <IconHomeDeploy className={cls} />;
    default:
      return null;
  }
}

export default function HomePage() {
  return (
    <>
      <PageHero
        title={homeHero.title}
        supportingLine={homeHero.supportingLine}
        centered
        overlayClassName="absolute inset-0 bg-gradient-to-b from-brand-900/85 via-brand-900/55 to-brand-900/80"
        actions={
          <>
            <Link
              href={homeHero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-sm font-semibold text-brand-900 shadow-md transition hover:bg-brand-50"
            >
              {homeHero.primaryCta.label}
            </Link>
            <Link
              href={homeHero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-lg border-2 border-white/90 bg-transparent px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {homeHero.secondaryCta.label}
            </Link>
          </>
        }
      />

      <section className="border-b border-slate-200 bg-white py-20">
        <Container>
          <div className="mb-12 text-center">
            <SectionHeading>{homeWhyPowerOneME.heading}</SectionHeading>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {homeWhyPowerOneME.items.map((item) => (
              <article key={item.id} className="flex flex-col items-center text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-brand-50 shadow-sm">
                  <WhyIcon id={item.id} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-brand-900">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-brand-50 py-20">
        <Container>
          <div className="mb-12 text-center">
            <SectionHeading>{homeWhatWeDeliver.heading}</SectionHeading>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {homeWhatWeDeliver.items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-8 shadow-md transition duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-brand-50">
                  <DeliverIcon id={item.id} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-brand-900">{item.title}</h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-slate-600">{item.description}</p>
                <ul className="mt-6 space-y-2 border-t border-slate-100 pt-6 text-sm leading-relaxed text-slate-700">
                  {item.microBenefits.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-white py-20">
        <Container>
          <div className="mb-12 text-center">
            <SectionHeading>{homeSolutionsSnapshot.heading}</SectionHeading>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {homeSolutionsSnapshot.products.map((product) => (
              <article
                key={product.id}
                className="flex flex-col rounded-lg border border-slate-200 bg-brand-50/60 p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand-600">
                  <ProductPitchIcon name={product.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-brand-900">{product.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{product.usp}</p>
                <Link
                  href={product.href}
                  className="mt-4 text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                  Learn More →
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-white py-20">
        <Container>
          <div className="mb-12 text-center">
            <SectionHeading>{homeHowWeWork.heading}</SectionHeading>
          </div>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {homeHowWeWork.steps.map((step) => (
              <article key={step.id} className="flex flex-col items-center text-center md:items-stretch md:text-left">
                <div className="flex w-full flex-col items-center md:flex-row md:items-start md:gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-brand-50 shadow-sm">
                    <ProcessIcon id={step.id} />
                  </span>
                  <div className="mt-4 md:mt-0">
                    <h3 className="text-lg font-semibold text-brand-900">{step.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-slate-600">{step.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-brand-50 py-16">
        <Container>
          <div className="mb-10 text-center">
            <SectionHeading>{homeIndustries.heading}</SectionHeading>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:justify-center md:gap-8 md:overflow-visible md:pb-0 lg:gap-12">
            {homeIndustries.items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex min-w-[6rem] shrink-0 snap-center flex-col items-center md:min-w-0"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand-600 shadow-sm transition group-hover:border-brand-600 group-hover:shadow-md">
                  <IndustryPitchIcon name={item.icon} className="h-6 w-6" />
                </span>
                <span className="mt-3 max-w-[8.5rem] text-center text-xs font-semibold text-brand-900 sm:max-w-none sm:text-sm group-hover:text-brand-600">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <div className="rounded-2xl bg-hero-gradient px-6 py-14 text-center text-white shadow-lg sm:px-12 sm:py-16">
            <h2 className="text-2xl font-semibold sm:text-3xl">{homeFinalCta.headline}</h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-blue-100 sm:text-lg">
              {homeFinalCta.supportingLine}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href={homeFinalCta.primary.href}
                className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-sm font-semibold text-brand-900 shadow-md transition hover:bg-blue-50"
              >
                {homeFinalCta.primary.label}
              </Link>
              <Link
                href={homeFinalCta.secondary.href}
                className="inline-flex items-center justify-center rounded-lg border-2 border-white/80 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {homeFinalCta.secondary.label}
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
