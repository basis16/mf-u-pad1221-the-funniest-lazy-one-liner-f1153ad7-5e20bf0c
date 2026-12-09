import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Lazy One-Liner — copies entry.txt to the output directory.
// Node stdlib only. Deterministic: same input bytes, same output bytes.
// The trailing newline in entry.txt is stripped so the output is exactly
// the one-liner itself (84 chars); a missing trailing newline is fine too.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const raw = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
const line = raw.replace(/\r?\n$/, "");
if (line.length === 0) {
  throw new Error("entry.txt is empty — expected the one-liner");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
