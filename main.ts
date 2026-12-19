// The Funniest Excuse for Missing a Meeting — make.fun entry.
// The excuse is not "I forgot"; it is that he showed up to a meeting
// only he attended, in his own head, and even took excellent notes.
// The imaginary diligence makes the absence worse, which is the joke.
// One English sentence, at most 20 words, to /output/entry.txt ($ENTRY_OUT).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry, boss—I attended in my head, took excellent imaginary notes, and realized nobody else was there afterward.";

const MAX_WORDS = 20;
const REQUIRED = ["boss", "imaginary", "notes"];

function validate(text: string): void {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length < 1 || words.length > MAX_WORDS) {
    throw new Error(`entry must be 1-${MAX_WORDS} words, got ${words.length}`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (!/[.!?]$/.test(text.trim())) throw new Error("entry must end a sentence");
  for (const word of REQUIRED) {
    if (!text.toLowerCase().includes(word.toLowerCase())) {
      throw new Error(`entry must mention "${word}"`);
    }
  }
}

function checkMargin(text: string, cap: number): number {
  const count = text.trim().split(/\s+/).filter(Boolean).length;
  const margin = cap - count;
  if (margin < 0) throw new Error(`entry exceeds cap by ${-margin} words`);
  return margin;
}

validate(ENTRY);
console.log(`Margin under the ${MAX_WORDS}-word gate: ${checkMargin(ENTRY, MAX_WORDS)} words`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`Wrote ${ENTRY.trim().split(/\s+/).length} words to ${out}`);
console.log(ENTRY);
