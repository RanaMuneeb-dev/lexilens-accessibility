import type { MicroChunk } from '../types/lexilens';

export interface ReadabilityStats {
  words: number;
  sentences: number;
  avgWordsPerSentence: number;
  gradeLevel: number;
}

function countSyllables(word: string): number {
  const cleaned = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!cleaned) return 0;
  if (cleaned.length <= 3) return 1;
  const trimmed = cleaned.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  const matches = trimmed.match(/[aeiouy]{1,2}/g);
  return Math.max(1, matches ? matches.length : 1);
}

export function computeReadability(text: string): ReadabilityStats {
  const trimmed = text.trim();
  if (!trimmed) {
    return { words: 0, sentences: 0, avgWordsPerSentence: 0, gradeLevel: 0 };
  }

  const wordTokens = trimmed.split(/\s+/).filter(Boolean);
  const words = wordTokens.length;
  const sentenceMatches = trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const sentences = Math.max(1, sentenceMatches.length);
  const syllables = wordTokens.reduce((acc, w) => acc + countSyllables(w), 0);

  const avgWordsPerSentence = words / sentences;
  const syllablesPerWord = words > 0 ? syllables / words : 0;
  const rawGrade = 0.39 * avgWordsPerSentence + 11.8 * syllablesPerWord - 15.59;
  const gradeLevel = Math.max(1, Math.min(18, Math.round(rawGrade)));

  return {
    words,
    sentences,
    avgWordsPerSentence: Math.round(avgWordsPerSentence),
    gradeLevel,
  };
}

export function computeAdaptedReadability(chunks: MicroChunk[]): ReadabilityStats {
  const combined = chunks.map((c) => c.plainText).join(' ');
  return computeReadability(combined);
}
