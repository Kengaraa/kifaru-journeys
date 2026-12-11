/**
 * Checks that every photo in src/data/images.json is reachable.
 * Run with: npm run check:images
 */
import { readFile } from "node:fs/promises";

const raw = await readFile(new URL("../src/data/images.json", import.meta.url), "utf8");
const images = JSON.parse(raw);
let failed = 0;

for (const [key, entry] of Object.entries(images)) {
  const url = `https://images.unsplash.com/${entry.id}?auto=format&fit=crop&w=400`;
  try {
    const res = await fetch(url, { method: "GET" });
    const type = res.headers.get("content-type") ?? "";
    if (res.ok && type.startsWith("image/")) {
      console.log(`ok      ${key}`);
    } else {
      failed += 1;
      console.log(`FAILED  ${key}  (HTTP ${res.status})  ${entry.id}`);
    }
  } catch (error) {
    failed += 1;
    console.log(`FAILED  ${key}  (${error.message})  ${entry.id}`);
  }
}

if (failed > 0) {
  console.log(`\n${failed} image(s) did not load. Replace their "id" in src/data/images.json.`);
  process.exitCode = 1;
} else {
  console.log("\nAll images loaded.");
}
