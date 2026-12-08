import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const entry = "DAILY SOLANA RESEARCH FORMULA - 06:00 UTC. 1 SOURCES: CoinGecko price, Helius RPC (DEX volume, new pairs, whales), Birdeye trending, X/Discord sentiment, GPT-5-mini. 2 SCAN: SOL 24h price, top-20 DEX pairs, wallets >$50k net flow. 3 SCORE: 0.4 price + 0.3 volume + 0.2 sentiment + 0.1 whale flow; act at >=7/10 AND volume >=2x 7d median. 4 ALERTS: Telegram at >=7, PagerDuty at >=9 or whale inflow >$500k; dedupe token+signal 6h, mute Sundays <8. 5 OPS: Helius 10 req/s, cache 5m, retry 3x backoff; missing feed -> last-good + Slack #ops warning; 2nd failure pages on-call. Log to Postgres.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
