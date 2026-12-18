export type SensoryPresetId =
  | 'default-calm'
  | 'dyslexia-relief'
  | 'adhd-focus'
  | 'autism-literal'
  | 'low-stim-dark';

export interface SensorySettings {
  presetId: SensoryPresetId;
  fontFamily: 'sans' | 'hyperlegible' | 'opendyslexic' | 'mono';
  fontSizePx: number;        // 16 to 26, default 18
  lineHeight: number;        // 1.5 to 2.2, default 1.75
  letterSpacingEm: number;   // 0 to 0.12, default 0.02
  wordSpacingEm: number;     // 0 to 0.25, default 0.05
  bionicReading: boolean;
  readingRuler: boolean;
  focusPacingMode: boolean;  // True = One-Card-At-A-Time deck; False = Full Stream
  showLiteralSubtext: boolean;
  customTintHex?: string;    // Optional Irlen-friendly pastel surface override
}

export interface MicroChunk {
  id: number;
  heading: string;
  plainText: string;
  literalMeaning: string;
  keyTerm?: {
    term: string;
    definition: string;
  };
}

export interface ComprehensionItem {
  question: string;
  hint: string;
  answer: string;
}

export interface ToneAnalysis {
  tone: string;
  urgency: string;
  actionItems: string[];
}

export interface AdaptedDocument {
  id: string;
  title: string;
  sourcePreview: string;
  tldrBullets: [string, string, string];
  toneAnalysis?: ToneAnalysis;
  microChunks: MicroChunk[];
  comprehensionCheck: ComprehensionItem[];
  createdAt: string;
  isOfflineDemo?: boolean;
}

export interface AttachedMedia {
  name: string;
  mimeType: string;
  base64Data: string;
}

export interface SamplePreset {
  id: string;
  badge: string;
  title: string;
  recommendedProfile: SensoryPresetId;
  rawText: string;
  fallbackAdapted: AdaptedDocument;
}
