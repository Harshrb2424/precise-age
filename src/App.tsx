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
import { LifeProgressDetail } from './components/LifeProgressDetail';
import { CompareDetail } from './components/CompareDetail';
import { PlanetAgeDetail } from './components/PlanetAgeDetail';
import { MilestonesDetail } from './components/MilestonesDetail';

// App Shell Wrapper that handles layouts (hiding nav/sidebar for widgets)
const AppContent: React.FC<{
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  dob: string | null;
  onUpdateDob: (newDob: string) => void;
}> = ({ theme, toggleTheme, dob, onUpdateDob }) => {
  const location = useLocation();
  const isWidgetRoute = location.pathname === '/widget';

  useEffect(() => {
    const match = location.pathname.match(/^\/(\d{4}-\d{2}-\d{2})/);
    if (match && match[1]) {
      const pathDob = match[1];
      if (pathDob !== dob) {
        onUpdateDob(pathDob);
      }
    }
  }, [location.pathname, dob, onUpdateDob]);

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
            <Route path="/:dob/progress" element={<LifeProgressDetail />} />
            <Route path="/:dob/compare" element={<CompareDetail />} />
            <Route path="/:dob/planets" element={<PlanetAgeDetail />} />
            <Route path="/:dob/milestones" element={<MilestonesDetail />} />
            <Route path="/age" element={<LocalStorageRedirect target="/age" onUpdateDob={onUpdateDob} />} />
            <Route path="/year" element={<LocalStorageRedirect target="/year" onUpdateDob={onUpdateDob} />} />
            <Route path="/birthday" element={<LocalStorageRedirect target="/birthday" onUpdateDob={onUpdateDob} />} />
            <Route path="/progress" element={<LocalStorageRedirect target="/progress" onUpdateDob={onUpdateDob} />} />
            <Route path="/compare" element={<LocalStorageRedirect target="/compare" onUpdateDob={onUpdateDob} />} />
            <Route path="/planets" element={<LocalStorageRedirect target="/planets" onUpdateDob={onUpdateDob} />} />
            <Route path="/milestones" element={<LocalStorageRedirect target="/milestones" onUpdateDob={onUpdateDob} />} />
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
          <span className="font-bold text-[var(--text-primary)] font-display">time.harshrb.in</span>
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
const LocalStorageRedirect: React.FC<{ target: string; onUpdateDob: (dob: string) => void }> = ({ target, onUpdateDob }) => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [dobInput, setDobInput] = useState('');

  useEffect(() => {
    const savedDob = localStorage.getItem('dob');
    if (savedDob) {
      navigate(`/${savedDob}${target}`, { replace: true });
    } else {
      setShowModal(true);
    }
  }, [navigate, target]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dobInput) {
      onUpdateDob(dobInput);
      navigate(`/${dobInput}${target}`, { replace: true });
    }
  };

  if (!showModal) {
    return (
      <div className="flex h-[400px] items-center justify-center text-sm font-semibold text-[var(--text-muted)] animate-pulse">
        Checking timeline state...
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md glass-card rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-emerald-500/20 text-left animate-in zoom-in-95 duration-300">
        <div className="flex flex-col gap-2">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black font-display bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Enter Your Birthdate
          </h2>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Please enter your date of birth to initialize your precise temporal metrics and explore custom panels.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="modal-dob" className="text-[10px] font-bold text-[var(--text-muted)] tracking-wider uppercase flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z" />
              </svg>
              <span>Date of Birth</span>
            </label>
            <input 
              type="date"
              id="modal-dob"
              value={dobInput}
              onChange={(e) => setDobInput(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[var(--border-card)] bg-[var(--bg-secondary)] text-[var(--text-primary)] font-semibold text-lg focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full py-3 px-6 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-98 transition-all cursor-pointer text-xs"
          >
            <span>Initialize Timeline</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [dob, setDob] = useState<string | null>(() => localStorage.getItem('dob'));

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
