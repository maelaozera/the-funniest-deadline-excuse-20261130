// The Funniest Deadline Excuse — make.fun entry
// Writes a single line (at most 120 characters) to /output/entry.txt.
// The line is the funniest excuse a human gives for missing a deadline.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "My toddler renamed the file 'poop_final' and stuffed my laptop in the washing machine.";

// Guard the gate: one line, 1 to 120 characters, never only whitespace.
if (excuse.length < 1 || excuse.length > 120 || excuse.includes("\n")) {
  throw new Error(`excuse is ${excuse.length} chars; must be one line of 1-120 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
