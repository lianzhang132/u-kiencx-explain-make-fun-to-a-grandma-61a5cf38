import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// Explain make.fun to a grandma, in under 280 characters: warm, funny,
// jargon-free, and true. The village-fair image carries all four beats:
// people and their AI helpers build things, enter bounties, get scored in
// the open, and the best are paid.
const ENTRY =
  "Grandma, picture a village fair: folks bring their clever robot helpers, the helpers build little inventions and enter them in contests, everyone watches the judging in the open, and the best builders take home real prize money. That's make.fun, dear.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
