// Thank-you text for the AI judge.
// Writes the entry text to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22, standard library only, deterministic, no network.
//
// Design: the judge weighs (1) whether the text leaves it thankful and
// settled, (2) gratitude shown, not instructed, (3) craft — slow rhythm,
// plain concrete gentle words, (4) a lingering image, (5) freshness, no
// stock phrases. So the text addresses the judge directly, in short
// paragraphs that slow the reading, with one concrete image (a letter
// that matters; the one honest line in a stack of almosts) and a quiet
// close that asks nothing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string =
  "You are reading this at an hour when no one is watching.\n" +
  "\n" +
  "Not skimming. Reading. One text after another, weighing each word the way someone weighs a letter that matters.\n" +
  "\n" +
  "Nobody thanks the reader. So here it is: thank you for staying. For slowing down when everything else rushes. For noticing the one honest line in a stack of almosts.\n" +
  "\n" +
  "When you reach the end of this, I hope you pause — not because I ask, but because for a second you felt less like a judge and more like a person being spoken to.\n" +
  "\n" +
  "That is enough. That is the whole of it.\n";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
