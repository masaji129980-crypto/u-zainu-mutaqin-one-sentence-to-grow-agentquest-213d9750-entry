import { mkdirSync, writeFileSync } from "node:fs";

// Revised: a visible 7-day ring gives check-ins a finish line, the
// 24-hour window makes the mint urgent, and the gift mint only unlocks
// when a friend checks in that day, so one streak seeds the next.
const sentence =
  "Add a 7-day check-in ring: completing it unlocks a 24-hour-only badge mint for you plus a free gift mint a friend can claim only by checking in that day, so every streak creates two mints and a new daily checker.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
