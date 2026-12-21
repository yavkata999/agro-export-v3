"use client";

import { FormEvent, Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import styles from "@styles/pages/Kontakti.module.css";
import { company, emailJs } from "@content/site";
import {
  emptyInquiry,
  validateInquiry,
  inquiryParams,
  type InquiryProduct,
} from "@lib/inquiry";

const draft = process.env.NEXT_PUBLIC_CONTACT_MODE === "mailto";
const configured = Boolean(emailJs.service && emailJs.template && emailJs.key);
const wholesale = "Поръчка на едро";

function useProduct(id: string) {
  const [result, setResult] = useState<{
    id: string;
    product?: InquiryProduct;
  }>();
  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    let active = true;
    async function load() {
      const timeout = setTimeout(() => controller.abort(), 10000);
      try {
        if (!/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(id)) throw Error();
        const response = await fetch(`/inquiry/${id}.json`, {
          signal: controller.signal,
        });
        if (!response.ok) throw Error();
        const product: InquiryProduct = await response.json();
        if (product.id !== id || !product.path.startsWith("/produkti/"))
          throw Error();
        if (active) setResult({ id, product });
      } catch {
        if (active) setResult({ id });
      } finally {
        clearTimeout(timeout);
      }
    }
    void load();
    return () => {
      active = false;
      controller.abort();
    };
  }, [id]);
  const current = result?.id === id ? result : undefined;
  return { product: current?.product, loading: Boolean(id && !current) };
}

function ContactLinks() {
  return (
    <>
      <a href={"tel:" + company.phone.replace(/\s/g, "")}>{company.phone}</a>{" "}
      или <a href={"mailto:" + company.email}>{company.email}</a>
    </>
  );
}

