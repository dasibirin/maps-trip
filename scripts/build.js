// העתקת האתר הסטטי לתיקיית dist/ (מוכן לפרסום ב-GitHub Pages / Netlify / Vercel)
import { readFileSync, writeFileSync, rmSync, mkdirSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");

if (existsSync(dist)) rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

// העתקה באמצעות קריאה/כתיבה (עמיד על כוננים ברשת)
function copyFile(rel) {
  const src = resolve(root, rel);
  const dest = resolve(dist, rel);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, readFileSync(src));
}

const files = [
  "index.html",
  "styles.css",
  "app.js",
  "vendor/leaflet/leaflet.js",
  "vendor/leaflet/leaflet.css",
  "vendor/leaflet/images/marker-icon.png",
  "vendor/leaflet/images/marker-icon-2x.png",
  "vendor/leaflet/images/marker-shadow.png",
  "vendor/leaflet/images/layers.png",
  "vendor/leaflet/images/layers-2x.png",
];

for (const file of files) {
  if (!existsSync(resolve(root, file))) {
    console.error(`חסר קובץ: ${file}`);
    process.exit(1);
  }
  copyFile(file);
}

console.log("נבנה בהצלחה: dist/");
