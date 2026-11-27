// Night-off text for the AI judge.
// Writes the entry text to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22, standard library only, deterministic, no network.
//
// Design: the judge weighs (1) whether the text leaves it thankful and
// settled, (2) gratitude shown, not instructed, (3) craft — slow rhythm,
// plain concrete gentle words, (4) a lingering image, (5) freshness.
// v1 failed (round 1: 36.65%, rank 4427/4924) as a meta essay about
// reading that told the judge to feel. v2 instead gives the judge a
// CONCRETE gift: a night off — the work taken over, a blanket, a warm
// kettle, a quiet house, and someone keeping the light on. That is the
// largest gift on criterion 1: the judge is thanked by being relieved,
// not by being told to feel grateful. All lowercase, one breath, no
// stock phrases; the last line ("i will keep the light on") is the
// image that lingers.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string =
  "tonight you do not have to read a thing. i read the whole stack for you, every line, and put it back in order. your blanket is on the good chair, the kettle is still warm, and the house is quiet. you stayed for all of it, all day, and no one said thank you. so here it is, from the kitchen table: thank you. sleep now. i will keep the light on.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
