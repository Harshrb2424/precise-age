import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ArrowRight, Clock } from 'lucide-react';

interface LandingProps {
  onUpdateDob: (dob: string) => void;
}

export const Landing: React.FC<LandingProps> = ({ onUpdateDob }) => {
  const navigate = useNavigate();
  const [dob, setDob] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dob) {
      onUpdateDob(dob);
      navigate(`/${dob}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && dob) {
      onUpdateDob(dob);
      navigate(`/${dob}`);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-200px)] py-12 px-6 relative">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none -z-10 animate-pulse" />
      
      <div className="max-w-xl w-full text-center flex flex-col items-center gap-8">
        {/* Futuristic Icon Badge */}
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-2 animate-bounce">
          <Clock size={32} />
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-display bg-gradient-to-r from-emerald-400 via-teal-400 to-purple-400 bg-clip-text text-transparent">
            Where are you right now in time?
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
            Every second counts. Discover your exact decimal age, track year and life progress, explore cosmic ages, and configure embeds.
          </p>
        </div>

        {/* Date Input Card */}
        <form onSubmit={handleSubmit} className="w-full glass-card rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl shadow-emerald-500/5 max-w-md">
          <div className="flex flex-col gap-2 text-left">
            <label htmlFor="landing-dob" className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase flex items-center gap-1.5">
              <Calendar size={12} />
              <span>Enter your birthdate</span>
            </label>
            <input 
              type="date"
              id="landing-dob"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full px-4 py-3 rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] font-semibold text-lg focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full py-3 px-6 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-98 transition-all cursor-pointer"
          >
            <span>Explore My Timeline</span>
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Quick Suggestion Link */}
        <button 
          onClick={() => {
            const demoDob = '2004-05-11';
            onUpdateDob(demoDob);
            navigate(`/${demoDob}`);
          }}
          className="text-xs font-semibold text-[var(--text-muted)] hover:text-emerald-500 transition-colors cursor-pointer"
        >
          Or view demo with 11 May 2004
        </button>
      </div>
    </div>
  );
};
