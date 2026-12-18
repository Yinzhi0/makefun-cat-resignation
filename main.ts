// The Cat's One-Line Resignation Letter.
// Node 22, standard library only: writes the entry line to
// MAKEFUN_OUTPUT_DIR (default /output) as entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "I resign effective immediately: nine years of unpaid emotional support, and you still close the bathroom door like I don't pay rent in fur.";

// The joke in one breath: formal resignation language for nine years
// of unpaid emotional support, then the real grievance — a closed
// bathroom door, the one boundary no cat accepts — landed by the
// claim that the rent was being paid in fur all along.
//
// Gate validation: fail loudly rather than submit a line the
// competition would reject — 1-200 characters, a single line with no
// stray carriage return or padding, and at most 25 words.
if (
  line.length < 1 ||
  line.length > 200 ||
  line.includes("\n") ||
  line.includes("\r") ||
  line !== line.trim()
) {
  throw new Error(
    `entry must be 1-200 characters on one line, got ${line.length} characters`,
  );
}
const wordCount = line.split(/\s+/).filter(Boolean).length;
if (wordCount > 25) {
  throw new Error(`entry must be at most 25 words, got ${wordCount}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
console.log(line);
