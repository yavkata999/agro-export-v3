"use client";

import { FormEvent, useState } from "react";
import styles from "@styles/pages/Kontakti.module.css";

import { company, emailJs } from "@content/site";

const configured = Boolean(emailJs.service && emailJs.template && emailJs.key);

const initialValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  topic: "",
  message: "",
};

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (
      !values.name.trim() ||
      !values.email.trim() ||
      !values.phone.trim() ||
      !values.message.trim()
    ) {
      setError("Моля, попълнете всички задължителни полета.");
      return;
    }

    if (!values.topic) {
      setError("Моля, изберете тема на запитването.");
      return;
    }

    const product = new URLSearchParams(location.search).get("product");
    const topic = product ? `${values.topic} – ${product}` : values.topic;
    const body = [
      "Ново запитване от сайта Agro Export:",
      "",
      "Име: " + values.name,
      "Фирма: " + (values.company || "-"),
      "Имейл: " + values.email,
      "Телефон: " + values.phone,
      "Тема: " + topic,
      "Съобщение:",
      values.message,
    ].join("\n");

    if (!configured) {
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: emailJs.service,
            template_id: emailJs.template,
            user_id: emailJs.key,
            template_params: {
              to_email: company.email,
              from_name: values.name,
              from_email: values.email,
              company: values.company,
              phone: values.phone,
              topic,
              message: values.message,
              reply_to: values.email,
              text_body: body,
            },
          }),
        },
      );
      if (!response.ok) throw new Error("EmailJS");
      setSuccess("Вашето запитване беше изпратено успешно.");
      setValues(initialValues);
    } catch {
      setError("Възникна грешка при изпращане. Моля, опитайте отново.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className={styles.formGrid} onSubmit={handleSubmit}>
      <div className={styles.formRow}>
        <div className={styles.formField}>
          <label htmlFor="name">Име *</label>
          <input
            id="name"
            name="name"
            type="text"
            className={styles.input}
            placeholder="Вашето име"
            value={values.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formField}>
          <label htmlFor="company">Фирма</label>
          <input
            id="company"
            name="company"
            type="text"
            className={styles.input}
            placeholder="Име на фирма"
            value={values.company}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formField}>
          <label htmlFor="email">Имейл *</label>
          <input
            id="email"
            name="email"
            type="email"
            className={styles.input}
            placeholder="name@company.com"
            value={values.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formField}>
          {/* UPDATED LABEL AND INPUT */}
          <label htmlFor="phone">Телефон *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            pattern={String.raw`[0-9+\(\)\s\-]{6,20}`}
            className={styles.input}
            placeholder="088..."
            value={values.phone}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className={styles.formField}>
        <label htmlFor="topic">Тема</label>
        <select
          id="topic"
          name="topic"
          className={styles.select}
          value={values.topic}
          onChange={handleChange}
          required
        >
          <option value="" disabled>
            Изберете тема на запитването...
          </option>
          <option value="Поръчка на едро">Поръчка на едро</option>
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
          required
        />
      </div>

      {error && (
        <p role="alert" className={styles.formError}>
          {error}
        </p>
      )}
      {success && (
        <p role="status" className={styles.formSuccess}>
          {success}
        </p>
      )}

      <button
        type="submit"
        className={styles.submitButton}
        disabled={submitting}
      >
        {submitting
          ? "Изпращане..."
          : configured
            ? "Изпрати запитване"
            : "Отвори в имейл приложение"}
      </button>
    </form>
  );
}
