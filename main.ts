// Send X entry: copy POST.json (the live X post URL) into /output.
// The repo is mounted read-only; /output is the only writable path.
// POST.json sits next to this script; process.cwd() is the fallback.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [join(here, "POST.json"), join(process.cwd(), "POST.json")];
const src = candidates.find((p) => existsSync(p));
if (!src) {
  throw new Error("POST.json not found next to main.ts or in process.cwd()");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/POST.json", readFileSync(src));
console.log("copied POST.json from " + src + " to /output/POST.json");
