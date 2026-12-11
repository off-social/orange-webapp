import { getProduct, productSlugs } from "@/data/products";
import { productSeo } from "@/data/seo/pages";
import { productCategory, productSku } from "@/data/seo/product-schema";
import { buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import JsonLd from "@/components/JsonLd";
import { productSchema } from "@/lib/seo/structured-data";
import RelatedLinks from "@/components/RelatedLinks";
import { getRelatedProducts } from "@/data/products/related";
import ProductDetails from "./ProductDetails";

export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const seo = productSeo[slug as keyof typeof productSeo];

  if (seo) {
    return buildPageMetadata(seo);
  }

  const product = getProduct(slug);

  if (!product) {
    return {};
  }

  return buildPageMetadata({
    title: `${product.name} Digital Textile Printer | Orange O Tec`,
    description: `${product.name} by Orange O Tec — ${product.tagline}. Made in India with 600+ installations. Book a demo.`,
    path: `/product-details/${slug}/`,
  });
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(slug);
  const seo = productSeo[slug as keyof typeof productSeo];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" },
          { name: product.name, path: `/product-details/${slug}/` },
        ]}
      />
      <JsonLd
        data={productSchema({
          name: product.name,
          description: seo?.description ?? `${product.name} by Orange O Tec: ${product.tagline}.`,
          path: `/product-details/${slug}/`,
          images: [product.heroImage.desktop, product.heroImage.mobile],
          sku: productSku(product.name),
          category: productCategory(slug),
          specs: product.keySpecification.rows,
        })}
      />
      <ProductDetails product={product} />
      <RelatedLinks
        heading="Related Products"
        items={related.map((p) => ({
          href: p.href,
          title: p.name,
          subtitle: p.tagline,
          image: p.image,
        }))}
      />
    </>
  );
}
