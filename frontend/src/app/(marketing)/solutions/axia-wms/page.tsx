import { AxiaWmsProductPage } from "@/components/product-pages/axia-wms-product-page";
import { buildAxiaProductMetadata } from "../product-page-template";

export const metadata = buildAxiaProductMetadata("axia-wms");

export default function AxiaWMSPage() {
  return <AxiaWmsProductPage />;
}
