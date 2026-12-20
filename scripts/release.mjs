import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { zipSync } from "fflate";

const files = {};
for (const name of readdirSync("out", {
  recursive: true,
  withFileTypes: true,
})) {
  if (!name.isFile()) continue;
  const path = name.parentPath.replaceAll("\\", "/") + "/" + name.name;
  files[path.slice("out/".length)] = readFileSync(path);
}
for (const file of [
  ".htaccess",
  "index.html",
  "404.html",
  "sitemap.xml",
  "robots.txt",
]) {
  if (!files[file]) throw new Error("Missing export file " + file);
}
mkdirSync("release", { recursive: true });
writeFileSync("release/agro-export-cpanel.zip", zipSync(files, { level: 6 }));
console.log(
  "Created release/agro-export-cpanel.zip with",
  Object.keys(files).length,
  "files",
);
