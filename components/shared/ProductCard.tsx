import Image from "next/image";
import Link from "next/link";
import styles from "@styles/components/shared/ProductCard.module.css";

import type { Product } from "@content/types";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { name, category, id, packaging, images, shortDescription } = product;
  const href = `/produkti/${category}/${id}`;
  const image = images[0];
  const description = packaging
    ? `${shortDescription} | Опаковки: ${packaging}`
    : shortDescription;
  return (
    <Link
      href={href}
      className={styles.card}
      aria-label={`Виж детайли – ${name}`}
    >
      {image && (
        <div className={styles.imageWrapper}>
          <Image
            src={image}
            alt={name}
            className={styles.image}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 100vw"
          />
        </div>
      )}

      <div className={styles.content}>
        <h2 className={styles.title}>{name}</h2>
        <p className={styles.description}>{description}</p>

        <div className={styles.actions}>
          <span className={styles.button}>Виж детайли</span>
        </div>
      </div>
    </Link>
  );
}
