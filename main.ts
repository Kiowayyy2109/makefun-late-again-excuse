// Late Again: The One-Line Excuse-Off
// Writes one sentence — the funniest single excuse for arriving late —
// to /output/entry.txt. Zero dependencies, Node 22 stdlib only.
//
// The line: a twist on the stock "bus" excuse. The joke is not the bus being
// late — it is every passenger silently agreeing to be lost rather than
// speaking up. Laugh first, believable second, exactly as the judge brief
// weighs it.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "The bus driver took a wrong turn and nobody on board said anything for twenty minutes because we all assumed he knew where he was going.";

// Gate self-check: the competition gate accepts only UTF-8 text of 1 to 140
// characters, not only white space. Refuse to write anything that would fail
// it, instead of silently producing an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 140 || !EXCUSE.trim()) {
  throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1-140 gate`);
}
if (EXCUSE.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("excuse must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
