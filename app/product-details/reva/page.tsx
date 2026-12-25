import JsonLd from "@/components/JsonLd";
import { productSeo } from "@/data/seo/pages";
import { productCategory } from "@/data/seo/product-schema";
import { buildPageMetadata } from "@/lib/seo";
import { productSchema } from "@/lib/seo/structured-data";
import RevaTextileProcessing from "./RevaTextileProcessing";
import { REVA_KEY_SPECIFICATION } from "./specs";

export const metadata = buildPageMetadata(productSeo.reva);

export default function RevaPage() {
  return (
    <>
      <JsonLd
        data={productSchema({
          name: "Reva Open Cum Rope Washing Range",
          description: productSeo.reva.description,
          path: "/product-details/reva/",
          images: ["/reva/washing-range.webp"],
          sku: "REVA-OPEN-CUM-ROPE",
          category: productCategory("reva"),
          specs: REVA_KEY_SPECIFICATION.rows,
          brand: "Reva",
        })}
      />
      <RevaTextileProcessing />
    </>
  );
}
