// Run against a local Apache vhost whose document root is out/.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const base = new URL(process.argv[2] || "http://127.0.0.1:8080");
const routes = [
  ...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g),
].map((match) => new URL(match[1]).pathname);
let count = 0;
async function check(path, status, target) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, status, path);
  if (target) {
    assert.equal(
      new URL(response.headers.get("location"), base).href,
      new URL(target, base).href,
      path,
    );
    await response.body?.cancel();
  } else {
    const file =
      status === 404 ? "404" : path === "/" ? "index" : path.slice(1);
    assert.equal(
      await response.text(),
      readFileSync("out/" + file + ".html", "utf8"),
      path,
    );
  }
  count++;
}

for (const path of routes) {
  await check(path, 200);
  if (path !== "/") await check(path + "/", 301, path);
  await check((path === "/" ? "/index" : path) + ".html", 301, path);
}
for (const [, from, to] of readFileSync("out/.htaccess", "utf8").matchAll(
  /RewriteRule \^([a-z0-9-]+)\/\?\$ (\S+) \[R=308/g,
)) {
  for (const suffix of ["", "/"]) await check("/" + from + suffix, 308, to);
}
await check("/kontakti/?product=example", 301, "/kontakti?product=example");
await check("/missing-test-url", 404);
await check("/produkti/trevni-smesi/no-such-item", 404);
console.log(count, "Apache route checks passed");
