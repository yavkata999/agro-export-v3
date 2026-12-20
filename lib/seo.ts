import type { Metadata } from "next";
import { company, origin } from "@content/site";
import type { Product } from "@content/types";

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  keywords?: string[],
  image?: string,
): Metadata {
  const url = new URL(path, origin).href;
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "bg_BG",
      siteName: company.name,
      title,
      description,
      url,
      images: [
        {
          url: image || origin + "/agro-export-logo.png",
          alt: image ? title : company.name,
        },
      ],
    },
  };
}

export function productTitle(product: Product) {
  const { name, brand, seoTitle } = product;
  if (seoTitle) return seoTitle;
  const branded = name + " | " + brand;
  return name.includes(brand) || branded.length >= 60 ? name : branded;
}

export function productMetadata(product: Product, keywords: string[]) {
  return pageMetadata(
    `/produkti/${product.category}/${product.id}`,
    productTitle(product),
    product.shortDescription,
    keywords,
    product.images[0],
  );
}

// Only publish a price actually displayed for this item. Preserve VAT and order terms.
export function productSchema(product: Product) {
  const { price, priceNote, name, images, brand, shortDescription } = product;
  const match = price?.match(/^(?:от )?(\d+(?:[.,]\d+)?)\s*(?:€|евро)/iu);
  if (!match) return null;
  const amount = match[1].replace(",", ".");
  const url = `${origin}/produkti/${product.category}/${product.id}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    url,
    name,
    image: images,
    description: shortDescription,
    ...(!["Гръцки", "Китайски", "Турски"].includes(brand) && {
      brand: { "@type": "Brand", name: brand },
    }),
    offers: {
      "@type": "Offer",
      url,
      description: [price, priceNote].filter(Boolean).join(" — "),
      priceCurrency: "EUR",
      price: amount,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: amount,
        priceCurrency: "EUR",
        valueAddedTaxIncluded: price?.includes("с ДДС"),
      },
    },
  };
}
