import { AxiaEamProductPage } from "@/components/product-pages/axia-eam-product-page";
import { buildAxiaProductMetadata } from "../product-page-template";

export const metadata = buildAxiaProductMetadata("axia-eam");

export default function AxiaEAMPage() {
  return <AxiaEamProductPage />;
}
