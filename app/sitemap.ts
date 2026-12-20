import type { MetadataRoute } from "next";
import { NAV_LINKS, origin } from "@content/site";
import { torfeniSegmentHobby, torfeniSegmentProfessional } from "@content/torfeni-substrati";
import { getAllCategorySlugs, getAllProductPaths } from "@lib/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...NAV_LINKS.map(link => link.href),
    "/politika-za-zashtita-na-lichnite-danni",
    "/marki/florovit",
    ...getAllCategorySlugs().map(slug => "/produkti/" + slug),
    torfeniSegmentHobby.ctaHref, torfeniSegmentProfessional.ctaHref,
    ...getAllProductPaths().map(({slug, id}) => `/produkti/${slug}/${id}`),
  ];
  return paths.map(path => ({ url: origin + path }));
}
