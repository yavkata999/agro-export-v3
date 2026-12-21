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
    <Link prefetch={false} href={href} className={styles.card}>
      {image && (
        <div className={styles.imageWrapper}>
          <Image
            src={image}
            alt=""
            className={styles.image}
            fill
            sizes="(min-width: 1200px) 334px, (min-width: 960px) calc(33.34vw - 66px), (min-width: 550px) calc(50vw - 62px), calc(100vw - 66px)"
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
