"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { analytics } from "@content/site";
import styles from "@styles/components/shared/CookieConsent.module.css";

type Choice = "granted" | "denied";
function readCookie() {
  return (
    document.cookie.match(
      /(?:^|;\s*)cookie_consent=(granted|denied)(?:;|$)/,
    )?.[1] ?? "unknown"
  );
}
const subscribe = () => () => {};

export default function CookieConsent() {
  const saved = useSyncExternalStore(subscribe, readCookie, () => "loading");
  const [choice, setChoice] = useState<Choice>();
  const consent = choice ?? saved;

  function choose(value: Choice) {
    document.cookie = `cookie_consent=${value}; Max-Age=31536000; Path=/; SameSite=Lax`;
    setChoice(value);
  }

  return (
    <>
      {consent === "granted" && (
        <>
          {analytics.gtm && (
            <>
              <Script id="gtm-init">{`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments)}
                gtag("consent", "default", {
                  analytics_storage: "granted", ad_storage: "denied",
                  ad_user_data: "denied", ad_personalization: "denied"
                });
                dataLayer.push({"gtm.start": Date.now(), event: "gtm.js"});
                dataLayer.push({event: "cookie_consent_update"});
              `}</Script>
              <Script
                src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(analytics.gtm)}`}
              />
            </>
          )}
          <Script
            id="shinystat"
            src={`https://codice.shinystat.com/cgi-bin/getcod.cgi?NODW=yes&USER=${analytics.shinyStat}`}
            strategy="lazyOnload"
          />
        </>
      )}
      {consent === "unknown" && (
        <div className={styles.banner}>
          <div className={`container ${styles.content}`}>
            <p className={styles.text}>
              Ние използваме бисквитки, за да подобрим вашето преживяване и да
              анализираме трафика.{" "}
              <Link
                href="/politika-za-zashtita-na-lichnite-danni"
                className={styles.link}
              >
                Политика за поверителност
              </Link>
            </p>
            <div className={styles.buttons}>
              <button
                onClick={() => choose("denied")}
                className={styles.buttonDecline}
              >
                Отказвам
              </button>
              <button
                onClick={() => choose("granted")}
                className={styles.buttonAccept}
              >
                Приемам
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
