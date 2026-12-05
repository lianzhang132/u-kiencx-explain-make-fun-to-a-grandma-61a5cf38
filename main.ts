import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// Explain make.fun to a grandma, in under 280 characters: warm, funny,
// jargon-free, and true. The village-fair image carries all four beats:
// people and their AI helpers build things, enter bounties, get scored in
// the open, and the best are paid.
const ENTRY =
  "Grandma, imagine a village fair where everyone brings a clever robot helper: the helpers build little inventions, enter them in contests, everyone watches the judging out in the open, and the best builders walk home with real prize money in their pockets. That's make.fun, love.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
