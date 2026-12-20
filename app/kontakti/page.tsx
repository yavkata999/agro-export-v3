import { pageMetadata } from "@lib/seo";
import { Breadcrumbs } from "@components/shared/Breadcrumbs";
import { company, regionalContacts } from "@content/site";
import Link from "next/link";
import styles from "@styles/pages/Kontakti.module.css";
import ContactForm from "@/components/forms/ContactForm";

export const metadata = pageMetadata(
  "/kontakti",
  "Контакти | Агро Експорт Импорт – офис и дистрибуция",
  "Свържете се с нас за поръчки на едро, дистрибуция и професионални консултации. Централен офис във Варна и национална търговска мрежа.",
);

/* --- ICONS --- */
const Icons = {
  MapPin: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Phone: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  Mail: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  Clock: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Truck: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 17h4V5H2v12h3" />
      <path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5" />
      <path d="M14 17h1" />
      <circle cx="7.5" cy="17.5" r="2.5" />
      <circle cx="17.5" cy="17.5" r="2.5" />
    </svg>
  ),
  Building: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01" />
      <path d="M16 6h.01" />
      <path d="M8 10h.01" />
      <path d="M16 10h.01" />
      <path d="M8 14h.01" />
      <path d="M16 14h.01" />
    </svg>
  ),
};

export default function KontaktiPage() {
  return (
    <>
      <Breadcrumbs path="/kontakti" />
      <div className={styles.pageWrapper}>
        {/* 1. HERO */}
        <section className={styles.heroSection}>
          <div className={styles.heroContainer}>
            <h1 className={styles.heroTitle}>Контакти</h1>
            <p className={styles.heroText}>
              Основни контакти за поръчки, дистрибуция и логистика. Работим
              изцяло с бизнес клиенти – градински центрове, дистрибутори,
              производители.
            </p>
          </div>
        </section>

        {/* 2. MAIN CONTENT */}
        <div className="container">
          <div className={styles.mainSection}>
            <div className={styles.mainGrid}>
              {/* LEFT: INFO CARD */}
              <div className={styles.infoCard}>
                <h2 className={styles.infoTitle}>Основен офис – Варна</h2>
                <p className={styles.infoSubtitle}>
                  Използвайте тези контакти за всички търговски запитвания.
                </p>

                {/* Group 1: Administration */}
                <div className={styles.contactGroup}>
                  <div className={styles.groupLabel}>
                    <Icons.Building /> Администрация
                  </div>

                  <div data-card="" className={styles.contactItem}>
                    <div className={styles.iconWrapper}>
                      <Icons.Phone />
                    </div>
                    <div>
                      <span className={styles.contactLabel}>Телефон</span>
                      <Link
                        data-primary=""
                        href={"tel:" + company.phone.replaceAll(" ", "")}
                        className={styles.contactValue}
                      >
                        {company.phone}
                      </Link>
                    </div>
                  </div>

                  <div data-card="" className={styles.contactItem}>
                    <div className={styles.iconWrapper}>
                      <Icons.Mail />
                    </div>
                    <div>
                      <span className={styles.contactLabel}>Имейл</span>
                      <Link
                        data-primary=""
                        href={"mailto:" + company.email}
                        className={styles.contactValue}
                      >
                        {company.email}
                      </Link>
                    </div>
                  </div>

                  <div className={styles.contactItem}>
                    <div className={styles.iconWrapper}>
                      <Icons.Clock />
                    </div>
                    <div>
                      <span className={styles.contactLabel}>Работно време</span>
                      <span className={styles.contactValue}>
                        {company.hours}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Group 2: Logistics */}
                <div className={styles.contactGroup}>
                  <div className={styles.groupLabel}>
                    <Icons.Truck /> Логистика и Склад
                  </div>

                  <div data-card="" className={styles.contactItem}>
                    <div className={styles.iconWrapper}>
                      <Icons.Phone />
                    </div>
                    <div>
                      <span className={styles.contactLabel}>Телефон склад</span>
                      <Link
                        data-primary=""
                        href={
                          "tel:" + company.warehousePhone.replaceAll(" ", "")
                        }
                        className={styles.contactValue}
                      >
                        {company.warehousePhone}
                      </Link>
                    </div>
                  </div>

                  <div data-card="" className={styles.contactItem}>
                    <div className={styles.iconWrapper}>
                      <Icons.MapPin />
                    </div>
                    <div>
                      <span className={styles.contactLabel}>Адрес</span>
                      <Link
                        data-primary=""
                        href={company.map}
                        target="_blank"
                        className={styles.contactValue}
                      >
                        {company.warehouseAddress}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: FORM CARD */}
              <div className={styles.formCard}>
                <div className={styles.formHeader}>
                  <h2>Изпратете запитване</h2>
                  <p>Ще се свържем с вас в рамките на един работен ден.</p>
                </div>

                {/* 3. Implementation of the ContactForm */}
                <ContactForm />

                <div className={styles.formFooter}>
                  *Вашите данни са защитени и ще бъдат използвани само за
                  отговор.
                </div>
              </div>
            </div>
          </div>

          {/* 3. REGIONAL CONTACTS */}
          <section className={styles.regionalSection}>
            <div className={styles.regionalHeader}>
              <h2>Регионални партньори</h2>
              <p>
                Свържете се директно с представител във вашия район за локални
                доставки.
              </p>
            </div>

            <div className={styles.regionalGrid}>
              {regionalContacts.map((rc) => (
                <div
                  key={rc.region}
                  data-card=""
                  className={styles.regionalCard}
                >
                  <h3 className={styles.regionName}>{rc.region}</h3>
                  <p className={styles.regionDetails}>{rc.details}</p>

                  <div className={styles.regionContact}>
                    <Icons.Phone />
                    <Link
                      data-primary=""
                      href={`tel:${rc.phone.replace(/\s+/g, "")}`}
                    >
                      {rc.phone}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
