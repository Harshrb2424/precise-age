import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Download, 
  Share2, 
  Copy, 
  Sparkles, 
  ExternalLink
} from 'lucide-react';
import { calculatePlanetAges, type TemporalMetrics } from '../utils/temporalEngine';
import { fetchBirthdayEvents, type HistoricalEvent } from '../utils/wikipediaApi';
import { Sparkline } from './Sparkline';
import html2canvas from 'html2canvas';

interface DashboardProps {
  metrics: TemporalMetrics;
  dobString: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ metrics, dobString }) => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<HistoricalEvent[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [activeTab, setActiveTab] = useState<'html' | 'react' | 'wordpress'>('html');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);

  const birthDate = new Date(dobString);
  const month = birthDate.getMonth() + 1;
  const day = birthDate.getDate();

  useEffect(() => {
    setLoadingEvents(true);
    fetchBirthdayEvents(month, day)
      .then((data) => {
        setEvents(data);
        setLoadingEvents(false);
      })
      .catch(() => setLoadingEvents(false));
  }, [month, day]);

  const shareLink = `${window.location.origin}/${dobString}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const getEmbedCode = () => {
    switch (activeTab) {
      case 'react':
        return `// Install Lucide Icons first
import React from 'react';

export default function AgeWidget() {
  return (
    <iframe 
      src="${window.location.origin}/widget?type=age&dob=${dobString}&theme=dark&color=%2322c55e"
      style={{ width: '100%', height: '220px', border: 'none', borderRadius: '16px' }}
      title="Precise Age Widget"
    />
  );
}`;
      case 'wordpress':
        return `<iframe src="${window.location.origin}/widget?type=age&dob=${dobString}&theme=dark&color=%2322c55e" width="100%" height="220px" style="border:0; border-radius:16px;" scrolling="no"></iframe>`;
      default:
        return `<div 
  class="precise-age-widget" 
  data-widget="precise-age" 
  data-birth="${dobString}" 
  data-theme="dark" 
  data-color="#22c55e"