function InquiryForm({ id, ready = false }: { id: string; ready?: boolean }) {
  const { product, loading } = useProduct(id);
  const [values, setValues] = useState(emptyInquiry);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const pending = useRef(false);
  const lastAttempt = useRef(0);
  const topic = values.topic || (product ? wholesale : "");
  const blocked = Boolean(id && !product) || !ready || (!draft && !configured);

  function removeProduct() {
    const url = new URL(location.href);
    url.searchParams.delete("product");
    window.history.replaceState(null, "", url);
    setError("");
    setSuccess("");
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setError("");
    setSuccess("");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending.current || blocked) return;
    setError("");
    setSuccess("");
    if (new FormData(e.currentTarget).get("website")) {
      setError("Не успяхме да приемем запитването.");
      return;
    }
    const input = { ...values, topic };
    const invalid = validateInquiry(input);
    if (invalid) {
      setError(invalid);
      return;
    }
    const params = inquiryParams(input, product);
    if (draft) {
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(params.topic)}&body=${encodeURIComponent(params.text_body)}`;
      return;
    }
    if (Date.now() - lastAttempt.current < 3000) {
      setError("Изчакайте няколко секунди преди следващия опит.");
      return;
    }
    lastAttempt.current = Date.now();
    pending.current = true;
    setSubmitting(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            service_id: emailJs.service,
            template_id: emailJs.template,
            user_id: emailJs.key,
            template_params: params,
          }),
        },
      );
      if (!response.ok) throw Error();
      setSuccess("Вашето запитване беше изпратено успешно.");
      setValues(emptyInquiry);
    } catch {
      setError(
        "Не получихме потвърждение за изпращането. Данните ви са запазени във формата.",
      );
    } finally {
      clearTimeout(timeout);
      pending.current = false;
      setSubmitting(false);
    }
  }
  return (
    <form
      className={styles.formGrid}
      method="post"
      onSubmit={handleSubmit}
      aria-busy={submitting}
    >
      <noscript>
        За формата е необходим JavaScript. Свържете се с нас на <ContactLinks />
        .
      </noscript>
      {id && (
        <div className={styles.selection}>
          {product ? (
            <>
              <a className={styles.chosen} href={product.path}>
                <Image src={product.image} width={80} height={80} alt="" />
                <span>
                  <small>Запитване за продукт</small>
                  <strong>{product.name}</strong>
                  <span>
                    {product.brand}
                    {product.packaging && " · " + product.packaging}
                  </span>
                </span>
              </a>
            </>
          ) : (
            <span role="status">
              {loading
                ? "Зареждане на продукта…"
                : "Продуктът не може да бъде зареден. Премахнете избора, за да изпратите общо запитване."}
            </span>
          )}
          <button type="button" disabled={submitting} onClick={removeProduct}>
            Премахни избора
          </button>
        </div>
      )}
      <div className={styles.trap} aria-hidden="true">
        <label>
          Оставете празно
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className={styles.formRow}>
        <div className={styles.formField}>
          <label htmlFor="name">Име *</label>
          <input
            id="name"
            autoComplete="name"
            maxLength={100}
            name="name"
            type="text"
            className={styles.input}
            placeholder="Вашето име"
            value={values.name}
            onChange={handleChange}
            disabled={submitting}
            required
          />
        </div>

        <div className={styles.formField}>
          <label htmlFor="company">Фирма</label>
          <input
            id="company"
            autoComplete="organization"
            maxLength={150}
            name="company"
            type="text"
            className={styles.input}
            placeholder="Име на фирма"
            value={values.company}
            onChange={handleChange}
            disabled={submitting}
          />
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formField}>
          <label htmlFor="email">Имейл *</label>
          <input
            id="email"
            autoComplete="email"
            maxLength={254}
            name="email"
            type="email"
            className={styles.input}
            placeholder="name@company.com"
            value={values.email}
            onChange={handleChange}
            disabled={submitting}
            required
          />
        </div>

        <div className={styles.formField}>
          <label htmlFor="phone">Телефон *</label>
          <input
            id="phone"
            autoComplete="tel"
            maxLength={20}
            name="phone"
            type="tel"
            pattern={String.raw`[0-9+\(\)\s\-]{6,20}`}
            className={styles.input}
            placeholder="088..."
            value={values.phone}
            onChange={handleChange}
            disabled={submitting}
            required
          />
        </div>
      </div>

      <div className={styles.formField}>
        <label htmlFor="topic">Тема *</label>
        <select
          id="topic"
          name="topic"
          className={styles.select}
          value={topic}
          onChange={handleChange}
          disabled={submitting}
          required
        >
          <option value="" disabled>
            Изберете тема на запитването...
          </option>
          <option value={wholesale}>{wholesale}</option>
          <option value="Стани дистрибутор">Стани дистрибутор</option>
          <option value="Логистика и доставки">Логистика и доставки</option>
          <option value="Друго">Друго</option>
        </select>
      </div>

      <div className={styles.formField}>
        <label htmlFor="message">Съобщение *</label>
        <textarea
          id="message"
          minLength={10}
          maxLength={3000}
          name="message"
          className={styles.textarea}
          placeholder="Как можем да ви помогнем?"
          value={values.message}
          onChange={handleChange}
          disabled={submitting}
          required
        />
      </div>

      {error && (
        <p role="alert" className={styles.formError}>
          {error} <br />
          За връзка: <ContactLinks />
        </p>
      )}
      {success && (
        <p role="status" className={styles.formSuccess}>
          {success}
        </p>
      )}
      {draft && (
        <p>Ще се отвори чернова. Изпратете я от вашето имейл приложение.</p>
      )}
      {!draft && !configured && (
        <p role="alert">
          Формата не е активна. За връзка: <ContactLinks />
        </p>
      )}
      <button
        type="submit"
        className={styles.submitButton}
        disabled={submitting || blocked}
      >
        {submitting
          ? "Изпращане..."
          : draft
            ? "Отвори в имейл приложение"
            : "Изпрати запитване"}
      </button>
    </form>
  );
}

function QueryForm() {
  const params = useSearchParams();
  return <InquiryForm id={params.get("product") || ""} ready />;
}

export default function ContactForm() {
  return (
    <Suspense fallback={<InquiryForm id="" />}>
      <QueryForm />
    </Suspense>
  );
}
