// Describe Your Cat in One Line — entry program.
// Copies the entry text (entry.txt, shipped beside this script) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when unset.
// Node 22 stdlib only.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = join(scriptDir, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.txt"));
