import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { getCaseStudyBySlug, caseStudies } from "@/content/case-studies";
import { makeMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseStudyBySlug(slug);
  if (!item) return {};
  return makeMetadata(item.title, item.summary, `/clients-case-studies/${slug}`, "/og/case-studies-og.jpg");
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getCaseStudyBySlug(slug);
  if (!item) notFound();

  return (
    <>
      <PageHero title={item.title} description={item.summary} />
      <section className="py-16">
        <Container className="space-y-12">
          <p className="text-sm font-medium text-slate-500">{item.client}</p>
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>

          <div>
            <SectionHeading className="mb-4">Challenge</SectionHeading>
            <p className="max-w-3xl text-slate-700 leading-relaxed">{item.challenge}</p>
          </div>

          <div>
            <SectionHeading className="mb-4">Approach</SectionHeading>
            <ul className="max-w-3xl space-y-3 text-slate-700">
              {item.approach.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="text-brand-600" aria-hidden>
                    ·
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading className="mb-4">Implementation highlights</SectionHeading>
            <ul className="max-w-3xl space-y-3 text-slate-700">
              {item.implementation.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="text-brand-600" aria-hidden>
                    ·
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading className="mb-4">Measurable outcomes</SectionHeading>
            <ul className="max-w-3xl divide-y divide-slate-200 rounded-xl border border-slate-200">
              {item.outcomes.map((o) => (
                <li key={o.metric} className="flex flex-col gap-1 px-4 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-medium text-slate-900">{o.metric}</span>
                  <span className="text-slate-600">{o.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {item.quote ? (
            <blockquote className="border-l-4 border-brand-500 pl-4 text-slate-700 italic">
              {item.quote}
            </blockquote>
          ) : null}
        </Container>
      </section>
    </>
  );
}
