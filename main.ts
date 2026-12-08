import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const entry = "Daily at 06:00 UTC, pull SOL price from CoinGecko, on-chain flow from Helius, DEX volume from Birdeye, and social signal from X and Discord, then let GPT-5-mini score it: 0.4 price + 0.3 volume + 0.2 sentiment + 0.1 whale flow. Act only at 7/10 or higher with volume at least 2x the 30-day median. Alert Telegram at 7+, PagerDuty at 9+ or on any whale move over $500k. Dedupe alerts for 6 hours and mute Sundays below 8. Cap calls at 10 req/s, cache 5 minutes, retry 3 times; if a feed dies, reuse the last good data and mark it stale, warn Slack #ops, and page on-call on the second failure.";

mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, "utf8");
chmodSync(outFile, 0o644);
