import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { servicesIndexCards } from "@/content/services-detail";
import { pageCopy } from "@/content/pages";
import { makeMetadata } from "@/lib/metadata";

export const metadata = makeMetadata(
  "Services",
  pageCopy.services.description,
  "/services",
  "/og/services-og.jpg"
);

export default function ServicesPage() {
  return (
    <>
      <PageHero title={pageCopy.services.title} description={pageCopy.services.description} />
      <section className="py-16">
        <Container>
          <SectionHeading className="mb-8">Service areas</SectionHeading>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesIndexCards.map((service) => (
              <article
                key={service.href}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <h2 className="text-xl font-semibold text-slate-900">{service.title}</h2>
                <p className="mt-3 flex-1 text-slate-600 leading-relaxed">{service.description}</p>
                <Link
                  href={service.href}
                  className="mt-6 inline-flex text-sm font-medium text-brand-600 hover:text-brand-700"
                >
                  {service.cta}
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
