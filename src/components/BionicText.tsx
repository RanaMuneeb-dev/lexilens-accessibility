import React from 'react';

interface BionicTextProps {
  text: string;
  enabled: boolean;
  activeCharIndex?: number;
}

interface Token {
  value: string;
  start: number;
  end: number;
  isWord: boolean;
}

function tokenizeWithOffsets(text: string): Token[] {
  const tokens: Token[] = [];
  const regex = /(\S+|\s+)/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const value = match[0];
    const start = match.index;
    const end = start + value.length;
    tokens.push({
      value,
      start,
      end,
      isWord: !/^\s+$/.test(value),
    });
  }

  return tokens;
}

function getBoldPrefixLength(wordLength: number): number {
  if (wordLength <= 1) return 1;
  if (wordLength <= 3) return 1;
  return Math.ceil(wordLength * 0.4);
}

export const BionicText: React.FC<BionicTextProps> = ({
  text,
  enabled,
  activeCharIndex,
}) => {
  const hasActiveIndex =
    typeof activeCharIndex === 'number' && activeCharIndex >= 0;

  if (!enabled && !hasActiveIndex) {
    return <span>{text}</span>;
  }

  const tokens = tokenizeWithOffsets(text);

  return (
    <span>
      {tokens.map((token, idx) => {
        if (!token.isWord) {
          return <React.Fragment key={idx}>{token.value}</React.Fragment>;
        }

        const isSpoken =
          hasActiveIndex &&
          activeCharIndex >= token.start &&
          activeCharIndex < token.end;

        const highlightClass = isSpoken
          ? 'rounded px-0.5 bg-[var(--highlight-word)] text-[var(--highlight-word-text)]'
          : '';

        if (!enabled) {
          return (
            <span key={idx} className={highlightClass}>
              {token.value}
            </span>
          );
        }

        const boldLen = getBoldPrefixLength(token.value.length);
        const boldPart = token.value.slice(0, boldLen);
        const restPart = token.value.slice(boldLen);

        return (
          <span key={idx} className={highlightClass}>
            <strong className="font-bold opacity-100">{boldPart}</strong>
            <span className="font-normal opacity-90">{restPart}</span>
          </span>
        );
      })}
    </span>
  );
};
