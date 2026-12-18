import React from 'react';
import { Eye, Layers, MessageSquareText, Palette, Ruler, SlidersHorizontal, Type } from 'lucide-react';
import { SENSORY_PRESET_CONFIGS } from '../data/samplePresets';
import type { SensoryPresetId, SensorySettings } from '../types/lexilens';

interface SensoryToolbarProps {
  settings: SensorySettings;
  onSelectPreset: (presetId: SensoryPresetId) => void;
  onUpdateSettings: (patch: Partial<SensorySettings>) => void;
}

const PRESET_ORDER: SensoryPresetId[] = [
  'default-calm',
  'dyslexia-relief',
  'adhd-focus',
  'autism-literal',
  'low-stim-dark',
];

export const SensoryToolbar: React.FC<SensoryToolbarProps> = ({
  settings,
  onSelectPreset,
  onUpdateSettings,
}) => {
  return (
    <section
      aria-label="Sensory and Typography Controls"
      className="sensory-transition no-print rounded-xl border p-4 sm:p-5"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
          <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
            Sensory Studio
          </h2>
        </div>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Shortcuts: <kbd className="rounded border px-1.5 py-0.5 font-mono">B</kbd> Bionic ·{' '}
          <kbd className="rounded border px-1.5 py-0.5 font-mono">R</kbd> Ruler ·{' '}
          <kbd className="rounded border px-1.5 py-0.5 font-mono">F</kbd> 1-Card Deck
        </p>
      </div>

      {/* 5 Sensory Profile Buttons */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5" role="group" aria-label="Sensory profiles">
        {PRESET_ORDER.map((presetId) => {
          const config = SENSORY_PRESET_CONFIGS[presetId];
          const isActive = settings.presetId === presetId;

          return (
            <button
              key={presetId}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectPreset(presetId)}
              className="sensory-transition flex min-h-[44px] cursor-pointer flex-col items-start justify-center rounded-lg border px-3 py-2 text-left"
              style={{
                backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-subtle)',
                borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                color: isActive ? 'var(--accent-contrast)' : 'var(--text-primary)',
              }}
            >
              <span className="text-sm font-semibold leading-tight">{config.label}</span>
              <span
                className="mt-0.5 text-xs leading-snug"
                style={{
                  color: isActive ? 'var(--accent-contrast)' : 'var(--text-muted)',
                  opacity: isActive ? 0.92 : 1,
                }}
              >
                {config.shortDesc}
              </span>
            </button>
          );
        })}
      </div>

      {/* Cognitive & Visual Toggles */}
      <div className="mt-4 flex flex-wrap gap-2.5 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
        <button
          type="button"
          aria-pressed={settings.bionicReading}
          onClick={() => onUpdateSettings({ bionicReading: !settings.bionicReading })}
          className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium"
          style={{
            backgroundColor: settings.bionicReading ? 'var(--accent-soft)' : 'var(--bg-subtle)',
            borderColor: settings.bionicReading ? 'var(--accent)' : 'var(--border-subtle)',
            color: settings.bionicReading ? 'var(--accent)' : 'var(--text-primary)',
          }}
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          <span>Bionic Anchors: {settings.bionicReading ? 'On' : 'Off'}</span>
        </button>

        <button
          type="button"
          aria-pressed={settings.readingRuler}
          onClick={() => onUpdateSettings({ readingRuler: !settings.readingRuler })}
          className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium"
          style={{
            backgroundColor: settings.readingRuler ? 'var(--accent-soft)' : 'var(--bg-subtle)',
            borderColor: settings.readingRuler ? 'var(--accent)' : 'var(--border-subtle)',
            color: settings.readingRuler ? 'var(--accent)' : 'var(--text-primary)',
          }}
        >
          <Ruler className="h-4 w-4" aria-hidden="true" />
          <span>Focus Ruler: {settings.readingRuler ? 'On' : 'Off'}</span>
        </button>

        <button
          type="button"
          aria-pressed={settings.focusPacingMode}
          onClick={() => onUpdateSettings({ focusPacingMode: !settings.focusPacingMode })}
          className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium"
          style={{
            backgroundColor: settings.focusPacingMode ? 'var(--accent-soft)' : 'var(--bg-subtle)',
            borderColor: settings.focusPacingMode ? 'var(--accent)' : 'var(--border-subtle)',
            color: settings.focusPacingMode ? 'var(--accent)' : 'var(--text-primary)',
          }}
        >
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span>{settings.focusPacingMode ? '1-Card Pacing Deck' : 'Full Stream View'}</span>
        </button>

        <button
          type="button"
          aria-pressed={settings.showLiteralSubtext}
          onClick={() => onUpdateSettings({ showLiteralSubtext: !settings.showLiteralSubtext })}
          className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium"
          style={{
            backgroundColor: settings.showLiteralSubtext ? 'var(--accent-soft)' : 'var(--bg-subtle)',
            borderColor: settings.showLiteralSubtext ? 'var(--accent)' : 'var(--border-subtle)',
            color: settings.showLiteralSubtext ? 'var(--accent)' : 'var(--text-primary)',
          }}
        >
          <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          <span>Literal Subtext: {settings.showLiteralSubtext ? 'Shown' : 'Hidden'}</span>
        </button>
      </div>

      {/* Typography Sliders */}
      <div
        className="mt-4 grid grid-cols-1 gap-4 border-t pt-4 sm:grid-cols-2 lg:grid-cols-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="font-family-select" className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
            <Type className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Typeface</span>
          </label>
          <select
            id="font-family-select"
            value={settings.fontFamily}
            onChange={(e) =>
              onUpdateSettings({
                fontFamily: e.target.value as SensorySettings['fontFamily'],
              })
            }
            className="min-h-[44px] rounded-lg border px-3 py-2 text-sm font-medium"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <option value="hyperlegible">Atkinson Hyperlegible</option>
            <option value="opendyslexic">OpenDyslexic</option>
            <option value="sans">Inter Sans-Serif</option>
            <option value="mono">Monospace</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="font-size-range" className="flex justify-between text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
            <span>Font Size</span>
            <span>{settings.fontSizePx}px</span>
          </label>
          <input
            id="font-size-range"
            type="range"
            min={16}
            max={26}
            step={1}
            value={settings.fontSizePx}
            onChange={(e) => onUpdateSettings({ fontSizePx: Number(e.target.value) })}
            className="min-h-[44px] w-full cursor-pointer accent-[var(--accent)]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="line-height-range" className="flex justify-between text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
            <span>Line Spacing</span>
            <span>{settings.lineHeight.toFixed(2)}</span>
          </label>
          <input
            id="line-height-range"
            type="range"
            min={1.5}
            max={2.2}
            step={0.05}
            value={settings.lineHeight}
            onChange={(e) => onUpdateSettings({ lineHeight: Number(e.target.value) })}
            className="min-h-[44px] w-full cursor-pointer accent-[var(--accent)]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="letter-spacing-range" className="flex justify-between text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
            <span>Letter / Word Air</span>
            <span>+{settings.letterSpacingEm.toFixed(2)}em</span>
          </label>
          <input
            id="letter-spacing-range"
            type="range"
            min={0}
            max={0.12}
            step={0.01}
            value={settings.letterSpacingEm}
            onChange={(e) => {
              const letterSpacingEm = Number(e.target.value);
              onUpdateSettings({
                letterSpacingEm,
                wordSpacingEm: Number((0.04 + letterSpacingEm * 1.8).toFixed(2)),
              });
            }}
            className="min-h-[44px] w-full cursor-pointer accent-[var(--accent)]"
          />
        </div>
      </div>

      {/* Irlen Pastel Tint Selector */}
      <div
        className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
          <Palette className="h-4 w-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
          <span>Irlen Surface Tint:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Irlen surface tint presets">
          {[
            { label: 'Preset Default', hex: undefined },
            { label: 'Soft Rose', hex: '#F6E8EA' },
            { label: 'Soft Sky', hex: '#E8F1F8' },
            { label: 'Soft Mint', hex: '#E8F5EE' },
            { label: 'Warm Peach', hex: '#F9EFE4' },
          ].map((tint) => {
            const isActive = (settings.customTintHex ?? undefined) === tint.hex;
            return (
              <button
                key={tint.label}
                type="button"
                aria-pressed={isActive}
                onClick={() => onUpdateSettings({ customTintHex: tint.hex })}
                className="sensory-transition inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                  color: isActive ? 'var(--accent)' : 'var(--text-primary)',
                }}
              >
                {tint.hex && (
                  <span
                    aria-hidden="true"
                    className="inline-block h-3.5 w-3.5 rounded-full border"
                    style={{
                      backgroundColor: tint.hex,
                      borderColor: 'var(--border-subtle)',
                    }}
                  />
                )}
                <span>{tint.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
