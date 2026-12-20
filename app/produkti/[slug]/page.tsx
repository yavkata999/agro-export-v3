import { Breadcrumbs, JsonLd } from "@components/shared/Breadcrumbs";
import { pageMetadata } from "@lib/seo";
import { origin } from "@content/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCategory,
  getProductsByCategory,
  getAllCategorySlugs,
} from "@lib/products";
import { ProductGrid } from "@components/shared/ProductCard";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Generate pages for all categories EXCEPT 'torfeni-substrati' (which has its own folder)
export async function generateStaticParams() {
  const slugs = getAllCategorySlugs();
  return slugs
    .filter((slug) => slug !== "torfeni-substrati")
    .map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const category = getCategory(params.slug);

  if (!category) return { title: "Категорията не е намерена" };

  return pageMetadata(
    "/produkti/" + category.slug,
    category.seoTitle,
    category.seoDescription,
    category.keywords,
  );
}

export default async function CategoryPage(props: PageProps) {
  const params = await props.params;
  const { slug } = params;

  const category = getCategory(slug);
  const products = getProductsByCategory(slug);

  if (!category) return notFound();

  // JSON-LD Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.name,
    description: category.seoDescription,
    url: `${origin}/produkti/${slug}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${origin}/produkti/${slug}/${product.id}`,
        name: product.name,
      })),
    },
  };

  return (
    <>
      <Breadcrumbs path={`/produkti/${slug}`} />
      <section className="section">
        <JsonLd value={jsonLd} />

        <div className="container">
          <div className="page-header">
            <h1>{category.name}</h1>
            <p className="muted">
              {category.longDescription || category.shortDescription}
            </p>
          </div>

          {products.length === 0 ? (
            <p
              className="muted"
              style={{ textAlign: "center", marginTop: "2rem" }}
            >
              В момента няма добавени продукти в тази категория.
            </p>
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
      </section>
    </>
  );
}
