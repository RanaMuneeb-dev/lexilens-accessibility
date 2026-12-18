import React, { useEffect, useMemo, useState } from 'react';
import { History } from 'lucide-react';
import { AdaptiveStreamView } from './components/AdaptiveStreamView';
import { ApiKeyModal } from './components/ApiKeyModal';
import { FocusPacingDeck } from './components/FocusPacingDeck';
import { Header } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { ReadingRuler } from './components/ReadingRuler';
import { SensoryToolbar } from './components/SensoryToolbar';
import { SpeechBar } from './components/SpeechBar';
import { SAMPLE_PRESETS, SENSORY_PRESET_CONFIGS } from './data/samplePresets';
import {
  adaptTextWithLexiLens,
  clearApiKey,
  getStoredApiKey,
  resolveApiKey,
  saveApiKey,
} from './services/geminiService';
import type {
  AdaptedDocument,
  AttachedMedia,
  SamplePreset,
  SensoryPresetId,
  SensorySettings,
} from './types/lexilens';

const SETTINGS_STORAGE_KEY = 'lexilens_sensory_settings';
const SESSIONS_STORAGE_KEY = 'lexilens_recent_sessions';

const DEFAULT_SETTINGS: SensorySettings = {
  presetId: 'default-calm',
  fontFamily: 'hyperlegible',
  fontSizePx: 18,
  lineHeight: 1.75,
  letterSpacingEm: 0.02,
  wordSpacingEm: 0.05,
  bionicReading: false,
  readingRuler: false,
  focusPacingMode: false,
  showLiteralSubtext: false,
  customTintHex: undefined,
};

