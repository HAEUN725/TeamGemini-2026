import React from 'react';

type SegmentKey = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g';

/**
 * Standard 7-segment display bitmaps:
 *  - '6' includes top bar 'a' (6 lit segments)
 *  - '9' includes bottom bar 'd' (6 lit segments)
 *  - '7' has a, b, c (3 lit segments)
 */
const DIGIT_SEGMENTS: Record<string, SegmentKey[]> = {
  '0': ['a', 'b', 'c', 'd', 'e', 'f'],
  '1': ['b', 'c'],
  '2': ['a', 'b', 'g', 'e', 'd'],
  '3': ['a', 'b', 'g', 'c', 'd'],
  '4': ['f', 'g', 'b', 'c'],
  '5': ['a', 'f', 'g', 'c', 'd'],
  '6': ['a', 'f', 'e', 'd', 'c', 'g'],
  '7': ['a', 'b', 'c'],
  '8': ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
  '9': ['a', 'b', 'c', 'd', 'f', 'g'],
};

const SEGMENT_PATHS: Record<SegmentKey, string> = {
  a: 'M 7 3 L 25 3 L 22 6 L 10 6 Z',
  b: 'M 26 4 L 29 7 L 29 22 L 26 25 L 23 22 L 23 7 Z',
  c: 'M 26 27 L 29 30 L 29 45 L 26 48 L 23 45 L 23 30 Z',
  d: 'M 7 49 L 10 46 L 22 46 L 25 49 Z',
  e: 'M 6 27 L 9 30 L 9 45 L 6 48 L 3 45 L 3 30 Z',
  f: 'M 6 4 L 9 7 L 9 22 L 6 25 L 3 22 L 3 7 Z',
  g: 'M 7 26 L 10 23 L 22 23 L 25 26 L 22 29 L 10 29 Z',
};

const ALL_SEGMENTS: SegmentKey[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];

interface SevenSegmentDisplayProps {
  value: string;
  size?: 'sm' | 'md' | 'lg';
  accent?: boolean;
}

export const SevenSegmentDisplay: React.FC<SevenSegmentDisplayProps> = ({
  value,
  size = 'md',
  accent = false,
}) => {
  const digitWidth = size === 'sm' ? 20 : size === 'lg' ? 32 : 26;
  const digitHeight = Math.round(digitWidth * (52 / 32));
  const litColor = accent ? '#B8FF65' : '#EAECEF';
  const unlitColor = 'rgba(234, 236, 239, 0.08)';

  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-2 bg-[#0C0E12] border border-[#EAECEF]/10 rounded-md"
      role="img"
      aria-label={`7세그먼트 표시 숫자 ${value}`}
    >
      {value.split('').map((digit, index) => {
        const active = new Set(DIGIT_SEGMENTS[digit] ?? []);
        return (
          <svg
            key={`${digit}-${index}`}
            width={digitWidth}
            height={digitHeight}
            viewBox="0 0 32 52"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            {ALL_SEGMENTS.map((seg) => (
              <path
                key={seg}
                d={SEGMENT_PATHS[seg]}
                fill={active.has(seg) ? litColor : unlitColor}
              />
            ))}
          </svg>
        );
      })}
    </div>
  );
};
