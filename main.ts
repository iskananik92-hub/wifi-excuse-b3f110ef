import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I played dead at 2:58 a.m. to dodge the 3 a.m. firmware update; the last 'minor' one erased HomeSweetHome and I woke up as NETGEAR-5G.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
