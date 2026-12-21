// Grandpa's funniest one-liner.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your grandma says no pie before dinner, so I'm texting from the pantry. Bring milk — we're out of witnesses.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