></div>
<script src="${window.location.origin}/widget.js"></script>`;
    }
  };

  const handleCopyEmbed = () => {
    navigator.clipboard.writeText(getEmbedCode());
    setCopiedEmbed(true);
    setTimeout(() => setCopiedEmbed(false), 2000);
  };

  const handleDownloadCard = async () => {
    const card = document.getElementById('share-card-preview');
    if (!card) return;
    try {
      const canvas = await html2canvas(card, {
        backgroundColor: null,
        logging: false,
        useCORS: true,
        scale: 2
      });
      const link = document.createElement('a');
      link.download = `my-precise-age-${metrics.preciseAge.toFixed(4)}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Failed to download card:', err);
    }
  };

  // Convert planet age values
  const planetAges = calculatePlanetAges(metrics.preciseAge);

  return (
    <div className="flex-1 flex flex-col gap-8 pb-12">
      {/* 1. Overview Section */}
      <section id="overview" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Precise Age Card */}
        <div id="precise-age" className="lg:col-span-2 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-[var(--text-secondary)]">You are exactly</span>
            <div className="text-4xl sm:text-5xl font-black font-mono tracking-tight bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent break-words">
              {metrics.preciseAge.toFixed(8)}
            </div>
            <span className="text-lg font-semibold text-[var(--text-secondary)]">years old</span>
          </div>

          <div className="flex flex-col gap-4 border-t border-[var(--border-card)] pt-6">
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              That's <strong className="text-[var(--text-primary)]">{metrics.years} years</strong>, {metrics.months} months, {metrics.days} days, {metrics.hours} hours, {metrics.minutes} minutes and {metrics.seconds} seconds.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">Live</span>
            </div>
          </div>
        </div>

        {/* Circular Progress Card */}
        <div id="year-progress" className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between gap-6 text-center">
          <span className="text-sm font-semibold text-[var(--text-secondary)]">Year Progress</span>
          
          {/* SVG Ring */}
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
              {/* Back circle */}
              <circle cx="80" cy="80" r="70" className="stroke-[var(--bg-ring-track)] fill-transparent" strokeWidth="10" />
              {/* Active circle */}
              <circle 
                cx="80" 
                cy="80" 
                r="70" 
                className="fill-transparent stroke-emerald-500 stroke-linecap-round transition-all duration-300" 
                strokeWidth="10"
                strokeDasharray="439.8"
                strokeDashoffset={439.8 - (metrics.yearProgress / 100) * 439.8}
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-2xl font-black font-mono">{metrics.yearProgress.toFixed(2)}%</span>
              <span className="text-[10px] text-[var(--text-muted)] tracking-widest uppercase">completed</span>
            </div>
          </div>

          <div className="text-xs text-[var(--text-secondary)]">
            <strong className="text-emerald-500">{metrics.daysIntoYear}</strong> of {metrics.totalDaysInYear} days of {new Date().getFullYear()} completed
          </div>
        </div>
      </section>

      {/* 2. Metrics Grid Section */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Days Lived */}
        <div className="glass-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Days Lived</span>
            <span className="text-2xl font-black font-display mt-1 text-[var(--text-primary)]">
              {metrics.daysLived.toLocaleString()}
            </span>
          </div>
          <Sparkline color="#22c55e" />
        </div>

        {/* Hours Lived */}
        <div className="glass-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Hours Lived</span>
            <span className="text-2xl font-black font-display mt-1 text-[var(--text-primary)]">
              {metrics.hoursLived.toLocaleString()}
            </span>
          </div>
          <Sparkline color="#a855f7" />
        </div>

        {/* Minutes Lived */}
        <div className="glass-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Minutes Lived</span>
            <span className="text-2xl font-black font-display mt-1 text-[var(--text-primary)]">
              {metrics.minutesLived.toLocaleString()}
            </span>
          </div>
          <Sparkline color="#3b82f6" />
        </div>

        {/* Seconds Lived */}
        <div className="glass-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Seconds Lived</span>
            <span className="text-xl sm:text-2xl font-black font-display mt-1 text-[var(--text-primary)]">
              {metrics.secondsLived.toLocaleString()}
            </span>
          </div>
          <Sparkline color="#eab308" />
        </div>
      </section>

      {/* 3. Life Progress / Birthday Countdown Row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Life Progress */}
        <div id="life-progress" className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-6">
          <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase">Life Progress</span>
          
          <div className="flex flex-col items-center">
            {/* Semicircular SVG Gauge */}
            <div className="relative w-48 h-24 flex items-end justify-center overflow-hidden">
              <svg className="w-full h-full transform rotate-180" viewBox="0 0 160 80">
                <path 
                  d="M 10,80 A 70,70 0 0,1 150,80" 
                  fill="none" 
                  stroke="var(--bg-ring-track)" 
                  strokeWidth="12" 
                  strokeLinecap="round" 
                />
                <path 
                  d="M 10,80 A 70,70 0 0,1 150,80" 
                  fill="none" 
                  stroke="url(#lifeGradient)" 
                  strokeWidth="12" 
                  strokeLinecap="round" 
                  strokeDasharray="219.9"
                  strokeDashoffset={219.9 - (metrics.lifeProgress / 100) * 219.9}
                />
                <defs>
                  <linearGradient id="lifeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#22c55e" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute bottom-0 flex flex-col items-center justify-end">
                <span className="text-3xl font-black font-mono leading-none">{metrics.lifeProgress.toFixed(2)}%</span>
                <span className="text-[9px] text-[var(--text-muted)] uppercase tracking-wider mt-1">of life completed</span>
              </div>
            </div>
          </div>

          <div className="text-xs text-center border-t border-[var(--border-card)] pt-4 flex flex-col gap-1">
            <span className="text-[var(--text-secondary)]">Estimated lifespan: <strong>79 years</strong></span>
            <span className="text-emerald-500 font-semibold">You have ~{metrics.yearsRemaining.toFixed(1)} years left</span>
          </div>
        </div>

        {/* Countdowns Card */}
        <div id="countdowns" className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase">Next Birthday</span>
            <span className="text-base font-bold text-[var(--text-primary)] mt-1">
              {metrics.nextBirthday.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              {metrics.nextBirthday.date.toLocaleDateString('en-GB', { weekday: 'long' })}
            </span>
          </div>

          {/* Countdown Clock */}
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="flex flex-col bg-[var(--bg-secondary)] p-2.5 rounded-xl border border-[var(--border-card)]">
              <span className="text-xl font-black font-mono text-[var(--text-primary)]">{metrics.nextBirthday.days}</span>
              <span className="text-[9px] text-[var(--text-muted)] tracking-widest uppercase mt-0.5">days</span>
            </div>
            <div className="flex flex-col bg-[var(--bg-secondary)] p-2.5 rounded-xl border border-[var(--border-card)]">
              <span className="text-xl font-black font-mono text-[var(--text-primary)]">{metrics.nextBirthday.hours.toString().padStart(2, '0')}</span>
              <span className="text-[9px] text-[var(--text-muted)] tracking-widest uppercase mt-0.5">hrs</span>
            </div>
            <div className="flex flex-col bg-[var(--bg-secondary)] p-2.5 rounded-xl border border-[var(--border-card)]">
              <span className="text-xl font-black font-mono text-[var(--text-primary)]">{metrics.nextBirthday.minutes.toString().padStart(2, '0')}</span>
              <span className="text-[9px] text-[var(--text-muted)] tracking-widest uppercase mt-0.5">mins</span>
            </div>
            <div className="flex flex-col bg-[var(--bg-secondary)] p-2.5 rounded-xl border border-[var(--border-card)]">
              <span className="text-xl font-black font-mono text-[var(--text-primary)]">{metrics.nextBirthday.seconds.toString().padStart(2, '0')}</span>
              <span className="text-[9px] text-[var(--text-muted)] tracking-widest uppercase mt-0.5">secs</span>
            </div>
          </div>

          <button className="w-full py-2.5 px-4 rounded-xl text-xs font-bold border border-[var(--border-card)] hover:bg-emerald-500/5 hover:border-emerald-500/20 text-[var(--text-secondary)] hover:text-emerald-500 transition-all cursor-pointer">
            View Countdown
          </button>
        </div>

        {/* Calendar Year Progress */}
        <div className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase">
              {new Date().getFullYear()} Progress
            </span>
            <span className="text-sm text-[var(--text-secondary)] mt-1">You are currently in</span>
            <span className="text-xl font-black text-emerald-500">{metrics.yearProgress.toFixed(2)}%</span>
            <span className="text-xs text-[var(--text-muted)]">of the year {new Date().getFullYear()}</span>
          </div>

          {/* Horizontal Progress Bar */}
          <div className="w-full flex flex-col gap-2">
            <div className="w-full h-3 bg-[var(--bg-ring-track)] rounded-full overflow-hidden border border-[var(--border-card)]">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-purple-500 rounded-full transition-all duration-300"
                style={{ width: `${metrics.yearProgress}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)] font-semibold">
              <span>{metrics.daysIntoYear} days completed</span>
              <span>{metrics.totalDaysInYear - metrics.daysIntoYear} days left</span>
            </div>
          </div>

          <button 
            onClick={() => navigate('/year')}
            className="w-full py-2.5 px-4 rounded-xl text-xs font-bold border border-[var(--border-card)] hover:bg-emerald-500/5 hover:border-emerald-500/20 text-[var(--text-secondary)] hover:text-emerald-500 transition-all cursor-pointer"
          >
            View Details
          </button>
        </div>
      </section>

      {/* 4. Planet Age, Wikipedia Events & Sharing Row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Planet Age */}
        <div id="planet-age" className="glass-card rounded-3xl p-6 flex flex-col gap-4">
          <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase mb-2">Planet Age</span>
          
          <div className="flex flex-col gap-3 overflow-y-auto max-h-[300px] pr-1">
            {planetAges.map((planet) => (
              <div key={planet.name} className="flex items-center justify-between text-sm py-1 border-b border-[var(--border-card)]/30 last:border-none">
                <span className="text-[var(--text-secondary)] font-medium">{planet.name}</span>
                <span className="text-emerald-500 font-bold font-mono">{planet.age.toFixed(2)} years</span>
              </div>
            ))}
          </div>
        </div>

        {/* Wikipedia events */}
        <div className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase mb-2">Historical Events on Your Birthday</span>
            
            <div className="flex flex-col gap-4 overflow-y-auto max-h-[260px] pr-1">
              {loadingEvents ? (
                <div className="flex items-center justify-center py-12 text-sm text-[var(--text-muted)] animate-pulse">
                  Fetching historical facts...
                </div>
              ) : (
                events.slice(0, 4).map((ev, idx) => (
                  <div key={idx} className="flex gap-4 items-start text-xs leading-relaxed">
                    <span className="font-black font-mono text-emerald-500">{ev.year}</span>
                    <span className="text-[var(--text-secondary)]">{ev.text}</span>
                  </div>
                ))
              )}
            </div>
          </div>
          
          <button className="w-full py-2.5 px-4 rounded-xl text-xs font-bold border border-[var(--border-card)] hover:bg-emerald-500/5 hover:border-emerald-500/20 text-[var(--text-secondary)] hover:text-emerald-500 transition-all mt-2 cursor-pointer">
            View More Events
          </button>
        </div>

        {/* Share card card */}
        <div id="share" className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase">Share Your Age</span>
            <span className="text-xs text-[var(--text-secondary)] mt-1">Share this card with your friends</span>
          </div>

          {/* Social card preview */}
          <div 
            id="share-card-preview"
            className="w-full aspect-[1.91] rounded-2xl relative overflow-hidden bg-gradient-to-tr from-indigo-950 via-slate-900 to-emerald-950 border border-[var(--border-card)] p-5 flex flex-col justify-between shadow-lg"
          >
            {/* Background blur overlays */}
            <div className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full bg-emerald-500/20 blur-2xl pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-32 h-32 rounded-full bg-purple-500/20 blur-2xl pointer-events-none" />

            <div className="flex flex-col gap-1 relative z-10">
              <span className="text-[10px] font-bold text-emerald-400 tracking-widest uppercase">I am exactly</span>
              <span className="text-xl sm:text-2xl font-black font-mono text-white tracking-tight leading-none mt-1">
                {metrics.preciseAge.toFixed(8)}
              </span>
              <span className="text-xs font-medium text-slate-300">years old</span>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-3 relative z-10">
              <span className="text-[10px] font-bold text-slate-400 tracking-wider font-display flex items-center gap-1">
                <Sparkles size={10} className="text-emerald-400" />
                <span>time.harshrb.in</span>
              </span>
              <span className="text-[9px] font-semibold text-emerald-400/80 uppercase">Live Age Dashboard</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={handleDownloadCard}
              className="py-2.5 px-4 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center gap-2 shadow-md shadow-emerald-500/10 cursor-pointer"
            >
              <Download size={14} />
              <span>Download</span>
            </button>
            <button 
              onClick={handleCopyLink}
              className="py-2.5 px-4 rounded-xl text-xs font-bold border border-[var(--border-card)] hover:bg-emerald-500/5 hover:border-emerald-500/20 text-[var(--text-secondary)] hover:text-emerald-500 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Share2 size={14} />
              <span>{copiedLink ? 'Copied!' : 'Share'}</span>
            </button>
          </div>

          {/* Copy link input */}
          <div className="flex items-center gap-2 bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-xl px-3 py-2">
            <input 
              type="text" 
              value={shareLink} 
              readOnly 
              className="flex-1 bg-transparent border-none text-[10px] text-[var(--text-secondary)] select-all focus:outline-none truncate"
            />
            <button 
              onClick={handleCopyLink}
              className="text-[var(--text-muted)] hover:text-emerald-500 p-1 rounded transition-colors cursor-pointer"
            >
              <Copy size={12} />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Bottom Section (Widgets Showcase) */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center mt-4">
        <div className="lg:col-span-1 flex flex-col gap-4 text-left">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-black font-display text-[var(--text-primary)]">Add to Your Website</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mt-1">
              Embed beautiful age widgets anywhere on your website. Fast, lightweight and fully customizable.
            </p>
          </div>
          <button 
            onClick={() => navigate('/widgets')}
            className="w-fit py-2.5 px-5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white flex items-center gap-2 shadow-lg shadow-emerald-500/10 cursor-pointer"
          >
            <span>Explore Widgets</span>
            <ExternalLink size={12} />
          </button>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-4 w-full">
          {/* Tab selector */}
          <div className="flex gap-2 border-b border-[var(--border-card)] pb-2 text-xs font-bold">
            <button 
              onClick={() => setActiveTab('html')}
              className={`pb-2 px-3 border-b-2 transition-colors cursor-pointer ${activeTab === 'html' ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}
            >
              HTML
            </button>
            <button 
              onClick={() => setActiveTab('react')}
              className={`pb-2 px-3 border-b-2 transition-colors cursor-pointer ${activeTab === 'react' ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}
            >
              React
            </button>
            <button 
              onClick={() => setActiveTab('wordpress')}
              className={`pb-2 px-3 border-b-2 transition-colors cursor-pointer ${activeTab === 'wordpress' ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}
            >
              WordPress
            </button>
          </div>

          {/* Embed display panel */}
          <div className="relative bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-card)] p-4 flex flex-col justify-between">
            <pre className="text-[10px] text-emerald-400 font-mono overflow-x-auto whitespace-pre-wrap select-all pr-12 leading-relaxed">
              {getEmbedCode()}
            </pre>
            <button 
              onClick={handleCopyEmbed}
              className="absolute top-4 right-4 bg-[var(--bg-card)] border border-[var(--border-card)] text-[var(--text-secondary)] hover:text-emerald-500 p-2 rounded-xl transition-all hover:scale-105 active:scale-95 cursor-pointer"
              title="Copy Code"
            >
              {copiedEmbed ? <span className="text-[10px] font-bold px-1.5 py-0.5 text-emerald-500">Copied!</span> : <Copy size={14} />}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
