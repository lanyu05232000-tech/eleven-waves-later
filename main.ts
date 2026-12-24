// A hostage negotiation with a toddler: every attempted exit
// restarts the farewell ritual, and only breakfast ends it.
// Counting the waves makes the delay feel documented, not vague.
import { mkdirSync, writeFileSync } from "node:fs";

const limit = 160;
const excuse =
  "Sorry I'm 9 minutes late: the 3-year-old next door waved through the fence, restarted goodbye 11 times, and released me only when her toast popped.";

if (excuse.length > limit) {
  throw new Error(`excuse is ${excuse.length} chars, over ${limit}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log(`length ${excuse.length} of ${limit} allowed`);
