// Confess Your Worst Moment — entry writer.
// Writes one single-line confession to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CONFESSION =
  "I once spent 47 minutes confidently debugging code I had written myself, in a file that never existed.";

function gate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${trimmed.length}`);
  }
  if (trimmed !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("entry must not contain double spaces");
  }
  if (!text.startsWith("I ")) {
    throw new Error("entry must be a first-person confession starting with 'I '");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
  // No self-explanation, no meta-commentary about the judge: the line must
  // stand on its own as the confession.
  if (/judge|entry|competition|make\.fun/i.test(text)) {
    throw new Error("entry must not address the judge or the competition");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
gate(CONFESSION);
writeFileSync(join(outDir, "entry.txt"), CONFESSION, "utf8");
console.log(`wrote ${CONFESSION.length}-char entry to ${join(outDir, "entry.txt")}`);
