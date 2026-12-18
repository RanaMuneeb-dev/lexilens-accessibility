import React, { useEffect, useState } from 'react';

interface ReadingRulerProps {
  enabled: boolean;
}

export const ReadingRuler: React.FC<ReadingRulerProps> = ({ enabled }) => {
  const [rulerY, setRulerY] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.round(window.innerHeight * 0.42) : 320
  );

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      setRulerY(e.clientY);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName.toLowerCase();
      if (tag === 'textarea' || tag === 'input') return;

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setRulerY((prev) => Math.max(48, prev - 36));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setRulerY((prev) => Math.min(window.innerHeight - 48, prev + 36));
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [enabled]);

  if (!enabled) return null;

  const halfBand = 48;
  const topHeight = Math.max(0, rulerY - halfBand);
  const bottomTop = rulerY + halfBand;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    >
      <div
        className="fixed left-0 right-0 top-0"
        style={{
          height: `${topHeight}px`,
          backgroundColor: 'rgba(0, 0, 0, 0.28)',
        }}
      />
      <div
        className="fixed left-0 right-0 border-y"
        style={{
          top: `${topHeight}px`,
          height: `${halfBand * 2}px`,
          borderColor: 'var(--accent)',
        }}
      />
      <div
        className="fixed bottom-0 left-0 right-0"
        style={{
          top: `${bottomTop}px`,
          backgroundColor: 'rgba(0, 0, 0, 0.28)',
        }}
      />
    </div>
  );
};
