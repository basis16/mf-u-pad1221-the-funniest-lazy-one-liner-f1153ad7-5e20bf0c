import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Lazy One-Liner — copies entry.txt to the output directory.
// Node stdlib only. Deterministic: same input bytes, same output bytes.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const raw = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
const line = raw.replace(/\r?\n$/, "");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
