import { buildAxiaProductMetadata } from "../product-page-template";
import { AxiaCarbonIQProductPage } from "@/components/product-pages/axia-carboniq-product-page";

export const metadata = buildAxiaProductMetadata("axia-carboniq");

export default function AxiaCarbonIQPage() {
  return <AxiaCarbonIQProductPage />;
}
