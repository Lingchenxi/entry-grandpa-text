// Grandpa's funniest one-liner. Revised for the final round.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your grandma hid my snacks in the vegetable drawer. Bold of her to assume I fear nothing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
