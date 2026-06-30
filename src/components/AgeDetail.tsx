import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Award, ArrowLeft, Globe2 } from 'lucide-react';
import { useTemporalMetrics } from '../hooks/useTemporalMetrics';
import { calculatePlanetAges } from '../utils/temporalEngine';
import { SlidingDigit } from './SlidingDigit';

export const AgeDetail: React.FC = () => {
  const { dob } = useParams<{ dob: string }>();
  const navigate = useNavigate();
  const metrics = useTemporalMetrics(dob || null);

  if (!dob || !metrics) {
    return (
      <div className="flex h-[400px] items-center justify-center text-sm font-semibold text-[var(--text-muted)] animate-pulse">
        Initializing Age Dashboard...
      </div>
    );
  }

  const integerAge = Math.floor(metrics.preciseAge);
  const decimalAge = (metrics.preciseAge - integerAge).toFixed(8).substring(1);

  const planetAges = calculatePlanetAges(metrics.preciseAge);

  const getPlanetIcon = (planetName: string) => {
    switch (planetName) {
      case 'Mercury':
        return <span className="w-2.5 h-2.5 rounded-full bg-gray-500 flex-shrink-0" />;
      case 'Venus':
        return <span className="w-2.5 h-2.5 rounded-full bg-amber-600 flex-shrink-0" />;
      case 'Earth':
        return <span className="w-2.5 h-2.5 rounded-full bg-blue-500 flex-shrink-0" />;
      case 'Mars':
        return <span className="w-2.5 h-2.5 rounded-full bg-red-600 flex-shrink-0" />;
      case 'Jupiter':
        return <span className="w-2.5 h-2.5 rounded-full bg-amber-800 flex-shrink-0" />;
      case 'Saturn':
        return (
          <span className="relative w-3 h-3 flex items-center justify-center flex-shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
            <span className="absolute w-4 h-0.5 border border-yellow-400/80 rounded-full transform -rotate-12" />
          </span>
        );
      default:
        return <span className="w-2.5 h-2.5 rounded-full bg-gray-500 flex-shrink-0" />;
    }
  };

  const milestonesList = [
    { title: '10,000 Days Lived', targetDays: 10000, value: new Date(new Date(dob).getTime() + 10000 * 24 * 60 * 60 * 1000) },
    { title: '15,000 Days Lived', targetDays: 15000, value: new Date(new Date(dob).getTime() + 15000 * 24 * 60 * 60 * 1000) },
    { title: '20,000 Days Lived', targetDays: 20000, value: new Date(new Date(dob).getTime() + 20000 * 24 * 60 * 60 * 1000) },
    { title: '1,000,000,000 Seconds Lived', targetSeconds: 1000000000, value: new Date(new Date(dob).getTime() + 1000000000 * 1000) },
  ];

  return (
    <div className="flex-1 flex flex-col gap-6 pb-12 text-left">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <button 
          onClick={() => navigate(`/${dob}`)}
          className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] hover:text-[#d6fb00] transition-colors w-fit cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to Overview</span>
        </button>
        <div className="flex flex-col">
          <h1 className="text-3xl font-extrabold tracking-tight font-display bg-gradient-to-r from-[#d6fb00] to-[#ecffb6] bg-clip-text text-transparent">
            Precise Age Timeline
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Real-time high-fidelity age odometer and astronomical alignments.
          </p>
        </div>
      </div>

      {/* Main Odometer Display */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-5 items-start relative overflow-hidden bg-gradient-to-br from-[#00545f]/20 via-[#00545f]/5 to-transparent border border-[#00545f]/20 shadow-[0_8px_32px_rgba(0,84,95,0.15)]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#d6fb00]/5 rounded-full blur-3xl pointer-events-none" />
        
        <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Ticking Counter</span>
        
        <div className="text-4xl sm:text-5xl lg:text-7xl font-black font-modern tracking-tight leading-none flex items-center select-none text-[#d6fb00] drop-shadow-[0_0_12px_rgba(214,251,0,0.35)]">
          {integerAge.toString().split('').map((char, idx) => (
            <SlidingDigit key={`int-${idx}`} value={char} />
          ))}
          {decimalAge.split('').map((char, idx) => (
            <SlidingDigit key={`dec-${idx}`} value={char} />
          ))}
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[#00545f]/20 pt-4 w-full">
          You have lived exactly <strong className="text-[#ecffb6] font-semibold">{metrics.daysLived.toLocaleString()}</strong> days, or <strong className="text-[#ecffb6] font-semibold">{metrics.hoursLived.toLocaleString()}</strong> hours, or <strong className="text-[#ecffb6] font-semibold">{metrics.secondsLived.toLocaleString()}</strong> seconds on Earth.
        </p>
      </section>

      {/* Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Planet Ages */}
        <div className="glass-card rounded-3xl p-6 flex flex-col gap-4 border border-[var(--border-card)]">
          <div className="flex items-center gap-2 text-[var(--text-muted)] border-b border-[var(--border-card)] pb-3">
            <Globe2 size={15} className="text-[#d6fb00]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">Cosmic Rotations</span>
          </div>
          <div className="flex flex-col gap-3">
            {planetAges.slice(0, 5).map((p) => (
              <div key={p.name} className="flex justify-between items-center text-xs py-1 border-b border-[#00545f]/10 last:border-none">
                <div className="flex items-center gap-2">
                  {getPlanetIcon(p.name)}
                  <span className="text-[var(--text-secondary)]">{p.name} Age</span>
                </div>
                <span className="text-[#d6fb00] font-mono font-bold">{p.age.toFixed(3)} years</span>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones list */}
        <div className="glass-card rounded-3xl p-6 flex flex-col gap-4 border border-[var(--border-card)]">
          <div className="flex items-center gap-2 text-[var(--text-muted)] border-b border-[var(--border-card)] pb-3">
            <Award size={15} className="text-[#d6fb00]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">Chronological Milestones</span>
          </div>
          <div className="flex flex-col gap-3">
            {milestonesList.map((m, idx) => {
              const isCompleted = m.value.getTime() < Date.now();
              return (
                <div key={idx} className="flex justify-between items-center text-xs py-1 border-b border-[#00545f]/10 last:border-none">
                  <div className="flex flex-col">
                    <span className="text-[var(--text-primary)] font-bold">{m.title}</span>
                    <span className="text-[9px] text-[var(--text-muted)]">
                      {m.value.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  {isCompleted ? (
                    <span className="text-[8px] font-bold text-[#d6fb00] bg-[#d6fb00]/10 border border-[#d6fb00]/25 px-2 py-0.5 rounded-full uppercase tracking-wider">Completed</span>
                  ) : (
                    <span className="text-[8px] font-bold text-[#ecffb6] bg-[#00545f]/20 border border-[#00545f]/40 px-2 py-0.5 rounded-full uppercase tracking-wider">Upcoming</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
