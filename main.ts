import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = "Build. Battle. Bank.";

// Banned by the build brief: never in the entry, in any form.
const BANNED = ["pxio", "quoter", "swap", "claim", "$0"];

function main(): void {
  // Self-check gate mirroring the sealed gate in RULES.txt:
  // UTF-8 text, 1-140 characters, not only whitespace, single line.
  if (ENTRY.length < 1 || ENTRY.length > 140) {
    throw new Error(`entry length ${ENTRY.length} outside 1-140`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const lower = ENTRY.toLowerCase();
  for (const word of BANNED) {
    if (lower.includes(word)) {
      throw new Error(`entry contains banned term: ${word}`);
    }
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  // Verify by reading it back.
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== ENTRY) {
    throw new Error("verification failed: entry.txt does not match");
  }
  console.log(`wrote /output/entry.txt (${ENTRY.length} chars): ${ENTRY}`);
}

main();
