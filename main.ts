// Monday Morning Commit — "Gerald's Inbox"
// A one-liner commit message for the Monday-morning deploy that
// routed every password-reset email to the wrong inbox.
// The fix is one line; the apology is the commit message itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "fix: this morning's 6:12 deploy sent every password-reset email to my inbox, and Gerald from Ohio has asked me three times to stop resetting his password";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
