import { RelatedProducts } from "./RelatedProducts";
import { Breadcrumbs, JsonLd } from "@components/shared/Breadcrumbs";
import { productSchema } from "@lib/seo";
import type { Product } from "@content/types";
// Components
import { ProductHero } from "@components/product/ProductHero";
import { ProductSpecs } from "@components/product/ProductSpecs";
import { ProductApplications } from "@components/product/ProductApplications";
import { ProductDescription } from "@components/product/ProductDescription";
import { ProductCTA } from "@components/product/ProductCTA";

export function ProductDetail({ product }: { product: Product }) {
  const schema = productSchema(product);
  return (
    <>
      <Breadcrumbs
        path={`/produkti/${product.category}/${product.id}`}
        label={product.name}
      />
      {schema && <JsonLd value={schema} />}
      <ProductHero
        productId={product.id}
        name={product.name}
        brand={product.brand}
        shortDescription={product.shortDescription}
        packaging={product.packaging}
        images={product.images}
        price={product.price}
        priceNote={product.priceNote}
      />

      <ProductSpecs
        brand={product.brand}
        packaging={product.packaging}
        features={product.features}
      />

      <ProductApplications applications={product.applications} />

      <ProductDescription
        shortDescription={product.shortDescription}
        longDescription={product.longDescription}
        downloads={product.downloads}
      />

      <RelatedProducts product={product} />

      <ProductCTA productId={product.id} />
    </>
  );
}
