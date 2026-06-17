import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  Percent, 
  Activity, 
  Globe2, 
  Hourglass, 
  Share2, 
  ExternalLink,
  Edit2,
  Check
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
    { id: 'overview', label: 'Overview', icon: <Calendar size={16} /> },
    { id: 'precise-age', label: 'Precise Age', icon: <Clock size={16} /> },
    { id: 'year-progress', label: 'Year Progress', icon: <Percent size={16} /> },
    { id: 'life-progress', label: 'Life Progress', icon: <Activity size={16} /> },
    { id: 'planet-age', label: 'Planet Age', icon: <Globe2 size={16} /> },
    { id: 'countdowns', label: 'Countdowns', icon: <Hourglass size={16} /> },
    { id: 'share', label: 'Share', icon: <Share2 size={16} /> },
  ];

  const handleScrollTo = (id: string) => {
    // If not on the dashboard/root, navigate first
    if (location.pathname === '/widgets' || location.pathname === '/api' || location.pathname === '/about') {
      navigate(dobString ? `/${dobString}` : '/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSaveDob = () => {
    if (tempDob) {
      onUpdateDob(tempDob);
      setIsEditing(false);
      navigate(`/${tempDob}`);
    }
  };

  // Helper to format DOB
  const formatDob = (dobStr: string | null) => {
    if (!dobStr) return 'Not Set';
    const date = new Date(dobStr);
    if (isNaN(date.getTime())) return 'Not Set';
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <aside className="w-full lg:w-64 flex-shrink-0 flex flex-col gap-6 lg:sticky lg:top-[85px] lg:h-[calc(100vh-110px)] overflow-y-auto pr-0 lg:pr-4">
      {/* Navigation List */}
      <div className="glass-card rounded-2xl p-4 flex flex-col gap-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleScrollTo(item.id)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:text-emerald-500 hover:bg-emerald-500/5 transition-all text-left cursor-pointer"
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* DOB Editor Card */}
      <div className="glass-card rounded-2xl p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[var(--text-muted)] tracking-wider uppercase">Birthdate</span>
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="text-emerald-500 hover:text-emerald-400 p-1.5 rounded-lg hover:bg-emerald-500/10 transition-colors cursor-pointer"
          >
            {isEditing ? <Check size={14} onClick={handleSaveDob} /> : <Edit2 size={14} />}
          </button>
        </div>

        {isEditing ? (
          <div className="flex flex-col gap-2">
            <input 
              type="date" 
              value={tempDob}
              onChange={(e) => setTempDob(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button 
              onClick={handleSaveDob}
              className="w-full py-2 text-xs font-bold text-white bg-emerald-500 hover:bg-emerald-600 rounded-xl transition-all cursor-pointer"
            >
              Update Dashboard
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <span className="text-lg font-bold font-display text-[var(--text-primary)]">
              {formatDob(dobString)}
            </span>
            <span className="text-xs text-[var(--text-muted)]">Click edit to change date</span>
          </div>
        )}
      </div>

      {/* Embed Promo Banner */}
      <div className="relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 flex flex-col gap-4">
        <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-500">New</span>
        
        <div className="flex flex-col gap-1">
          <span className="text-sm font-bold text-[var(--text-primary)]">Add this to your website</span>
          <span className="text-xs text-[var(--text-secondary)] leading-relaxed">Beautiful, customizable widgets in minutes.</span>
        </div>

        <button 
          onClick={() => navigate('/widgets')}
          className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-500/10 cursor-pointer"
        >
          <span>Explore Widgets</span>
          <ExternalLink size={12} />
        </button>
      </div>
    </aside>
  );
};
