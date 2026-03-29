import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/layout/Container";
import { AxiaProductBlock } from "@/components/sections/axia-product-block";
import { getAxiaProductById } from "@/content/products";
import { makeMetadata } from "@/lib/metadata";

export function buildAxiaProductMetadata(productId: string): Metadata {
  const product = getAxiaProductById(productId);
  if (!product) return {};
  return makeMetadata(
    `${product.name} | ${product.subtitle}`,
    product.valueProposition,
    `/solutions/${productId}`,
    "/og/solutions-og.jpg"
  );
}

export function AxiaProductDetailPage({ productId }: { productId: string }) {
  const product = getAxiaProductById(productId);
  if (!product) notFound();

  return (
    <>
      <PageHero
        title={product.name}
        description={product.valueProposition}
        overlayClassName="absolute inset-0 bg-gradient-to-b from-brand-900/75 via-brand-900/55 to-brand-900/70"
      />
      <section className="py-16">
        <Container>
          <AxiaProductBlock product={product} omitHeader />
        </Container>
      </section>
    </>
  );
}
