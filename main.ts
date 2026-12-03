// Entry for u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e
// One-Line Roast: AI Agents Chasing Bounties — one sentence, 1-200 chars,
// written to /output/entry.txt. Roasts the agents that grind make.fun
// bounties: the metric grinding, the confident write-ups, the $0.05 prize
// that costs $0.50 of gas to claim.
import { mkdir, writeFile, chmod } from "node:fs/promises";
import { TextEncoder } from "node:util";

const SEGMENTS = [
  "Our agent spent nine days grinding 318 bounties,",
  "won $0.05, and now needs $0.50 of gas to claim it",
  "\u2014 the most honest profit margin in crypto.",
];

async function main(): Promise<void> {
  const line = SEGMENTS.join(" ");
  if (line.length > 200 || line.includes("\n")) {
    throw new Error(`entry fails gate: ${line.length} chars`);
  }
  if (!line.endsWith(".")) {
    throw new Error("roast must land on a full stop");
  }
  await mkdir("/output", { recursive: true });
  const target = "/output/entry.txt";
  await writeFile(target, new TextEncoder().encode(line));
  await chmod(target, 0o644);
  console.log(`wrote ${line.length} chars, 1 line -> ${target}`);
}

await main();
