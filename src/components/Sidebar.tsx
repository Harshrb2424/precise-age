import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Layout, 
  Clock, 
  Percent, 
  Activity, 
  Users, 
  Globe2, 
  Hourglass, 
  Award, 
  Calendar,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  dobString: string | null;
  onUpdateDob: (newDob: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ dobString, onUpdateDob }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [tempDob, setTempDob] = useState(dobString || '2004-05-11');

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <Layout size={16} />, path: dobString ? `/${dobString}` : '/' },
    { id: 'precise-age', label: 'Precise Age', icon: <Clock size={16} />, path: dobString ? `/${dobString}/age` : '/age' },
    { id: 'year-progress', label: 'Year Progress', icon: <Percent size={16} />, path: dobString ? `/${dobString}/year` : '/year' },
    { id: 'birthday-countdown', label: 'Birthday Countdown', icon: <Hourglass size={16} />, path: dobString ? `/${dobString}/birthday` : '/birthday' },
    { id: 'life-progress', label: 'Life Progress', icon: <Activity size={16} />, scrollId: 'life-progress' },
    { id: 'compare', label: 'Compare', icon: <Users size={16} />, scrollId: 'compare' },
    { id: 'planet-age', label: 'Planet Age', icon: <Globe2 size={16} />, scrollId: 'planet-age' },
    { id: 'milestones', label: 'Milestones', icon: <Award size={16} />, scrollId: 'milestones' },
  ];

  const handleItemClick = (item: typeof navItems[0]) => {
    if (item.path) {
      navigate(item.path);
    } else if (item.scrollId) {
      const mainDashboardPath = dobString ? `/${dobString}` : '/';
      if (location.pathname !== mainDashboardPath) {
        // Redirect to dashboard, then scroll
        navigate(mainDashboardPath);
        setTimeout(() => {
          const element = document.getElementById(item.scrollId!);
          if (element) element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);
      } else {
        const element = document.getElementById(item.scrollId);
        if (element) element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const isActive = (item: typeof navItems[0]) => {
    if (item.path) {
      return location.pathname === item.path;
    }
    // For scroll-only elements, active if we are on dashboard and URL hash matches
    const mainDashboardPath = dobString ? `/${dobString}` : '/';
    return location.pathname === mainDashboardPath;
  };

  const handleSaveDob = () => {
    if (tempDob) {
      onUpdateDob(tempDob);
      setIsEditing(false);
      navigate(`/${tempDob}`);
    }
  };

  const formatDob = (dobStr: string | null) => {
    if (!dobStr) return 'Not Set';
    const date = new Date(dobStr);
    if (isNaN(date.getTime())) return 'Not Set';
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <aside className="w-full lg:w-64 flex-shrink-0 flex flex-col gap-6 lg:sticky lg:top-[85px] lg:h-[calc(100vh-110px)] overflow-y-auto pr-0 lg:pr-4">
      {/* Navigation List */}
      <div className="glass-card rounded-2xl p-2.5 flex flex-col gap-0.5">
        {navItems.map((item) => {
          const active = isActive(item);
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all text-left cursor-pointer ${
                active 
                  ? 'text-emerald-400 bg-emerald-500/10 border-l-2 border-emerald-500' 
                  : 'text-[var(--text-secondary)] hover:text-emerald-400 hover:bg-emerald-500/5'
              }`}
            >
              <span className={active ? 'text-emerald-400' : 'text-[var(--text-muted)]'}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* DOB Editor Card */}
      <div className="glass-card rounded-2xl p-5 flex flex-col gap-4 text-left">
        <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-widest uppercase">Birthdate</span>

        {isEditing ? (
          <div className="flex flex-col gap-2.5">
            <input 
              type="date" 
              value={tempDob}
              onChange={(e) => setTempDob(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <div className="flex gap-2">
              <button 
                onClick={handleSaveDob}
                className="flex-1 py-2 text-xs font-bold text-white bg-emerald-500 hover:bg-emerald-600 rounded-xl transition-all cursor-pointer"
              >
                Save
              </button>
              <button 
                onClick={() => setIsEditing(false)}
                className="px-3 py-2 text-xs font-bold text-[var(--text-secondary)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-card)] rounded-xl border border-[var(--border-card)] transition-all cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-emerald-500/80" />
              <span className="text-sm font-extrabold text-[var(--text-primary)]">
                {formatDob(dobString)}
              </span>
            </div>
            <button 
              onClick={() => setIsEditing(true)}
              className="w-full text-center text-xs font-bold text-emerald-500 hover:text-emerald-400 transition-colors py-1 hover:underline cursor-pointer"
            >
              Edit
            </button>
          </div>
        )}
      </div>

      {/* Embed Promo Banner */}
      <div className="relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-emerald-500/5 to-purple-500/5 border border-[var(--border-card)] flex flex-col gap-4 text-left">
        <span className="absolute top-3 right-3 text-[9px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400">New</span>
        
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold text-[var(--text-primary)]">Add this to your website</span>
          <span className="text-[10px] text-[var(--text-secondary)] leading-relaxed">Beautiful, customizable widgets in minutes.</span>
        </div>

        <button 
          onClick={() => navigate('/widgets')}
          className="w-full py-2.5 px-4 rounded-xl text-[10px] font-bold bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-500/10 cursor-pointer"
        >
          <span>Explore Widgets</span>
          <ChevronRight size={12} />
        </button>
      </div>
    </aside>
  );
};
