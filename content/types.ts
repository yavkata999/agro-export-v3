// --- CATEGORIES ---
export type CategorySlug =
  | "torfeni-substrati"
  | "trevni-smesi"
  | "saksii-i-kontejneri-soparco"
  | "rabotni-saksii-i-kontejneri"
  | "formi-za-razsad"
  | "formi-za-razsad-turcziya"
  | "mrezhi-i-folia"
  | "perlit-i-vermikulit"
  | "gradinski-produkti";

export type Category = {
  slug: CategorySlug;
  name: string;
  shortDescription: string;
  longDescription?: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
};

// --- PRODUCTS ---
export type ProductDownload = {
  label: string;
  url: string;
};

export type Product = {
  id: string;
  category: CategorySlug;
  name: string;
  brand: string;
  seoTitle?: string;
  shortDescription: string;
  longDescription?: string;
  packaging?: string;
  price?: string;
  priceNote?: string;
  images: string[];
  features?: string[];
  applications?: string[];
  downloads?: ProductDownload[];
};

// --- TORFENI SUBSTRATI (Landing Page) ---
export type TorfeniSegment = {
  slug: string;
  title: string;
  audience: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  products: Product[];
};

export type TorfeniFaq = {
  question: string;
  answer: string;
};
