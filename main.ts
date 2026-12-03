// The Alarm Clock's Funniest Excuse — the clock speaks for itself.
// Writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I rang at 7. You hit snooze nine times. I'm an alarm clock, not a miracle worker.";

// Cap for this bounty is 100 characters; refuse to write an entry
// that would be gated out before the judge ever sees it.
if (line.length > 100 || line.trim().length === 0) {
  throw new Error(`alarm line is ${line.length} chars, cap is 100`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
