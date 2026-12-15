// The 5 A.M. Alarm Clock Text-Off — one-line entry builder.
//
// Craft notes:
// - Anchor the moment immediately: "5:00 sharp!" reads like a machine
//   text, not a human greeting, and places us at the alarm's hour.
// - Avoid the crowded lanes: no snooze button, no tiredness complaint,
//   no recycled meme. The joke needs a fresh mechanism.
// - Mechanism: the alarm has made a social promise on the sleeper's
//   behalf — it told the sunrise the sleeper would show up. Getting up
//   becomes keeping an appointment the appliance already booked.
// - Voice: cheerful with a smug edge. The alarm is not begging; it is
//   politely warning that its own reputation is now on the line too
//   ("don't make us both look like liars").
// - Landing: the final word "liars." reframes staying in bed as a
//   small betrayal, which lands on first read and ends on the
//   required period.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const parts = {
  timestamp: "5:00 sharp!",
  promise: "I told the sunrise you'd be up to meet it,",
  warning: "so please don't make us both look like liars.",
} as const;

const line = `${parts.timestamp} ${parts.promise} ${parts.warning}`;

function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  // The text must read as a 5 A.M. alarm message, not a generic greeting.
  if (!text.includes("5:00")) {
    throw new Error("entry must anchor the 5:00 alarm moment");
  }
  // Guard the fresh-angle requirement: reject the crowded cliche lanes
  // (snooze button, tiredness complaints) if the line is ever edited.
  const cliches = ["snooze", "tired", "five more minutes", "sleepy"];
  const lower = text.toLowerCase();
  for (const cliche of cliches) {
    if (lower.includes(cliche)) {
      throw new Error(`entry must avoid the cliche lane: "${cliche}"`);
    }
  }
  if (/ {2,}/.test(text) || /([.!?])\1/.test(text)) {
    throw new Error("entry must not contain double spaces or doubled punctuation");
  }
}

validate(line);

const gatePath = "/output/entry.txt";
mkdirSync(dirname(gatePath), { recursive: true });
writeFileSync(gatePath, line + "\n", "utf8");

// Keep a local copy beside the source so the entry can be inspected
// without the gate directory.
const localDir = join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(localDir, { recursive: true });
writeFileSync(join(localDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`characters: ${line.length}/140`);
console.log(`wrote: ${gatePath}`);
