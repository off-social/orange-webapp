import { productSeo } from "@/data/seo/pages";
import { buildPageMetadata } from "@/lib/seo";
import BeifaSteamer from "./BeifaSteamer";

export const metadata = buildPageMetadata(productSeo.beifa);

export default function BeifaPage() {
  return <BeifaSteamer />;
}
