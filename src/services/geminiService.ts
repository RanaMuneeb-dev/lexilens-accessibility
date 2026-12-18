import { GoogleGenAI, Type } from '@google/genai';
import { SAMPLE_PRESETS } from '../data/samplePresets';
import type {
  AdaptedDocument,
  AttachedMedia,
  ComprehensionItem,
  MicroChunk,
  ToneAnalysis,
} from '../types/lexilens';

const STORAGE_KEY = 'lexilens_gemini_key';

const SYSTEM_INSTRUCTION =
  "You are LexiLens, an assistive cognitive accessibility engine for neurodivergent readers (Dyslexia, ADHD, Autism). Break dense text into 3 to 7 sequential micro-chunks. Each chunk's `plainText` must be 1 to 2 short, concrete, active-voice sentences. In `literalMeaning`, explicitly translate any idioms, sarcasm, implied expectations, or bureaucratic euphemisms into direct, literal language. Provide exactly 3 `tldrBullets`, 2 gentle, non-judgmental `comprehensionCheck` items, and a `toneAnalysis` object with `tone`, `urgency`, and concrete `actionItems` (empty array if purely informational).";

export class MissingApiKeyError extends Error {
  constructor() {
    super(
      'No Gemini API key is configured. Add a free Gemini API key in "Add Gemini API Key" (stored locally in your browser) or click one of the 3 sample presets above to test immediately.'
    );
    this.name = 'MissingApiKeyError';
  }
}

export function getStoredApiKey(): string {
  try {
    return localStorage.getItem(STORAGE_KEY)?.trim() ?? '';
  } catch {
    return '';
  }
}

export function resolveApiKey(): string {
  const localKey = getStoredApiKey();
  if (localKey) return localKey;
  const envKey = import.meta.env.VITE_GEMINI_API_KEY;
  return typeof envKey === 'string' ? envKey.trim() : '';
}

export function saveApiKey(key: string): void {
  const trimmed = key.trim();
  if (trimmed) {
    localStorage.setItem(STORAGE_KEY, trimmed);
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function clearApiKey(): void {
  localStorage.removeItem(STORAGE_KEY);
}

function normalizeText(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

interface RawGeminiPayload {
  title: string;
  tldrBullets: string[];
  toneAnalysis?: ToneAnalysis;
  microChunks: Array<{
    id: number;
    heading: string;
    plainText: string;
    literalMeaning: string;
    keyTerm?: {
      term: string;
      definition: string;
    };
  }>;
  comprehensionCheck: ComprehensionItem[];
}

export async function adaptTextWithLexiLens(
  rawText: string,
  attachedMedia?: AttachedMedia | null
): Promise<AdaptedDocument> {
  const trimmed = rawText.trim();
  if (!trimmed && !attachedMedia) {
    throw new Error('Please paste text or upload an image/PDF/text file to adapt.');
  }

  const apiKey = resolveApiKey();
  const normalizedInput = normalizeText(trimmed);
  const matchingPreset =
    !attachedMedia &&
    SAMPLE_PRESETS.find(
      (preset) => normalizeText(preset.rawText) === normalizedInput
    );

  if (!apiKey) {
    if (matchingPreset) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return {
        ...matchingPreset.fallbackAdapted,
        id: `${matchingPreset.fallbackAdapted.id}-${Date.now()}`,
        createdAt: new Date().toISOString(),
        isOfflineDemo: true,
      };
    }
    throw new MissingApiKeyError();
  }

  const ai = new GoogleGenAI({ apiKey });

  const contents = attachedMedia
    ? [
        {
          inlineData: {
            mimeType: attachedMedia.mimeType,
            data: attachedMedia.base64Data,
          },
        },
        {
          text: trimmed
            ? `Extract and adapt the content from this attached file along with the following context:\n\n${trimmed}`
            : 'Extract all readable text from this attached document or image and adapt it for a neurodivergent reader.',
        },
      ]
    : `Adapt the following text for a neurodivergent reader:\n\n${trimmed}`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: {
            type: Type.STRING,
            description: 'A clear, concrete, plain-language title for the document.',
          },
          tldrBullets: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Exactly 3 concise, concrete summary bullets.',
          },
          toneAnalysis: {
            type: Type.OBJECT,
            properties: {
              tone: { type: Type.STRING },
              urgency: { type: Type.STRING },
              actionItems: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['tone', 'urgency', 'actionItems'],
          },
          microChunks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.INTEGER },
                heading: { type: Type.STRING },
                plainText: { type: Type.STRING },
                literalMeaning: { type: Type.STRING },
                keyTerm: {
                  type: Type.OBJECT,
                  properties: {
                    term: { type: Type.STRING },
                    definition: { type: Type.STRING },
                  },
                  required: ['term', 'definition'],
                },
              },
              required: ['id', 'heading', 'plainText', 'literalMeaning'],
            },
          },
          comprehensionCheck: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                hint: { type: Type.STRING },
                answer: { type: Type.STRING },
              },
              required: ['question', 'hint', 'answer'],
            },
          },
        },
        required: [
          'title',
          'tldrBullets',
          'toneAnalysis',
          'microChunks',
          'comprehensionCheck',
        ],
      },
    },
  });

  const jsonText = response.text;
  if (!jsonText) {
    throw new Error('Gemini returned an empty response. Please try again.');
  }

  const parsed = JSON.parse(jsonText) as RawGeminiPayload;

  const bullets: [string, string, string] = [
    parsed.tldrBullets[0] ?? 'Key point 1 summarized in plain language.',
    parsed.tldrBullets[1] ?? 'Key point 2 summarized in plain language.',
    parsed.tldrBullets[2] ?? 'Key point 3 summarized in plain language.',
  ];

  const microChunks: MicroChunk[] = (parsed.microChunks ?? []).map((chunk, idx) => ({
    id: chunk.id ?? idx + 1,
    heading: chunk.heading,
    plainText: chunk.plainText,
    literalMeaning: chunk.literalMeaning,
    ...(chunk.keyTerm?.term && chunk.keyTerm?.definition
      ? { keyTerm: { term: chunk.keyTerm.term, definition: chunk.keyTerm.definition } }
      : {}),
  }));

  const previewSource = trimmed || `Uploaded file: ${attachedMedia?.name ?? 'Document'}`;

  return {
    id: `doc-${Date.now()}`,
    title: parsed.title || 'Adapted Reading',
    sourcePreview:
      previewSource.length > 120 ? `${previewSource.slice(0, 120)}...` : previewSource,
    tldrBullets: bullets,
    toneAnalysis: parsed.toneAnalysis,
    microChunks,
    comprehensionCheck: (parsed.comprehensionCheck ?? []).slice(0, 3),
    createdAt: new Date().toISOString(),
    isOfflineDemo: false,
  };
}
