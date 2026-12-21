import Image from "next/image";
import Link from "next/link";
import type { Product } from "@content/types";
import { getCategory, getProductsByCategory } from "@lib/products";
import styles from "@styles/components/product/RelatedProducts.module.css";

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

export function RelatedProducts({ product }: { product: Product }) {
  const category = getCategory(product.category);
  const items = getProductsByCategory(product.category);
  const index = items.findIndex((item) => item.id === product.id);
  if (!category || index < 0 || items.length < 2) return null;
  const related = [...items.slice(index + 1), ...items.slice(0, index)].slice(
    0,
    3,
  );
  const href = `/produkti/${category.slug}`;

  return (
    <section className={styles.section} aria-labelledby="related-title">
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className={styles.label}>{category.name}</span>
            <h2 id="related-title">Още от категорията</h2>
          </div>
          <Link
            className={styles.all}
            href={href}
            aria-label={`Виж всички – ${category.name}`}
          >
            Виж всички <Arrow />
          </Link>
        </div>
        <ul className={styles.grid}>
          {related.map((item) => (
            <li key={item.id}>
              <Link
                prefetch={false}
                className={styles.card}
                href={`${href}/${item.id}`}
              >
                <span className={styles.photo}>
                  <Image
                    src={item.images[0]}
                    alt=""
                    sizes="(min-width: 720px) and (max-width: 1039px) 192px, 84px"
                    width={96}
                    height={96}
                  />
                </span>
                <span className={styles.name}>{item.name}</span>
                <span className={styles.arrow}>
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
