import { pageMetadata } from "@lib/seo";
import { Breadcrumbs } from "@components/shared/Breadcrumbs";
import { HIGHLIGHTS, STATS, STORIES, TIMELINE } from "@content/about";
import { createElement } from "react";
import Link from "next/link";
import styles from "@styles/pages/AboutPage.module.css";

export const metadata = pageMetadata(
  "/za-nas",
  "За нас | Агро Експорт Импорт",
  "Агро Експорт Импорт ООД – доверен партньор на българския агробизнес от 1989 г. Официален представител на Durpeta, Florovit и Soparco.",
);

/* --- ICONS --- */
const Icons = {
  Award: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  ),
  Globe: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Handshake: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m11 17 2 2a6 6 0 0 0 8-8" />
      <path d="M16.2 9h.01" />
      <path d="M11.5 11.5a2 2 0 0 0 0 2.8" />
      <path d="M15 15a6 6 0 0 0-8-8" />
      <path d="M5 16a6 6 0 0 0 8-8" />
      <path d="M5 20a4 4 0 0 1 4-4" />
    </svg>
  ),
};

/* --- CONTENT --- */
export default function AboutPage() {
  return (
    <>
      <Breadcrumbs path="/za-nas" />
      <div className={styles.pageWrapper}>
        {/* 1. HERO */}
        <section className={styles.heroSection}>
          <div className="container">
            <div className={styles.heroContent}>
              <span className={styles.eyebrow}>
                <Icons.Award /> История на успеха
              </span>
              <h1 className={styles.heroTitle}>
                Партньорство, градено с <br /> десетилетия
              </h1>
              <p className={styles.heroLead}>
                Повече от 30 години ние сме надеждната връзка между световните
                производители и българския градински бизнес.
              </p>
            </div>
          </div>
        </section>

        {/* 2. FLOATING HIGHLIGHTS (Overlap Hero) */}
        <div className="container">
          <div className={styles.highlightGrid}>
            {HIGHLIGHTS.map((item, idx) => (
              <div key={idx} className={styles.highlightCard}>
                <div className={styles.iconBox}>
                  {createElement(Icons[item.icon])}
                </div>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. STATS STRIP */}
        <div className={styles.statsStrip}>
          <div className="container">
            <div className={styles.statsGrid}>
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. STORY (Zig Zag) */}
        <section className={styles.storySection}>
          <div className="container">
            {STORIES.map((story, idx) => (
              <div
                key={idx}
                className={`${styles.storyRow} ${
                  story.reverse ? styles.rowReverse : ""
                }`}
              >
                <div className={styles.storyContent}>
                  <span className={styles.sectionTag}>Етап {idx + 1}</span>
                  <h2>{story.title}</h2>
                  <p>{story.text}</p>
                </div>
                <div className={styles.imagePlaceholder}>
                  <span>{story.imageAlt}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. TIMELINE */}
        <section className={styles.timelineSection}>
          <div className="container">
            <div className={styles.centerHeader}>
              <h2>Нашият път през годините</h2>
              <p>История на растеж, адаптация и непрекъснат стремеж.</p>
            </div>
            <div className={styles.timelineContainer}>
              {TIMELINE.map((item) => (
                <div key={item.year} className={styles.timelineItem}>
                  <div className={styles.timelineDate}>{item.year}</div>
                  <div className={styles.timelineContent}>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CTA (Matched to Marki/Video Page) */}
        <section className={styles.ctaSection}>
          <div className="container">
            <div data-card="" className={styles.ctaCard}>
              <div className={styles.ctaContent}>
                <span className={styles.ctaEyebrow}>ГОТОВИ ЗА РАСТЕЖ?</span>
                <h2>Търсите надежден доставчик?</h2>
                <p>
                  Свържете се с нас, за да обсъдим как можем да подкрепим вашия
                  бизнес с качествени продукти и гъвкави условия.
                </p>
              </div>

              <div className={styles.ctaActions}>
                <Link href="/kontakti" data-primary="" className="cta-primary">
                  Свържете се с нас
                </Link>
                <Link href="/marki" className="cta-secondary">
                  Вижте нашите марки
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
