import React from 'react';
import { Sparkles, Heart, Code2, Globe } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col gap-8 pb-12 max-w-3xl mx-auto text-left">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight font-display bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
          About Temporal
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          The concept behind human time representation, orbital tracking, and live embedding.
        </p>
      </div>

      <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-6 leading-relaxed">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold font-display text-[var(--text-primary)] flex items-center gap-2">
            <Sparkles className="text-emerald-500" size={20} />
            <span>Redefining Your Timeline</span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Most age calculators focus purely on a static number: your birth date subtracted from today. We believe time is fluid, continuous, and highly emotional. By rendering your age with micro-decimal precision, you can watch your life tick forward in real-time. It's a gentle reminder that every single second represents a fraction of your timeline.
          </p>
        </div>

        <div className="flex flex-col gap-2 border-t border-[var(--border-card)] pt-6">
          <h2 className="text-xl font-bold font-display text-[var(--text-primary)] flex items-center gap-2">
            <Globe className="text-emerald-500" size={20} />
            <span>Cosmic Relativity</span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            While you might be 21 on Earth, you have orbited the Sun nearly 90 times relative to Mercury, and haven't even completed a single full orbit relative to Jupiter or Saturn. Temporal maps your exact chronological footprint across the Solar System, giving you a fresh perspective on cosmic age.
          </p>
        </div>

        <div className="flex flex-col gap-2 border-t border-[var(--border-card)] pt-6">
          <h2 className="text-xl font-bold font-display text-[var(--text-primary)] flex items-center gap-2">
            <Code2 className="text-emerald-500" size={20} />
            <span>Open Source & Widget-First</span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            This dashboard is fully client-side with zero tracking, zero advertising, and zero databases. It's built as a fast Single Page Application (SPA). Our primary growth channel is embeddable widgets—letting developers, bloggers, Notion curators, and writers showcase their temporal journey on their own digital hubs.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[var(--text-muted)] px-4">
        <span className="flex items-center gap-1">
          Made with <Heart size={10} className="fill-emerald-500 text-emerald-500" /> by Harsh
        </span>
        <span>Version 2.0.0 (React Migration)</span>
      </div>
    </div>
  );
};
