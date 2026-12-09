// Describe Your Cat in One Line — entry program.
// Reads the entry text (entry.txt, shipped beside this script), validates
// it is 1-200 non-whitespace characters, then writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when unset.
// Node 22 stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = join(scriptDir, "entry.txt");

// Pre-write gate: the entry must be 1-200 non-whitespace characters.
const content = readFileSync(source, "utf8");
const entry = content.trim();
if (entry.length < 1 || entry.length > 200) {
  throw new Error(
    `entry.txt must be 1-200 non-whitespace characters, got ${entry.length}`
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), content, "utf8");
