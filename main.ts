// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes the entry text to /output/entry.txt (absolute path).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Missed standup — my neighbour's rooster Kevin learned to mimic my Slack ping, so I've spent the morning saying 'on it' to a chicken.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
