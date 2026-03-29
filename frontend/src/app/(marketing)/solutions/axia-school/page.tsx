import { AxiaSchoolProductPage } from "@/components/product-pages/axia-school-product-page";
import { buildAxiaProductMetadata } from "../product-page-template";

export const metadata = buildAxiaProductMetadata("axia-school");

export default function AxiaSchoolPage() {
  return <AxiaSchoolProductPage />;
}
