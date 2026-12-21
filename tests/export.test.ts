import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { parse } from "node-html-parser";
import { origin } from "../content/site";
import { products } from "../content/products";

const read = (file: string) => readFileSync("out/" + file, "utf8");
const urls = readdirSync("out", { recursive: true, encoding: "utf8" })
  .map((f) => f.replaceAll("\\", "/"))
  .filter(
    (f) =>
      f.endsWith(".html") &&
      !/^(?:404|_not-found|google[a-z0-9]+)\.html$/.test(f),
  )
  .map((f) => (f === "index.html" ? "/" : "/" + f.slice(0, -5)));

test("public HTML, robots and sitemap describe the same site", () => {
  const locs = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => m[1],
  );
  assert.deepEqual(locs.sort(), urls.map((path) => origin + path).sort());
  assert.ok(read("robots.txt").includes("Sitemap: " + origin + "/sitemap.xml"));
  assert.ok(read(".htaccess").includes("DirectorySlash Off"));
  assert.ok(parse(read("404.html")).querySelector('meta[content="noindex"]'));
  for (const p of products)
    assert.ok(urls.includes(`/produkti/${p.category}/${p.id}`), p.id);
});

test("published HTML has unique metadata, valid headings, internal links and visible offers", () => {
  const titles = new Set<string>(),
    descriptions = new Set<string>();
  const links = new Map<string, string[]>();
  for (const path of urls) {
    const html = read(path === "/" ? "index.html" : path.slice(1) + ".html");
    const page = parse(html);
    const meta = (key: string) =>
      page.querySelector(key)?.getAttribute("content") || "";
    const title = page.querySelector("title")?.text.trim() || "";
    const desc = meta('meta[name="description"]');
    assert.ok(
      title && title.length < 60 && !titles.has(title),
      path + " " + title,
    );
    assert.ok(
      desc && desc.length < 160 && !descriptions.has(desc),
      path + " " + desc,
    );
    titles.add(title);
    descriptions.add(desc);
    const canonical = page
      .querySelector('link[rel="canonical"]')
      ?.getAttribute("href");
    assert.equal(new URL(canonical || "").href, origin + path, path);
    for (const key of ["url", "type", "title", "description", "image"])
      assert.ok(meta(`meta[property="og:${key}"]`), path + " " + key);
    assert.equal(meta('meta[property="og:url"]'), canonical, path);
    const image = new URL(meta('meta[property="og:image"]'));
    if (image.origin === origin)
      assert.ok(existsSync("out" + image.pathname), path);
    assert.equal(page.querySelectorAll("h1").length, 1, path);
    let level = 0;
    for (const h of page.querySelectorAll("h1,h2,h3,h4,h5,h6")) {
      const next = Number(h.tagName[1]);
      assert.ok(next <= level + 1, path + " " + h.text);
      level = next;
    }
    for (const img of page.querySelectorAll("img")) {
      const src = img.getAttribute("src") || "";
      assert.ok(!src.startsWith("/_next/image"), path);
      if (src.startsWith("https://res.cloudinary.com/")) {
        const candidates = img.getAttribute("srcset")?.split(", ") ?? [];
        assert.ok(candidates.length >= 2, path + " needs responsive images");
        for (const candidate of [src, ...candidates]) {
          assert.match(
            candidate,
            /\/upload\/f_auto,q_auto,c_limit,w_\d+\/v\d+\//,
            path,
          );
        }
      }
      const alt = img.getAttribute("alt");
      if (alt === "") {
        const owner = img.closest("a,button");
        assert.ok(
          owner &&
            (owner.text.trim() || owner.getAttribute("aria-label")?.trim()),
          path,
        );
      } else assert.ok(alt?.trim(), path);
    }
    for (const heading of page.querySelectorAll("a h2")) {
      const card = heading.closest("a")!;
      if (!card.querySelector("img")) continue;
      assert.equal(card.hasAttribute("aria-label"), false, path);
      assert.equal(card.querySelector("img")!.getAttribute("alt"), "", path);
    }
    assert.equal(
      page.querySelectorAll(
        "[data-card] h1, [data-card] a[href^='/kontakti?product=']",
      ).length,
      0,
      path,
    );
    const schema = page
      .querySelectorAll('script[type="application/ld+json"]')
      .map((s) => JSON.parse(s.rawText));
    if (path === "/")
      assert.ok(schema.some((v) => v["@type"] === "Organization"));
    else {
      const items = schema.find(
        (v) => v["@type"] === "BreadcrumbList",
      )?.itemListElement;
      const visible = page.querySelectorAll("nav.breadcrumbs li");
      assert.ok(items?.length >= 2 && visible.length === items.length, path);
      for (const [i, crumb] of visible.entries()) {
        assert.equal(crumb.text.trim(), items[i].name, path);
        assert.equal(items[i].position, i + 1, path);
        assert.equal(
          items[i].item,
          origin + (crumb.querySelector("a")?.getAttribute("href") || path),
          path,
        );
      }
    }
    const price = page
      .querySelector('[class*="priceValue"]')
      ?.text.match(/\d+(?:[.,]\d+)?/)?.[0];
    const product = schema.find((v) => v["@type"] === "Product");
    assert.equal(Boolean(product), Boolean(price), path);
    if (price) {
      assert.equal(product.offers.price, price.replace(",", "."), path);
      assert.equal(product.offers.priceCurrency, "EUR", path);
    }
    for (const card of page.querySelectorAll("[data-card]")) {
      assert.equal(
        card.querySelectorAll("a[data-primary][href]").length,
        1,
        path,
      );
    }
    assert.equal(
      page.querySelectorAll("a a,a button,button a").length,
      0,
      path,
    );
    const current = products.find(
      (p) => path === `/produkti/${p.category}/${p.id}`,
    );
    if (current) {
      assert.ok(
        page.querySelector('button[aria-haspopup="dialog"][aria-label] img'),
        path,
      );
      assert.ok(
        page.querySelector("dialog[aria-label] button[aria-label]"),
        path,
      );
      const parent = `/produkti/${current.category}`;
      const others = products.filter(
        (p) => p.category === current.category && p.id !== current.id,
      );
      const section = page.querySelector('[aria-labelledby="related-title"]');
      const cards = section?.querySelectorAll("li a") ?? [];
      assert.equal(cards.length, Math.min(3, others.length), path);
      if (others.length)
        assert.ok(section?.querySelector(`a[href="${parent}"]`), path);
      const destinations = new Set<string>();
      for (const card of cards) {
        const href = card.getAttribute("href")!;
        assert.ok(
          others.some((p) => href === `${parent}/${p.id}`),
          path,
        );
        assert.ok(card.querySelector("img[alt]"), path);
        destinations.add(href);
      }
      assert.equal(destinations.size, cards.length, path);
    }
    const targets = page
      .querySelectorAll('a[href^="/"]')
      .map((a) => new URL(a.getAttribute("href")!, origin).pathname);
    for (const link of targets)
      assert.ok(urls.includes(link), path + " → " + link);
    links.set(path, targets);
    page.querySelectorAll("script,style").forEach((s) => s.remove());
    assert.doesNotMatch(page.text, /\*\*|^\s*[-•] /m, path);
  }
  const seen = new Set(["/"]);
  for (const path of seen)
    for (const target of links.get(path) ?? []) seen.add(target);
  assert.deepEqual(
    urls.filter((u) => !seen.has(u)),
    [],
    "Unreachable pages",
  );
});

test("every product has a matching minimal static inquiry record", () => {
  for (const p of products) {
    assert.match(p.id, /^[a-z0-9]+(?:[.-][a-z0-9]+)*$/);
    assert.deepEqual(JSON.parse(read(`inquiry/${p.id}.json`)), {
      id: p.id,
      name: p.name,
      brand: p.brand,
      ...(p.packaging !== undefined && { packaging: p.packaging }),
      image: p.images[0],
      path: `/produkti/${p.category}/${p.id}`,
    });
  }
});
