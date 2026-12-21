import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd(), false);
const env = process.env;
const mode = env.NEXT_PUBLIC_CONTACT_MODE || "emailjs";
if (!["mailto", "emailjs"].includes(mode))
  throw Error("NEXT_PUBLIC_CONTACT_MODE must be emailjs or mailto");
if (env.NEXT_PUBLIC_EMAILJS_PRIVATE_KEY)
  throw Error(
    "Remove NEXT_PUBLIC_EMAILJS_PRIVATE_KEY. Never expose a private key.",
  );
if (mode === "mailto") {
  console.warn(
    "Mail draft mode selected. Visitors must send the email themselves.",
  );
} else {
  const missing = [
    "NEXT_PUBLIC_EMAILJS_PUBLIC_KEY",
    "NEXT_PUBLIC_EMAILJS_SERVICE_ID",
    "NEXT_PUBLIC_EMAILJS_TEMPLATE_ID",
  ].filter((name) => {
    const value = env[name] || "";
    return (
      !value ||
      /\s/.test(value) ||
      /^(redacted|undefined|null|your_.*|replace_.*|example|changeme)$/i.test(
        value,
      )
    );
  });
  if (missing.length)
    throw Error(
      "Release stopped. Check .env.local for missing or invalid values in " +
        missing.join(", "),
    );
}
if (!env.NEXT_PUBLIC_GTM_ID?.trim())
  console.warn(
    "NEXT_PUBLIC_GTM_ID missing. Google Tag Manager will be disabled.",
  );
