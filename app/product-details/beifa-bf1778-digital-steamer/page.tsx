import JsonLd from "@/components/JsonLd";
import { productSeo } from "@/data/seo/pages";
import { productCategory } from "@/data/seo/product-schema";
import { buildPageMetadata } from "@/lib/seo";
import { productSchema } from "@/lib/seo/structured-data";
import BeifaSteamer from "./BeifaSteamer";
import { BEIFA_KEY_SPECIFICATION } from "./specs";

export const metadata = buildPageMetadata(productSeo.beifa);

export default function BeifaPage() {
  return (
    <>
      {/* Made by Beifa and brought to India by Orange O Tec, as the page says,
          so the brand is Beifa's. */}
      <JsonLd
        data={productSchema({
          name: "BEIFA Intelligent All-in-One Steamer",
          description: productSeo.beifa.description,
          path: "/product-details/beifa-bf1778-digital-steamer/",
          images: ["/BeifaBF1778.webp"],
          sku: "BF1778",
          category: productCategory("beifa-bf1778-digital-steamer"),
          specs: BEIFA_KEY_SPECIFICATION.rows,
          brand: "Beifa",
        })}
      />
      <BeifaSteamer />
    </>
  );
}
