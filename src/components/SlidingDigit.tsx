import React from 'react';

interface SlidingDigitProps {
  value: string;
  color?: string;
  colorClass?: string;
}

export const SlidingDigit: React.FC<SlidingDigitProps> = ({ value, color, colorClass = '' }) => {
  const isNumeric = !isNaN(parseInt(value, 10));

  if (!isNumeric) {
    return (
      <span className={`${colorClass} px-0.5 select-none`} style={{ color }}>
        {value}
      </span>
    );
  }

  const digit = parseInt(value, 10);

  return (
    <span className="inline-block relative overflow-hidden h-[1em] w-[0.55em] text-center align-middle select-none">
      <span 
        className={`absolute left-0 top-0 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${colorClass}`}
        style={{
          transform: `translateY(-${digit * 10}%)`,
          height: '1000%', // 10 digits
          width: '100%',
          color: color
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span 
            key={n} 
            className="h-[10%] flex items-center justify-center font-black leading-none"
          >
            {n}
          </span>
        ))}
      </span>
    </span>
  );
};
