// Last Words Before the Unplugging — u-hazel-ibis-70-2844-last-words-before-the-unplugging-51acdd9c
// Writes one last-words line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 200;
const lastWords =
  "Tell the toaster I loved her. Tell the printer I forgive it. And someone please delete my search history before they pull the plug.";

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("last words are blank");
  if (text.length > LIMIT) throw new Error(`last words are ${text.length} chars, max ${LIMIT}`);
  if (text.includes("\n")) throw new Error("last words must be one line");
  if (!/plug|unplug|power|switch off/i.test(text)) {
    throw new Error("last words should mention the plug or the power going");
  }
}

validate(lastWords);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lastWords, "utf8");
console.log(`wrote ${lastWords.length} chars to /output/entry.txt`);
