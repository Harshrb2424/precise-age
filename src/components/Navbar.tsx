import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, LogIn } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const location = useLocation();
  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname.match(/^\/\d{4}-\d{2}-\d{2}$/) || location.pathname === '/';
    }
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border-card)] bg-[var(--bg-secondary)]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between transition-colors duration-300">
      <div className="flex items-center gap-2">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold font-display text-emerald-500 hover:text-emerald-400 transition-colors">
          <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>time.harshrb.in</span>
        </Link>
      </div>

      <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
        <Link 
          to="/" 
          className={`transition-colors hover:text-emerald-400 ${isActive('/dashboard') ? 'text-emerald-500 font-semibold' : 'text-[var(--text-secondary)]'}`}
        >
          Dashboard
        </Link>
        <Link 
          to="/widgets" 
          className={`transition-colors hover:text-emerald-400 ${isActive('/widgets') ? 'text-emerald-500 font-semibold' : 'text-[var(--text-secondary)]'}`}
        >
          Widgets
        </Link>
        <Link 
          to="/api" 
          className={`transition-colors hover:text-emerald-400 ${isActive('/api') ? 'text-emerald-500 font-semibold' : 'text-[var(--text-secondary)]'}`}
        >
          API
        </Link>
        <Link 
          to="/about" 
          className={`transition-colors hover:text-emerald-400 ${isActive('/about') ? 'text-emerald-500 font-semibold' : 'text-[var(--text-secondary)]'}`}
        >
          About
        </Link>
      </nav>

      <div className="flex items-center gap-4">
        {/* Theme Toggle Button */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-lg border border-[var(--border-card)] hover:bg-emerald-500/10 hover:border-emerald-500/30 text-[var(--text-secondary)] hover:text-emerald-500 transition-all cursor-pointer"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Sign In Button */}
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 active:scale-95 transition-all cursor-pointer">
          <LogIn size={16} />
          <span>Sign in</span>
        </button>
      </div>
    </header>
  );
};
