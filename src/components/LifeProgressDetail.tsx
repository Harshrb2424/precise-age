import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Activity, Hourglass, ShieldAlert } from 'lucide-react';
import { useTemporalMetrics } from '../hooks/useTemporalMetrics';
import { MILLISECONDS_IN_YEAR } from '../utils/temporalEngine';
import { SlidingDigit } from './SlidingDigit';

export const LifeProgressDetail: React.FC = () => {
  const { dob } = useParams<{ dob: string }>();
  const navigate = useNavigate();
  const [lifespan, setLifespan] = useState(75);
  
  const metrics = useTemporalMetrics(dob || null, lifespan);

  if (!dob || !metrics) {
    return (
      <div className="flex h-[400px] items-center justify-center text-sm font-semibold text-[var(--text-muted)] animate-pulse">
        Initializing Life Progress Dashboard...
      </div>
    );
  }

  const integerLife = Math.floor(metrics.lifeProgress);
  const decimalLife = (metrics.lifeProgress - integerLife).toFixed(8).substring(1);

  // Calculate year/month/day/hour breakdown of remaining time
  const remainingDaysTotal = Math.floor(metrics.yearsRemaining * 365.2425);
  
  // Create life grid data
  const totalYears = lifespan;
  const elapsedYears = Math.floor(metrics.preciseAge);
  const currentYearIndex = elapsedYears; // 0-indexed

  return (
    <div className="flex-1 flex flex-col gap-6 pb-12 text-left animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <button 
          onClick={() => navigate(`/${dob}`)}
          className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] hover:text-emerald-500 transition-colors w-fit cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to Overview</span>
        </button>
        <div className="flex flex-col">
          <h1 className="text-3xl font-extrabold tracking-tight font-display bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Life Progress Timeline
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Visualize your overall lifetime journey, adjust custom milestones, and project time horizons.
          </p>
        </div>
      </div>

      {/* Main Odometer Display */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative overflow-hidden bg-gradient-to-br from-emerald-500/5 to-transparent">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col gap-3 items-start z-10">
          <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Lifetime Expiration</span>
          
          <div className="text-4xl sm:text-5xl lg:text-7xl font-black font-modern tracking-tight leading-none flex items-center select-none text-emerald-500">
            {integerLife.toString().split('').map((char, idx) => (
              <SlidingDigit key={`life-int-${idx}`} value={char} />
            ))}
            {decimalLife.split('').map((char, idx) => (
              <SlidingDigit key={`life-dec-${idx}`} value={char} />
            ))}
            <span className="text-2xl sm:text-3xl lg:text-4xl font-bold ml-1 text-emerald-400">%</span>
          </div>
          
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            of your projected <strong className="text-[var(--text-primary)]">{lifespan}-year</strong> lifespan has expired.
          </p>
        </div>

        {/* Dynamic Lifespan Controller */}
        <div className="glass-card bg-[var(--bg-secondary)]/50 rounded-2xl p-5 border border-[var(--border-card)] w-full md:w-72 flex flex-col gap-4 text-left z-10">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--text-primary)]">Custom Lifespan</span>
            <span className="text-emerald-500 font-extrabold font-mono text-sm">{lifespan} Years</span>
          </div>
          <input 
            type="range" 
            min="40" 
            max="120" 
            value={lifespan} 
            onChange={(e) => setLifespan(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-[var(--bg-ring-track)] rounded-lg appearance-none"
          />
          <div className="flex justify-between text-[9px] text-[var(--text-muted)] font-bold uppercase tracking-wider">
            <span>40 yrs</span>
            <span>Estimated average: 75-80</span>
            <span>120 yrs</span>
          </div>
        </div>
      </section>

      {/* Grid: Life Visualizer Grid & Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Left: Life Calendar Grid (col-span-2) */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase border-b border-[var(--border-card)] pb-3 flex items-center gap-1.5">
              <Activity size={14} className="text-emerald-500" />
              <span>Life Calendar (Each box represents 1 Year)</span>
            </span>
          </div>

          <div className="grid grid-cols-10 gap-2.5 sm:gap-4 my-2">
            {Array.from({ length: totalYears }).map((_, idx) => {
              const isLived = idx < elapsedYears;
              const isCurrent = idx === currentYearIndex;
              
              let bgClass = "bg-[var(--bg-ring-track)]/30 border-[var(--border-card)]";
              let glowStyle = {};
              
              if (isLived) {
                bgClass = "bg-gradient-to-tr from-emerald-600 to-teal-500 border-emerald-500/30 text-white";
              } else if (isCurrent) {
                bgClass = "bg-gradient-to-tr from-teal-500 to-purple-500 border-teal-400 text-white animate-pulse";
                glowStyle = { boxShadow: "0 0 10px rgba(20,184,166,0.5)" };
              }
              
              return (
                <div 
                  key={idx} 
                  className={`aspect-square rounded-xl border flex flex-col items-center justify-center relative group transition-all duration-300 hover:scale-105 ${bgClass}`}
                  style={glowStyle}
                >
                  <span className="text-[10px] sm:text-xs font-black font-mono">
                    {idx + 1}
                  </span>
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 border border-slate-700 text-white text-[8px] font-bold rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                    {isLived ? `Year ${idx + 1} Lived` : isCurrent ? `Year ${idx + 1} in Progress (${((metrics.preciseAge - elapsedYears) * 100).toFixed(1)}%)` : `Year ${idx + 1} Future`}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-4 flex-wrap text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)] pt-3 border-t border-[var(--border-card)]/30">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-gradient-to-tr from-emerald-600 to-teal-500" />
              <span>Years Lived ({elapsedYears})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-gradient-to-tr from-teal-500 to-purple-500 animate-pulse" />
              <span>Current Year</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-[var(--bg-ring-track)]/30 border border-[var(--border-card)]" />
              <span>Future Years ({totalYears - elapsedYears - 1 > 0 ? totalYears - elapsedYears - 1 : 0})</span>
            </div>
          </div>
        </div>

        {/* Right: Time Ledger / Remaining Projection */}
        <div className="lg:col-span-1 glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-6 justify-between">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase border-b border-[var(--border-card)] pb-3 flex items-center gap-1.5">
              <Hourglass size={14} className="text-purple-500" />
              <span>Lifetime Projection</span>
            </span>

            <div className="flex flex-col gap-3.5">
              <div className="flex justify-between items-center text-xs py-1 border-b border-[var(--border-card)]/10">
                <span className="text-[var(--text-secondary)] font-medium">Years Lived</span>
                <span className="text-emerald-500 font-bold font-mono">{metrics.preciseAge.toFixed(4)} yrs</span>
              </div>
              <div className="flex justify-between items-center text-xs py-1 border-b border-[var(--border-card)]/10">
                <span className="text-[var(--text-secondary)] font-medium">Estimated Remaining</span>
                <span className="text-purple-400 font-bold font-mono">{metrics.yearsRemaining.toFixed(4)} yrs</span>
              </div>
              <div className="flex justify-between items-center text-xs py-1 border-b border-[var(--border-card)]/10">
                <span className="text-[var(--text-secondary)] font-medium">Days remaining</span>
                <span className="text-[var(--text-primary)] font-bold font-mono">{remainingDaysTotal.toLocaleString()} days</span>
              </div>
              <div className="flex justify-between items-center text-xs py-1">
                <span className="text-[var(--text-secondary)] font-medium">Estimated End Year</span>
                <span className="text-[var(--text-primary)] font-bold font-mono">
                  {new Date(new Date(dob).getTime() + lifespan * MILLISECONDS_IN_YEAR).getFullYear()}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-4 flex flex-col gap-2 mt-4 text-xs">
            <div className="flex items-center gap-2 text-amber-500 font-bold">
              <ShieldAlert size={14} />
              <span>Note on Projections</span>
            </div>
            <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">
              Estimates are mathematical projections. Human lifespans are governed by genetics, environment, and choice. Use this countdown to build daily intentionality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
