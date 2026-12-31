// בדיקת תקינות בסיסית ל-CI: קיום קבצים, תחביר JS, וקישורים ב-index.html
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const required = [
  "index.html",
  "styles.css",
  "app.js",
  "vendor/leaflet/leaflet.js",
  "vendor/leaflet/leaflet.css",
];

let failed = false;

for (const file of required) {
  const full = resolve(root, file);
  if (!existsSync(full)) {
    console.error(`חסר קובץ: ${file}`);
    failed = true;
  }
}

// בדיקת תחביר JS
for (const js of ["app.js", "scripts/check.js", "scripts/build.js"]) {
  const full = resolve(root, js);
  if (!existsSync(full)) continue;
  try {
    execFileSync(process.execPath, ["--check", full], { stdio: "inherit" });
  } catch {
    console.error(`שגיאת תחביר: ${js}`);
    failed = true;
  }
}

// בדיקת קישורי src/href מקומיים ב-index.html
const html = readFileSync(resolve(root, "index.html"), "utf8");
const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
for (const ref of refs) {
  if (/^(https?:)?\/\//.test(ref) || ref.startsWith("#")) continue;
  if (!existsSync(resolve(root, ref))) {
    console.error(`קישור שבור ב-index.html: ${ref}`);
    failed = true;
  }
}

if (failed) {
  process.exit(1);
}
console.log("בדיקות עברו בהצלחה");
