import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProductPitchCard } from "@/components/sections/product-pitch-card";
import { SolutionsVisualStrip } from "@/components/sections/solutions-visual-strip";
import {
  IndustryPitchIcon,
  type IndustryPitchIconName,
  type ProductPitchIconName
} from "@/components/icons/product-pitch-icons";
import type { IndustrySlug } from "@/content/solutions-industries";
import {
  axiaPitchDeckOrder,
  getAxiaProductById,
  productDetailHref
} from "@/content/products";
import {
  industriesPitchDeck,
  productPitchHighlights,
  solutionsFooterCta,
  solutionsHero,
  solutionsIntro
} from "@/content/solutions-portfolio";
import { pageCopy } from "@/content/pages";
import { makeMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

const pitchIconByProductId: Record<string, ProductPitchIconName> = {
  "axia-eam": "eam",
  "axia-wms": "wms",
  "axia-doc": "doc",
  "axia-b2b": "b2b",
  "axia-school": "school",
  "axia-carboniq": "carbon"
};

const industryIconBySlug: Record<IndustrySlug, IndustryPitchIconName> = {
  government: "government",
  logistics: "logistics",
  "manufacturing-industrial": "manufacturing",
  "retail-distribution": "retail",
  education: "education"
};

export const metadata = makeMetadata(
  "Solutions",
  pageCopy.solutions.description,
  "/solutions",
  "/og/solutions-og.jpg"
);

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        title={pageCopy.solutions.title}
        supportingLine={solutionsHero.supportingLine}
        overlayClassName="absolute inset-0 bg-gradient-to-b from-brand-900/75 via-brand-900/45 to-brand-900/70"
        actions={
          <Link
            href="#products"
            className="inline-flex items-center justify-center rounded-lg border-2 border-white bg-white px-8 py-3 text-sm font-semibold text-brand-900 shadow-md transition hover:bg-brand-50"
          >
            Explore Products
          </Link>
        }
      />

      <section className="border-b border-brand-200 bg-brand-50">
        <Container className="py-16 pb-20 sm:pb-24">
          <p className="mx-auto max-w-4xl text-center text-lg leading-relaxed text-slate-700">
            {solutionsIntro.body}
          </p>
        </Container>
        <SolutionsVisualStrip />
      </section>

      <section id="products" className="scroll-mt-20 py-20">
        <Container>
          <div className="mb-12 text-center">
            <SectionHeading>Solutions portfolio</SectionHeading>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {axiaPitchDeckOrder.map((productId) => {
              const product = getAxiaProductById(productId);
              if (!product) return null;
              const highlights = productPitchHighlights[productId];
              if (!highlights) return null;
              const icon = pitchIconByProductId[productId];
              if (!icon) return null;
              return (
                <ProductPitchCard
                  key={productId}
                  name={product.name}
                  usp={product.valueProposition}
                  highlights={highlights}
                  href={productDetailHref(productId)}
                  icon={icon}
                />
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-white py-14">
        <Container>
          <SectionHeading className="mb-10 text-center">Industries we serve</SectionHeading>
          <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:justify-center md:gap-8 md:overflow-visible md:pb-0 lg:gap-12">
            {industriesPitchDeck.map(({ label, slug }) => (
              <Link
                key={slug}
                href={`/solutions/${slug}`}
                className="group flex min-w-[5.5rem] shrink-0 snap-center flex-col items-center md:min-w-0"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-brand-50 text-brand-600 shadow-sm transition group-hover:border-brand-600 group-hover:shadow-md">
                  <IndustryPitchIcon name={industryIconBySlug[slug]} className="h-6 w-6" />
                </span>
                <span className="mt-3 text-center text-xs font-semibold text-brand-900 sm:text-sm group-hover:text-brand-600">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-900 py-16 text-white">
        <Container className="text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">{solutionsFooterCta.headline}</h2>
          <p className="mt-3 text-lg text-white/90">{solutionsFooterCta.subline}</p>
          <div className="mt-8">
            <Link
              href={routes.contact}
              className="inline-flex items-center justify-center rounded-lg border-2 border-white bg-white px-10 py-3 text-sm font-semibold text-brand-900 shadow-lg transition hover:bg-brand-50"
            >
              {solutionsFooterCta.primaryLabel}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
