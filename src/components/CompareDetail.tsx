import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Sparkles, User } from 'lucide-react';
import { useTemporalMetrics } from '../hooks/useTemporalMetrics';
import { calculateTemporalMetrics, calculatePlanetAges, type TemporalMetrics } from '../utils/temporalEngine';
import { SlidingDigit } from './SlidingDigit';

export const CompareDetail: React.FC = () => {
  const { dob } = useParams<{ dob: string }>();
  const navigate = useNavigate();
  
  const userMetrics = useTemporalMetrics(dob || null);
  
  const [compareDob, setCompareDob] = useState('2006-08-20');
  const [friendMetrics, setFriendMetrics] = useState<TemporalMetrics | null>(null);
  const [compareClicked, setCompareClicked] = useState(true);

  // Sync friend's live metrics ticking
  useEffect(() => {
    if (!compareClicked || !compareDob) return;
    const date = new Date(compareDob);
    if (isNaN(date.getTime())) return;

    let animId: number;
    const tick = () => {
      setFriendMetrics(calculateTemporalMetrics(date));
      animId = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(animId);
  }, [compareDob, compareClicked]);

  if (!dob || !userMetrics) {
    return (
      <div className="flex h-[400px] items-center justify-center text-sm font-semibold text-[var(--text-muted)] animate-pulse">
        Initializing Timeline Comparison...
      </div>
    );
  }

  // User details split
  const userIntAge = Math.floor(userMetrics.preciseAge);
  const userDecAge = (userMetrics.preciseAge - userIntAge).toFixed(8).substring(1);

  // Friend details split
  const friendIntAge = friendMetrics ? Math.floor(friendMetrics.preciseAge) : 0;
  const friendDecAge = friendMetrics ? (friendMetrics.preciseAge - friendIntAge).toFixed(8).substring(1) : ".00000000";

  // Calculate age delta details
  const ageDelta = friendMetrics ? Math.abs(userMetrics.preciseAge - friendMetrics.preciseAge) : 0;
  const isOlder = friendMetrics ? userMetrics.preciseAge > friendMetrics.preciseAge : true;

  // Planetary side-by-side matrix
  const planets = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'];
  const userPlanets = calculatePlanetAges(userMetrics.preciseAge);
  const friendPlanets = friendMetrics ? calculatePlanetAges(friendMetrics.preciseAge) : [];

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
            Timeline Comparison
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Compare precise time signatures, life milestones, and cosmic alignments with a friend.
          </p>
        </div>
      </div>

      {/* Date Picker Section */}
      <section className="glass-card rounded-3xl p-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex flex-col gap-1 w-full sm:w-auto">
          <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Compare Target</span>
          <span className="text-sm font-semibold text-[var(--text-primary)]">Enter birthdate to compare:</span>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <input 
            type="date" 
            value={compareDob}
            onChange={(e) => setCompareDob(e.target.value)}
            className="flex-1 sm:flex-initial px-4 py-2 text-sm rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 cursor-pointer"
          />
          <button 
            onClick={() => setCompareClicked(true)}
            className="py-2 px-5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-md transition-all active:scale-95 cursor-pointer"
          >
            Update
          </button>
        </div>
      </section>

      {/* Side by Side Age Ticker */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* You Card */}
        <div className="glass-card rounded-3xl p-6 border border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-transparent relative overflow-hidden">
          <div className="absolute top-2 right-4 flex items-center gap-1.5 text-emerald-500/80 bg-emerald-500/10 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
            <User size={10} />
            <span>You</span>
          </div>
          <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Precise Age</span>
          <div className="text-3xl sm:text-4xl font-black font-modern tracking-tight leading-none mt-4 flex items-center select-none text-emerald-500">
            {userIntAge.toString().split('').map((char, idx) => (
              <SlidingDigit key={`u-int-${idx}`} value={char} />
            ))}
            {userDecAge.split('').map((char, idx) => (
              <SlidingDigit key={`u-dec-${idx}`} value={char} />
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-2">
            <div className="flex justify-between text-xs text-[var(--text-muted)] font-semibold uppercase tracking-wider">
              <span>Life Progress</span>
              <span className="text-emerald-500">{userMetrics.lifeProgress.toFixed(2)}%</span>
            </div>
            <div className="w-full h-2 bg-[var(--bg-ring-track)] rounded-full overflow-hidden p-[1px] border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500" 
                style={{ width: `${userMetrics.lifeProgress}%`, boxShadow: '0 0 10px rgba(16, 185, 129, 0.45)' }} 
              />
            </div>
          </div>
        </div>

        {/* Friend Card */}
        <div className="glass-card rounded-3xl p-6 border border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-transparent relative overflow-hidden">
          <div className="absolute top-2 right-4 flex items-center gap-1.5 text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
            <Users size={10} />
            <span>Friend</span>
          </div>
          <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Precise Age</span>
          <div className="text-3xl sm:text-4xl font-black font-modern tracking-tight leading-none mt-4 flex items-center select-none text-purple-400">
            {friendIntAge.toString().split('').map((char, idx) => (
              <SlidingDigit key={`f-int-${idx}`} value={char} />
            ))}
            {friendDecAge.split('').map((char, idx) => (
              <SlidingDigit key={`f-dec-${idx}`} value={char} />
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-2">
            <div className="flex justify-between text-xs text-[var(--text-muted)] font-semibold uppercase tracking-wider">
              <span>Life Progress</span>
              <span className="text-purple-400">{friendMetrics ? friendMetrics.lifeProgress.toFixed(2) : '0.00'}%</span>
            </div>
            <div className="w-full h-2 bg-[var(--bg-ring-track)] rounded-full overflow-hidden p-[1px] border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500" 
                style={{ width: `${friendMetrics ? friendMetrics.lifeProgress : 0}%`, boxShadow: '0 0 10px rgba(168, 85, 247, 0.45)' }} 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Insights */}
      {friendMetrics && (
        <section className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-6">
          <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase border-b border-[var(--border-card)] pb-3 flex items-center gap-1.5">
            <Sparkles size={14} className="text-emerald-500" />
            <span>Comparison Insights</span>
          </span>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-2xl p-5 flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Age Difference</span>
              <span className="text-2xl font-black text-emerald-500 font-mono">{ageDelta.toFixed(6)}</span>
              <span className="text-[10px] text-[var(--text-secondary)] font-semibold uppercase">Earth Years</span>
            </div>

            <div className="bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-2xl p-5 flex flex-col gap-1.5 justify-center">
              <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Status</span>
              <span className="text-base font-extrabold text-[var(--text-primary)] mt-1">
                You are <strong className="text-emerald-400">{isOlder ? 'older' : 'younger'}</strong> than your friend.
              </span>
            </div>

            <div className="bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-2xl p-5 flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Days Delta</span>
              <span className="text-2xl font-black text-purple-400 font-mono">
                {Math.abs(userMetrics.daysLived - friendMetrics.daysLived).toLocaleString()}
              </span>
              <span className="text-[10px] text-[var(--text-secondary)] font-semibold uppercase">Days Diff</span>
            </div>
          </div>
        </section>
      )}

      {/* Planetary Comparison Table */}
      {friendMetrics && (
        <section className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-4">
          <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase border-b border-[var(--border-card)] pb-3 flex items-center gap-1.5">
            <Users size={14} className="text-emerald-500" />
            <span>Cosmic Planetary Comparison</span>
          </span>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-card)] text-[var(--text-muted)] uppercase font-bold tracking-wider">
                  <th className="py-3 px-4">Planet</th>
                  <th className="py-3 px-4">Your Age</th>
                  <th className="py-3 px-4">Friend's Age</th>
                  <th className="py-3 px-4 text-right">Difference</th>
                </tr>
              </thead>
              <tbody>
                {planets.map((planetName) => {
                  const userAge = userPlanets.find(p => p.name === planetName)?.age || 0;
                  const friendAge = friendPlanets.find(p => p.name === planetName)?.age || 0;
                  const diff = Math.abs(userAge - friendAge);
                  return (
                    <tr key={planetName} className="border-b border-[var(--border-card)]/30 hover:bg-[var(--bg-secondary)]/10 transition-colors">
                      <td className="py-3 px-4 font-semibold text-[var(--text-secondary)]">{planetName}</td>
                      <td className="py-3 px-4 font-mono font-bold text-emerald-500">{userAge.toFixed(3)} yrs</td>
                      <td className="py-3 px-4 font-mono font-bold text-purple-400">{friendAge.toFixed(3)} yrs</td>
                      <td className="py-3 px-4 font-mono text-right text-[var(--text-primary)] font-bold">{diff.toFixed(3)} yrs</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
