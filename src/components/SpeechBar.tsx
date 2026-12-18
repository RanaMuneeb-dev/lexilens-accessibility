import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';

interface SpeechBarProps {
  speechText: string;
  resetKey: string;
  onCharIndexChange: (charIndex: number | undefined) => void;
}

const SPEED_OPTIONS = [0.75, 1.0, 1.25, 1.5] as const;

export const SpeechBar: React.FC<SpeechBarProps> = ({
  speechText,
  resetKey,
  onCharIndexChange,
}) => {
  const [isSupported] = useState<boolean>(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [rate, setRate] = useState<number>(1.0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (!isSupported) return;
    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      const englishOrAll = available.filter((v) => v.lang.startsWith('en'));
      setVoices(englishOrAll.length > 0 ? englishOrAll : available);
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, [isSupported]);

  const stopSpeech = () => {
    if (isSupported) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setStatus('idle');
    onCharIndexChange(undefined);
  };

  useEffect(() => {
    stopSpeech();
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  const startSpeaking = (targetRate: number, voiceURI: string = selectedVoiceURI) => {
    if (!isSupported || !speechText.trim()) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.rate = targetRate;
    if (voiceURI) {
      const match = voices.find((v) => v.voiceURI === voiceURI);
      if (match) utterance.voice = match;
    }

    utterance.onboundary = (event: SpeechSynthesisEvent) => {
      if (event.name === 'word' || typeof event.charIndex === 'number') {
        onCharIndexChange(event.charIndex);
      }
    };

    utterance.onend = () => {
      setStatus('idle');
      onCharIndexChange(undefined);
      utteranceRef.current = null;
    };

    utterance.onerror = () => {
      setStatus('idle');
      onCharIndexChange(undefined);
      utteranceRef.current = null;
    };

    utteranceRef.current = utterance;
    setStatus('playing');
    window.speechSynthesis.speak(utterance);
  };

  const handlePlayPause = () => {
    if (!isSupported) return;

    if (status === 'idle') {
      startSpeaking(rate);
      return;
    }

    if (status === 'playing') {
      window.speechSynthesis.pause();
      setStatus('paused');
      return;
    }

    if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
    }
  };

  const handleRateChange = (newRate: number) => {
    setRate(newRate);
    if (status === 'playing' || status === 'paused') {
      startSpeaking(newRate);
    }
  };

  const handleVoiceChange = (newVoiceURI: string) => {
    setSelectedVoiceURI(newVoiceURI);
    if (status === 'playing' || status === 'paused') {
      startSpeaking(rate, newVoiceURI);
    }
  };

  if (!isSupported) {
    return (
      <div
        className="no-print rounded-xl border px-4 py-3 text-sm"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-muted)',
        }}
      >
        Auditory Sync (Web Speech API) is not supported in this browser.
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="Auditory Sync Player"
      className="sensory-transition no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
          <Volume2 className="h-4 w-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
          <span>Listen</span>
        </span>

        <button
          type="button"
          onClick={handlePlayPause}
          disabled={!speechText.trim()}
          className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold disabled:opacity-50"
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-contrast)',
          }}
        >
          {status === 'playing' ? (
            <>
              <Pause className="h-4 w-4" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{status === 'paused' ? 'Resume' : 'Read Aloud'}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={stopSpeech}
          disabled={status === 'idle'}
          aria-label="Stop reading aloud"
          className="sensory-transition inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-45"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          <span>Stop</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {voices.length > 0 && (
          <div className="flex items-center gap-1.5">
            <label htmlFor="tts-voice-select" className="sr-only">
              Speech Voice
            </label>
            <select
              id="tts-voice-select"
              value={selectedVoiceURI}
              onChange={(e) => handleVoiceChange(e.target.value)}
              className="min-h-[44px] max-w-[180px] rounded-lg border px-2.5 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <option value="">System Default Voice</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="flex items-center gap-1.5" role="group" aria-label="Reading speed">
          <span className="mr-1 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
            Speed
          </span>
          {SPEED_OPTIONS.map((option) => {
            const isSelected = rate === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleRateChange(option)}
                className="sensory-transition min-h-[44px] min-w-[48px] cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-bold"
                style={{
                  backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  borderColor: isSelected ? 'var(--accent)' : 'var(--border-subtle)',
                  color: isSelected ? 'var(--accent)' : 'var(--text-primary)',
                }}
              >
                {option.toFixed(option === 1 || option === 1.5 ? 1 : 2)}x
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
