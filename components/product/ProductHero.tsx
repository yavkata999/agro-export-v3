"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "@styles/components/product/ProductHero.module.css";

interface ProductHeroProps {
  productId: string;
  name: string;
  brand?: string;
  shortDescription: string;
  packaging?: string;
  images?: string[];
  price?: string;
  priceNote?: string;
}

export function ProductHero({
  productId,
  name,
  brand,
  shortDescription,
  packaging,
  images,
  price,
  priceNote,
}: ProductHeroProps) {
  const galleryImages = useMemo(
    () => (images && images.length > 0 ? images : ["/placeholder.png"]),
    [images],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const showPrevious = () => {
    setIsZoomed(false);
    setActiveIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1,
    );
  };

  const showNext = () => {
    setIsZoomed(false);
    setActiveIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <section className={styles.heroSection}>
      <div className="container">
        <div className={styles.heroCard}>
          {/* LEFT: IMAGE GALLERY */}
          <div className={styles.imageWrapper}>
            <div className={styles.imageSurface}>
              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    className={`${styles.navButton} ${styles.navButtonPrev}`}
                    onClick={showPrevious}
                    aria-label="Предишно изображение"
                  >
                    ‹
                  </button>

                  <button
                    type="button"
                    className={`${styles.navButton} ${styles.navButtonNext}`}
                    onClick={showNext}
                    aria-label="Следващо изображение"
                  >
                    ›
                  </button>
                </>
              )}

              <button
                type="button"
                className={styles.openImage}
                aria-haspopup="dialog"
                aria-label={`Увеличи изображението на ${name}`}
                onClick={(event) => {
                  event.currentTarget.focus({ preventScroll: true });
                  setIsLightboxOpen(true);
                  dialog.current?.showModal();
                }}
              >
                <Image
                  src={galleryImages[activeIndex]}
                  alt={`${name} - изображение ${activeIndex + 1}`}
                  width={720}
                  height={720}
                  className={styles.heroImage}
                  sizes="(min-width: 1200px) 528px, (min-width: 960px) calc(52.4vw - 102px), (min-width: 640px) calc(100vw - 114px), calc(100vw - 66px)"
                  preload
                  fetchPriority="high"
                />
              </button>
            </div>

            <span className={styles.announcement} role="status">
              Изображение {activeIndex + 1} от {galleryImages.length}
            </span>
            {/* Thumbnail Strip */}
            {galleryImages.length > 1 && (
              <div className={styles.thumbnailStrip}>
                {galleryImages.map((src, index) => (
                  <button
                    key={src + index}
                    type="button"
                    className={`${styles.thumbnailButton} ${
                      index === activeIndex ? styles.thumbnailButtonActive : ""
                    }`}
                    onClick={() => {
                      setActiveIndex(index);
                      setIsZoomed(false);
                    }}
                    aria-pressed={index === activeIndex}
                    aria-label={`Покажи изображение ${index + 1}`}
                  >
                    <Image
                      src={src}
                      alt=""
                      width={96}
                      height={96}
                      className={styles.thumbnailImage}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: CONTENT */}
          <div className={styles.heroContent}>
            {brand && <span className={styles.brandBadge}>{brand}</span>}

            <h1 className={styles.heroTitle}>{name}</h1>

            {/* Modern Price Card */}
            {price && (
              <div className={styles.priceContainer}>
                <div className={styles.priceMain}>
                  <span className={styles.priceValue}>{price}</span>
                </div>
                {priceNote && (
                  <div className={styles.priceNote}>
                    {/* SVG info icon for a professional touch */}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="16" x2="12" y2="12"></line>
                      <line x1="12" y1="8" x2="12.01" y2="8"></line>
                    </svg>
                    {priceNote}
                  </div>
                )}
              </div>
            )}

            <p className={styles.shortDesc}>{shortDescription}</p>

            <div className={styles.metaGrid}>
              {packaging && (
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Налични опаковки</span>
                  <span className={styles.metaValue}>{packaging}</span>
                </div>
              )}

              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Отговор</span>
                <span className={styles.metaValue}>В рамките на 24 часа</span>
              </div>
            </div>

            <div className={styles.heroActions}>
              <Link
                className="button"
                href={`/kontakti?product=${encodeURIComponent(productId)}`}
              >
                Изпратете запитване
              </Link>
              <a className="button button--ghost" href="#technical-specs">
                Технически детайли
              </a>
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        className={styles.lightboxOverlay}
        aria-label={`Галерия – ${name}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => {
          setIsLightboxOpen(false);
          setIsZoomed(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Tab") {
            const buttons = event.currentTarget.querySelectorAll("button");
            const first = buttons[0];
            const last = buttons[buttons.length - 1];
            if (event.target === (event.shiftKey ? first : last)) {
              event.preventDefault();
              (event.shiftKey ? last : first).focus();
            }
            return;
          }
          if (galleryImages.length < 2) return;
          if (event.key === "ArrowLeft") showPrevious();
          if (event.key === "ArrowRight") showNext();
        }}
      >
        <div className={styles.lightboxContent}>
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={() => dialog.current?.close()}
            aria-label="Затвори"
          >
            ×
          </button>
          <button
            type="button"
            className={styles.lightboxImageFrame}
            aria-pressed={isZoomed}
            onClick={(event) => {
              const view = event.currentTarget.querySelector("span");
              if (!isZoomed && view) {
                requestAnimationFrame(() =>
                  view.scrollTo(
                    (view.scrollWidth - view.clientWidth) / 2,
                    (view.scrollHeight - view.clientHeight) / 2,
                  ),
                );
              }
              setIsZoomed(!isZoomed);
            }}
          >
            <span className={styles.zoomViewport}>
              {isLightboxOpen && (
                <Image
                  src={galleryImages[activeIndex]}
                  alt={`${name} - голям изглед`}
                  width={1400}
                  height={1400}
                  className={styles.lightboxImage}
                  sizes="(max-width: 768px) 141vw, (max-width: 1200px) 120vw, 1440px"
                  loading="eager"
                />
              )}
            </span>
            <span className={styles.zoomHint}>
              {isZoomed ? "Отдалечаване" : "Мащабиране"}
            </span>
          </button>
          {galleryImages.length > 1 && (
            <div className={styles.lightboxNav}>
              <button
                type="button"
                aria-label="Предишно изображение"
                onClick={showPrevious}
              >
                ‹
              </button>
              <span role="status">
                {activeIndex + 1} / {galleryImages.length}
              </span>
              <button
                type="button"
                aria-label="Следващо изображение"
                onClick={showNext}
              >
                ›
              </button>
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