function loadInitialSettings(): SensorySettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<SensorySettings>) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function loadRecentSessions(): AdaptedDocument[] {
  try {
    const raw = localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as AdaptedDocument[];
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

export function App() {
  const [settings, setSettings] = useState<SensorySettings>(loadInitialSettings);
  const [recentDocs, setRecentDocs] = useState<AdaptedDocument[]>(loadRecentSessions);
  const [rawText, setRawText] = useState<string>(SAMPLE_PRESETS[0].rawText);
  const [attachedMedia, setAttachedMedia] = useState<AttachedMedia | null>(null);
  const [adaptedDoc, setAdaptedDoc] = useState<AdaptedDocument | null>(
    SAMPLE_PRESETS[0].fallbackAdapted
  );
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [activeCharIndex, setActiveCharIndex] = useState<number | undefined>(undefined);
  const [isAdapting, setIsAdapting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isApiModalOpen, setIsApiModalOpen] = useState<boolean>(false);
  const [storedApiKey, setStoredApiKey] = useState<string>(getStoredApiKey);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(recentDocs.slice(0, 5)));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentDocs]);

  const handleSelectPreset = (presetId: SensoryPresetId) => {
    const config = SENSORY_PRESET_CONFIGS[presetId];
    setSettings((prev) => ({
      ...prev,
      presetId,
      ...config.defaults,
      customTintHex: undefined,
    }));
  };

  const handleUpdateSettings = (patch: Partial<SensorySettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const runAdaptation = async (
    textToAdapt: string,
    mediaToAdapt: AttachedMedia | null = attachedMedia
  ) => {
    setErrorMessage(null);
    setIsAdapting(true);
    setActiveCharIndex(undefined);

    try {
      const result = await adaptTextWithLexiLens(textToAdapt, mediaToAdapt);
      setAdaptedDoc(result);
      setCardIndex(0);
      setRecentDocs((prev) => [
        result,
        ...prev.filter((d) => d.title !== result.title).slice(0, 4),
      ]);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to adapt text. Please try again.';
      setErrorMessage(message);
    } finally {
      setIsAdapting(false);
    }
  };

  const handleSelectSample = (preset: SamplePreset) => {
    setRawText(preset.rawText);
    setAttachedMedia(null);
    handleSelectPreset(preset.recommendedProfile);
    void runAdaptation(preset.rawText, null);
  };

  const handleClear = () => {
    setRawText('');
    setAttachedMedia(null);
    setAdaptedDoc(null);
    setErrorMessage(null);
    setActiveCharIndex(undefined);
    setCardIndex(0);
  };

  // Global keyboard shortcuts (R, B, F, ArrowLeft, ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isApiModalOpen) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName.toLowerCase();
      if (tag === 'textarea' || tag === 'input' || tag === 'select') return;

      const key = e.key.toLowerCase();

      if (key === 'r') {
        e.preventDefault();
        setSettings((prev) => ({ ...prev, readingRuler: !prev.readingRuler }));
      } else if (key === 'b') {
        e.preventDefault();
        setSettings((prev) => ({ ...prev, bionicReading: !prev.bionicReading }));
      } else if (key === 'f') {
        e.preventDefault();
        setSettings((prev) => ({ ...prev, focusPacingMode: !prev.focusPacingMode }));
      } else if (
        settings.focusPacingMode &&
        adaptedDoc &&
        e.key === 'ArrowRight'
      ) {
        e.preventDefault();
        setCardIndex((prev) =>
          Math.min(prev + 1, Math.max(0, adaptedDoc.microChunks.length - 1))
        );
      } else if (
        settings.focusPacingMode &&
        adaptedDoc &&
        e.key === 'ArrowLeft'
      ) {
        e.preventDefault();
        setCardIndex((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isApiModalOpen, settings.focusPacingMode, adaptedDoc]);

  const { speechText, chunkOffsets } = useMemo(() => {
    if (!adaptedDoc) {
      return { speechText: '', chunkOffsets: [] as Array<{ start: number; end: number }> };
    }

    if (settings.focusPacingMode) {
      const currentChunk = adaptedDoc.microChunks[cardIndex];
      return {
        speechText: currentChunk ? currentChunk.plainText : '',
        chunkOffsets: [],
      };
    }

    const offsets: Array<{ start: number; end: number }> = [];
    let cursor = 0;
    const parts: string[] = [];

    adaptedDoc.microChunks.forEach((chunk, index) => {
      if (index > 0) {
        cursor += 2;
      }
      const start = cursor;
      const end = start + chunk.plainText.length;
      offsets.push({ start, end });
      parts.push(chunk.plainText);
      cursor = end;
    });

    return {
      speechText: parts.join('\n\n'),
      chunkOffsets: offsets,
    };
  }, [adaptedDoc, settings.focusPacingMode, cardIndex]);

  const speechResetKey = adaptedDoc
    ? `${adaptedDoc.id}-${settings.focusPacingMode ? `card-${cardIndex}` : 'stream'}`
    : 'empty';

  const hasAnyKey = Boolean(storedApiKey || resolveApiKey());

  const customThemeStyle: React.CSSProperties = settings.customTintHex
    ? ({
        '--bg-surface': settings.customTintHex,
        '--bg-card': '#FFFFFF',
        '--text-primary': '#18181B',
        '--text-muted': '#44403C',
        backgroundColor: settings.customTintHex,
        color: '#18181B',
      } as React.CSSProperties)
    : {
        backgroundColor: 'var(--bg-surface)',
        color: 'var(--text-primary)',
      };

  return (
    <div
      data-sensory-theme={settings.presetId}
      className="sensory-transition min-h-screen"
      style={customThemeStyle}
    >
      <ReadingRuler enabled={settings.readingRuler} />

      <Header
        hasApiKey={hasAnyKey}
        onOpenApiKeyModal={() => setIsApiModalOpen(true)}
      />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <SensoryToolbar
          settings={settings}
          onSelectPreset={handleSelectPreset}
          onUpdateSettings={handleUpdateSettings}
        />

        <InputPanel
          rawText={rawText}
          attachedMedia={attachedMedia}
          isAdapting={isAdapting}
          errorMessage={errorMessage}
          onChangeText={setRawText}
          onAttachMedia={setAttachedMedia}
          onSelectSample={handleSelectSample}
          onAdapt={() => void runAdaptation(rawText, attachedMedia)}
          onClear={handleClear}
        />

        {recentDocs.length > 0 && (
          <section
            aria-label="Recent Local Sessions"
            className="no-print flex flex-wrap items-center gap-2 rounded-xl border px-4 py-3"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              <History className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Recent:</span>
            </span>
            {recentDocs.map((session) => {
              const isCurrent = adaptedDoc?.id === session.id;
              return (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => {
                    setAdaptedDoc(session);
                    setCardIndex(0);
                    setActiveCharIndex(undefined);
                  }}
                  className="min-h-[36px] cursor-pointer rounded-md border px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: isCurrent ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    borderColor: isCurrent ? 'var(--accent)' : 'var(--border-subtle)',
                    color: isCurrent ? 'var(--accent)' : 'var(--text-primary)',
                  }}
                >
                  {session.title}
                </button>
              );
            })}
          </section>
        )}

        {adaptedDoc && (
          <div className="space-y-5">
            <SpeechBar
              speechText={speechText}
              resetKey={speechResetKey}
              onCharIndexChange={setActiveCharIndex}
            />

            {settings.focusPacingMode ? (
              <FocusPacingDeck
                doc={adaptedDoc}
                settings={settings}
                currentIndex={cardIndex}
                onIndexChange={(nextIdx) => {
                  setCardIndex(nextIdx);
                  setActiveCharIndex(undefined);
                }}
                onSwitchToFullStream={() =>
                  handleUpdateSettings({ focusPacingMode: false })
                }
                activeCharIndex={activeCharIndex}
              />
            ) : (
              <AdaptiveStreamView
                doc={adaptedDoc}
                sourceText={rawText}
                settings={settings}
                chunkOffsets={chunkOffsets}
                activeCharIndex={activeCharIndex}
              />
            )}
          </div>
        )}
      </main>

      <ApiKeyModal
        isOpen={isApiModalOpen}
        currentKey={storedApiKey}
        onSave={(key) => {
          saveApiKey(key);
          setStoredApiKey(getStoredApiKey());
        }}
        onClear={() => {
          clearApiKey();
          setStoredApiKey('');
        }}
        onClose={() => setIsApiModalOpen(false)}
      />
    </div>
  );
}

export default App;
