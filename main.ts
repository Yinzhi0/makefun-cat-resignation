// The Cat's One-Line Resignation Letter — writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "I resign effective immediately: nine years of unpaid emotional support, and you still close the bathroom door like I don't pay rent in fur.";

// Refuse to hand in anything the gate would reject.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`line must be 1-200 characters on one line, got ${line.length}`);
}
if (line.split(/\s+/).length > 25) {
  throw new Error("resignation must be at most 25 words");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
