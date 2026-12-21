// Grandpa's funniest one-liner. Revised for the final round.
// Grandma moved the snacks behind the vegetables.
// Grandpa treats the crisper drawer as a treasure vault.
// Decades of marriage have trained him for this exact raid.
// The punchline is pure, unbothered confidence.
// Final-round draft after a strong second-round climb.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your grandma hid my snacks in the vegetable drawer. Bold of her to assume I fear nothing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
