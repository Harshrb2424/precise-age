import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { calculateTemporalMetrics, type TemporalMetrics } from '../utils/temporalEngine';
import { SlidingDigit } from './SlidingDigit';

export const YearDetail: React.FC = () => {
  const navigate = useNavigate();
  const { dob } = useParams<{ dob: string }>();
  const [metrics, setMetrics] = useState<TemporalMetrics | null>(null);

  useEffect(() => {
    const bday = dob ? new Date(dob) : new Date('2000-01-01');
    let animId: number;

    const tick = () => {
      setMetrics(calculateTemporalMetrics(bday));
      animId = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(animId);
  }, [dob]);

  if (!metrics) {
    return (
      <div className="flex h-[400px] items-center justify-center text-sm font-semibold text-[var(--text-muted)] animate-pulse">
        Calculating Year Progress...
      </div>
    );
  }

  const currentYear = new Date().getFullYear();
  
  const quarters = [
    { name: 'Q1 (Jan - Mar)', progress: Math.min(100, Math.max(0, ((metrics.daysIntoYear) / 90) * 100)) },
    { name: 'Q2 (Apr - Jun)', progress: Math.min(100, Math.max(0, ((metrics.daysIntoYear - 90) / 91) * 100)) },
    { name: 'Q3 (Jul - Sep)', progress: Math.min(100, Math.max(0, ((metrics.daysIntoYear - 181) / 92) * 100)) },
    { name: 'Q4 (Oct - Dec)', progress: Math.min(100, Math.max(0, ((metrics.daysIntoYear - 273) / 92) * 100)) },
  ];

  return (
    <div className="flex flex-col gap-6 text-left pb-12">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <button 
          onClick={() => navigate(dob ? `/${dob}` : '/')}
          className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] hover:text-emerald-500 transition-colors w-fit cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to Overview</span>
        </button>
        <div className="flex flex-col">
          <h1 className="text-3xl font-extrabold tracking-tight font-display bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Annual Journey Progress
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            A granular breakdown of the current calendar year's orbital progression in real-time.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Left: Giant Progress Circular Gauge */}
        <div className="lg:col-span-1 glass-card rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-6">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="70" className="stroke-[var(--bg-ring-track)] fill-transparent" strokeWidth="10" />
              <circle 
                cx="80" 
                cy="80" 
                r="70" 
                className="fill-transparent stroke-linecap-round" 
                strokeWidth="10"
                stroke="url(#yearDetailGradient)"
                strokeDasharray="439.8"
                strokeDashoffset={439.8 - (metrics.yearProgress / 100) * 439.8}
                style={{ filter: 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.6))' }}
              />
              <defs>
                <linearGradient id="yearDetailGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <div className="text-xl sm:text-2xl font-black font-modern tracking-tight leading-none flex items-center select-none text-emerald-500">
                {metrics.yearProgress.toFixed(6).split('').map((char, idx) => (
                  <SlidingDigit key={`year-${idx}`} value={char} />
                ))}
                <span className="text-sm font-bold ml-0.5">%</span>
              </div>
            </div>
          </div>

          <div className="text-xs text-[var(--text-secondary)]">
            {metrics.totalDaysInYear - metrics.daysIntoYear} days remaining in {currentYear}
          </div>
        </div>

        {/* Right: Quarters and Stats */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-6 justify-between">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase border-b border-[var(--border-card)] pb-3">Quarterly Expirations</span>
            
            <div className="flex flex-col gap-4">
              {quarters.map((q) => (
                <div key={q.name} className="flex flex-col gap-1.5 text-xs">
                  <div className="flex justify-between font-semibold">
                    <span className="text-[var(--text-secondary)] font-medium">{q.name}</span>
                    <span className="text-emerald-500 font-modern font-black text-sm">{q.progress.toFixed(2)}%</span>
                  </div>
                  <div className="w-full h-2 bg-[var(--bg-ring-track)] rounded-full overflow-hidden p-[1px] border border-white/5">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-300"
                      style={{ width: `${q.progress}%`, boxShadow: '0 0 10px rgba(16, 185, 129, 0.45)' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-[var(--border-card)] pt-6 text-center text-xs">
            <div className="flex flex-col">
              <span className="text-[var(--text-muted)]">Days Completed</span>
              <span className="text-lg font-black mt-1 text-emerald-500">{metrics.daysIntoYear}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[var(--text-muted)]">Days Total</span>
              <span className="text-lg font-black mt-1 text-[var(--text-primary)]">{metrics.totalDaysInYear}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
