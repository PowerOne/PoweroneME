import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { homeContent } from "@/content/home";
import { pageCopy } from "@/content/pages";
import { makeMetadata } from "@/lib/metadata";

export const metadata = makeMetadata(
  "Enterprise Mobility & Data Management",
  pageCopy.home.description,
  "/",
  "/og/home-og.jpg"
);

export default function HomePage() {
  return (
    <>
      <PageHero title={pageCopy.home.title} description={pageCopy.home.description} />
      <div className="border-b border-slate-100 bg-slate-50 py-4">
        <Container>
          <p className="text-center text-sm font-medium text-slate-600">{homeContent.tagline}</p>
        </Container>
      </div>

      <section className="border-b border-slate-100 py-16">
        <Container>
          <SectionHeading className="mb-8">What we deliver</SectionHeading>
          <div className="grid gap-6 md:grid-cols-3">
            {homeContent.servicesOverview.map((item) => (
              <article
                key={item.title}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{item.description}</p>
                <Link
                  href={item.href}
                  className="mt-4 text-sm font-medium text-brand-600 hover:text-brand-700"
                >
                  Learn more
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading className="mb-3">{homeContent.whyUs.heading}</SectionHeading>
          <p className="max-w-3xl text-slate-700">{homeContent.whyUs.intro}</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {homeContent.whyUs.points.map((point) => (
              <li key={point.title} className="rounded-lg border border-slate-200 p-5">
                <h3 className="font-semibold text-slate-900">{point.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{point.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-y border-slate-100 bg-slate-50 py-16">
        <Container>
          <SectionHeading className="mb-3">{homeContent.industries.heading}</SectionHeading>
          <p className="max-w-3xl text-slate-700">{homeContent.industries.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {homeContent.industries.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 shadow-sm hover:border-brand-500 hover:text-brand-700"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="rounded-2xl bg-hero-gradient px-6 py-12 text-white sm:px-10">
          <h2 className="text-2xl font-semibold">{homeContent.ctaStrip.heading}</h2>
          <p className="mt-3 max-w-2xl text-blue-100">{homeContent.ctaStrip.body}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={homeContent.ctaStrip.primaryHref}
              className="inline-block rounded-md bg-white px-5 py-3 text-sm font-medium text-brand-900 hover:bg-blue-50"
            >
              {homeContent.ctaStrip.primaryLabel}
            </Link>
            <Link
              href={homeContent.ctaStrip.secondaryHref}
              className="inline-block rounded-md border border-white/40 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
            >
              {homeContent.ctaStrip.secondaryLabel}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
