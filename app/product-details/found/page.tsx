import JsonLd from "@/components/JsonLd";
import { productSeo } from "@/data/seo/pages";
import { productCategory } from "@/data/seo/product-schema";
import { buildPageMetadata } from "@/lib/seo";
import { productSchema } from "@/lib/seo/structured-data";
import FoundTextileProcessing from "./FoundTextileProcessing";
import { FOUND_KEY_SPECIFICATION } from "./specs";

export const metadata = buildPageMetadata(productSeo.found);

export default function FoundPage() {
  return (
    <>
      <JsonLd
        data={productSchema({
          name: "MG Series Deoiling Washing Machine",
          description: productSeo.found.description,
          path: "/product-details/found/",
          images: ["/MgSeries.webp"],
          sku: "MAGIC-WASHER-K",
          category: productCategory("found"),
          specs: FOUND_KEY_SPECIFICATION.rows,
        })}
      />
      <FoundTextileProcessing />
    </>
  );
}
