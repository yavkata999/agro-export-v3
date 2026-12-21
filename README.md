# Agro Export Import • static catalogue

Edit the Bulgarian content locally and upload a single ZIP to cPanel. Node runs on your computer during the build. The host serves HTML, JavaScript, CSS, fonts and navigation data. Product images still come from Cloudinary and linked documents remain on Google Drive.

## Image delivery and navigation

Paste the original versioned Cloudinary image URL into the product data, for example `https://res.cloudinary.com/<cloud>/image/upload/v123/folder/product.png`. Leave transformations out of the saved URL. The static export uses `lib/cloudinary.ts` to generate browser image sizes, automatic format and quality. Links to PDF files and original sharing images stay unchanged. No Cloudinary API credentials or server are needed. New transformations count towards the Cloudinary plan. Verify that new photos load from a private window, including gallery zoom.

When changing the grid, keep `sizes` in the matching image component aligned with the displayed width. Product and category tiles and repeated navigation links fetch their routes on activation to avoid downloading entire catalogues during scrolling. Inter is self-hosted with Latin and Cyrillic ranges in `styles/inter.css`. Check font coverage if you add another language.

## Returning after a few months

1. Use Node 24 LTS and npm. Open a terminal in the folder containing `package.json`.
2. Run `npm ci` to install the versions recorded in `package-lock.json`. Keep the lockfile in Git. Review dependency updates separately from catalogue edits.
3. Check the public settings below, then run `npm run dev` for a working preview. Open [localhost](http://localhost:3000). Stop it with Ctrl+C before releasing.
4. Run `npm run release`. It runs lint, catalogue tests, the production build and exported HTML tests, then creates `release/agro-export-cpanel.zip`. Only upload the newly created archive after the command succeeds. A failed run can leave an older ZIP on disk.

## Editing map

| What | Where |
| --- | --- |
| Display and legal names, contact details, regions, hours, menu, domain and analytics | `content/site.ts` |
| Category names, descriptions, keywords and search titles | `content/categories.ts` |
| Products, packaging, images, prices and download links | `content/products/*.ts`, grouped by category |
| Durpeta segments, highlights and FAQs | `content/torfeni-substrati.ts` |
| Home statistics, directions and video teasers | `content/home.ts`, `content/directions.ts`, `content/videos.ts` |
| Brand groups and company history | `content/brands.ts`, `content/about.ts` |
| Page introductions and page-specific metadata | `app/<route>/page.tsx` and `components/home/` |
| Privacy notice | `app/politika-za-zashtita-na-lichnite-danni/page.tsx` |
| Canonicals, product titles, sharing images, offer logic | `lib/seo.ts` |
| Shared colours and spacing, individual layouts | `styles/globals.css`, `styles/pages/`, `styles/components/` |
| Old incoming URLs and server rules | `public/.htaccess` |

Review legal text and factual references in prose separately when changing the company name or address. The registered office and the warehouse have different addresses.

### Add a product

1. Copy a neighbouring object in the correct file under `content/products/`, including its comma. Keep the existing array and imports. The two Durpeta arrays feed different audience pages.
2. Give the copy a unique, permanent `id` such as `nov-substrat-50l`. Keep the existing category slug. The URL is `/produkti/<category>/<id>`. Renaming either field changes inbound links.
3. Fill in `name`, `brand`, `shortDescription` and at least one HTTPS image in `images`. The first image is used for cards and sharing. Test it in a private window. Use an accurate name for the H1 and image alt text.
4. Keep the short description unique and below 160 characters. Product titles use the name and, when there is room, the brand. Add a unique `seoTitle` below 60 characters if needed. Use `longDescription` for full copy, `**bold**` for emphasis and `\n- ` or `\n• ` for list items. Optional arrays include `features`, `applications` and `downloads`.
5. Enter the displayed unit price in `price`, for example `"3.84 евро с ДДС"`, and minimum quantities or tier terms in `priceNote`. Keep prices out of product descriptions. When the same amount appears in two pricing fields, reuse one constant like `lawnMin`. Leave price absent or use `"Цена: при запитване"` for a quotation. Check that the lowest price is actually available under the stated conditions. Product markup uses the displayed amount and preserves the price note. No availability or reviews are invented.
6. Run `npm test` and preview the category, new product, image gallery and inquiry link. The existing category arrays feed the sitemap automatically. New product files require an import and spread in `content/products.ts`. If adding a category, also update `CategorySlug` in `content/types.ts` and the category list.

## Email and consent

Copy `.env.example` to `.env.local` **before building**. Every `NEXT_PUBLIC_*` value is visible in the exported files. Never put a private key, SMTP password or EmailJS access token there.

- For direct delivery set `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`, `NEXT_PUBLIC_EMAILJS_SERVICE_ID` and `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`. Old server-only names are ignored. The static site never needs the private key. Keep any existing local settings when updating the source.
- **Before uploading**, set EmailJS **To Email** to the literal office address `agro_export@abv.bg`. Remove any `{{to_email}}` recipient variable. Use `{{reply_to}}` for Reply-To and `{{text_body}}` for the full body, or keep separate `from_name`, `from_email`, `company`, `phone`, `topic` and `message` fields. Product inquiries also include `product_id`, `product_name`, `product_url`, `product_brand` and `product_packaging`. Upload the generated `inquiry/` folder with the rest of the site.
- Restrict sending to your production origins in EmailJS. The hidden bot field and repeat-submit delay are browser checks that can be bypassed. Integrate and test a CAPTCHA on the site before requiring it in the dashboard.
- `npm run release` stops on missing public EmailJS settings. Upload only the newly generated ZIP after a successful run. Missing GTM produces a warning. To deliberately use visitor-sent drafts, set `NEXT_PUBLIC_CONTACT_MODE=mailto` and rebuild. Without a configured mail app, use the displayed phone or address.
- After publication send a general inquiry and one from a product page. Verify actual delivery, product link and reply address. The build checks settings locally and cannot verify delivery.
- Set `NEXT_PUBLIC_GTM_ID` for Tag Manager. ShinyStat uses the account in `content/site.ts`. Both wait for acceptance. In a private window, decline and reload, then repeat with acceptance. Check requests and tags inside your GTM container. Delete the `cookie_consent` cookie to reset the choice.

## Publish and roll back

1. Back up the current document root, including its hidden `.htaccess`. In File Manager enable **Show Hidden Files**. Check any host-managed PHP, SSL or verification rules before replacing a live configuration. If an old cPanel Node app owns this domain, detach its mapping when switching to static hosting.
2. Upload the ZIP to the domain's `public_html` and extract there. The archive root contains `index.html`, `.htaccess`, `_next/`, product pages, the custom 404, verification file, sitemap and robots. Keep Next’s `.txt` navigation files and asset directories. Preserve unrelated files and other domains. Remove the uploaded ZIP from public access.
3. Apache needs per-directory overrides for rewrite, options and directory settings. The rules turn off MultiViews, indexes and DirectorySlash. They check a matching HTML file before a same-named folder. Hashed assets use a one-year cache and HTML revalidates. HTTPS is left to the host. A LiteSpeed host can implement compression and caching differently.
4. Verify `/`, `/produkti`, `/produkti/`, `/trevni-smesi`, `/produkti/trevni-smesi/universal-grass`, `/kontakti?product=universal-grass` and a missing page. Check a hard reload and navigation via links. A missing page must return status 404. If deployment fails, restore the previous backup including its rules.
5. For a local Apache vhost pointing at `out/` with `AllowOverride All`, run `npm run test:apache -- http://localhost:8080` using the actual port. This compares responses against your local export, including redirects. Run `npm run test:export` after a build to audit HTML separately.

## After publishing

- Check [robots.txt](https://agro-export.com/robots.txt) and submit [sitemap.xml](https://agro-export.com/sitemap.xml) in [Search Console](https://search.google.com/search-console). Inspect a changed URL and check Google's selected canonical.
- Use the [Rich Results Test](https://search.google.com/test/rich-results) on the home page, a category, a priced product and a quotation-only product. Check EUR amounts, VAT and quantity conditions against what buyers see.
- Review [organization](https://developers.google.com/search/docs/appearance/structured-data/organization), [breadcrumb](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) and [product snippet](https://developers.google.com/search/docs/appearance/structured-data/product-snippet) guidance when editing markup.
- Verify contact details in Google Business Profile. Add original product or warehouse photos when available. Ask suppliers to link to the matching category from their distributor pages.
