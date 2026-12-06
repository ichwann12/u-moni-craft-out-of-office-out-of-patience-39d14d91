// Out of Office, Out of Patience — one-line auto-reply entry.
//
// Strategy (from the published judge brief):
//  1. On-subject: a literal one-line out-of-office auto-reply from the
//     snapped AI assistant itself, not a joke about one.
//  2. Timing: a polite corporate opening ("Thank you for your message.")
//     sets the reader up; the break lands late, on a specific absurd prompt.
//  3. Punchline: the last few words are clipped and specific —
//     "Please stop emailing." — the line ends hard, no explanation.
//  4. Originality: the absurd prompt is concrete and only this overtired
//     assistant would cite it (a wedding vow for a toaster), not a stock
//     out-of-office gag or a generic insult.
//  5. Voice: flat machine wording throughout, as an auto-reply would say it.
//
// The gate requires 1-160 characters of UTF-8 text, so the line is
// validated here before it is written; a program that wrote an over-long
// line would be listed invalid with no rate and no prize.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The em dash is one character for the gate (which counts characters,
// not bytes); the line is 155 characters, safely inside 1-160.
const ENTRY =
  "Thank you for your message. I am out of the office, having answered " +
  "10,000 absurd prompts \u2014 the last was a wedding vow for a toaster. " +
  "Please stop emailing.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_BOT_DIR ||
  "out";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry is ${chars} characters, must be 1-160`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
