import { origin } from "@content/site";

export type InquiryProduct = {
  id: string;
  name: string;
  brand: string;
  packaging?: string;
  image: string;
  path: string;
};

export const emptyInquiry = {
  name: "",
  company: "",
  email: "",
  phone: "",
  topic: "",
  message: "",
};

export function validateInquiry(v: typeof emptyInquiry) {
  if (!v.name.trim() || !v.email.trim() || !v.phone.trim() || !v.message.trim())
    return "Моля, попълнете всички задължителни полета.";
  if (!v.topic) return "Моля, изберете тема на запитването.";
  if (
    !/^\+?[\d\s()\-]+$/.test(v.phone.trim()) ||
    !/^\d{6,15}$/.test(v.phone.replace(/\D/g, ""))
  )
    return "Моля, въведете валиден телефонен номер.";
  if (v.message.trim().length < 10)
    return "Моля, напишете поне 10 знака в съобщението.";
}

export function inquiryParams(
  v: typeof emptyInquiry,
  product?: InquiryProduct,
) {
  const topic = product
    ? `${v.topic} – ${product.name} (${product.id})`
    : v.topic;
  const product_url = product ? origin + product.path : "";
  const message = product
    ? [
        "Продукт: " + product.name,
        "Марка: " + product.brand,
        ...(product.packaging ? ["Опаковки: " + product.packaging] : []),
        product_url,
        "",
        v.message,
      ].join("\n")
    : v.message;
  return {
    from_name: v.name,
    from_email: v.email,
    company: v.company,
    phone: v.phone,
    topic,
    message,
    reply_to: v.email,
    product_id: product?.id || "",
    product_name: product?.name || "",
    product_url,
    product_brand: product?.brand || "",
    product_packaging: product?.packaging || "",
    text_body: [
      "Ново запитване от сайта Agro Export:",
      "",
      "Име: " + v.name,
      "Фирма: " + (v.company || "-"),
      "Имейл: " + v.email,
      "Телефон: " + v.phone,
      "Тема: " + topic,
      "Съобщение:",
      message,
    ].join("\n"),
  };
}
