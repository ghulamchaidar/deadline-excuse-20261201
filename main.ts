// The Funniest Deadline Excuse — make.fun program/v1 entry.
// Writes the one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse escalates in three beats: the laptop dies, the backup dies
// with it, and the only rescue is on holiday till Thursday.
const ENTRY =
  "My laptop died, my backup was on the laptop, and the IT guy is on holiday till Thursday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
