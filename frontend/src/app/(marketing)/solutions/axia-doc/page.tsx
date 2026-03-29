import { AxiaDocProductPage } from "@/components/product-pages/axia-doc-product-page";
import { buildAxiaProductMetadata } from "../product-page-template";

export const metadata = buildAxiaProductMetadata("axia-doc");

export default function AxiaDocPage() {
  return <AxiaDocProductPage />;
}
