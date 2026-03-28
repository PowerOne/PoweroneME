import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { technologiesContent } from "@/content/technologies";
import { pageCopy } from "@/content/pages";
import { makeMetadata } from "@/lib/metadata";

export const metadata = makeMetadata(
  "Technologies",
  pageCopy.technologies.description,
  "/technologies",
  "/og/technologies-og.jpg"
);

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        title={pageCopy.technologies.title}
        description={pageCopy.technologies.description}
      />
      <section className="py-16">
        <Container>
          <p className="max-w-3xl text-lg text-slate-700 leading-relaxed">{technologiesContent.intro}</p>
          <div className="mt-12 space-y-12">
            {technologiesContent.categories.map((cat) => (
              <div key={cat.title}>
                <SectionHeading as="h3" className="mb-4">
                  {cat.title}
                </SectionHeading>
                <ul className="max-w-3xl space-y-2 text-slate-700">
                  {cat.items.map((line) => (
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
          <p className="mt-12 max-w-3xl text-sm text-slate-600">{technologiesContent.note}</p>
        </Container>
      </section>
    </>
  );
}
