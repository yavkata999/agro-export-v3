import { productMetadata } from "@lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductById, getAllProductPaths } from "@lib/products";

import { ProductDetail } from "@components/product/ProductDetail";

type PageProps = {
  params: Promise<{ slug: string; id: string }>;
};

export async function generateStaticParams() {
  const paths = getAllProductPaths();
  return paths.filter(({ slug }) => slug !== "torfeni-substrati");
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const product = getProductById(params.id);

  if (!product || product.category !== params.slug) {
    return { title: "Продуктът не е намерен" };
  }

  const rawKeywords = [
    product.name,
    product.brand,
    `${product.brand} ${product.id}`,
    params.slug.replace(/-/g, " "),
    ...(product.applications || []),
    "цена на едро",
    "дистрибуция",
    "склад Варна",
    "Агро Експорт Импорт",
  ];

  const keywords = rawKeywords.filter(
    (k): k is string => !!k && k.trim() !== "",
  );

  return productMetadata(product, keywords);
}

export default async function ProductPage(props: PageProps) {
  const params = await props.params;
  const product = getProductById(params.id);

  if (!product || product.category !== params.slug) return notFound();

  return <ProductDetail product={product} />;
}
