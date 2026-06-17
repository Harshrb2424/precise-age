import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Copy, Layout, Eye, Settings, ArrowLeft, Clock, Percent, Hourglass, Calendar } from 'lucide-react';

export const WidgetCustomizerSub: React.FC = () => {
  const { widgetId } = useParams<{ widgetId: string }>();
  const navigate = useNavigate();

  // Selected widget type
  const widgetType = (widgetId === 'age' || widgetId === 'year' || widgetId === 'birthday' || widgetId === 'countdown') 
    ? widgetId 
    : 'age';

  const [dob, setDob] = useState('2004-05-11');
  const [targetDate, setTargetDate] = useState('2027-01-01T00:00');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [color, setColor] = useState('#22c55e'); // Default emerald
  const [customTitle, setCustomTitle] = useState('');
  
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Set default titles depending on widget type
  useEffect(() => {
    if (widgetType === 'age') setCustomTitle('Precise Age');
    if (widgetType === 'year') setCustomTitle('Year Progress');
    if (widgetType === 'birthday') setCustomTitle('Birthday Countdown');
    if (widgetType === 'countdown') setCustomTitle('Countdown Timer');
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

  const getWidgetIcon = () => {
    switch (widgetType) {
      case 'year':
        return <Percent size={20} className="text-purple-500" />;
      case 'birthday':
        return <Hourglass size={20} className="text-pink-500" />;
      case 'countdown':
        return <Calendar size={20} className="text-blue-500" />;
      default:
        return <Clock size={20} className="text-emerald-500" />;
    }
  };

  const getWidgetName = () => {
    switch (widgetType) {
      case 'year':
        return 'Year Progress Tracker';
      case 'birthday':
        return 'Birthday Countdown';
      case 'countdown':
        return 'Custom Countdown Timer';
      default:
        return 'Precise Age Counter';
    }
  };

  return (
    <div className="flex-1 flex flex-col gap-6 pb-12">
      {/* Header with back navigation */}
      <div className="flex flex-col gap-3 text-left">
        <button 
          onClick={() => navigate('/widgets')}
          className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] hover:text-emerald-500 transition-colors w-fit cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to Gallery</span>
        </button>
        
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-card)]">
            {getWidgetIcon()}
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              {getWidgetName()} Customizer
            </h1>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              Customize accent colors, theme modes, and custom headers to match your host site's branding.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start mt-2">
        {/* Left Config Panel */}
        <div className="lg:col-span-1 glass-card rounded-2xl p-6 flex flex-col gap-5 text-left">
          <div className="flex items-center gap-2 border-b border-[var(--border-card)] pb-3">
            <Settings size={16} className="text-emerald-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">Widget Settings</span>
          </div>

          {/* 1. Custom Title */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase">Header Title</label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* 2. Date Selection */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase">
              {widgetType === 'countdown' ? 'Target Date & Time' : 'Date of Birth'}
            </label>
            {widgetType === 'countdown' ? (
              <input
                type="datetime-local"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
              />
            ) : (
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
              />
            )}
          </div>

          {/* 3. Theme Selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase">Base Theme</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`py-2 px-3 text-[10px] font-bold rounded-xl border transition-all cursor-pointer ${theme === 'dark' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' : 'border-[var(--border-card)] hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)]'}`}
              >
                Dark Mode
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`py-2 px-3 text-[10px] font-bold rounded-xl border transition-all cursor-pointer ${theme === 'light' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' : 'border-[var(--border-card)] hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)]'}`}
              >
                Light Mode
              </button>
            </div>
          </div>

          {/* 4. Color Accent */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase flex items-center justify-between">
              <span>Accent Color</span>
              <span className="font-mono text-[9px] text-[var(--text-muted)]">{color}</span>
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-9 h-9 border border-[var(--border-card)] rounded-xl cursor-pointer bg-[var(--bg-secondary)] overflow-hidden"
              />
              <div className="flex gap-1.5 flex-wrap">
                {['#22c55e', '#a855f7', '#3b82f6', '#ef4444', '#f59e0b', '#ec4899'].map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setColor(hex)}
                    className="w-5 h-5 rounded-full border border-black/10 cursor-pointer transition-transform hover:scale-110"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Preview and Codes Panel */}
        <div className="lg:col-span-2 flex flex-col gap-6 text-left w-full font-sans">
          {/* Live Preview */}
          <div className="glass-card rounded-2xl p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[var(--border-card)] pb-3">
              <div className="flex items-center gap-2">
                <Eye size={16} className="text-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">Widget Preview</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Ticking</span>
              </div>
            </div>

            <div className="w-full bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border-card)] overflow-hidden">
              <iframe
                key={`${widgetType}-${activeDobVal}-${theme}-${color}-${customTitle}`}
                src={getEmbedLink()}
                className="w-full h-[220px] border-none block"
                title="Widget Customizer Frame"
                scrolling="no"
              />
            </div>
          </div>

          {/* Copyable code widgets */}
          <div className="glass-card rounded-2xl p-6 flex flex-col gap-5">
            <div className="flex items-center gap-2 border-b border-[var(--border-card)] pb-3">
              <Layout size={16} className="text-emerald-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">Embed Codes</span>
            </div>

            <div className="flex flex-col gap-4">
              {/* URL */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Direct Widget URL</span>
                <div className="flex items-center gap-2 bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-xl px-3 py-2">
                  <input
                    type="text"
                    value={getEmbedLink()}
                    readOnly
                    className="flex-1 bg-transparent border-none text-[10px] text-[var(--text-secondary)] select-all focus:outline-none truncate"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="py-1 px-3 rounded-lg bg-[var(--bg-card)] hover:bg-emerald-500/10 border border-[var(--border-card)] hover:border-emerald-500/20 text-[10px] text-[var(--text-secondary)] hover:text-emerald-500 font-bold transition-all cursor-pointer"
                  >
                    {copiedLink ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              {/* Code */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">HTML Iframe Embed</span>
                <div className="flex flex-col gap-2 bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-xl p-3 relative">
                  <pre className="text-[9px] text-emerald-400 font-mono overflow-x-auto whitespace-pre-wrap select-all pr-12 leading-relaxed">
                    {getEmbedCode()}
                  </pre>
                  <button
                    onClick={handleCopyEmbed}
                    className="absolute top-3 right-3 bg-[var(--bg-card)] border border-[var(--border-card)] text-[var(--text-secondary)] hover:text-emerald-500 p-2 rounded-xl transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    {copiedEmbed ? <span className="text-[9px] font-bold text-emerald-500">Copied!</span> : <Copy size={12} />}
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
