import React, { useState } from 'react';
import {
  Activity,
  BookMarked,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  HelpCircle,
  ListChecks,
  MessageSquareText,
  Printer,
} from 'lucide-react';
import type { AdaptedDocument, SensorySettings } from '../types/lexilens';
import { documentToMarkdown } from '../utils/exportDocument';
import { computeAdaptedReadability, computeReadability } from '../utils/readability';
import { BionicText } from './BionicText';

interface AdaptiveStreamViewProps {
  doc: AdaptedDocument;
  sourceText: string;
  settings: SensorySettings;
  chunkOffsets: Array<{ start: number; end: number }>;
  activeCharIndex?: number;
}

export const AdaptiveStreamView: React.FC<AdaptiveStreamViewProps> = ({
  doc,
  sourceText,
  settings,
  chunkOffsets,
  activeCharIndex,
}) => {
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});
  const [checkedActions, setCheckedActions] = useState<Record<number, boolean>>({});
  const [copiedMd, setCopiedMd] = useState<boolean>(false);

  const originalStats = computeReadability(sourceText);
  const adaptedStats = computeAdaptedReadability(doc.microChunks);

  const handleCopyMarkdown = async () => {
    try {
      const md = documentToMarkdown(doc);
      await navigator.clipboard.writeText(md);
      setCopiedMd(true);
      setTimeout(() => setCopiedMd(false), 2000);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  const fontStyle: React.CSSProperties = {
    fontFamily:
      settings.fontFamily === 'hyperlegible'
        ? '"Atkinson Hyperlegible", sans-serif'
        : settings.fontFamily === 'opendyslexic'
          ? '"OpenDyslexic", "Atkinson Hyperlegible", sans-serif'
          : settings.fontFamily === 'mono'
            ? 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
            : '"Inter", system-ui, sans-serif',
    fontSize: `${settings.fontSizePx}px`,
    lineHeight: settings.lineHeight,
    letterSpacing: `${settings.letterSpacingEm}em`,
    wordSpacing: `${settings.wordSpacingEm}em`,
  };

  return (
    <div className="space-y-6">
      {/* Before vs After Cognitive Load Meter + Export Actions */}
      <section
        aria-label="Cognitive Load Summary and Export"
        className="sensory-transition no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3.5"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 font-bold" style={{ color: 'var(--accent)' }}>
            <Activity className="h-4 w-4" aria-hidden="true" />
            <span>Cognitive Load:</span>
          </span>
          {originalStats.words > 0 ? (
            <span style={{ color: 'var(--text-primary)' }}>
              Original <strong>{originalStats.avgWordsPerSentence} words/sentence</strong> (Grade {originalStats.gradeLevel})
              {' → '}
              Adapted <strong>{doc.microChunks.length} micro-chunks</strong> (~{adaptedStats.avgWordsPerSentence} words/sentence)
            </span>
          ) : (
            <span style={{ color: 'var(--text-primary)' }}>
              Adapted into <strong>{doc.microChunks.length} micro-chunks</strong> (~{adaptedStats.avgWordsPerSentence} words/sentence)
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void handleCopyMarkdown()}
            className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {copiedMd ? (
              <>
                <Check className="h-4 w-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <span>Copied Markdown</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Markdown</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print / PDF</span>
          </button>
        </div>
      </section>

      {/* 3-Bullet TL;DR */}
      <section
        aria-label="3-Bullet Summary"
        className="sensory-transition rounded-xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--callout-bg)',
          borderColor: 'var(--callout-border)',
        }}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ListChecks className="h-5 w-5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              {doc.title}
            </h2>
          </div>
          {doc.isOfflineDemo && (
            <span
              className="rounded-md border px-2.5 py-1 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              Offline Demo Preset
            </span>
          )}
        </div>

        <p className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
          3-Bullet TL;DR
        </p>
        <ul className="space-y-2.5">
          {doc.tldrBullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-base leading-relaxed" style={{ color: 'var(--text-primary)' }}>
              <span
                className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                {idx + 1}
              </span>
              <span>
                <BionicText text={bullet} enabled={settings.bionicReading} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Tone & Action Items Extractor */}
      {doc.toneAnalysis && (
        <section
          aria-label="Tone and Action Items"
          className="sensory-transition rounded-xl border p-5 sm:p-6"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="mb-3 flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              Tone &amp; Action-Items Check
            </h3>
          </div>

          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div
              className="rounded-lg border p-3"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Detected Tone
              </p>
              <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {doc.toneAnalysis.tone}
              </p>
            </div>
            <div
              className="rounded-lg border p-3"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Urgency / Deadline
              </p>
              <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {doc.toneAnalysis.urgency}
              </p>
            </div>
          </div>

          {doc.toneAnalysis.actionItems.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                Action Checklist
              </p>
              <ul className="space-y-2">
                {doc.toneAnalysis.actionItems.map((action, idx) => {
                  const isDone = Boolean(checkedActions[idx]);
                  return (
                    <li key={idx}>
                      <label
                        className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2"
                        style={{
                          backgroundColor: isDone ? 'var(--accent-soft)' : 'var(--bg-surface)',
                          borderColor: isDone ? 'var(--accent)' : 'var(--border-subtle)',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isDone}
                          onChange={() =>
                            setCheckedActions((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className="h-5 w-5 shrink-0 cursor-pointer accent-[var(--accent)]"
                        />
                        <span
                          className="text-sm font-medium"
                          style={{
                            color: 'var(--text-primary)',
                            textDecoration: isDone ? 'line-through' : 'none',
                            opacity: isDone ? 0.75 : 1,
                          }}
                        >
                          {action}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Micro-Chunks */}
      <section aria-label="Adapted Micro-Chunks" className="space-y-4">
        {doc.microChunks.map((chunk, idx) => {
          const offset = chunkOffsets[idx];
          const localCharIndex =
            typeof activeCharIndex === 'number' &&
            offset &&
            activeCharIndex >= offset.start &&
            activeCharIndex < offset.end
              ? activeCharIndex - offset.start
              : undefined;

          return (
            <article
              key={chunk.id}
              className="sensory-transition rounded-xl border p-5 sm:p-6"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <h3 className="mb-3 text-base font-bold" style={{ color: 'var(--accent)' }}>
                {chunk.heading}
              </h3>

              <p style={{ ...fontStyle, color: 'var(--text-primary)' }}>
                <BionicText
                  text={chunk.plainText}
                  enabled={settings.bionicReading}
                  activeCharIndex={localCharIndex}
                />
              </p>

              {settings.showLiteralSubtext && (
                <div
                  className="mt-4 flex items-start gap-2.5 rounded-lg border p-3.5"
                  style={{
                    backgroundColor: 'var(--callout-bg)',
                    borderColor: 'var(--callout-border)',
                  }}
                >
                  <MessageSquareText
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                      Literal Meaning
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      {chunk.literalMeaning}
                    </p>
                  </div>
                </div>
              )}

              {chunk.keyTerm && (
                <div
                  className="mt-3 flex items-start gap-2.5 rounded-lg border p-3.5"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <BookMarked
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                      {chunk.keyTerm.term}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {chunk.keyTerm.definition}
                    </p>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </section>

      {/* Low-Pressure Comprehension Check */}
      {doc.comprehensionCheck.length > 0 && (
        <section
          aria-label="Gentle Comprehension Check"
          className="sensory-transition rounded-xl border p-5 sm:p-6"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <div>
              <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                Low-Pressure Self-Check
              </h3>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                No grades or timers. Reveal a hint or answer whenever you want.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {doc.comprehensionCheck.map((item, idx) => (
              <div
                key={idx}
                className="rounded-lg border p-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <p className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {idx + 1}. {item.question}
                </p>

                <div className="no-print mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    aria-expanded={Boolean(revealedHints[idx])}
                    onClick={() =>
                      setRevealedHints((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{revealedHints[idx] ? 'Hide Hint' : 'Show Hint'}</span>
                  </button>

                  <button
                    type="button"
                    aria-expanded={Boolean(revealedAnswers[idx])}
                    onClick={() =>
                      setRevealedAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-contrast)',
                    }}
                  >
                    <span>{revealedAnswers[idx] ? 'Hide Answer' : 'Reveal Answer'}</span>
                  </button>
                </div>

                {revealedHints[idx] && (
                  <p className="mt-3 text-sm" style={{ color: 'var(--text-muted)' }}>
                    <strong>Hint:</strong> {item.hint}
                  </p>
                )}

                {revealedAnswers[idx] && (
                  <div
                    className="mt-3 rounded-lg border p-3 text-sm"
                    style={{
                      backgroundColor: 'var(--callout-bg)',
                      borderColor: 'var(--callout-border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <strong>Answer:</strong> {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
