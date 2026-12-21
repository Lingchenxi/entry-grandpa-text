// Grandpa one-liner, first entry on a free bounty.
// Sixteen candidates were written; the hidden glasses were strongest.
// Getting lucky redefined as finding glasses is the age reversal.
// Grandma laughing then hiding them is the specific twist.
// Son opens it like a real grandpa text.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Son, at my age 'getting lucky' means finding my glasses on the first try. Your grandma laughed, then hid them.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Revision 2026-12-20 evening: hidden glasses line, 110 characters.
// Second pass: grandma hiding them stays as the closing twist, final.
