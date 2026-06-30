import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Download, 
  Share2, 
  Copy, 
  Sparkles, 
  ExternalLink,
  Calendar,
  Clock,
  Percent,
  Activity,
  Users,
  Award,
  ChevronRight,
  UserCheck,
  Globe2
} from 'lucide-react';
import { calculatePlanetAges, type TemporalMetrics, calculateTemporalMetrics } from '../utils/temporalEngine';
import { fetchBirthdayEvents, type HistoricalEvent } from '../utils/wikipediaApi';
import { SlidingDigit } from './SlidingDigit';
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
  
  // Custom Compare States
  const [compareDob, setCompareDob] = useState('2006-08-20');
  const [compareMetrics, setCompareMetrics] = useState<TemporalMetrics | null>(null);
  const [compareClicked, setCompareClicked] = useState(false);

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

  // Handle active comparison ticker
  useEffect(() => {
    if (!compareClicked) return;
    const friendDob = new Date(compareDob);
    if (isNaN(friendDob.getTime())) return;

    let animId: number;
    const tick = () => {
      setCompareMetrics(calculateTemporalMetrics(friendDob));
      animId = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(animId);
  }, [compareDob, compareClicked]);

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

  const planetAges = calculatePlanetAges(metrics.preciseAge);

  // Helper for planet visual icons
  const getPlanetIcon = (planetName: string) => {
    switch (planetName) {
      case 'Mercury':
        return <span className="w-3 h-3 rounded-full bg-gray-500 flex-shrink-0" />;
      case 'Venus':
        return <span className="w-3 h-3 rounded-full bg-amber-600 flex-shrink-0" />;
      case 'Earth':
        return <span className="w-3 h-3 rounded-full bg-blue-500 flex-shrink-0" />;
      case 'Mars':
        return <span className="w-3 h-3 rounded-full bg-red-600 flex-shrink-0" />;
      case 'Jupiter':
        return <span className="w-3 h-3 rounded-full bg-amber-800 flex-shrink-0" />;
      case 'Saturn':
        return (
          <span className="relative w-3.5 h-3.5 flex items-center justify-center flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-yellow-500" />
            <span className="absolute w-4.5 h-1 border border-yellow-400/80 rounded-full transform -rotate-12" />
          </span>
        );
      case 'Uranus':
        return <span className="w-3 h-3 rounded-full bg-cyan-400 flex-shrink-0" />;
      case 'Neptune':
        return <span className="w-3 h-3 rounded-full bg-blue-600 flex-shrink-0" />;
      default:
        return <span className="w-3 h-3 rounded-full bg-gray-500 flex-shrink-0" />;
    }
  };

  // Age Split styling logic
  const integerAge = Math.floor(metrics.preciseAge);
  const decimalAge = (metrics.preciseAge - integerAge).toFixed(8).substring(1);

  // Trigonometric coordinates for the Year Progress glowing dot
  const yearProgAngle = -Math.PI / 2 + (metrics.yearProgress / 100) * 2 * Math.PI;
  const yearDotX = 80 + 70 * Math.cos(yearProgAngle);
  const yearDotY = 80 + 70 * Math.sin(yearProgAngle);


  // Calculate chronological milestones
  const milestonesList = [
    { title: '10,000 Days Lived', targetDays: 10000, value: new Date(birthDate.getTime() + 10000 * 24 * 60 * 60 * 1000) },
    { title: '15,000 Days Lived', targetDays: 15000, value: new Date(birthDate.getTime() + 15000 * 24 * 60 * 60 * 1000) },
    { title: '20,000 Days Lived', targetDays: 20000, value: new Date(birthDate.getTime() + 20000 * 24 * 60 * 60 * 1000) },
    { title: '500,000,000 Seconds Lived', targetSeconds: 500000000, value: new Date(birthDate.getTime() + 500000000 * 1000) },
    { title: '1,000,000,000 Seconds Lived', targetSeconds: 1000000000, value: new Date(birthDate.getTime() + 1000000000 * 1000) },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <div className="flex-1 flex flex-col gap-6 pb-12">
      {/* 1. Main Overview Card (Unified Age + Year Progress) */}
      <section id="overview" className="glass-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-5 gap-8 items-center relative overflow-hidden">
        {/* Left: Age Details (col-span-3) */}
        <div id="precise-age" className="md:col-span-3 flex flex-col gap-5 text-left z-10">
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-bold text-[var(--text-muted)] tracking-widest uppercase">You are exactly</span>
            <div className="text-4xl sm:text-5xl lg:text-6xl font-black font-modern tracking-tight leading-none break-words flex items-center select-none text-emerald-500">
              {integerAge.toString().split('').map((char, idx) => (
                <SlidingDigit key={`int-${idx}`} value={char} />
              ))}
              {decimalAge.split('').map((char, idx) => (
                <SlidingDigit key={`dec-${idx}`} value={char} />
              ))}
            </div>
            <span className="text-sm font-bold text-[var(--text-secondary)] uppercase tracking-wider mt-1">years old</span>
          </div>

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-card)]/50 pt-4">
            That's <strong className="text-[var(--text-primary)]">{metrics.years} years</strong>, {metrics.months} months, {metrics.days} days, {metrics.hours} hours, {metrics.minutes} minutes and {metrics.seconds} seconds.
          </p>

          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Live</span>
          </div>
        </div>

        {/* Right: Year Progress Circular Gauge (col-span-2) */}
        <div className="md:col-span-2 flex flex-col items-center justify-center z-10">
          <div className="relative w-44 h-44 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="70" className="stroke-[var(--bg-ring-track)] fill-transparent" strokeWidth="8" />
              <circle 
                cx="80" 
                cy="80" 
                r="70" 
                className="fill-transparent stroke-linecap-round" 
                strokeWidth="8"
                stroke="url(#circularYearGradient)"
                strokeDasharray="439.8"
                strokeDashoffset={439.8 - (metrics.yearProgress / 100) * 439.8}
                style={{ filter: 'drop-shadow(0 0 6px rgba(59, 130, 246, 0.55))' }}
              />
              <circle cx={yearDotX} cy={yearDotY} r="4.5" fill="#a855f7" className="filter drop-shadow-[0_0_6px_#a855f7]" />
              <defs>
                <linearGradient id="circularYearGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22c55e" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-[9px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Year Progress</span>
              <span className="text-2xl font-black font-mono text-[var(--text-primary)] mt-1">{metrics.yearProgress.toFixed(2)}%</span>
              <span className="text-[8px] text-[var(--text-muted)] uppercase tracking-wider mt-0.5">of {currentYear} completed</span>
              <span className="text-[10px] font-bold text-emerald-500 font-mono mt-1.5">
                {metrics.daysIntoYear} <span className="text-[var(--text-muted)]">/ {metrics.totalDaysInYear} days</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Metrics Grid Section */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-left">
        {/* Days Lived */}
        <div className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-3 relative overflow-hidden">
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <Calendar size={14} />
            <span className="text-[10px] font-bold tracking-wider uppercase">Days Lived</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black font-display text-[var(--text-primary)]">
              {metrics.daysLived.toLocaleString()}
            </span>
            <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">days</span>
          </div>
        </div>

        {/* Hours Lived */}
        <div className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-3 relative overflow-hidden">
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <Clock size={14} />
            <span className="text-[10px] font-bold tracking-wider uppercase">Hours Lived</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black font-display text-[var(--text-primary)]">
              {metrics.hoursLived.toLocaleString()}
            </span>
            <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">hours</span>
          </div>
        </div>

        {/* Minutes Lived */}
        <div className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-3 relative overflow-hidden">
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <Clock size={14} />
            <span className="text-[10px] font-bold tracking-wider uppercase">Minutes Lived</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black font-display text-[var(--text-primary)]">
              {metrics.minutesLived.toLocaleString()}
            </span>
            <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">minutes</span>
          </div>
        </div>

        {/* Seconds Lived */}
        <div className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-3 relative overflow-hidden">
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <Clock size={14} />
            <span className="text-[10px] font-bold tracking-wider uppercase">Seconds Lived</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black font-display text-[var(--text-primary)]">
              {metrics.secondsLived.toLocaleString()}
            </span>
            <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">seconds</span>
          </div>
        </div>
      </section>

      {/* 3. Life Progress / Birthday Countdown Row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
        {/* Life Progress */}
        <div id="life-progress" className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between text-[var(--text-muted)]">
            <div className="flex items-center gap-2">
              <Activity size={14} className="text-emerald-500" />
              <span className="text-xs font-bold tracking-wider uppercase">Life Progress</span>
            </div>
            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold">75 Years Lifespan</span>
          </div>
          
          <div className="flex flex-col gap-4 my-2">
            {/* Elegant large ticking odometer */}
            <div className="flex flex-col">
              <div className="text-3xl sm:text-4xl font-black font-modern tracking-tight leading-none flex items-center select-none text-emerald-500">
                {metrics.lifeProgress.toFixed(6).split('').map((char, idx) => (
                  <SlidingDigit key={`life-${idx}`} value={char} />
                ))}
                <span className="text-xl font-bold ml-1 text-emerald-400">%</span>
              </div>
              <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-bold mt-2">of estimated life elapsed</span>
            </div>

            {/* Premium sleek progress bar */}
            <div className="w-full">
              <div className="w-full h-2 bg-[var(--bg-ring-track)] rounded-full overflow-hidden p-[1px] border border-white/5">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]" 
                  style={{ width: `${metrics.lifeProgress}%` }} 
                />
              </div>
            </div>
          </div>

          <div className="text-[10px] text-center border-t border-[var(--border-card)]/50 pt-4 flex flex-col gap-1.5 font-sans">
            <span className="text-[var(--text-secondary)]">Estimated lifespan: <strong>75 years</strong></span>
            <span className="text-emerald-500 font-semibold">You have ~{metrics.yearsRemaining.toFixed(1)} years left</span>
            <button 
              onClick={() => navigate(`/${dobString}/progress`)}
              className="text-[9px] font-bold text-[var(--text-muted)] hover:text-emerald-500 transition-colors mt-2 flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>View Details</span>
              <ChevronRight size={10} />
            </button>
          </div>
        </div>

        {/* Countdowns Card */}
        <div id="countdowns" className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-[var(--text-muted)]">
              <Calendar size={14} className="text-pink-500/80" />
              <span className="text-xs font-bold tracking-wider uppercase">Next Birthday</span>
            </div>
            <span className="text-xl font-black text-[var(--text-primary)] mt-3">
              {metrics.nextBirthday.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <span className="text-xs text-[var(--text-muted)] font-medium">
              {metrics.nextBirthday.date.toLocaleDateString('en-GB', { weekday: 'long' })}
            </span>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center justify-between text-center max-w-[280px] mx-auto w-full select-none font-modern">
            <div className="flex flex-col items-center">
              <div className="flex items-center text-2xl sm:text-3xl font-black text-emerald-500">
                {metrics.nextBirthday.days.toString().split('').map((char, idx) => (
                  <SlidingDigit key={`days-${idx}`} value={char} />
                ))}
              </div>
              <span className="text-[8px] text-[var(--text-muted)] tracking-wider font-bold uppercase mt-1">days</span>
            </div>
            <span className="text-xl font-bold text-[var(--text-muted)] mt-[-10px]">:</span>
            <div className="flex flex-col items-center">
              <div className="flex items-center text-2xl sm:text-3xl font-black text-emerald-500">
                {metrics.nextBirthday.hours.toString().padStart(2, '0').split('').map((char, idx) => (
                  <SlidingDigit key={`hours-${idx}`} value={char} />
                ))}
              </div>
              <span className="text-[8px] text-[var(--text-muted)] tracking-wider font-bold uppercase mt-1">hrs</span>
            </div>
            <span className="text-xl font-bold text-[var(--text-muted)] mt-[-10px]">:</span>
            <div className="flex flex-col items-center">
              <div className="flex items-center text-2xl sm:text-3xl font-black text-emerald-500">
                {metrics.nextBirthday.minutes.toString().padStart(2, '0').split('').map((char, idx) => (
                  <SlidingDigit key={`minutes-${idx}`} value={char} />
                ))}
              </div>
              <span className="text-[8px] text-[var(--text-muted)] tracking-wider font-bold uppercase mt-1">mins</span>
            </div>
            <span className="text-xl font-bold text-[var(--text-muted)] mt-[-10px]">:</span>
            <div className="flex flex-col items-center">
              <div className="flex items-center text-2xl sm:text-3xl font-black text-emerald-500">
                {metrics.nextBirthday.seconds.toString().padStart(2, '0').split('').map((char, idx) => (
                  <SlidingDigit key={`seconds-${idx}`} value={char} />
                ))}
              </div>
              <span className="text-[8px] text-[var(--text-muted)] tracking-wider font-bold uppercase mt-1">secs</span>
            </div>
          </div>

          <button 
            onClick={() => navigate(`/${dobString}/birthday`)}
            className="w-full py-2.5 px-4 rounded-xl text-[10px] font-bold bg-[var(--bg-secondary)] border border-[var(--border-card)] hover:border-emerald-500/20 text-[var(--text-primary)] flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <span>View Countdown</span>
          </button>
        </div>

        {/* 2026 Progress */}
        <div id="year-progress-bar" className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-[var(--text-muted)]">
              <Percent size={14} />
              <span className="text-xs font-bold tracking-wider uppercase">{currentYear} Progress</span>
            </div>
            <span className="text-xs text-[var(--text-muted)] mt-3">You are currently in</span>
            <span className="text-2xl font-black text-emerald-500 mt-1">{metrics.yearProgress.toFixed(2)}%</span>
            <span className="text-[10px] text-[var(--text-muted)] font-semibold">of the year {currentYear}</span>
          </div>

          {/* Horizontal Progress Bar */}
          <div className="w-full flex flex-col gap-2">
            <div className="w-full h-2 bg-[var(--bg-ring-track)] rounded-full overflow-hidden border border-[var(--border-card)]">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-purple-500 rounded-full transition-all duration-300"
                style={{ width: `${metrics.yearProgress}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[9px] text-[var(--text-muted)] font-bold uppercase tracking-wider">
              <span>
                <strong className="text-emerald-500">{metrics.daysIntoYear}</strong> days completed
              </span>
              <span>{metrics.totalDaysInYear - metrics.daysIntoYear} days left</span>
            </div>
          </div>

          <button 
            onClick={() => navigate('/year')}
            className="w-full py-2.5 px-4 rounded-xl text-[10px] font-bold bg-[var(--bg-secondary)] border border-[var(--border-card)] hover:border-emerald-500/20 text-[var(--text-primary)] flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <span>View Details</span>
          </button>
        </div>
      </section>

      {/* 4. Planet Age, Wikipedia Events & Sharing Row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
        {/* Planet Age */}
        <div id="planet-age" className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center gap-2 text-[var(--text-muted)] border-b border-[var(--border-card)] pb-3">
            <Globe2 size={14} />
            <span className="text-xs font-bold tracking-wider uppercase">Planet Age</span>
          </div>
          
          <div className="flex flex-col gap-3.5 overflow-y-auto max-h-[300px] pr-1">
            {planetAges.map((planet) => (
              <div key={planet.name} className="flex items-center justify-between text-xs py-0.5 border-b border-[var(--border-card)]/10 last:border-none pb-2 last:pb-0">
                <div className="flex items-center gap-2">
                  {getPlanetIcon(planet.name)}
                  <span className="text-[var(--text-secondary)] font-medium">{planet.name}</span>
                </div>
                <span className="text-emerald-500 font-bold font-mono">{planet.age.toFixed(2)} years</span>
              </div>
            ))}
          </div>
          <button 
            onClick={() => navigate(`/${dobString}/planets`)}
            className="w-full py-2.5 px-4 rounded-xl text-[10px] font-bold bg-[var(--bg-secondary)] border border-[var(--border-card)] hover:border-emerald-500/20 text-[var(--text-primary)] flex items-center justify-center gap-2 cursor-pointer transition-all mt-2"
          >
            <span>View Details</span>
          </button>
        </div>

        {/* Wikipedia events */}
        <div className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase border-b border-[var(--border-card)] pb-3 mb-2">
              Historical Events on Your Birthday
            </span>
            
            <div className="flex flex-col gap-3 overflow-y-auto max-h-[260px] pr-1">
              {loadingEvents ? (
                <div className="flex items-center justify-center py-12 text-xs text-[var(--text-muted)] animate-pulse">
                  Fetching historical facts...
                </div>
              ) : (
                events.slice(0, 4).map((ev, idx) => (
                  <div key={idx} className="flex gap-4 items-start text-xs leading-relaxed py-1.5 border-b border-[var(--border-card)]/10 last:border-none">
                    <span className="font-extrabold font-mono text-emerald-400 w-10 flex-shrink-0">{ev.year}</span>
                    <span className="text-[var(--text-secondary)] text-[11px]">{ev.text}</span>
                  </div>
                ))
              )}
            </div>
          </div>
          
          <button className="w-full py-2.5 px-4 rounded-xl text-[10px] font-bold bg-[var(--bg-secondary)] border border-[var(--border-card)] hover:border-emerald-500/20 text-[var(--text-primary)] flex items-center justify-center gap-2 cursor-pointer transition-all mt-2">
            <span>View More Events</span>
          </button>
        </div>

        {/* Share card card */}
        <div id="share" className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase">Share Your Age</span>
            <span className="text-[10px] text-[var(--text-secondary)] mt-0.5">Share this card with your friends</span>
          </div>

          {/* Social card preview */}
          <div 
            id="share-card-preview"
            className="w-full aspect-[1.91] rounded-2xl relative overflow-hidden bg-gradient-to-tr from-indigo-950 via-slate-900 to-emerald-950 border border-[var(--border-card)] p-5 flex flex-col justify-between shadow-lg"
          >
            {/* Background blur overlays */}
            <div className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full bg-emerald-500/20 blur-2xl pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-32 h-32 rounded-full bg-purple-500/20 blur-2xl pointer-events-none" />

            <div className="flex flex-col gap-1 relative z-10 font-modern">
              <span className="text-[9px] font-bold text-emerald-400 tracking-widest uppercase">I am exactly</span>
              <div className="text-2xl sm:text-3xl font-black font-modern tracking-tight leading-none mt-1 flex items-center select-none text-emerald-400">
                {integerAge.toString().split('').map((char, idx) => (
                  <SlidingDigit key={`int-${idx}`} value={char} />
                ))}
                {decimalAge.split('').map((char, idx) => (
                  <SlidingDigit key={`dec-${idx}`} value={char} />
                ))}
              </div>
              <span className="text-[10px] font-semibold text-slate-300 mt-1 uppercase tracking-wider font-sans">years old</span>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-3 relative z-10">
              <span className="text-[9px] font-bold text-slate-400 tracking-wider font-display flex items-center gap-1">
                <Sparkles size={9} className="text-emerald-400" />
                <span>time.harshrb.in</span>
              </span>
              <span className="text-[8px] font-semibold text-emerald-400/80 uppercase">Live Age Dashboard</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={handleDownloadCard}
              className="py-2.5 px-4 rounded-xl text-[10px] font-bold bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center gap-2 shadow-md shadow-emerald-500/10 cursor-pointer"
            >
              <Download size={12} />
              <span>Download</span>
            </button>
            <button 
              onClick={handleCopyLink}
              className="py-2.5 px-4 rounded-xl text-[10px] font-bold border border-[var(--border-card)] hover:bg-emerald-500/5 hover:border-emerald-500/20 text-[var(--text-secondary)] hover:text-emerald-500 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Share2 size={12} />
              <span>{copiedLink ? 'Copied!' : 'Share'}</span>
            </button>
          </div>

          {/* Copy link input */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Or copy link:</span>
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
        </div>
      </section>

      {/* 5. Compare Section (Interactive Custom Addition) */}
      <section id="compare" className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-6 text-left">
        <div className="flex items-center gap-2 text-[var(--text-muted)] border-b border-[var(--border-card)] pb-3">
          <Users size={14} className="text-emerald-500" />
          <span className="text-xs font-bold tracking-wider uppercase text-[var(--text-primary)]">Compare Timeline</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold text-[var(--text-secondary)]">Enter a friend's birthdate to compare timelines:</span>
            <div className="flex items-center gap-3">
              <input 
                type="date" 
                value={compareDob}
                onChange={(e) => setCompareDob(e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-emerald-500"
              />
              <button 
                onClick={() => setCompareClicked(true)}
                className="py-2 px-4 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-md cursor-pointer"
              >
                Compare
              </button>
            </div>
          </div>

          {compareClicked && compareMetrics ? (
            <div className="flex flex-col gap-3 bg-[var(--bg-secondary)]/50 p-4 rounded-2xl border border-[var(--border-card)]">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[var(--text-secondary)]">Your age:</span>
                <strong className="text-emerald-500 font-mono">{metrics.preciseAge.toFixed(6)}</strong>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[var(--text-secondary)]">Friend's age:</span>
                <strong className="text-purple-500 font-mono">{compareMetrics.preciseAge.toFixed(6)}</strong>
              </div>
              <div className="flex justify-between items-center text-xs border-t border-[var(--border-card)]/50 pt-2">
                <span className="text-[var(--text-secondary)]">Age difference:</span>
                <strong className="text-[var(--text-primary)] font-mono">
                  {Math.abs(metrics.preciseAge - compareMetrics.preciseAge).toFixed(4)} years {metrics.preciseAge > compareMetrics.preciseAge ? 'older' : 'younger'}
                </strong>
              </div>
            </div>
          ) : (
            <div className="text-xs text-[var(--text-muted)] italic flex items-center justify-center h-full min-h-[80px]">
              No comparison active. Enter date above.
            </div>
          )}
        </div>
        <div className="flex justify-end mt-2">
          <button 
            onClick={() => navigate(`/${dobString}/compare`)}
            className="py-2.5 px-4 rounded-xl text-xs font-bold bg-[var(--bg-secondary)] border border-[var(--border-card)] hover:border-emerald-500/20 text-[var(--text-primary)] flex items-center justify-center gap-1.5 cursor-pointer transition-all"
          >
            <span>Full Comparison Timeline</span>
            <ChevronRight size={12} />
          </button>
        </div>
      </section>

      {/* 6. Upcoming Milestones Section (Interactive Custom Addition) */}
      <section id="milestones" className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-6 text-left">
        <div className="flex items-center gap-2 text-[var(--text-muted)] border-b border-[var(--border-card)] pb-3">
          <Award size={14} className="text-emerald-500" />
          <span className="text-xs font-bold tracking-wider uppercase text-[var(--text-primary)]">Upcoming Milestones</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {milestonesList.map((m, idx) => {
            const isCompleted = m.value.getTime() < Date.now();
            return (
              <div key={idx} className="bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-2xl p-4 flex flex-col justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-[var(--text-primary)]">{m.title}</span>
                  <span className="text-[10px] text-[var(--text-muted)]">
                    {m.value.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  {isCompleted ? (
                    <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-1 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                      <UserCheck size={10} />
                      <span>Passed</span>
                    </span>
                  ) : (
                    <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest flex items-center gap-1 bg-amber-500/10 px-2.5 py-0.5 rounded-full animate-pulse">
                      <span>Future</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-end mt-2">
          <button 
            onClick={() => navigate(`/${dobString}/milestones`)}
            className="py-2.5 px-4 rounded-xl text-xs font-bold bg-[var(--bg-secondary)] border border-[var(--border-card)] hover:border-emerald-500/20 text-[var(--text-primary)] flex items-center justify-center gap-1.5 cursor-pointer transition-all"
          >
            <span>Explore Milestones Ledger</span>
            <ChevronRight size={12} />
          </button>
        </div>
      </section>

      {/* 7. Bottom Section (Widgets Showcase) */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center mt-4 text-left">
        <div className="lg:col-span-1 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-black font-display text-[var(--text-primary)]">Add to Your Website</h2>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed mt-1">
              Embed beautiful age widgets anywhere on your website. Fast, lightweight and fully customizable.
            </p>
          </div>
          <button 
            onClick={() => navigate('/widgets')}
            className="w-fit py-2.5 px-5 rounded-xl text-[10px] font-bold bg-emerald-500 hover:bg-emerald-600 text-white flex items-center gap-2 shadow-lg shadow-emerald-500/10 cursor-pointer"
          >
            <span>Explore Widgets</span>
            <ExternalLink size={10} />
          </button>
        </div>

        <div className="lg:col-span-1 flex flex-col gap-4 w-full">
          {/* Tab selector */}
          <div className="flex gap-2 border-b border-[var(--border-card)] pb-2 text-[10px] font-bold uppercase tracking-wider">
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
              {copiedEmbed ? <span className="text-[9px] font-bold px-1.5 py-0.5 text-emerald-500">Copied!</span> : <Copy size={12} />}
            </button>
          </div>
        </div>

        {/* Live Widget Preview inside Embed Frame */}
        <div className="lg:col-span-1 flex flex-col gap-2 w-full">
          <div className="glass-card rounded-2xl p-5 border border-emerald-500/20 flex flex-col gap-3 relative overflow-hidden bg-[var(--bg-secondary)]/30">
            <div className="absolute top-1/2 left-1/2 w-20 h-20 bg-emerald-500/5 blur-2xl rounded-full" />
            <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-wider">You are exactly</span>
            <div className="text-xl font-black font-modern tracking-tight leading-none flex items-center select-none text-emerald-500">
              {integerAge.toString().split('').map((char, idx) => (
                <SlidingDigit key={`int-${idx}`} value={char} />
              ))}
              {decimalAge.split('').map((char, idx) => (
                <SlidingDigit key={`dec-${idx}`} value={char} />
              ))}
            </div>
            <span className="text-[9px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">years old</span>

            <div className="border-t border-[var(--border-card)]/50 pt-3 flex flex-col gap-2 text-[9px] text-[var(--text-secondary)]">
              <div className="flex justify-between items-center">
                <span><strong className="text-emerald-500">{metrics.yearProgress.toFixed(4)}%</strong> of {currentYear}</span>
              </div>
              <div className="w-full h-1.5 bg-[var(--bg-ring-track)] rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${metrics.yearProgress}%` }} />
              </div>
              <div className="mt-1 flex justify-between items-center text-[8px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                <span>Next milestone</span>
                <span className="text-emerald-500">{metrics.nextBirthday.days} days</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
