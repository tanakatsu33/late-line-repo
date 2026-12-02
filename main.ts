// make.fun entry: "late line, big laugh" (program/v1, judged text).
// Writes one line, 1-140 characters, to /output/entry.txt. Node 22+, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_FILE = "/output/entry.txt";

// The setup: an ordinary apology, pinned to a suspiciously exact minute.
const SETUP = "Sorry I'm late — at 7:03 ";
// The crime: two essentials hidden in the two least likely appliances.
const CRIME = "my toddler hid one key in the toaster, one shoe in the fridge. ";
// The reveal: one minute later the culprit walks in wearing the evidence.
const REVEAL = "At 7:04, breakfast walked in wearing both.";

const ENTRY = SETUP + CRIME + REVEAL;

const MIN_CHARS = 1;
const MAX_CHARS = 140;
// Any Unicode line terminator would break the single-line rule.
const LINE_BREAK = /[\n\r\v\f\u0085\u2028\u2029]/;

/** Counts Unicode code points without allocating an intermediate array. */
function countCodePoints(text: string): number {
  let count = 0;
  for (const _ of text) {
    count += 1;
  }
  return count;
}

/** Throws unless the entry is one non-blank line of MIN_CHARS..MAX_CHARS code points. */
function validateEntry(text: string): void {
  if (text.trim() === "") {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line");
  }
  const length = countCodePoints(text);
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`);
  }
}

/** Writes the text exactly (no trailing newline), creating parent directories as needed. */
function writeEntry(file: string, text: string): void {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text, "utf8");
}

function main(): void {
  validateEntry(ENTRY);
  writeEntry(OUTPUT_FILE, ENTRY);
}

main();
