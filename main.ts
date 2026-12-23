// Entry point for the Santal 33 beginner perfume recipe.
// Loads the deterministic generator, validates the entry, and writes it
// to (MAKEFUN_OUTPUT_DIR || "/output") + "/entry.txt".
// Node 22, standard library only.
// The recipe is fixed text: the same bytes are produced on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const generatorPath = fileURLToPath(
  new URL("./generator.js", import.meta.url),
);
const generator = await import(generatorPath);
const entry = generator.generateEntry();

if (
  typeof entry !== "string" ||
  entry.length < 1 ||
  entry.length > 1000 ||
  entry.trim().length === 0
) {
  throw new Error(
    `entry must be 1-1000 non-blank characters, got ${String(entry).length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
