import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { dataManagementService } from "@/content/services-detail";
import { makeMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import Link from "next/link";

export const metadata = makeMetadata(
  "Enterprise Data Management",
  "Data integration and transformation, master data management, data quality improvement, and centralized data governance.",
  "/services/enterprise-data-management",
  "/og/services-og.jpg"
);

export default function EnterpriseDataManagementPage() {
  return (
    <>
      <PageHero
        title={dataManagementService.heroTitle}
        description={dataManagementService.heroDescription}
      />
      <section className="py-16">
        <Container>
          <p className="max-w-3xl text-lg text-slate-700 leading-relaxed">{dataManagementService.intro}</p>
          <div className="mt-12 space-y-12">
            {dataManagementService.pillars.map((pillar) => (
              <div key={pillar.title}>
                <SectionHeading as="h3" className="mb-4">
                  {pillar.title}
                </SectionHeading>
                <ul className="max-w-3xl space-y-2 text-slate-700">
                  {pillar.bullets.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="text-brand-600" aria-hidden>
                        ·
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-3xl border-l-4 border-brand-500 pl-4 text-slate-700">
            {dataManagementService.closing}
          </p>
          <Link
            href={routes.contact}
            className="mt-8 inline-block rounded-md bg-brand-600 px-5 py-3 text-sm font-medium text-white hover:bg-brand-700"
          >
            Request a Demo
          </Link>
        </Container>
      </section>
    </>
  );
}
