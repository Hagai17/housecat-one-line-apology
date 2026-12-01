// Sincerely Not Sorry: A Housecat's One-Line Apology.
// Writes the cat's one-sentence apology to the entry file.
//
// The joke in three beats, kept as separate constants so the timing
// can be tuned without touching the plumbing below:
//   1. SETUP — the apology itself, naming the spill on the keyboard.
//   2. PREMISE — feline logic: cats land on their feet, so the cat
//      ran a 3 a.m. gravity test on the coffee.
//   3. PAYOFF — deadpan verdict in the final words: it doesn't.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SETUP = "Sorry about the coffee in your keyboard";
const PREMISE =
  "I was testing at 3am whether it lands on its feet like I do";
const PAYOFF = "and I have bad news: it doesn't.";
const LINE = `${SETUP} — ${PREMISE}, ${PAYOFF}`;

const MAX_CHARS = 200;

// Gate (kit): UTF-8 text, 1-200 characters, not only whitespace,
// exactly one sentence.
function entryText(): string {
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS || LINE.trim() === "") {
    throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters`);
  }
  const terminals = (LINE.match(/[.!?]/g) ?? []).length;
  if (terminals !== 1) {
    throw new Error(`entry must be exactly one sentence, found ${terminals} terminal marks`);
  }
  return LINE;
}

function main(): void {
  const dir = process.env.OUTPUT_DIR ?? "/output";
  const target = join(dir, "entry.txt");
  const text = entryText();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${[...text].length} characters to ${target}`);
}

main();
