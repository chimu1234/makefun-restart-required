// Restart Required to Update: The Honest One-Line Popup
//
// Most restart popups lie by omission: "Restart required" sounds like
// physics, as if the moment chose itself. This popup confesses. It
// had the whole lunch break — a harmless, empty window when nobody
// would have lost anything — and declined it. The verb is the joke
// and the crime: it *waited*. Waiting implies watching, and watching
// implies it picked the worst second on purpose.
//
// Then it itemises the hostages, because a generic interruption is
// forgettable and a specific one is a memory. The boss call means
// witnesses and consequences. Unsaved FINAL_v9 means the file whose
// name already admits eight previous final versions, none of them
// saved. Forty tabs means a whole working brain held open in a
// browser, arranged exactly as its owner needs it and nowhere else.
// Three hostages, three different kinds of loss: social, creative,
// cognitive. The list stacks rather than competes because each item
// raises a different stake in the same breath.
//
// The payoff is deliberately trivial: all of that destruction, to
// move one Settings button. Not fix a breach, not save the machine —
// relocate a button nobody asked to have moved. That disproportion
// is the painful realism: real updates really do trade your whole
// session for a cosmetic shuffle, and the popup saying so out loud
// is what makes it honest rather than merely annoying.
//
// The verdict is three words: "Snooze is decorative." Every user has
// clicked "Remind me later" and been restarted anyway; the button
// exists to make the coercion feel like a choice. Naming it set
// dressing closes the confession — the popup admits the timing was
// chosen, the prize was nothing, and the escape hatch was painted
// on. Short final sentence, no appeal, nothing left to negotiate.
//
// Drafted from ten candidates (see candidates.md) with the Lu Xun,
// Zhang Xuefeng, Feynman and Trump perspective skills plus
// meme_lookup (NO_HIT on every key phrase, so no borrowed meme).
// Revision history: V1 (175 chars) explained instead of confessing
// and had no trivial-payoff reversal. V2 (157) added the Settings
// button but muddled the malice with "I skipped lunch" and closed
// wordily. V3 (163 chars / 165 bytes) found the confession — "I had
// your whole lunch break, but waited" — but an em dash cost three
// bytes and stalled the list. Final (162 / 162, ASCII): comma
// restored, every clause earning its place, verdict last.
//
// This program does exactly one job: put that sentence, byte for
// byte, at $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Restart required: I had your whole lunch break, but waited for the boss call, unsaved FINAL_v9 and 40 tabs, all to move one Settings button. Snooze is decorative.";

// Gate from the official kit: UTF-8 text, 1 to 199 characters, one line.
const SHORTEST = 1;
const LONGEST = 199;

// Tidy before judging: fold CRLF/CR to LF and squeeze whitespace runs.
// The constant is already tidy, so normalization must be a no-op — if a
// later edit smuggles in a stray newline or double space, refuse to
// silently "fix" it and fail loudly instead, keeping checked == written.
const tidied = ENTRY.replace(/\r\n?/g, "\n").replace(/\s+/g, " ").trim();
if (tidied !== ENTRY) {
  throw new Error("entry constant is not in tidied form; edit it, do not patch it at runtime");
}

// Count code points by spreading the string, not UTF-16 units or bytes.
const charCount = [...tidied].length;
if (charCount < SHORTEST || charCount > LONGEST) {
  throw new Error(`entry is ${charCount} characters, gate allows ${SHORTEST}-${LONGEST}`);
}
if (tidied.trim().length === 0 || /[\r\n]/.test(tidied)) {
  throw new Error("entry must be a single non-blank line");
}

// Pin the exact polished size. 162 chars / 162 bytes: pure ASCII, so
// the two counts coincide — checked separately anyway, because the
// gate counts characters and an exact-size tie break favours fewer
// bytes. Any future edit must be deliberate, not accidental drift.
const EXPECTED_CHARS = 162;
const EXPECTED_BYTES = 162;
if (charCount !== EXPECTED_CHARS || Buffer.byteLength(tidied, "utf8") !== EXPECTED_BYTES) {
  throw new Error(
    `entry is ${charCount} chars / ${Buffer.byteLength(tidied, "utf8")} bytes, expected ${EXPECTED_CHARS} / ${EXPECTED_BYTES}`,
  );
}

// Write only to the output directory, never into the repository, so
// the program runs unchanged from a read-only mount.
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetPath = join(targetDir, "entry.txt");
writeFileSync(targetPath, tidied, "utf8");

// Verify after write: read back and compare raw bytes exactly. The
// decoded text must match, the byte length must match, and there
// must be no trailing newline — the entry is one line, not a file
// that happens to contain one.
const onDisk = readFileSync(targetPath);
const expected = Buffer.from(tidied, "utf8");
if (!onDisk.equals(expected)) {
  throw new Error("read-back mismatch: entry.txt is not the entry byte for byte");
}
if (onDisk.length > 0 && onDisk[onDisk.length - 1] === 0x0a) {
  throw new Error("entry.txt must not end with a newline");
}

console.log(`entry.txt written: ${charCount} chars, ${expected.length} bytes -> ${targetPath}`);
