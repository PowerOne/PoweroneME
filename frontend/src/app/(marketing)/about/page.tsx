import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { aboutContent } from "@/content/about";
import { pageCopy } from "@/content/pages";
import { makeMetadata } from "@/lib/metadata";

export const metadata = makeMetadata(
  "About Us",
  pageCopy.about.description,
  "/about",
  "/og/about-og.jpg"
);

export default function AboutPage() {
  return (
    <>
      <PageHero title={pageCopy.about.title} description={pageCopy.about.description} />
      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading className="mb-4">{aboutContent.mission.heading}</SectionHeading>
            <p className="text-slate-700 leading-relaxed">{aboutContent.mission.body}</p>
          </div>
          <div>
            <SectionHeading className="mb-4">{aboutContent.vision.heading}</SectionHeading>
            <p className="text-slate-700 leading-relaxed">{aboutContent.vision.body}</p>
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-100 bg-slate-50 py-16">
        <Container>
          <SectionHeading className="mb-4">{aboutContent.leadership.heading}</SectionHeading>
          <p className="max-w-3xl text-slate-700 leading-relaxed">{aboutContent.leadership.body}</p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading className="mb-6">{aboutContent.differentiators.heading}</SectionHeading>
          <ul className="max-w-3xl space-y-4">
            {aboutContent.differentiators.items.map((item) => (
              <li key={item} className="flex gap-3 text-slate-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-slate-100 bg-brand-50 py-16">
        <Container>
          <SectionHeading className="mb-4">{aboutContent.targetAudience.heading}</SectionHeading>
          <p className="mb-6 max-w-3xl text-slate-700 leading-relaxed">{aboutContent.targetAudience.intro}</p>
          <ul className="max-w-3xl space-y-3 text-slate-700">
            {aboutContent.targetAudience.items.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-brand-600" aria-hidden>
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
