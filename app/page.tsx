import { pageMetadata } from "@lib/seo";
import { JsonLd } from "@components/shared/Breadcrumbs";
import { origin } from "@content/site";
import { company } from "@content/site";
import HomeHero from "@components/home/HomeHero";
import HomeCategoryGrid from "@components/home/HomeCategoryGrid";
import HomeValueProps from "@components/home/HomeValueProps";
import HomeVideoTeaser from "@components/home/HomeVideoTeaser";
import HomeFinalCta from "@components/home/HomeFinalCta";

export const metadata = pageMetadata(
  "/",
  "Агро Експорт Импорт | Градински стоки на едро",
  "Вашият стратегически бизнес партньор за торф, субстрати, тревни смеси, саксии и торове. Официален представител на Durpeta, GlobalGrass и Florovit за България.",
);

export default function HomePage() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": origin + "/#organization",
    name: company.fullName,
    legalName: company.legalName,
    url: origin,
    logo: origin + "/agro-export-logo.png",
    email: company.email,
    telephone: "+359" + company.phone.slice(1).replaceAll(" ", ""),
    areaServed: "BG",
    address: company.registeredAddress,
  };

  return (
    <>
      <JsonLd value={organization} />
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: company.name,
          alternateName: ["Agro Export Import", "Agro Export"],
          url: origin,
        }}
      />
      <HomeHero />
      <HomeCategoryGrid />
      <HomeValueProps />
      <HomeVideoTeaser />
      <HomeFinalCta />
    </>
  );
}
