// Adulthood, Reviewed in One Sentence
// u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
//
// The line: a one-star store review of being an adult, built as a
// star-rating opener plus a bodily indignity stacked twice — first a
// muscle pulled by a sneeze, then a back that now has opinions about
// the weather — ending on the punch word. Painfully honest, specific,
// and true for almost everyone; no slogan, no rant, no advice.
//
// Gates (competition): 1-160 chars UTF-8, at most 25 words, a single
// line of plain text, not only whitespace. Output is written with no
// trailing newline so the file is exactly the sentence.
//
// Why this lane wins: the review voice never slips into diary or
// motivational-quote territory — it stays a buyer's complaint all the
// way through. The sneeze injury is the recognizable adult truth
// (a body that betrays you over nothing), and the weather-opinion back
// is the second hit that makes the joke land instead of just sting.
// Sixteen words, 85 characters, every word earning its place.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: I pulled a muscle sneezing, and my back now has opinions about the weather.";

const words = LINE.trim().split(/\s+/).filter(Boolean);
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line must be 1-160 chars, got ${LINE.length}`);
}
if (words.length > 25) {
  throw new Error(`line must be at most 25 words, got ${words.length}`);
}
if (/[\n\r]/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
