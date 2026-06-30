import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';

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
      {/* Brand Logo */}
      <div className="flex items-center gap-2">
        <Link to="/" className="flex items-center gap-2 text-base font-extrabold font-display hover:opacity-90 transition-opacity">
          <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <span className="text-[var(--text-primary)] tracking-tight">time.harshrb.in</span>
        </Link>
      </div>

      {/* Nav Links */}
      <nav className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-wider">
        <Link 
          to="/" 
          className={`transition-colors hover:text-emerald-400 ${isActive('/dashboard') ? 'text-emerald-500' : 'text-[var(--text-secondary)]'}`}
        >
          Dashboard
        </Link>
        <Link 
          to="/widgets" 
          className={`transition-colors hover:text-emerald-400 ${isActive('/widgets') ? 'text-emerald-500' : 'text-[var(--text-secondary)]'}`}
        >
          Widgets
        </Link>
        <Link 
          to="/api" 
          className={`transition-colors hover:text-emerald-400 ${isActive('/api') ? 'text-emerald-500' : 'text-[var(--text-secondary)]'}`}
        >
          API
        </Link>
        <Link 
          to="/about" 
          className={`transition-colors hover:text-emerald-400 ${isActive('/about') ? 'text-emerald-500' : 'text-[var(--text-secondary)]'}`}
        >
          About
        </Link>
      </nav>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        {/* Combined Sun/Moon Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-xl border border-[var(--border-card)] hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-emerald-500 transition-all cursor-pointer flex items-center justify-center gap-1.5"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <>
              <Sun size={14} className="text-emerald-500" />
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)]" />
            </>
          ) : (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <Moon size={14} className="text-emerald-500" />
            </>
          )}
        </button>
      </div>
    </header>
  );
};
