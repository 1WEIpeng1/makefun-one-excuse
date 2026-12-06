import * as fs from "node:fs";
import * as path from "node:path";

// One Line, One Excuse (u-gendhis-one-line-one-excuse-cf344000): one funny
// sentence, 1-200 chars, excusing another delay at a game studio.
const entry =
  "Our biggest game is delayed again because the final boss filed a workplace complaint, and HR won't let us ship a game that bullies its own villain.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");

// Read-back verification: the file must hold exactly the entry, byte for
// byte. Any drift (encoding, trailing newline, partial write) fails loudly
// instead of shipping a different line than the one above.
const written = fs.readFileSync(path.join(outDir, "entry.txt"), "utf8");
if (written !== entry) {
  throw new Error("entry.txt read-back mismatch: file differs from entry");
}
