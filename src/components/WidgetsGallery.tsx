import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Percent, Hourglass, Calendar, ArrowRight, Sparkles } from 'lucide-react';

export const WidgetsGallery: React.FC = () => {
  const navigate = useNavigate();

  const widgetsList = [
    {
      id: 'age',
      title: 'Precise Age Counter',
      description: 'A live ticking high-precision decimal age counter. Perfect for showing exactly where you are in life.',
      icon: <Clock size={24} className="text-emerald-500" />,
      badge: 'Most Popular',
      colorClass: 'border-emerald-500/20 hover:border-emerald-500/50 hover:shadow-emerald-500/5',
    },
    {
      id: 'year',
      title: 'Year Progress Bar',
      description: 'Show how much of the current calendar year has expired in real-time. Motivates daily execution.',
      icon: <Percent size={24} className="text-purple-500" />,
      badge: 'Productivity',
      colorClass: 'border-purple-500/20 hover:border-purple-500/50 hover:shadow-purple-500/5',
    },
    {
      id: 'birthday',
      title: 'Birthday Countdown',
      description: 'Count down the days, hours, and minutes to your next birthday celebration.',
      icon: <Hourglass size={24} className="text-pink-500" />,
      badge: 'Personal',
      colorClass: 'border-pink-500/20 hover:border-pink-500/50 hover:shadow-pink-500/5',
    },
    {
      id: 'countdown',
      title: 'Custom Countdown Timer',
      description: 'Set a target date and title for any future event, deadline, launch, or anniversary.',
      icon: <Calendar size={24} className="text-blue-500" />,
      badge: 'Highly Custom',
      colorClass: 'border-blue-500/20 hover:border-blue-500/50 hover:shadow-blue-500/5',
    },
  ];

  return (
    <div className="flex-1 flex flex-col gap-6 text-left pb-12">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-3xl font-extrabold tracking-tight font-display bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
          Embeddable Widgets
        </h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-xl leading-relaxed">
          Select a widget type to customize its color scheme, theme, and title, then grab the copy-paste embed code.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        {widgetsList.map((widget) => (
          <div 
            key={widget.id}
            onClick={() => navigate(`/widgets/${widget.id}`)}
            className={`glass-card rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between gap-6 cursor-pointer group ${widget.colorClass}`}
          >
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <div className="p-3 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-card)] w-fit group-hover:scale-105 transition-transform">
                  {widget.icon}
                </div>
                <span className="text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-card)] text-[var(--text-muted)] group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-colors">
                  {widget.badge}
                </span>
              </div>
              
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-emerald-400 transition-colors">
                  {widget.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {widget.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-emerald-500 group-hover:gap-3 transition-all">
              <span>Customize & Embed</span>
              <ArrowRight size={14} />
            </div>
          </div>
        ))}
      </div>

      {/* Decorative Tips */}
      <div className="glass-card rounded-2xl p-5 border border-[var(--border-card)] flex gap-4 items-start bg-gradient-to-r from-emerald-500/5 via-transparent to-transparent mt-4">
        <Sparkles className="text-emerald-500 flex-shrink-0 mt-0.5" size={16} />
        <div className="flex flex-col gap-1 text-xs">
          <span className="font-bold text-[var(--text-primary)]">Pro Tip: Notion Friendly</span>
          <p className="text-[var(--text-muted)] leading-relaxed">
            Our widgets are fully compatible with Notion. Simply copy the Direct URL and choose "Create Embed" in your Notion workspace.
          </p>
        </div>
      </div>
    </div>
  );
};
