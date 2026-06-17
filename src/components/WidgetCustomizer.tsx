import React, { useState, useEffect } from 'react';
import { Copy, Layout, Eye, Settings } from 'lucide-react';

export const WidgetCustomizer: React.FC = () => {
  const [widgetType, setWidgetType] = useState<'age' | 'year' | 'birthday' | 'countdown'>('age');
  const [dob, setDob] = useState('2004-05-11');
  const [targetDate, setTargetDate] = useState('2027-01-01');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [color, setColor] = useState('#22c55e'); // Default emerald
  const [customTitle, setCustomTitle] = useState('');
  
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Auto-set title defaults based on type
  useEffect(() => {
    if (!customTitle) {
      if (widgetType === 'age') setCustomTitle('Precise Age');
      if (widgetType === 'year') setCustomTitle('Year Progress');
      if (widgetType === 'birthday') setCustomTitle('Birthday Countdown');
      if (widgetType === 'countdown') setCustomTitle('Countdown Timer');
    }
  }, [widgetType]);

  const activeDobVal = widgetType === 'countdown' ? targetDate : dob;

  const getEmbedLink = () => {
    const titleParam = encodeURIComponent(customTitle || '');
    return `${window.location.origin}/widget?type=${widgetType}&dob=${activeDobVal}&theme=${theme}&color=${encodeURIComponent(color)}&title=${titleParam}`;
  };

  const getEmbedCode = () => {
    return `<iframe src="${getEmbedLink()}" width="100%" height="220px" style="border:0; border-radius:16px;" scrolling="no"></iframe>`;
  };

  const handleCopyEmbed = () => {
    navigator.clipboard.writeText(getEmbedCode());
    setCopiedEmbed(true);
    setTimeout(() => setCopiedEmbed(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(getEmbedLink());
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col gap-6 pb-12">
      <div className="flex flex-col gap-1 text-left">
        <h1 className="text-3xl font-extrabold tracking-tight font-display bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
          Widget Customizer
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          Create, customize, and embed widgets onto your personal websites, Notion pages, blogs, or dashboards.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left: Configuration Sidebar */}
        <div className="lg:col-span-1 glass-card rounded-2xl p-6 flex flex-col gap-5 text-left">
          <div className="flex items-center gap-2 border-b border-[var(--border-card)] pb-3">
            <Settings size={16} className="text-emerald-500" />
            <span className="text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">Configure Widget</span>
          </div>

          {/* 1. Widget Type */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase">Widget Type</label>
            <select
              value={widgetType}
              onChange={(e) => {
                setWidgetType(e.target.value as any);
                setCustomTitle(''); // reset title to apply defaults
              }}
              className="w-full px-3 py-2 text-sm rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
            >
              <option value="age">Precise Age Counter</option>
              <option value="year">Year Progress Tracker</option>
              <option value="birthday">Birthday Countdown</option>
              <option value="countdown">Custom Countdown Timer</option>
            </select>
          </div>

          {/* 2. Custom Title */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase">Custom Header Title</label>
            <input
              type="text"
              placeholder={widgetType === 'age' ? 'Precise Age' : 'Year Progress'}
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* 3. Date Selection */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase">
              {widgetType === 'countdown' ? 'Target Date / Time' : 'Date of Birth'}
            </label>
            {widgetType === 'countdown' ? (
              <input
                type="datetime-local"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
              />
            ) : (
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
              />
            )}
          </div>

          {/* 4. Theme Selection */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase">Color Theme</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer ${theme === 'dark' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' : 'border-[var(--border-card)] hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)]'}`}
              >
                Dark Theme
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer ${theme === 'light' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' : 'border-[var(--border-card)] hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)]'}`}
              >
                Light Theme
              </button>
            </div>
          </div>

          {/* 5. Custom Color */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase flex items-center justify-between">
              <span>Accent Color</span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">{color}</span>
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-10 h-10 border border-[var(--border-card)] rounded-xl cursor-pointer bg-[var(--bg-secondary)] overflow-hidden"
              />
              <div className="flex gap-2 flex-wrap">
                {['#22c55e', '#a855f7', '#3b82f6', '#ef4444', '#f59e0b'].map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setColor(hex)}
                    className="w-6 h-6 rounded-full border border-[var(--border-card)] cursor-pointer"
                    style={{ backgroundColor: hex }}
                    aria-label={`Select color ${hex}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live Preview & Codes */}
        <div className="lg:col-span-2 flex flex-col gap-6 text-left w-full">
          {/* Live Preview Screen */}
          <div className="glass-card rounded-2xl p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[var(--border-card)] pb-3">
              <div className="flex items-center gap-2">
                <Eye size={16} className="text-emerald-500" />
                <span className="text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">Live Widget Preview</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Ticking</span>
              </div>
            </div>

            {/* Simulated Frame */}
            <div className="w-full bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border-card)] overflow-hidden">
              <iframe
                key={`${widgetType}-${activeDobVal}-${theme}-${color}-${customTitle}`}
                src={getEmbedLink()}
                className="w-full h-[220px] border-none block"
                title="Live Widget Frame"
                scrolling="no"
              />
            </div>
          </div>

          {/* Share Links & Codes */}
          <div className="glass-card rounded-2xl p-6 flex flex-col gap-5">
            <div className="flex items-center gap-2 border-b border-[var(--border-card)] pb-3">
              <Layout size={16} className="text-emerald-500" />
              <span className="text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">Get Embed Code</span>
            </div>

            <div className="flex flex-col gap-4">
              {/* Copy Direct Link */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Direct Widget URL</span>
                <div className="flex items-center gap-2 bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-xl px-3 py-2">
                  <input
                    type="text"
                    value={getEmbedLink()}
                    readOnly
                    className="flex-1 bg-transparent border-none text-[10px] sm:text-xs text-[var(--text-secondary)] select-all focus:outline-none truncate"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="py-1.5 px-3 rounded-lg bg-[var(--bg-card)] hover:bg-emerald-500/10 border border-[var(--border-card)] hover:border-emerald-500/20 text-xs text-[var(--text-secondary)] hover:text-emerald-500 font-bold transition-all cursor-pointer"
                  >
                    {copiedLink ? 'Copied!' : 'Copy Link'}
                  </button>
                </div>
              </div>

              {/* Copy iframe Embed */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">HTML Iframe Embed Code</span>
                <div className="flex flex-col gap-2 bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-xl p-3 relative">
                  <pre className="text-[10px] text-emerald-400 font-mono overflow-x-auto whitespace-pre-wrap select-all pr-12 leading-relaxed">
                    {getEmbedCode()}
                  </pre>
                  <button
                    onClick={handleCopyEmbed}
                    className="absolute top-3 right-3 bg-[var(--bg-card)] border border-[var(--border-card)] text-[var(--text-secondary)] hover:text-emerald-500 p-2 rounded-xl transition-all hover:scale-105 active:scale-95 cursor-pointer"
                    title="Copy Embed Code"
                  >
                    {copiedEmbed ? <span className="text-[10px] font-bold px-1.5 py-0.5 text-emerald-500">Copied!</span> : <Copy size={14} />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
