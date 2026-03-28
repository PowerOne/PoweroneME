import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { industryPages, type IndustrySlug } from "@/content/solutions-industries";
import { pageCopy } from "@/content/pages";
import { makeMetadata } from "@/lib/metadata";

const industryOrder: IndustrySlug[] = [
  "government",
  "logistics",
  "manufacturing-industrial",
  "retail-distribution",
  "education"
];

const productSolutions = [
  {
    name: "AxiaEAM",
    summary: "Asset management and lifecycle tracking."
  },
  {
    name: "AxiaWMS",
    summary: "Warehouse mobility and automation."
  },
  {
    name: "AxiaDoc",
    summary: "AI-powered document management."
  },
  {
    name: "AxiaB2B",
    summary: "B2B ordering and delivery management."
  },
  {
    name: "AxiaSchool",
    summary: "School management and performance analytics."
  }
] as const;

export const metadata = makeMetadata(
  "Solutions",
  pageCopy.solutions.description,
  "/solutions",
  "/og/solutions-og.jpg"
);

export default function SolutionsPage() {
  return (
    <>
      <PageHero title={pageCopy.solutions.title} description={pageCopy.solutions.description} />
      <section className="py-16">
        <Container>
          <SectionHeading className="mb-8">Solution portfolio</SectionHeading>
          <div className="mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {productSolutions.map((item) => (
              <article key={item.name} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-base font-semibold text-slate-900">{item.name}</h2>
                <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
              </article>
            ))}
          </div>
          <SectionHeading className="mb-8">Industry playbooks</SectionHeading>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industryOrder.map((slug) => {
              const industry = industryPages[slug];
              return (
                <Link
                  key={slug}
                  href={`/solutions/${slug}`}
                  className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-500"
                >
                  <h2 className="text-lg font-semibold text-slate-900 group-hover:text-brand-700">
                    {industry.label}
                  </h2>
                  <p className="mt-3 flex-1 text-sm text-slate-600 leading-relaxed">
                    {industry.heroDescription}
                  </p>
                  <span className="mt-4 text-sm font-medium text-brand-600">View solution</span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
