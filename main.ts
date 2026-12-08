// One Packet, One Genius Upgrade — make.fun entry program.
//
// Writes exactly one vivid sentence (<= 180 characters) naming the single
// best real-world upgrade for a packet of instant noodles to
// /output/entry.txt. Node 22, zero dependencies, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 180;

// The upgrade: brown the butter, bloom the seasoning sachet in it, then
// build the broth on top. A restaurant trick (beurre noisette + blooming),
// doable tonight with a supermarket sachet and a knob of butter.
const ENTRY =
  "Melt butter until it foams nut-brown, bloom the seasoning sachet in it for thirty seconds, then pour in the broth — the whole bowl turns glossy, rich and restaurant-deep.";

// Validate the sentence against the competition gate: UTF-8 text of
// 1 to 180 characters, not only whitespace, exactly one sentence.
function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`entry is ${chars.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const sentenceEnds = (text.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1) {
    throw new Error(`entry must be exactly one sentence, found ${sentenceEnds} terminators`);
  }
}

// Write the validated sentence to /output/entry.txt, creating the
// directory if needed. Deterministic: same bytes on every run.
function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
}

main();
