import fs from "fs";

// ETH Tomorrow: direction, one catalyst, exact invalidation, at most 240 chars.
// Reference (CoinGecko, 2026-12-09 ~07:12 WIB): ETH $1,430.03, -1.0% in 24h,
// 24h range $1,409.11-$1,457.50, down 13.9% on the week from $1,661.87.
// Revision: target is the exact 24h low; invalidation is the exact 24h high.
const line =
  "ETH drops tomorrow to $1,409.11: sellers rejected the 24-hour high at $1,457.50 after a 13.9% weekly slide, and any move above $1,457.50 proves this call wrong.";

process.umask(0o022);
const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
fs.writeFileSync(outFile, line + "\n", "utf8");
fs.chmodSync(outFile, 0o644);
