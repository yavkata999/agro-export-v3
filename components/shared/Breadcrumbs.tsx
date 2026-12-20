import styles from "@styles/components/shared/Breadcrumbs.module.css";
import Link from "next/link";
import { NAV_LINKS, origin } from "@content/site";
import { getCategory } from "@lib/products";

export function JsonLd({ value }: { value: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(value).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function Breadcrumbs({ path, label }: { path: string; label?: string }) {
  const parts = path.slice(1).split("/");
  const crumbs = [{ href: "/", label: NAV_LINKS[0].label }];
  for (const [i, part] of parts.entries()) {
    const href = "/" + parts.slice(0, i + 1).join("/");
    const name =
      (i === parts.length - 1 && label) ||
      NAV_LINKS.find((link) => link.href === href)?.label ||
      getCategory(part)?.name;
    if (!name) throw new Error("Missing breadcrumb for " + href);
    crumbs.push({ href, label: name });
  }
  return (
    <nav
      className={`breadcrumbs ${styles.trail}`}
      aria-label="Навигационна пътека"
    >
      <ol className="container">
        {crumbs.map(({ href, label }) => (
          <li key={href}>
            {href !== "/" && (
              <svg
                className={styles.separator}
                aria-hidden="true"
                viewBox="0 0 16 16"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 3.5 4.5 4.5L6 12.5" />
              </svg>
            )}
            {href === path ? (
              <span aria-current="page" title={label}>
                {label}
              </span>
            ) : (
              <Link href={href}>
                {href === "/" ? (
                  <>
                    <span className={styles.home}>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        width="17"
                        height="17"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z" />
                      </svg>
                    </span>
                    <span className={styles.homeLabel}>{label}</span>
                  </>
                ) : (
                  label
                )}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(({ href, label }, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: label,
            item: origin + href,
          })),
        }}
      />
    </nav>
  );
}
