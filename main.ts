import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// ETH Tomorrow: Sharpest Price Call Wins $2 (Dec 9 round).
// Price picture at prep (Dec 9 ~03:25 CST): ETH ~$1,442 (Binance Dec 8
// 19:19 UTC $1,442.12), 24h range $1,406-$1,476, down ~13% over 7 days
// after bouncing off the weekend low $1,247 (Dec 7 high $1,518). The
// call: the FOMC rate decision lands Dec 10 and a dovish surprise
// squeezes shorts, carrying ETH back to $1,500. Wrong on a close
// below $1,400, under the $1,407 24h low.
// Two sentences: the call with its catalyst, then the single
// invalidation condition. No hedge, no second direction.
const line =
  "ETH reclaims $1,500 by tomorrow's close: the FOMC decision lands Dec 10 and a dovish surprise squeezes shorts after a 13% slide. Wrong on a close below $1,400.";

// The gate is 1-240 characters: refuse to write anything outside it,
// so a bad edit can never ship an invalid entry.
if (line.length < 1 || line.length > 240 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} chars, outside the 1-240 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, line, "utf8");

// Round-trip check: read the file back and refuse to finish if what
// landed on disk is not exactly the line, so a partial write or an
// encoding slip (multi-byte characters, truncated output) can never
// pass silently.
if (readFileSync(outPath, "utf8") !== line) {
  throw new Error("entry.txt does not match the line after write");
}

// The gate counts characters, so a trailing newline would silently add
// one. Refuse to finish if the file on disk ends with one.
if (readFileSync(outPath, "utf8").endsWith("\n")) {
  throw new Error("entry.txt ends with a trailing newline");
}
