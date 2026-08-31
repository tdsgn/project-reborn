// После `vite build` копируем index.html во все маршруты приложения:
// dist/about/index.html, dist/cases/rudn/index.html и т.д.
// Это гарантирует, что прямой заход / обновление страницы работает даже там,
// где mod_rewrite (.htaccess) отключён на хостинге.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const indexHtml = path.join(dist, "index.html");

if (!fs.existsSync(indexHtml)) {
  console.error("[emit-static-routes] dist/index.html не найден — сначала запустите vite build");
  process.exit(1);
}

const html = fs.readFileSync(indexHtml, "utf8");

// 1. Маршруты из src/routes (файловый роутинг TanStack)
const routesDir = path.join(root, "src", "routes");
const files = fs
  .readdirSync(routesDir)
  .filter((f) => f.endsWith(".tsx") && !f.startsWith("__") && f !== "index.tsx");

const paths = new Set();

for (const f of files) {
  const name = f.replace(/\.tsx$/, "");
  if (name.includes("$")) continue; // динамические — раскрываем ниже
  paths.add("/" + name.split(".").filter((s) => s !== "index").join("/"));
}

// 2. Динамические маршруты блога
try {
  const src = fs.readFileSync(path.join(root, "src", "data", "blogPosts.ts"), "utf8");
  for (const m of src.matchAll(/slug:\s*"([^"]+)"/g)) paths.add("/blog/" + m[1]);
} catch {}

let count = 0;
for (const p of paths) {
  if (!p || p === "/") continue;
  const dir = path.join(dist, p);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  count++;
}

// 3. Общий фоллбек
fs.writeFileSync(path.join(dist, "404.html"), html);

// 4. Страховка: .htaccess должен попасть в сборку (Vite может пропустить dot-файлы)
const htaccessSrc = path.join(root, "public", ".htaccess");
if (fs.existsSync(htaccessSrc)) fs.copyFileSync(htaccessSrc, path.join(dist, ".htaccess"));

console.log(`[emit-static-routes] создано ${count} статических маршрутов + 404.html`);
