import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useParams, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Landing } from './components/Landing';
import { Dashboard } from './components/Dashboard';
import { StandaloneWidget } from './components/StandaloneWidget';
import { ApiDoc } from './components/ApiDoc';
import { About } from './components/About';
import { useTemporalMetrics } from './hooks/useTemporalMetrics';
import { WidgetsGallery } from './components/WidgetsGallery';
import { WidgetCustomizerSub } from './components/WidgetCustomizerSub';
import { AgeDetail } from './components/AgeDetail';
import { YearDetail } from './components/YearDetail';
import { BirthdayDetail } from './components/BirthdayDetail';

// App Shell Wrapper that handles layouts (hiding nav/sidebar for widgets)
const AppContent: React.FC<{
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  dob: string | null;
  onUpdateDob: (newDob: string) => void;
}> = ({ theme, toggleTheme, dob, onUpdateDob }) => {
  const location = useLocation();
  const isWidgetRoute = location.pathname === '/widget';

  // If this is a standalone widget, just render the widget with no chrome
  if (isWidgetRoute) {
    return (
      <Routes>
        <Route path="/widget" element={<StandaloneWidget />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Aurora backdrop effects */}
      <div className="aurora-blob aurora-1" />
      <div className="aurora-blob aurora-2" />
      <div className="aurora-blob aurora-3" />

      {/* Header navbar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main content grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        {/* Render Sidebar only if we are NOT on Landing, ApiDoc, or About */}
        {location.pathname !== '/' && (
          <Sidebar dobString={dob} onUpdateDob={onUpdateDob} />
        )}
        
        <div className="flex-1 min-w-0">
          <Routes>
            <Route path="/" element={<HomeRoute onUpdateDob={onUpdateDob} />} />
            <Route path="/widgets" element={<WidgetsGallery />} />
            <Route path="/widgets/:widgetId" element={<WidgetCustomizerSub />} />
            <Route path="/api" element={<ApiDoc />} />
            <Route path="/about" element={<About />} />
            <Route path="/:dob" element={<DashboardRoute onUpdateDob={onUpdateDob} />} />
            <Route path="/:dob/age" element={<AgeDetail />} />
            <Route path="/:dob/year" element={<YearDetail />} />
            <Route path="/:dob/birthday" element={<BirthdayDetail />} />
            <Route path="/age" element={<LocalStorageRedirect target="/age" />} />
            <Route path="/year" element={<LocalStorageRedirect target="/year" />} />
            <Route path="/birthday" element={<LocalStorageRedirect target="/birthday" />} />
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[var(--border-card)] bg-[var(--bg-secondary)]/30 backdrop-blur px-6 py-6 mt-auto flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--text-muted)] gap-4 transition-colors">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <span className="font-bold text-white font-display">time.harshrb.in</span>
        </div>
        <div className="flex gap-6">
          <a href="/about" className="hover:text-emerald-500 transition-colors">About</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Privacy</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Terms</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Contact</a>
        </div>
        <div>
          Made with <span className="text-amber-400">⚡</span> by Harsh
        </div>
      </footer>
    </div>
  );
};

// Home Route resolver
const HomeRoute: React.FC<{ onUpdateDob: (dob: string) => void }> = ({ onUpdateDob }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const savedDob = localStorage.getItem('dob');
    if (savedDob) {
      onUpdateDob(savedDob);
      navigate(`/${savedDob}`, { replace: true });
    }
  }, [navigate, onUpdateDob]);

  return <Landing onUpdateDob={onUpdateDob} />;
};

// Dynamic Dashboard Route
const DashboardRoute: React.FC<{ onUpdateDob: (dob: string) => void }> = ({ onUpdateDob }) => {
  const { dob } = useParams<{ dob: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    if (dob) {
      // Validate date
      const date = new Date(dob);
      if (isNaN(date.getTime())) {
        navigate('/', { replace: true });
      } else {
        onUpdateDob(dob);
      }
    }
  }, [dob, navigate, onUpdateDob]);

  const metrics = useTemporalMetrics(dob || null);

  if (!dob || !metrics) {
    return (
      <div className="flex h-[400px] items-center justify-center text-sm font-semibold text-[var(--text-muted)] animate-pulse">
        Initializing Dashboard...
      </div>
    );
  }

  return <Dashboard metrics={metrics} dobString={dob} />;
};

// Helper component to redirect to dashboard sub-routes based on stored DOB
const LocalStorageRedirect: React.FC<{ target: string }> = ({ target }) => {
  const navigate = useNavigate();
  useEffect(() => {
    const savedDob = localStorage.getItem('dob');
    if (savedDob) {
      navigate(`/${savedDob}${target}`, { replace: true });
    } else {
      navigate('/', { replace: true });
    }
  }, [navigate, target]);
  return null;
};

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [dob, setDob] = useState<string | null>(null);

  // Sync theme with local storage and body class
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    const defaultTheme = savedTheme || 'dark';
    setTheme(defaultTheme);
    document.documentElement.setAttribute('data-theme', defaultTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  const handleUpdateDob = (newDob: string) => {
    setDob(newDob);
    localStorage.setItem('dob', newDob);
  };

  return (
    <BrowserRouter>
      <AppContent 
        theme={theme} 
        toggleTheme={toggleTheme} 
        dob={dob} 
        onUpdateDob={handleUpdateDob} 
      />
    </BrowserRouter>
  );
}
