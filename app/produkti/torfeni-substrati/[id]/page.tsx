import { productMetadata } from "@lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductById, getProductsByCategory } from "@lib/products";

import { ProductDetail } from "@components/product/ProductDetail";

type PageProps = {
  params: Promise<{ id: string }>;
};

// Optimization: Only generate static params for peat moss products
export async function generateStaticParams() {
  // We strictly fetch products belonging to this folder's category
  const products = getProductsByCategory("torfeni-substrati");
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const product = getProductById(params.id);

  if (!product) return { title: "Продуктът не е намерен" };

  const rawKeywords = [
    product.name,
    "Durpeta",
    "торф",
    "торфен субстрат",
    "почва за разсад",
    "професионални субстрати",
    "pH неутрален торф",
    ...(product.applications || []),
    "цена на едро",
    "дистрибуция",
    "Агро Експорт Импорт",
  ];

  // Filter out undefined/empty values to satisfy TypeScript
  const keywords = rawKeywords.filter(
    (k): k is string => !!k && k.trim() !== "",
  );

  return productMetadata(product, keywords);
}

export default async function TorfeniProductPage(props: PageProps) {
  const params = await props.params;
  const product = getProductById(params.id);

  if (!product) return notFound();

  return <ProductDetail product={product} />;
}
