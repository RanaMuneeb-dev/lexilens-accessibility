import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  MessageSquareText,
} from 'lucide-react';
import type { AdaptedDocument, SensorySettings } from '../types/lexilens';
import { BionicText } from './BionicText';

interface FocusPacingDeckProps {
  doc: AdaptedDocument;
  settings: SensorySettings;
  currentIndex: number;
  onIndexChange: (nextIndex: number) => void;
  onSwitchToFullStream: () => void;
  activeCharIndex?: number;
}

export const FocusPacingDeck: React.FC<FocusPacingDeckProps> = ({
  doc,
  settings,
  currentIndex,
  onIndexChange,
  onSwitchToFullStream,
  activeCharIndex,
}) => {
  const [localLiteralOpen, setLocalLiteralOpen] = useState<boolean>(
    settings.showLiteralSubtext
  );
  const [localTermOpen, setLocalTermOpen] = useState<boolean>(true);

  const total = doc.microChunks.length;
  const safeIndex = Math.min(Math.max(0, currentIndex), Math.max(0, total - 1));
  const chunk = doc.microChunks[safeIndex];

  if (!chunk) return null;

  const progressPct = Math.round(((safeIndex + 1) / total) * 100);
  const isFinalCard = safeIndex === total - 1;
  const showLiteral = settings.showLiteralSubtext || localLiteralOpen;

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
    <section aria-label="Focus Pacing Deck" className="mx-auto max-w-2xl space-y-5">
      {/* Progress Header */}
      <div
        className="rounded-xl border p-4"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="mb-2 flex items-center justify-between text-sm font-semibold">
          <span style={{ color: 'var(--text-primary)' }}>
            Card {safeIndex + 1} of {total}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>{progressPct}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={safeIndex + 1}
          aria-label="Reading progress"
          className="h-2.5 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--bg-subtle)' }}
        >
          <div
            className="h-full rounded-full sensory-transition"
            style={{
              width: `${progressPct}%`,
              backgroundColor: 'var(--accent)',
            }}
          />
        </div>
      </div>

      {/* Single Micro-Chunk Card */}
      <article
        className="sensory-transition rounded-xl border p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <h3 className="mb-4 text-lg font-bold" style={{ color: 'var(--accent)' }}>
          {chunk.heading}
        </h3>

        <p style={{ ...fontStyle, color: 'var(--text-primary)' }}>
          <BionicText
            text={chunk.plainText}
            enabled={settings.bionicReading}
            activeCharIndex={activeCharIndex}
          />
        </p>

        {/* Per-card Disclosure Toggles */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            aria-expanded={showLiteral}
            onClick={() => setLocalLiteralOpen((prev) => !prev)}
            className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold"
            style={{
              backgroundColor: showLiteral ? 'var(--accent-soft)' : 'var(--bg-subtle)',
              borderColor: showLiteral ? 'var(--accent)' : 'var(--border-subtle)',
              color: showLiteral ? 'var(--accent)' : 'var(--text-primary)',
            }}
          >
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            <span>{showLiteral ? 'Hide Literal Subtext' : 'Show Literal Subtext'}</span>
          </button>

          {chunk.keyTerm && (
            <button
              type="button"
              aria-expanded={localTermOpen}
              onClick={() => setLocalTermOpen((prev) => !prev)}
              className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold"
              style={{
                backgroundColor: localTermOpen ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                borderColor: localTermOpen ? 'var(--accent)' : 'var(--border-subtle)',
                color: localTermOpen ? 'var(--accent)' : 'var(--text-primary)',
              }}
            >
              <BookMarked className="h-4 w-4" aria-hidden="true" />
              <span>Key Term Definition: {chunk.keyTerm.term}</span>
            </button>
          )}
        </div>

        {showLiteral && (
          <div
            className="mt-4 rounded-lg border p-4"
            style={{
              backgroundColor: 'var(--callout-bg)',
              borderColor: 'var(--callout-border)',
            }}
          >
            <p className="mb-1 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              Literal Meaning
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
              {chunk.literalMeaning}
            </p>
          </div>
        )}

        {chunk.keyTerm && localTermOpen && (
          <div
            className="mt-3 rounded-lg border p-4"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
              {chunk.keyTerm.term}
            </p>
            <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {chunk.keyTerm.definition}
            </p>
          </div>
        )}

        {/* Navigation */}
        <div
          className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={() => onIndexChange(safeIndex - 1)}
            className="sensory-transition inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-45"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            disabled={isFinalCard}
            onClick={() => onIndexChange(safeIndex + 1)}
            className="sensory-transition inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-45"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            <span>Next</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </article>

      {/* Calm Completion Banner on Final Card */}
      {isFinalCard && (
        <div
          className="rounded-xl border p-5"
          style={{
            backgroundColor: 'var(--callout-bg)',
            borderColor: 'var(--callout-border)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
              <div>
                <p className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                  You reached the final card.
                </p>
                <p className="mt-0.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                  Take a breath, then review the 3-bullet summary and gentle self-check.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onSwitchToFullStream}
              className="min-h-[44px] cursor-pointer rounded-lg px-4 py-2 text-sm font-bold"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              3-Bullet TL;DR &amp; Self-Check
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
