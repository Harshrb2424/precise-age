import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Award, Clock, CheckCircle, Hourglass } from 'lucide-react';
import { useTemporalMetrics } from '../hooks/useTemporalMetrics';
import { SlidingDigit } from './SlidingDigit';

interface Milestone {
  title: string;
  targetValue: string;
  date: Date;
  isDays?: boolean;
  isHours?: boolean;
  isSeconds?: boolean;
}

export const MilestonesDetail: React.FC = () => {
  const { dob } = useParams<{ dob: string }>();
  const navigate = useNavigate();
  const metrics = useTemporalMetrics(dob || null);

  const [closestMilestone, setClosestMilestone] = useState<Milestone | null>(null);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Calculate milestones list dynamically based on DOB
  const getMilestones = (birthDateStr: string): Milestone[] => {
    const birthDate = new Date(birthDateStr);
    const dayMs = 24 * 60 * 60 * 1000;
    const hourMs = 60 * 60 * 1000;
    const secMs = 1000;

    return [
      { title: '100,000 Hours Lived', targetValue: '100,000 Hours', date: new Date(birthDate.getTime() + 100000 * hourMs), isHours: true },
      { title: '200,000 Hours Lived', targetValue: '200,000 Hours', date: new Date(birthDate.getTime() + 200000 * hourMs), isHours: true },
      { title: '300,000 Hours Lived', targetValue: '300,000 Hours', date: new Date(birthDate.getTime() + 300000 * hourMs), isHours: true },
      { title: '400,000 Hours Lived', targetValue: '400,000 Hours', date: new Date(birthDate.getTime() + 400000 * hourMs), isHours: true },
      { title: '500,000 Hours Lived', targetValue: '500,000 Hours', date: new Date(birthDate.getTime() + 500000 * hourMs), isHours: true },
      
      { title: '5,000 Days Lived', targetValue: '5,000 Days', date: new Date(birthDate.getTime() + 5000 * dayMs), isDays: true },
      { title: '10,000 Days Lived', targetValue: '10,000 Days', date: new Date(birthDate.getTime() + 10000 * dayMs), isDays: true },
      { title: '15,000 Days Lived', targetValue: '15,000 Days', date: new Date(birthDate.getTime() + 15000 * dayMs), isDays: true },
      { title: '20,000 Days Lived', targetValue: '20,000 Days', date: new Date(birthDate.getTime() + 20000 * dayMs), isDays: true },
      { title: '25,000 Days Lived', targetValue: '25,000 Days', date: new Date(birthDate.getTime() + 25000 * dayMs), isDays: true },
      { title: '30,000 Days Lived', targetValue: '30,000 Days', date: new Date(birthDate.getTime() + 30000 * dayMs), isDays: true },
      
      { title: '500 Million Seconds Lived', targetValue: '500,000,000 Seconds', date: new Date(birthDate.getTime() + 500000000 * secMs), isSeconds: true },
      { title: '1 Billion Seconds Lived', targetValue: '1,000,000,000 Seconds', date: new Date(birthDate.getTime() + 1000000000 * secMs), isSeconds: true },
      { title: '1.5 Billion Seconds Lived', targetValue: '1,500,000,000 Seconds', date: new Date(birthDate.getTime() + 1500000000 * secMs), isSeconds: true },
      { title: '2 Billion Seconds Lived', targetValue: '2,000,000,000 Seconds', date: new Date(birthDate.getTime() + 2000000000 * secMs), isSeconds: true },
    ].sort((a, b) => a.date.getTime() - b.date.getTime());
  };

  const milestones = dob ? getMilestones(dob) : [];

  useEffect(() => {
    if (milestones.length === 0) return;
    
    // Find closest upcoming milestone
    const upcoming = milestones.find(m => m.date.getTime() > Date.now());
    if (upcoming) {
      setClosestMilestone(upcoming);
    } else {
      setClosestMilestone(null);
    }
  }, [dob]);

  // Live countdown to closest milestone
  useEffect(() => {
    if (!closestMilestone) return;

    const interval = setInterval(() => {
      const diffMs = closestMilestone.date.getTime() - Date.now();
      if (diffMs <= 0) {
        // Refresh closest milestone
        const upcoming = milestones.find(m => m.date.getTime() > Date.now());
        setClosestMilestone(upcoming || null);
        clearInterval(interval);
        return;
      }

      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, [closestMilestone]);

  if (!dob || !metrics) {
    return (
      <div className="flex h-[400px] items-center justify-center text-sm font-semibold text-[var(--text-muted)] animate-pulse">
        Calculating Chronological milestones...
      </div>
    );
  }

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
            Upcoming Milestones
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Keep track of major mathematical milestones: days, hours, and billions of seconds lived.
          </p>
        </div>
      </div>

      {/* Closest Milestone Countdown */}
      {closestMilestone && (
        <section className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-6 items-center text-center relative overflow-hidden bg-gradient-to-br from-indigo-500/5 to-transparent">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col gap-1.5 items-center">
            <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase flex items-center gap-1.5">
              <Award size={14} />
              <span>Next Major Milestone</span>
            </span>
            <span className="text-2xl font-black text-[var(--text-primary)] mt-3">
              {closestMilestone.title}
            </span>
            <span className="text-xs text-[var(--text-muted)] font-medium">
              Target: {closestMilestone.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center justify-between text-center max-w-[400px] w-full mt-4 select-none font-modern">
            <div className="flex flex-col items-center">
              <div className="flex items-center text-4xl sm:text-5xl font-black text-emerald-500">
                {countdown.days.toString().split('').map((char, idx) => (
                  <SlidingDigit key={`days-${idx}`} value={char} />
                ))}
              </div>
              <span className="text-[9px] text-[var(--text-muted)] tracking-wider font-bold uppercase mt-1">days</span>
            </div>
            <span className="text-2xl font-bold text-[var(--text-muted)] mt-[-15px]">:</span>
            <div className="flex flex-col items-center">
              <div className="flex items-center text-4xl sm:text-5xl font-black text-emerald-500">
                {countdown.hours.toString().padStart(2, '0').split('').map((char, idx) => (
                  <SlidingDigit key={`hours-${idx}`} value={char} />
                ))}
              </div>
              <span className="text-[9px] text-[var(--text-muted)] tracking-wider font-bold uppercase mt-1">hours</span>
            </div>
            <span className="text-2xl font-bold text-[var(--text-muted)] mt-[-15px]">:</span>
            <div className="flex flex-col items-center">
              <div className="flex items-center text-4xl sm:text-5xl font-black text-emerald-500">
                {countdown.minutes.toString().padStart(2, '0').split('').map((char, idx) => (
                  <SlidingDigit key={`minutes-${idx}`} value={char} />
                ))}
              </div>
              <span className="text-[9px] text-[var(--text-muted)] tracking-wider font-bold uppercase mt-1">minutes</span>
            </div>
            <span className="text-2xl font-bold text-[var(--text-muted)] mt-[-15px]">:</span>
            <div className="flex flex-col items-center">
              <div className="flex items-center text-4xl sm:text-5xl font-black text-emerald-500">
                {countdown.seconds.toString().padStart(2, '0').split('').map((char, idx) => (
                  <SlidingDigit key={`seconds-${idx}`} value={char} />
                ))}
              </div>
              <span className="text-[9px] text-[var(--text-muted)] tracking-wider font-bold uppercase mt-1">seconds</span>
            </div>
          </div>
        </section>
      )}

      {/* Milestones List */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-4">
        <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase border-b border-[var(--border-card)] pb-3 flex items-center gap-1.5">
          <Clock size={14} className="text-emerald-500" />
          <span>Milestone Records Ledger</span>
        </span>

        <div className="flex flex-col gap-3.5">
          {milestones.map((m, idx) => {
            const isCompleted = m.date.getTime() < Date.now();
            return (
              <div key={idx} className="flex justify-between items-center text-xs py-2 border-b border-[var(--border-card)]/10 last:border-none">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl flex items-center justify-center ${isCompleted ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-400'}`}>
                    {isCompleted ? <CheckCircle size={16} /> : <Hourglass size={16} />}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-bold text-[var(--text-primary)]">{m.title}</span>
                    <span className="text-[10px] text-[var(--text-secondary)]">
                      Target: {m.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  {isCompleted ? (
                    <span className="text-[9px] font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">Completed</span>
                  ) : (
                    <span className="text-[9px] font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse">Upcoming</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
