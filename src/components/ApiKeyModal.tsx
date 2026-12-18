import React, { useEffect, useState } from 'react';
import { KeyRound, ShieldCheck, Trash2, X } from 'lucide-react';

interface ApiKeyModalProps {
  isOpen: boolean;
  currentKey: string;
  onSave: (key: string) => void;
  onClear: () => void;
  onClose: () => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({
  isOpen,
  currentKey,
  onSave,
  onClear,
  onClose,
}) => {
  const [draftKey, setDraftKey] = useState(currentKey);

  useEffect(() => {
    setDraftKey(currentKey);
  }, [currentKey, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draftKey);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="api-key-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div
        className="w-full max-w-lg rounded-xl border p-6 shadow-xl"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-primary)',
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <KeyRound className="h-5 w-5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <h2 id="api-key-modal-title" className="text-lg font-bold">
              Local Gemini API Key (Optional)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close API key settings"
            className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          LexiLens works out-of-the-box with the 3 sample presets without an API key. To adapt your own custom text with{' '}
          <code className="font-mono">gemini-2.5-flash</code>, paste a Gemini API key below.
        </p>

        <div
          className="mt-3 flex items-start gap-2.5 rounded-lg border p-3 text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--callout-bg)',
            borderColor: 'var(--callout-border)',
            color: 'var(--text-primary)',
          }}
        >
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
          <span>
            Your key is saved strictly in your browser&apos;s <code className="font-mono">localStorage</code> and sent directly from your browser to Google&apos;s Gemini API.
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label htmlFor="gemini-api-key-input" className="mb-1.5 block text-sm font-semibold">
              Gemini API Key
            </label>
            <input
              id="gemini-api-key-input"
              type="password"
              value={draftKey}
              onChange={(e) => setDraftKey(e.target.value)}
              placeholder="AIza..."
              autoComplete="off"
              className="min-h-[44px] w-full rounded-lg border px-3 py-2 font-mono text-sm"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            {currentKey ? (
              <button
                type="button"
                onClick={() => {
                  onClear();
                  onClose();
                }}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Remove Saved Key</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] cursor-pointer rounded-lg px-5 py-2 text-sm font-bold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                Save Locally
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
