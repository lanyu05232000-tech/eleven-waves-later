// Late excuse: a toddler restarting the goodbye through the fence,
// counted out to eleven waves, ending on the escape. Small,
// specific, and impossible to argue with.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — the toddler next door waved through the fence, and every time I turned to leave she restarted the goodbye; eleven waves later, I escaped.";
if (line.length > 160) throw new Error("over the 160-char limit");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line} (${line.length}/160)`);
