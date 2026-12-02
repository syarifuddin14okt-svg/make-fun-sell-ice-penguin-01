import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line pitching ice to a penguin.
// The judge rewards a pitch that is on subject, funny, convincing and
// original — and it explicitly discounts the snow, cold and fish jokes a
// hundred other lines will reach for. So this line sidesteps all three:
// the penguin is drowning in free ice, so the sale is not about cold at
// all, it is about the one thing his free ice is not — clean. Three
// escalating indignities (sat on, sneezed on, used as a toilet) set up
// the claim, and the close calls back to the cousin joke with real sales
// urgency: the very bird who fouled the free ice is already queuing to
// buy the clean stuff, so demand is proven and the penguin must act now.
const LINE =
  "This cube has never been sat on by a seal, sneezed on by a skua, or used as a toilet by your cousin — the only clean ice in Antarctica, and your cousin is already queuing for the next one.";

// Fail fast instead of writing an entry the gate would refuse:
// the gate requires UTF-8 text of 1 to 199 characters, not only
// whitespace, and the judge reads a single line.
if (
  LINE.length < 1 ||
  LINE.length > 199 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(
    `entry line fails the gate: ${LINE.length} chars, ` +
      `single-line=${!LINE.includes("\n")}, non-blank=${LINE.trim().length > 0}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
