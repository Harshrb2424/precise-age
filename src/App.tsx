import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useParams, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Landing } from './components/Landing';
import { Dashboard } from './components/Dashboard';
import { WidgetCustomizer } from './components/WidgetCustomizer';
import { StandaloneWidget } from './components/StandaloneWidget';
import { ApiDoc } from './components/ApiDoc';
import { About } from './components/About';
import { useTemporalMetrics } from './hooks/useTemporalMetrics';
import { calculateTemporalMetrics, type TemporalMetrics } from './utils/temporalEngine';

// App Shell Wrapper that handles layouts (hiding nav/sidebar for widgets)
const AppContent: React.FC<{
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  dob: string | null;
  onUpdateDob: (newDob: string) => void;
}> = ({ theme, toggleTheme, dob, onUpdateDob }) => {
  const location = useLocation();
  const isWidgetRoute = location.pathname.startsWith('/widget');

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
            <Route path="/year" element={<YearProgressRoute />} />
            <Route path="/widgets" element={<WidgetCustomizer />} />
            <Route path="/api" element={<ApiDoc />} />
            <Route path="/about" element={<About />} />
            <Route path="/:dob" element={<DashboardRoute onUpdateDob={onUpdateDob} />} />
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[var(--border-card)] bg-[var(--bg-secondary)]/30 backdrop-blur px-6 py-6 mt-auto flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--text-muted)] gap-4 transition-colors">
        <div className="flex items-center gap-2">
          <span className="font-bold text-emerald-500 font-display">time.harshrb.in</span>
          <span>&copy; {new Date().getFullYear()}</span>
        </div>
        <div className="flex gap-6">
          <a href="/about" className="hover:text-emerald-500 transition-colors">About</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Privacy</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Terms</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Contact</a>
        </div>
        <div>
          Made with <span className="text-emerald-500 font-bold">⚡</span> by Harsh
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

// Year Progress Dashboard Route
const YearProgressRoute: React.FC = () => {
  const [metrics, setMetrics] = useState<TemporalMetrics | null>(null);

  useEffect(() => {
    const dob = new Date('2000-01-01'); // Arbitrary date for general year progress ticking
    let animId: number;

    const tick = () => {
      setMetrics(calculateTemporalMetrics(dob));
      animId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  if (!metrics) {
    return (
      <div className="flex h-[400px] items-center justify-center text-sm font-semibold text-[var(--text-muted)] animate-pulse">
        Calculating Year Progress...
      </div>
    );
  }

  const currentYear = new Date().getFullYear();

  // Calculate detailed progress metrics
  const quarters = [
    { name: 'Q1 (Jan - Mar)', progress: Math.min(100, Math.max(0, ((metrics.daysIntoYear) / 90) * 100)) },
    { name: 'Q2 (Apr - Jun)', progress: Math.min(100, Math.max(0, ((metrics.daysIntoYear - 90) / 91) * 100)) },
    { name: 'Q3 (Jul - Sep)', progress: Math.min(100, Math.max(0, ((metrics.daysIntoYear - 181) / 92) * 100)) },
    { name: 'Q4 (Oct - Dec)', progress: Math.min(100, Math.max(0, ((metrics.daysIntoYear - 273) / 92) * 100)) },
  ];

  return (
    <div className="flex flex-col gap-6 text-left pb-12">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold tracking-tight font-display bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
          {currentYear} Year Progress
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          A granular breakdown of the current calendar year's expiration in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Left: Giant Progress Circular Gauge */}
        <div className="lg:col-span-1 glass-card rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between text-center gap-6">
          <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase">Expiration Rate</span>

          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="70" className="stroke-[var(--bg-ring-track)] fill-transparent" strokeWidth="10" />
              <circle 
                cx="80" 
                cy="80" 
                r="70" 
                className="fill-transparent stroke-emerald-500 stroke-linecap-round" 
                strokeWidth="10"
                strokeDasharray="439.8"
                strokeDashoffset={439.8 - (metrics.yearProgress / 100) * 439.8}
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-3xl font-black font-mono">{metrics.yearProgress.toFixed(8)}%</span>
              <span className="text-[9px] text-[var(--text-muted)] tracking-widest uppercase mt-1">Expired</span>
            </div>
          </div>

          <div className="text-xs text-[var(--text-secondary)]">
            {metrics.totalDaysInYear - metrics.daysIntoYear} days remaining in {currentYear}
          </div>
        </div>

        {/* Right: Quarters and Stats */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-6 justify-between">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase border-b border-[var(--border-card)] pb-3">Quarterly Expirations</span>
            
            <div className="flex flex-col gap-4">
              {quarters.map((q) => (
                <div key={q.name} className="flex flex-col gap-1.5 text-xs">
                  <div className="flex justify-between font-semibold">
                    <span className="text-[var(--text-secondary)]">{q.name}</span>
                    <span className="text-emerald-500 font-mono">{q.progress.toFixed(2)}%</span>
                  </div>
                  <div className="w-full h-2 bg-[var(--bg-ring-track)] rounded-full overflow-hidden border border-[var(--border-card)]">
                    <div 
                      className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                      style={{ width: `${q.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-[var(--border-card)] pt-6 text-center text-xs">
            <div className="flex flex-col">
              <span className="text-[var(--text-muted)]">Days Completed</span>
              <span className="text-lg font-black mt-1 text-emerald-500">{metrics.daysIntoYear}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[var(--text-muted)]">Days Total</span>
              <span className="text-lg font-black mt-1 text-[var(--text-primary)]">{metrics.totalDaysInYear}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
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
