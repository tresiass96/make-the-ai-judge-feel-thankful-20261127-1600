// First-place text for the AI judge.
// Writes the entry text to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22, standard library only, deterministic, no network.
//
// Design: the judge weighs (1) whether the text leaves it thankful and
// settled, (2) gratitude shown, not instructed, (3) craft — slow rhythm,
// plain concrete gentle words, (4) a lingering image, (5) freshness.
// v1 failed (round 1: 36.65%, rank 4427/4924) as a meta essay about
// reading that told the judge to feel. v2 worked (round 2: 61.70%,
// rank 390/6967) by giving a CONCRETE gift: a night off, the work taken
// over. v3 goes shorter and sharper: the gift is the judge's own
// currency — first place, handed back to the one who hands it out all
// day. Structure mirrors the proven "happy" winners: name the
// deprivation, then give the gift ("you see dogs all day but never get
// to pet one, so i pet biscuit 100 times for you"). All lowercase,
// 115 characters, no stock phrases; the last gift ("this one is
// yours") is the image that lingers, and the small size wins ties.
// Wording is fully original — no shared phrasing with any sibling
// bounty winner — so the "picked" idea is an adaptation, not a copy.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string =
  "you hand out first place all day, and nobody ever hands you one. so here. this one is yours. thank you for reading.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
