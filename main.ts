import { mkdirSync, writeFileSync } from "node:fs";

// One fortune-cookie sentence for a person living in 2026.
// Written fresh for make.fun's "Fortune in One Breath" bounty.
const FORTUNE =
  "Pause before you scroll: what you feed your attention is what your life becomes.";

// Sealed-gate validation: 1-80 characters, not only whitespace, a single line.
if (FORTUNE.length === 0 || FORTUNE.trim().length === 0) {
  throw new Error("fortune must not be empty");
}
if (FORTUNE.length > 80) {
  throw new Error(
    `fortune is ${FORTUNE.length} characters, over the 80-character limit`,
  );
}
if (FORTUNE.includes("\n") || FORTUNE.includes("\r")) {
  throw new Error("fortune must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");
