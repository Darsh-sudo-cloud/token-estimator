import type { TextStats } from "./types";

const CHARS_PER_TOKEN = 4;
const WORDS_PER_MINUTE = 200;

// Takes any text and returns its statistics
export function analyzeText(text: string): TextStats {
  const trimmed = text.trim();

  const characters = text.length;
  const words = trimmed === "" ? 0 : trimmed.split(/\s+/).length;
  const sentences =
    trimmed === "" ? 0 : trimmed.split(/[.!?]+/).filter((s) => s.trim() !== "").length;
  const lines = text === "" ? 0 : text.split("\n").length;
  const estimatedTokens = Math.ceil(characters / CHARS_PER_TOKEN);
  const readingMinutes = words === 0 ? 0 : Math.ceil(words / WORDS_PER_MINUTE);

  return { characters, words, sentences, lines, estimatedTokens, readingMinutes };
}