import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Scale } from 'lucide-react';
import { useTemporalMetrics } from '../hooks/useTemporalMetrics';
import { calculatePlanetAges, PLANETARY_PERIODS, MILLISECONDS_IN_YEAR } from '../utils/temporalEngine';
import { SlidingDigit } from './SlidingDigit';

export const PlanetAgeDetail: React.FC = () => {
  const { dob } = useParams<{ dob: string }>();
  const navigate = useNavigate();
  const metrics = useTemporalMetrics(dob || null);

  const [weight, setWeight] = useState<string>('70');

  if (!dob || !metrics) {
    return (
      <div className="flex h-[400px] items-center justify-center text-sm font-semibold text-[var(--text-muted)] animate-pulse">
        Calculating Planetary Rotations...
      </div>
    );
  }

  const earthAge = metrics.preciseAge;
  const planetAges = calculatePlanetAges(earthAge);

  // Planetary configurations with gravity ratios and fun details
  const planetDataMap: Record<string, {
    gravity: number;
    color: string;
    periodDays: string;
    fact: string;
    glow: string;
  }> = {
    Mercury: {
      gravity: 0.38,
      color: 'bg-slate-500',
      periodDays: '88 Earth Days',
      fact: 'Fastest planet, completing an orbit in less than 3 months.',
      glow: 'shadow-slate-500/10'
    },
    Venus: {
      gravity: 0.9,
      color: 'bg-amber-600',
      periodDays: '225 Earth Days',
      fact: 'Spins backwards on its axis. A day is longer than its year!',
      glow: 'shadow-amber-500/10'
    },
    Mars: {
      gravity: 0.38,
      color: 'bg-red-600',
      periodDays: '687 Earth Days',
      fact: 'Has two moons and the largest volcano in the solar system.',
      glow: 'shadow-red-500/10'
    },
    Jupiter: {
      gravity: 2.53,
      color: 'bg-amber-800',
      periodDays: '12 Earth Years',
      fact: 'Twice as massive as all other planets combined. Has 95 moons!',
      glow: 'shadow-amber-800/10'
    },
    Saturn: {
      gravity: 1.06,
      color: 'bg-yellow-500',
      periodDays: '29 Earth Years',
      fact: 'Spectacular ring system made of billions of ice chunks.',
      glow: 'shadow-yellow-500/10'
    },
    Uranus: {
      gravity: 0.89,
      color: 'bg-cyan-400',
      periodDays: '84 Earth Years',
      fact: 'An ice giant that rotates on its side like a rolling ball.',
      glow: 'shadow-cyan-400/10'
    },
    Neptune: {
      gravity: 1.14,
      color: 'bg-blue-600',
      periodDays: '165 Earth Years',
      fact: 'Strongest winds in the solar system, up to 2,100 km/h!',
      glow: 'shadow-blue-600/10'
    }
  };

  const calculateWeightOnPlanet = (earthWeight: number, gravityRatio: number) => {
    if (isNaN(earthWeight)) return 0;
    return earthWeight * gravityRatio;
  };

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
            Planetary Age Engine
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Your exact decimal age, next birthdays, and weight across the solar system in real-time.
          </p>
        </div>
      </div>

      {/* Planetary Weight Calculator */}
      <section className="glass-card rounded-3xl p-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <Scale size={20} />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Gravity Engine</span>
            <span className="text-sm font-bold text-[var(--text-primary)]">Planetary Weight Calculator</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <span className="text-xs font-bold text-[var(--text-secondary)]">Your Weight (kg):</span>
          <input 
            type="number" 
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-24 px-3 py-1.5 text-xs rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 font-bold"
          />
        </div>
      </section>

      {/* Planetary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {planetAges.map((planet) => {
          const details = planetDataMap[planet.name] || {
            gravity: 1.0,
            color: 'bg-gray-500',
            periodDays: '1 Year',
            fact: 'Orbiting the Sun.',
            glow: 'shadow-gray-500/10'
          };
          
          const integerAge = Math.floor(planet.age);
          const decimalAge = (planet.age - integerAge).toFixed(8).substring(1);
          
          // Calculate next planet birthday
          const nextAge = Math.ceil(planet.age);
          const period = PLANETARY_PERIODS.find(p => p.name === planet.name)?.orbitalPeriod || 1;
          const birthDateMs = new Date(dob).getTime();
          const nextBirthdayMs = birthDateMs + (nextAge * period * MILLISECONDS_IN_YEAR);
          const nextBirthdayDate = new Date(nextBirthdayMs);
          
          const msRemaining = nextBirthdayMs - Date.now();
          const daysRemaining = Math.max(0, Math.floor(msRemaining / (1000 * 60 * 60 * 24)));

          return (
            <div 
              key={planet.name} 
              className={`glass-card rounded-3xl p-6 flex flex-col justify-between gap-5 relative overflow-hidden border border-[var(--border-card)] hover:border-emerald-500/20 transition-all duration-300 hover:shadow-lg ${details.glow}`}
            >
              {/* Orb color decoration */}
              <div className={`absolute top-0 right-0 w-32 h-32 rounded-full opacity-5 blur-2xl ${details.color}`} />
              
              <div className="flex justify-between items-start z-10">
                <div className="flex items-center gap-2.5">
                  <span className={`w-3.5 h-3.5 rounded-full ${details.color} flex-shrink-0 relative`}>
                    <span className={`absolute inset-0 rounded-full animate-ping opacity-25 ${details.color}`} />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-sm font-extrabold text-[var(--text-primary)]">{planet.name}</span>
                    <span className="text-[9px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">
                      Orbit: {details.periodDays}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[8px] font-bold text-[var(--text-muted)] uppercase tracking-wider block">Weight there</span>
                  <span className="text-xs font-black text-purple-400 font-mono">
                    {calculateWeightOnPlanet(parseFloat(weight) || 0, details.gravity).toFixed(1)} kg
                  </span>
                </div>
              </div>

              {/* Ticking Age */}
              <div className="flex flex-col gap-1 z-10">
                <span className="text-[9px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Precise Age</span>
                <div className="text-2xl sm:text-3xl font-black font-modern tracking-tight leading-none text-emerald-500 flex items-center select-none">
                  {integerAge.toString().split('').map((char, idx) => (
                    <SlidingDigit key={`${planet.name}-int-${idx}`} value={char} />
                  ))}
                  {decimalAge.split('').map((char, idx) => (
                    <SlidingDigit key={`${planet.name}-dec-${idx}`} value={char} />
                  ))}
                  <span className="text-sm font-bold text-emerald-400/80 ml-0.5">years</span>
                </div>
              </div>

              {/* Countdown & Fact */}
              <div className="border-t border-[var(--border-card)]/50 pt-4 flex flex-col gap-3 z-10 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-[var(--text-secondary)] font-medium">Next Orbit Celebration:</span>
                  <span className="text-purple-400 font-bold font-mono text-[11px]">
                    {nextBirthdayDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[10px] text-[var(--text-muted)] font-semibold uppercase tracking-wider">
                  <span>Days remaining</span>
                  <span className="text-emerald-500 font-bold">{daysRemaining.toLocaleString()} Days</span>
                </div>
                <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed italic border-t border-[var(--border-card)]/30 pt-2.5">
                  "{details.fact}"
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
