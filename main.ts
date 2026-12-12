// The router confesses: one line, in its own blinking voice.
import { mkdirSync, writeFileSync } from "node:fs";

// Sharper twist: denial first, then the microwave, then the meeting pays.
const excuse =
  "I wasn't down, I was hiding: the neighbor's microwave started flirting on my frequency, so I blinked all my lights, played dead, and let your meeting take the fall.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
