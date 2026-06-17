import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { calculateTemporalMetrics, type TemporalMetrics } from '../utils/temporalEngine';
import { SlidingDigit } from './SlidingDigit';

export const StandaloneWidget: React.FC = () => {
  const [searchParams] = useSearchParams();
  const type = searchParams.get('type') || 'age';
  const dobParam = searchParams.get('dob') || '2004-05-11';
  const themeParam = searchParams.get('theme') || 'dark';
  const colorParam = searchParams.get('color') || '#22c55e';
  const titleParam = searchParams.get('title') || '';

  const [metrics, setMetrics] = useState<TemporalMetrics | null>(null);

  // Set page body background style for widget context
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeParam);
    document.body.style.background = 'transparent';
    document.body.style.margin = '0';
    document.body.style.padding = '0';
  }, [themeParam]);

  // Run ticking loop
  useEffect(() => {
    const dob = new Date(dobParam);
    if (isNaN(dob.getTime())) return;

    let animId: number;

    const tick = () => {
      setMetrics(calculateTemporalMetrics(dob));
      animId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [dobParam]);

  if (!metrics) {
    return (
      <div className="flex h-screen items-center justify-center text-xs font-semibold text-[var(--text-muted)]">
        Loading widget...
      </div>
    );
  }

  const integerAge = Math.floor(metrics.preciseAge);
  const decimalAge = (metrics.preciseAge - integerAge).toFixed(8).substring(1);

  // Get custom/default title
  const displayTitle = titleParam || (
    type === 'age' ? 'Precise Age' :
    type === 'year' ? 'Year Progress' :
    type === 'birthday' ? 'Birthday Countdown' : 'Countdown'
  );

  return (
    <div 
      className="w-full h-full min-h-[220px] p-6 glass-card rounded-2xl flex flex-col justify-between select-none text-left"
      style={{
        borderColor: `${colorParam}15`,
        boxShadow: `0 8px 32px 0 ${themeParam === 'dark' ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.05)'}`
      }}
    >
      {/* Widget Header */}
      <div className="flex items-center justify-between border-b border-[var(--border-card)]/50 pb-2.5">
        <span className="text-xs font-bold tracking-widest uppercase" style={{ color: colorParam }}>
          {displayTitle}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: colorParam }} />
          <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Live</span>
        </div>
      </div>

      {/* Widget Content Body */}
      <div className="flex-1 flex flex-col justify-center py-4">
        {type === 'age' && (
          <div className="flex flex-col gap-1">
            <div className="text-3xl font-black font-modern tracking-tight flex items-center select-none" style={{ color: colorParam }}>
              {integerAge.toString().split('').map((char, idx) => (
                <SlidingDigit key={`int-${idx}`} value={char} />
              ))}
              {decimalAge.split('').map((char, idx) => (
                <SlidingDigit key={`dec-${idx}`} value={char} />
              ))}
            </div>
            <span className="text-[11px] text-[var(--text-secondary)]">
              That's {metrics.years}y, {metrics.months}m, {metrics.days}d, {metrics.hours}h, {metrics.minutes}m
            </span>
          </div>
        )}

        {type === 'year' && (
          <div className="flex items-center gap-6">
            <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" className="stroke-[var(--bg-ring-track)] fill-transparent" strokeWidth="8" />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="42" 
                  className="fill-transparent stroke-linecap-round transition-all" 
                  strokeWidth="8"
                  stroke={colorParam}
                  strokeDasharray="263.89"
                  strokeDashoffset={263.89 - (metrics.yearProgress / 100) * 263.89}
                />
              </svg>
              <div className="absolute text-xs font-black font-mono" style={{ color: 'var(--text-primary)' }}>
                {Math.floor(metrics.yearProgress)}%
              </div>
            </div>
            <div className="flex flex-col gap-1 text-xs">
              <span className="font-bold" style={{ color: 'var(--text-primary)' }}>{new Date().getFullYear()} Progress</span>
              <span className="text-[var(--text-secondary)]">{metrics.yearProgress.toFixed(4)}%</span>
              <span className="text-[var(--text-muted)]">{metrics.daysIntoYear} of {metrics.totalDaysInYear} days</span>
            </div>
          </div>
        )}

        {(type === 'birthday' || type === 'countdown') && (
          <div className="flex flex-col gap-3">
            {type === 'birthday' && (
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                Next Birthday: {metrics.nextBirthday.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
              </span>
            )}
            <div className="grid grid-cols-4 gap-2 text-center max-w-[280px]">
              <div className="flex flex-col bg-[var(--bg-secondary)] py-1.5 px-2 rounded-lg border border-[var(--border-card)]/50">
                <span className="text-sm font-black font-mono" style={{ color: 'var(--text-primary)' }}>{metrics.nextBirthday.days}</span>
                <span className="text-[8px] text-[var(--text-muted)] uppercase tracking-wider">days</span>
              </div>
              <div className="flex flex-col bg-[var(--bg-secondary)] py-1.5 px-2 rounded-lg border border-[var(--border-card)]/50">
                <span className="text-sm font-black font-mono" style={{ color: 'var(--text-primary)' }}>{metrics.nextBirthday.hours.toString().padStart(2, '0')}</span>
                <span className="text-[8px] text-[var(--text-muted)] uppercase tracking-wider">hours</span>
              </div>
              <div className="flex flex-col bg-[var(--bg-secondary)] py-1.5 px-2 rounded-lg border border-[var(--border-card)]/50">
                <span className="text-sm font-black font-mono" style={{ color: 'var(--text-primary)' }}>{metrics.nextBirthday.minutes.toString().padStart(2, '0')}</span>
                <span className="text-[8px] text-[var(--text-muted)] uppercase tracking-wider">mins</span>
              </div>
              <div className="flex flex-col bg-[var(--bg-secondary)] py-1.5 px-2 rounded-lg border border-[var(--border-card)]/50">
                <span className="text-sm font-black font-mono" style={{ color: 'var(--text-primary)' }}>{metrics.nextBirthday.seconds.toString().padStart(2, '0')}</span>
                <span className="text-[8px] text-[var(--text-muted)] uppercase tracking-wider">secs</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Widget Footer */}
      <div className="flex items-center justify-between border-t border-[var(--border-card)]/50 pt-2 text-[8px] font-bold text-[var(--text-muted)] uppercase tracking-widest">
        <span>time.harshrb.in</span>
        <span style={{ color: colorParam }}>Temporal Widget</span>
      </div>
    </div>
  );
};
