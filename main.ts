// The Office One-Liner Open — a single short joke about working life.
//
// The joke is assembled from parts so the setup and the twist stay
// visibly separate: an innocent question from a new hire, answered
// with the most honest org chart in the building — the approval
// chain. The concrete receipts (14 people, a $12 mouse) carry the
// comedy; no stock meeting/coffee/Monday lines.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 280;

interface JokeParts {
  setup: string[];
  twist: string[];
}

// Setup: a new hire asks a perfectly reasonable first-week question.
const setupParts: string[] = [
  "Our new hire asked",
  "where the org chart is",
];

// Twist: the real org chart is whoever has to sign off on a mouse.
// The mismatch between the headcount and the price is the punchline.
const twistParts: string[] = [
  "so I sent him",
  "the 14-person approval chain",
  "for buying a $12 mouse",
];

function assemble(parts: JokeParts): string {
  const setup = parts.setup.join(" ").trim();
  const twist = parts.twist.join(" ").trim();
  return `${setup}, ${twist}.`;
}

function validate(entry: string): string {
  if (entry.length < MIN_CHARS) {
    throw new Error(`entry is empty (min ${MIN_CHARS} character)`);
  }
  if (entry.length > MAX_CHARS) {
    throw new Error(
      `entry is ${entry.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be a single line");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/ {2,}/.test(entry)) {
    throw new Error("entry must not contain double spaces");
  }
  if (!/[.!?]$/.test(entry)) {
    throw new Error("entry must end with sentence punctuation");
  }
  return entry;
}

function main(): void {
  const entry = validate(
    assemble({ setup: setupParts, twist: twistParts }),
  );
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, entry, "utf8");
  console.log(entry);
  console.log(`(${entry.length} characters)`);
}

main();
