// Only these context sizes are allowed, so a typo fails at compile time
export type ContextWindow = 4000 | 8000 | 32000 | 128000;

export interface TextStats {
  characters: number;
  words: number;
  sentences: number;
  lines: number;
  estimatedTokens: number;
  readingMinutes: number;
}