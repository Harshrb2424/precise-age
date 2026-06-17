import React from 'react';
import { SlidingDigit } from './SlidingDigit';

interface GradientOdometerProps {
  value: string;
  className?: string;
  fromColor?: string; // Hex color
  toColor?: string; // Hex color
}

export const GradientOdometer: React.FC<GradientOdometerProps> = ({
  value,
  className = 'font-modern font-black tracking-tight leading-none',
  fromColor = '#34d399', // Emerald 400
  toColor = '#a855f7', // Purple 500
}) => {
  const chars = value.split('');
  const total = chars.length;

  const hexToRgb = (hex: string) => {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    const fullHex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 52, g: 211, b: 153 }; // fallback emerald-400
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return '#' + [r, g, b].map(x => {
      const hex = Math.min(255, Math.max(0, x)).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('');
  };

  const startRgb = hexToRgb(fromColor);
  const endRgb = hexToRgb(toColor);

  const getColorForIndex = (index: number) => {
    if (total <= 1) return fromColor;
    const ratio = index / (total - 1);
    const r = Math.round(startRgb.r + (endRgb.r - startRgb.r) * ratio);
    const g = Math.round(startRgb.g + (endRgb.g - startRgb.g) * ratio);
    const b = Math.round(startRgb.b + (endRgb.b - startRgb.b) * ratio);
    return rgbToHex(r, g, b);
  };

  return (
    <div className={`flex items-center select-none ${className}`}>
      {chars.map((char, idx) => (
        <SlidingDigit 
          key={`${char}-${idx}`} 
          value={char} 
          color={getColorForIndex(idx)} 
        />
      ))}
    </div>
  );
};
