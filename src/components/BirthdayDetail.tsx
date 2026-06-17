import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Hourglass, Calendar } from 'lucide-react';
import { useTemporalMetrics } from '../hooks/useTemporalMetrics';
import { fetchBirthdayEvents, type HistoricalEvent } from '../utils/wikipediaApi';
import { SlidingDigit } from './SlidingDigit';

export const BirthdayDetail: React.FC = () => {
  const { dob } = useParams<{ dob: string }>();
  const navigate = useNavigate();
  const metrics = useTemporalMetrics(dob || null);

  const [events, setEvents] = useState<HistoricalEvent[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);

  const birthDate = dob ? new Date(dob) : new Date();
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();

  useEffect(() => {
    if (!dob) return;
    setLoadingEvents(true);
    fetchBirthdayEvents(month, day)
      .then((data) => {
        setEvents(data);
        setLoadingEvents(false);
      })
      .catch(() => setLoadingEvents(false));
  }, [month, day, dob]);

  if (!dob || !metrics) {
    return (
      <div className="flex h-[400px] items-center justify-center text-sm font-semibold text-[var(--text-muted)] animate-pulse">
        Initializing Countdown Dashboard...
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-6 pb-12 text-left">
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
            Birthday Countdown
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Count down the exact days, hours, and minutes remaining until your next celebration.
          </p>
        </div>
      </div>

      {/* Giant Clock Card */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-6 items-center text-center relative overflow-hidden bg-gradient-to-br from-purple-500/5 to-transparent">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col gap-1.5 items-center">
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <Hourglass size={15} className="text-pink-500" />
            <span className="text-xs font-bold tracking-wider uppercase">Celebration Target</span>
          </div>
          <span className="text-2xl font-black text-[var(--text-primary)] mt-3">
            {metrics.nextBirthday.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </span>
          <span className="text-xs text-[var(--text-muted)] font-medium">
            {metrics.nextBirthday.date.toLocaleDateString('en-GB', { weekday: 'long' })}
          </span>
        </div>

        {/* Countdown Clock */}
        <div className="flex items-center justify-between text-center max-w-[400px] w-full mt-4 select-none font-modern">
          <div className="flex flex-col items-center">
            <div className="flex items-center text-4xl sm:text-5xl font-black text-emerald-500">
              {metrics.nextBirthday.days.toString().split('').map((char, idx) => (
                <SlidingDigit key={`days-${idx}`} value={char} />
              ))}
            </div>
            <span className="text-[9px] text-[var(--text-muted)] tracking-wider font-bold uppercase mt-1">days</span>
          </div>
          <span className="text-2xl font-bold text-[var(--text-muted)] mt-[-15px]">:</span>
          <div className="flex flex-col items-center">
            <div className="flex items-center text-4xl sm:text-5xl font-black text-emerald-500">
              {metrics.nextBirthday.hours.toString().padStart(2, '0').split('').map((char, idx) => (
                <SlidingDigit key={`hours-${idx}`} value={char} />
              ))}
            </div>
            <span className="text-[9px] text-[var(--text-muted)] tracking-wider font-bold uppercase mt-1">hours</span>
          </div>
          <span className="text-2xl font-bold text-[var(--text-muted)] mt-[-15px]">:</span>
          <div className="flex flex-col items-center">
            <div className="flex items-center text-4xl sm:text-5xl font-black text-emerald-500">
              {metrics.nextBirthday.minutes.toString().padStart(2, '0').split('').map((char, idx) => (
                <SlidingDigit key={`minutes-${idx}`} value={char} />
              ))}
            </div>
            <span className="text-[9px] text-[var(--text-muted)] tracking-wider font-bold uppercase mt-1">minutes</span>
          </div>
          <span className="text-2xl font-bold text-[var(--text-muted)] mt-[-15px]">:</span>
          <div className="flex flex-col items-center">
            <div className="flex items-center text-4xl sm:text-5xl font-black text-emerald-500">
              {metrics.nextBirthday.seconds.toString().padStart(2, '0').split('').map((char, idx) => (
                <SlidingDigit key={`seconds-${idx}`} value={char} />
              ))}
            </div>
            <span className="text-[9px] text-[var(--text-muted)] tracking-wider font-bold uppercase mt-1">seconds</span>
          </div>
        </div>
      </section>

      {/* Historical Facts list */}
      <section className="glass-card rounded-3xl p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2 text-[var(--text-muted)] border-b border-[var(--border-card)] pb-3">
          <Calendar size={15} />
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">On This Day In History</span>
        </div>
        <div className="flex flex-col gap-3">
          {loadingEvents ? (
            <div className="flex items-center justify-center py-12 text-xs text-[var(--text-muted)] animate-pulse">
              Fetching historical calendar logs...
            </div>
          ) : (
            events.slice(0, 8).map((ev, idx) => (
              <div key={idx} className="flex gap-4 items-start text-xs leading-relaxed py-2 border-b border-[var(--border-card)]/10 last:border-none">
                <span className="font-extrabold font-mono text-emerald-400 w-12 flex-shrink-0">{ev.year}</span>
                <span className="text-[var(--text-secondary)]">{ev.text}</span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
