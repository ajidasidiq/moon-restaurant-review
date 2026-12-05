// One-Sentence Moon Restaurant Review — make.fun bounty
// u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
//
// The entry is a single sentence: a restaurant review of the Moon,
// written in the voice of a diner who has just eaten there. It is
// built to the judge's brief, in the brief's own priority order:
//   1. one sentence, a review of the Moon, from someone who just ate there
//   2. commits fully to the Moon as a restaurant — a concrete bill detail
//      that only fits there (oxygen charged by the breath)
//   3. a real critic's voice — a dry complaint that doubles as a verdict
//   4. ONE fresh comic idea (the air you pay for out-flavours the food),
//      not a pile of space puns
//   5. one well-built sentence, the turn placed at the very end
//
// Candidate lines drafted and weighed against the brief:
//   a. oxygen bill (chosen) — 147 chars, one idea, punchline last
//   b. "Two stars: ..." — same idea, but the rating prefix reads like a
//      label, not a sentence; the complaint alone carries the verdict
//   c. Earth-as-best-dish — strong turn, but "the view is the best dish"
//      is the more familiar move; the oxygen bill is fresher
//   d. no-atmosphere dining room — one idea too, but longer and the
//      ending ("the view does all the work") lands softer than (a)'s
// Only (a) is kept. The entry text is original to this build.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "The bill itemised the oxygen at $90 a breath, which stung until I tasted the food and realised the air was the only course with any flavour at all.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The sealed gate: /output/entry.txt must be UTF-8 text of 1-240
// characters, not only white space. This gate enforces that plus the
// one-sentence shape, and then re-checks the file on disk, so a bad
// entry fails loudly here instead of being shipped and refused.
function validate(text: string, label: string): void {
  const fail = (why: string): never => {
    throw new Error(`invalid entry (${label}): ${why}`);
  };

  // 1. Length in characters (code points), the unit the gate counts.
  const chars = [...text];
  if (chars.length < 1 || chars.length > 240) {
    fail(`length ${chars.length} outside 1-240 characters`);
  }

  // 2. Not only white space, and no leading/trailing white space that
  // would make the file differ from the sentence.
  if (text.trim().length === 0) fail("only white space");
  if (text !== text.trim()) fail("leading or trailing white space");

  // 3. Valid UTF-8 with no control characters (a stray byte or control
  // character would fail the gate or read as garbage to the judge).
  if (!/^[\x09\x0A\x0D\x20-\u{10FFFF}]*$/u.test(text)) {
    fail("contains control characters");
  }
  if (Buffer.byteLength(text, "utf8") !== chars.length) {
    // Non-ASCII is allowed by the gate, but this entry is plain ASCII;
    // a mismatch here means the text changed unexpectedly.
    fail("unexpected non-ASCII content");
  }

  // 4. Exactly one sentence: a single terminal full stop at the end
  // and no other sentence-ending punctuation anywhere in the text.
  // (No abbreviations or decimals sit inside the sentence, so a
  // terminator count of one is a sound one-sentence check here.)
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    fail(
      `must be exactly one sentence, found ${terminators.length} sentence terminators`,
    );
  }

  // 5. One well-built sentence: no doubled spaces, no doubled
  // punctuation, and no empty clause left by a stray comma.
  if (/\s{2,}/.test(text)) fail("doubled white space");
  if (/[,.]{2,}/.test(text)) fail("doubled punctuation");
  if (/,\s*,/.test(text)) fail("empty clause");
}

validate(ENTRY, "in-memory");
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Re-read the file from disk and validate what was actually written:
// the graded artifact is the file, not the string in memory.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("written file differs from the validated entry text");
}
validate(written, "on-disk");
console.log(`wrote ${[...written].length} chars to ${OUT_PATH}`);
