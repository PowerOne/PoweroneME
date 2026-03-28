import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import {
  industryPages,
  isIndustrySlug,
  type IndustrySlug
} from "@/content/solutions-industries";
import { makeMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return (Object.keys(industryPages) as IndustrySlug[]).map((industry) => ({ industry }));
}

type Props = { params: Promise<{ industry: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry: key } = await params;
  if (!isIndustrySlug(key)) return {};
  const data = industryPages[key];
  return makeMetadata(
    `${data.label} Solutions`,
    data.heroDescription,
    `/solutions/${key}`,
    "/og/solutions-og.jpg"
  );
}

export default async function IndustryPage({ params }: Props) {
  const { industry: key } = await params;
  if (!isIndustrySlug(key)) notFound();

  const data = industryPages[key];

  return (
    <>
      <PageHero title={`${data.label} solutions`} description={data.heroDescription} />
      <section className="py-16">
        <Container className="space-y-14">
          <p className="max-w-3xl text-lg text-slate-700 leading-relaxed">{data.context}</p>

          <div>
            <SectionHeading className="mb-4">Challenges we address</SectionHeading>
            <ul className="max-w-3xl space-y-3 text-slate-700">
              {data.challenges.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-brand-600" aria-hidden>
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading className="mb-4">How we approach delivery</SectionHeading>
            <ul className="max-w-3xl space-y-3 text-slate-700">
              {data.approach.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-brand-600" aria-hidden>
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading className="mb-4">Outcomes organizations target</SectionHeading>
            <ul className="max-w-3xl space-y-3 text-slate-700">
              {data.outcomes.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-brand-600" aria-hidden>
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <figure className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <figcaption className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Representative scenario
            </figcaption>
            <blockquote className="mt-3 text-slate-800 leading-relaxed">{data.scenario}</blockquote>
          </figure>
        </Container>
      </section>
    </>
  );
}
