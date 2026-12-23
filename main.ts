// First entry for the resolution already broken contest.
// Sixteen candidates were written and compared before choosing.
// The strongest line uses one exact time as its whole trick.
// Midnight snacks are the resolution everyone recognizes here.
// Moving dinner two minutes earlier is the quiet cheat.
// Calling it discipline lands the self deception at the end.
// Short and visual beats explaining the joke at length.
// Revision pass one: exact time confirmed as the hook, kept.
// Revision pass two: final line locked for round one, ready.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "I swore off midnight snacks, so I moved dinner to 11:58 and called it discipline.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
