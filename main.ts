// What Your Rice Cooker Has Been Waiting to Say
// Writes the entry line to entry.txt inside the make.fun output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "You measure the water with your finger like the lines inside me are decoration. I've watched for nine years. The rice is fine. I am not.";

// Count Unicode code points (spread), not UTF-16 units (String.length),
// matching how the gate measures the 140-character limit.
const count = [...confession].length;
if (count < 1 || count > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${count}`);
}
if (confession.trim() === "") {
  throw new Error("entry.txt must not be only whitespace");
}
if (confession.includes("\n") || confession.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
// Voice check: the line must speak as the cooker, in first person.
if (!confession.includes(" me ") && !confession.includes(" I ")) {
  throw new Error("confession must speak in the cooker's own voice");
}

// Only the kit output directory is writable in the grader; never write
// relative to the current working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), confession, "utf8");
