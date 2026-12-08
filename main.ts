// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, specific, checkable prediction to /output/entry.txt.
// Gate (from the competition rules): the file must be UTF-8 text of
// 1 to 200 characters, not only white space, holding exactly one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

// The prediction: specific (a $100M+ drain, one DeFi protocol, one attack),
// falsifiable in 2027, and it ties crypto to AI directly — the attacker is
// an AI-written exploit, with no human author behind any line of it.
const ENTRY =
  "In 2027, an AI-written exploit will drain over $100 million from a single DeFi protocol in one attack, and no human will have written a line of it.";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `Entry failed the gate: ${text.length} characters, must be 1-${MAX_CHARS}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Entry failed the gate: text is only white space.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry failed the gate: text must be exactly one line.");
  }
  // The file is written as the line plus one trailing newline, so the
  // whole file content must still fit the 1-200 character gate.
  if (text.length + 1 > MAX_CHARS) {
    throw new Error(
      `Entry failed the gate: file content would be ${text.length + 1} characters with its trailing newline, over the ${MAX_CHARS} limit.`,
    );
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`Wrote ${ENTRY.length}-character entry to ${outPath}`);
}

main();
