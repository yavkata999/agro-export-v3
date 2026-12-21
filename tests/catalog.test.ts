import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../content/products";
import { categories } from "../content/categories";
import cloudinary from "../lib/cloudinary";
import { productSchema, productTitle } from "../lib/seo";

function validSlug(value: string) {
  // A legacy size is written as 5.5l in a Soparco URL.
  assert.match(value, /^[a-z0-9]+(?:[.-][a-z0-9]+)*$/);
}
function seo(title: string, description: string) {
  assert.ok(title.trim() && title.length < 60, title);
  assert.ok(description.trim() && description.length < 160, description);
}
const money =
  /(?:\d\s*(?:€|евро(?!\p{L})|лв\.?|EUR\b|BGN\b)|(?:€|EUR\b|BGN\b)\s*\d)/iu;

test("categories have unique slugs, text, search metadata and products", () => {
  assert.ok(categories.length);
  assert.equal(new Set(categories.map((c) => c.slug)).size, categories.length);
  for (const c of categories) {
    validSlug(c.slug);
    assert.ok(
      c.name.trim() && c.shortDescription.trim() && c.keywords.length,
      c.slug,
    );
    seo(c.seoTitle, c.seoDescription);
    assert.ok(
      products.some((p) => p.category === c.slug),
      c.slug,
    );
    assert.doesNotMatch(
      [c.name, c.shortDescription, c.longDescription, c.seoDescription].join(
        " ",
      ),
      money,
      c.slug,
    );
  }
});

test("products have stable IDs, valid categories, images and separate prices", () => {
  const ids = new Set<string>();
  const titles = new Set<string>();
  for (const p of products) {
    validSlug(p.id);
    assert.ok(!ids.has(p.id), p.id);
    ids.add(p.id);
    assert.ok(
      categories.some((c) => c.slug === p.category),
      p.id,
    );
    assert.ok(p.name.trim() && p.brand.trim() && p.images.length, p.id);
    for (const image of p.images)
      assert.match(image, /^(https:\/\/[^/]+\/|\/[^/])/, p.id);
    for (const field of [
      p.name,
      p.shortDescription,
      p.longDescription,
      p.packaging,
      ...(p.features ?? []),
      ...(p.applications ?? []),
    ]) {
      if (field) assert.doesNotMatch(field, money, p.id);
    }
    const title = productTitle(p);
    seo(title, p.shortDescription);
    assert.ok(!titles.has(title), title);
    titles.add(title);
    if (p.priceNote) assert.ok(p.price, p.id);
    if (p.price && p.price !== "Цена: при запитване") {
      assert.match(
        p.price,
        /^(от )?\d+(?:[.,]\d+)? (?:€|евро) (?:с|\+) ДДС$/iu,
        p.id,
      );
      const offer = productSchema(p)?.offers;
      assert.ok(
        offer && Number(offer.price) > 0 && offer.priceCurrency === "EUR",
        p.id,
      );
    } else assert.equal(productSchema(p), null, p.id);
  }
});

test("Cloudinary resizing preserves the asset path and leaves local files alone", () => {
  const base = "https://res.cloudinary.com/demo/image/upload/";
  const asset = "v123/folder/example.png";
  const resize = (src: string) => cloudinary({ src, width: 384 });
  const result = resize(base + asset);
  assert.equal(result, base + "f_auto,q_auto,c_limit,w_384/" + asset);
  assert.equal(resize(result), result);
  assert.equal(resize("/logo.png"), "/logo.png");
});
