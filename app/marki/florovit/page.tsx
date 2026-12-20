import Link from "next/link";
import { Breadcrumbs } from "@components/shared/Breadcrumbs";
import { ProductGrid } from "@components/shared/ProductCard";
import { products } from "@content/products";
import { pageMetadata } from "@lib/seo";

const path = "/marki/florovit";
export const metadata = pageMetadata(
  path,
  "Торове и градински продукти Florovit на едро",
  "Разгледайте продуктите Florovit, Florovit AGRO и Florovit Pro Natura. Опаковки, приложения и условия за поръчка на едро от Агро Експорт Импорт.",
);

export default function FlorovitPage() {
  return (
    <>
      <Breadcrumbs path={path} label="Florovit" />
      <section className="container section">
        <div className="page-header">
          <h1>Торове и градински продукти Florovit</h1>
          <Link className="catalog-link" href="/produkti/gradinski-produkti">
            Всички градински продукти
          </Link>
        </div>
        <ProductGrid
          products={products.filter((p) => p.brand.startsWith("Florovit"))}
        />
      </section>
    </>
  );
}
