import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "12:26 a.m.: I took one bite of Ben's burrito; by morning it'll be a crime scene with my teeth in it.";

if (line.length < 1 || line.length > 280) {
  throw new Error("entry must be 1-280 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
