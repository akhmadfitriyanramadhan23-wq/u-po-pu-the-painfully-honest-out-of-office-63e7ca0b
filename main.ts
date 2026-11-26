// The Painfully Honest Out-of-Office
// Writes one out-of-office auto-reply (at most 200 characters) to /output/entry.txt.
// Honest first (specific date + concrete inbox count + no-order admission),
// polite throughout (named redirect + courteous close), turn of phrase last.
import { mkdirSync, writeFileSync } from "node:fs";

// Gate from the bounty: /output/entry.txt must be UTF-8, 1-200 characters,
// not only whitespace. Enforce it here so an over-long draft fails loudly.
const MAX_CHARS = 200;

const ENTRY =
  "I'm away until Monday, November 30. My inbox holds 412 unread emails I won't answer in order. For anything urgent, please write to Priya — she actually reads hers. Thank you for your patience.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
