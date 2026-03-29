import { AxiaB2bProductPage } from "@/components/product-pages/axia-b2b-product-page";
import { buildAxiaProductMetadata } from "../product-page-template";

export const metadata = buildAxiaProductMetadata("axia-b2b");

export default function AxiaB2BPage() {
  return <AxiaB2bProductPage />;
}
