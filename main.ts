import { mkdirSync, writeFileSync } from "node:fs";

// The Honest Excuse — the excuse you give your boss for missing a deadline.
// Mechanism: reversal through responsible repair. The delay was caused by
// doing real work: fixing yesterday's own mistake ate today's deadline.
// The twist lands in the second clause ("never got started"), and the
// concrete detail ("the spreadsheet I broke yesterday") makes it specific
// and small enough to be true. It is an excuse a boss might actually
// accept, because the speaker owns the breakage and was fixing it — not
// traffic, not Wi-Fi, not a sick pet, not a meta-AI joke.
// Guard: one line, <=280 chars (kit gate), no setup, no second sentence.
// Fail loudly instead of submitting an invalid entry.
const line = "I spent the morning fixing the spreadsheet I broke yesterday, so the report due today never got started.";
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry must be 1-280 chars on one line, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
