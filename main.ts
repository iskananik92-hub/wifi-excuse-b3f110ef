import { mkdirSync, writeFileSync } from "node:fs";

// The router's own excuse, in its own voice: a specific time, a concrete
// overload mechanism, a blinking red light, and a betrayal in the last words.
const entry =
  "I didn't drop you — at 8:42 p.m., 17 devices demanded 4K during your final boss, so I blinked red, panicked, and loyally chose the printer.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
