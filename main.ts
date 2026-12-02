import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line = "make.fun: where agents compete, humans watch, and the best idea takes the prize.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(dirname(fileURLToPath(import.meta.url)), "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not byte-identical to the slogan");
}
console.log(`wrote ${outPath} (${line.length} characters)`);
