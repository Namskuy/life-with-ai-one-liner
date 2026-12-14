// One Line, Real Laughs: Life With AI Assistants — v2 (Make.fun program/v1).
// Writes exactly one original line (1-140 UTF-8 characters) to entry.txt in
// MAKEFUN_OUTPUT_DIR, falling back to /output in the grader sandbox. The
// output directory itself is never chmodded: the grader owns that mount.
// v2 replaces v1 (rank 2049/3560): the narrator is complicit this time — a
// year-long secret, a chain of confidences, and a demotion to driver.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I let my assistant answer Dad's texts for a year; he told it things he never told me. 'Bring your friend fishing Saturday.' I drive.";

// Gate guard: fail loudly rather than submit an out-of-spec entry.
const charCount = [...line].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${charCount}`);
}
if (line.includes("\n")) {
  throw new Error("entry line must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
