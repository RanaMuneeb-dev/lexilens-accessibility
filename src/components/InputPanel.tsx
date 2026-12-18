import React, { useRef } from 'react';
import { FileText, Loader2, Paperclip, Play, RotateCcw, X } from 'lucide-react';
import { SAMPLE_PRESETS } from '../data/samplePresets';
import type { AttachedMedia, SamplePreset } from '../types/lexilens';

interface InputPanelProps {
  rawText: string;
  attachedMedia: AttachedMedia | null;
  isAdapting: boolean;
  errorMessage: string | null;
  onChangeText: (value: string) => void;
  onAttachMedia: (media: AttachedMedia | null) => void;
  onSelectSample: (preset: SamplePreset) => void;
  onAdapt: () => void;
  onClear: () => void;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Could not read file.'));
        return;
      }
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsDataURL(file);
  });
}

export const InputPanel: React.FC<InputPanelProps> = ({
  rawText,
  attachedMedia,
  isAdapting,
  errorMessage,
  onChangeText,
  onAttachMedia,
  onSelectSample,
  onAdapt,
  onClear,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.type === 'text/plain' || file.name.endsWith('.md') || file.name.endsWith('.txt')) {
      const text = await file.text();
      onChangeText(text);
      onAttachMedia(null);
      return;
    }

    const base64Data = await readFileAsBase64(file);
    const mimeType =
      file.type || (file.name.endsWith('.pdf') ? 'application/pdf' : 'image/png');
    onAttachMedia({
      name: file.name,
      mimeType,
      base64Data,
    });
  };

  return (
    <section
      aria-label="Source Text Input"
      className="sensory-transition no-print rounded-xl border p-4 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
          <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            1. Paste Dense Text, Upload Image/PDF, or Try a Demo
          </h2>
        </div>
        <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
          {rawText.trim().length > 0 ? `${rawText.trim().split(/\s+/).length} words` : 'Ready'}
        </span>
      </div>

      {/* 3 One-Click Judge Demo Buttons */}
      <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {SAMPLE_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            disabled={isAdapting}
            onClick={() => onSelectSample(preset)}
            className="sensory-transition flex min-h-[48px] cursor-pointer flex-col items-start justify-center rounded-lg border px-3.5 py-2.5 text-left disabled:opacity-60"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <span
              className="mb-1 inline-block rounded px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              {preset.badge}
            </span>
            <span className="text-sm font-semibold leading-snug">{preset.title}</span>
          </button>
        ))}
      </div>

      <label htmlFor="lexilens-source-textarea" className="sr-only">
        Paste dense article, email, lecture note, or policy text
      </label>
      <textarea
        id="lexilens-source-textarea"
        rows={5}
        value={rawText}
        onChange={(e) => onChangeText(e.target.value)}
        placeholder="Paste a dense lecture paragraph, ambiguous workplace email, legal policy, or attach an image/PDF below..."
        className="sensory-transition w-full rounded-lg border p-3.5 text-base leading-relaxed"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-primary)',
        }}
      />

      {attachedMedia && (
        <div
          className="mt-3 flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-sm"
          style={{
            backgroundColor: 'var(--callout-bg)',
            borderColor: 'var(--callout-border)',
            color: 'var(--text-primary)',
          }}
        >
          <span className="truncate font-medium">
            Attached for Gemini multimodal extraction: <strong>{attachedMedia.name}</strong>
          </span>
          <button
            type="button"
            onClick={() => onAttachMedia(null)}
            aria-label="Remove attached file"
            className="flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-md border"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="mt-3 rounded-lg border p-3 text-sm font-medium"
          style={{
            backgroundColor: 'var(--callout-bg)',
            borderColor: 'var(--callout-border)',
            color: 'var(--text-primary)',
          }}
        >
          {errorMessage}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".txt,.md,.pdf,image/png,image/jpeg,image/webp"
            onChange={(e) => void handleFileChange(e)}
            className="hidden"
            aria-hidden="true"
          />
          <button
            type="button"
            disabled={isAdapting}
            onClick={() => fileInputRef.current?.click()}
            className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium disabled:opacity-50"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Paperclip className="h-4 w-4" aria-hidden="true" />
            <span>Upload Image / PDF / TXT</span>
          </button>

          <button
            type="button"
            onClick={onClear}
            disabled={isAdapting || (!rawText && !attachedMedia)}
            className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onAdapt}
          disabled={isAdapting || (!rawText.trim() && !attachedMedia)}
          className="sensory-transition inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-lg px-6 py-2.5 text-base font-bold disabled:cursor-not-allowed disabled:opacity-50"
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-contrast)',
          }}
        >
          {isAdapting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Adapting...</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Adapt Text</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};
