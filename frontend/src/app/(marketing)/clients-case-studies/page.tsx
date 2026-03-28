import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { caseStudies } from "@/content/case-studies";
import { pageCopy } from "@/content/pages";
import { makeMetadata } from "@/lib/metadata";

export const metadata = makeMetadata(
  "Clients and Case Studies",
  pageCopy.caseStudies.description,
  "/clients-case-studies",
  "/og/case-studies-og.jpg"
);

export default function ClientsCaseStudiesPage() {
  return (
    <>
      <PageHero title={pageCopy.caseStudies.title} description={pageCopy.caseStudies.description} />
      <section className="py-16">
        <Container>
          <div className="grid gap-6">
            {caseStudies.map((item) => (
              <Link
                key={item.slug}
                href={`/clients-case-studies/${item.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-brand-500"
              >
                <p className="text-sm font-medium text-slate-500">{item.client}</p>
                <h2 className="mt-1 text-xl font-semibold text-slate-900 group-hover:text-brand-700">
                  {item.title}
                </h2>
                <p className="mt-3 text-slate-700 leading-relaxed">{item.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-4 inline-block text-sm font-medium text-brand-600">
                  Read the case study
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
