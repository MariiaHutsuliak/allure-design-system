import React from 'react';

// Контури експортовані з Figma-компонента; колір успадковується (currentColor)
const Svg = ({ d, box = '0 0 20 20', size = 20, w = 1.5 }: { d: string; box?: string; size?: number; w?: number }) => (
  <svg width={size} height={size} viewBox={box} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d={d} />
  </svg>
);

export const DollarIcon = () => (
  <Svg box="14 14 20 20" d="M19 27.33c0 1.84 1.49 3.33 3.33 3.33h3.34a3.33 3.33 0 0 0 0-6.66h-3.34a3.33 3.33 0 0 1 0-6.67h3.34c1.84 0 3.33 1.49 3.33 3.34M24 15.67v16.66" />
);
export const HelpIcon = () => (
  <Svg d="M7.58 7.5a2.5 2.5 0 0 1 4.86.83c0 1.67-2.5 2.5-2.5 2.5M10 14.17h.01M18.33 10a8.33 8.33 0 1 1-16.66 0 8.33 8.33 0 0 1 16.66 0Z" />
);
export const QuestionBadgeIcon = HelpIcon;
export const CheckIcon = () => <Svg box="14 14 20 20" w={1.7} d="M31 19l-9.62 10L17 24.45" />;
export const TrophyIcon = () => (
  <Svg box="14 14 20 20" d="M24 26.5c-2.76 0-5-2.24-5-5v-5.1c0-.45.28-.73.73-.73h8.54c.45 0 .73.28.73.73v5.1c0 2.76-2.24 5-5 5Zm0 0V29M29 17.33h3.33V19a3.33 3.33 0 0 1-3.33 3.33M19 17.33h-3.33V19A3.33 3.33 0 0 0 19 22.33M20.2 32.33h7.6c.2 0 .37-.16.37-.37A2.96 2.96 0 0 0 25.2 29h-2.4a2.96 2.96 0 0 0-2.97 2.96c0 .21.17.37.37.37Z" />
);
export const MinusIcon = () => <Svg box="16 16 20 20" d="M20.17 26h11.66" />;
export const PlusIcon = () => <Svg box="16 16 20 20" d="M26 20.17v11.66M20.17 26h11.66" />;
