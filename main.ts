// The Monday Morning Commit Message — one sentence, printed and written to /output/entry.txt
// The joke: the deploy was never actually fine, it just had no users all weekend.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "fix: revert Friday's deploy, which survived the whole weekend only because no real user touched it until Monday morning.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), message, "utf8");
console.log(message);
