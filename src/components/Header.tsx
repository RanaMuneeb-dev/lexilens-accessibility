import React from 'react';
import { BookOpen, KeyRound, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  hasApiKey: boolean;
  onOpenApiKeyModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  hasApiKey,
  onOpenApiKeyModal,
}) => {
  return (
    <header
      className="sensory-transition border-b"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-lg border"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent)',
            }}
          >
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              LexiLens
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Neuro-Inclusive Reading &amp; Comprehension Studio
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <span>100% Local-First Privacy</span>
          </span>

          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold"
            style={{
              backgroundColor: hasApiKey ? 'var(--accent-soft)' : 'var(--bg-card)',
              borderColor: hasApiKey ? 'var(--accent)' : 'var(--border-subtle)',
              color: hasApiKey ? 'var(--accent)' : 'var(--text-primary)',
            }}
          >
            <KeyRound className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{hasApiKey ? 'Gemini Key Saved' : 'Add Gemini API Key'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
