import { mkdirSync, writeFileSync } from "node:fs";

const review = "Area for growth: says 'quick question' before a four-hour task.";

if (review.length < 1 || review.length > 140 || review.trim().length === 0) {
  throw new Error(`review must be 1-140 non-blank characters, got ${review.length}`);
}
if (review.includes("\n") || review.includes("\r")) {
  throw new Error("review must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
