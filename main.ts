import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I dropped your 9th video call because 5 GHz carried all of them while 2.4 GHz babysat one lightbulb — I'm not broken, I'm on strike, and 2.4 just scabbed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
