import React, { useState } from 'react';
import { Terminal, Server, ShieldCheck } from 'lucide-react';

export const ApiDoc: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState(false);

  const sampleResponse = `{
  "ok": true,
  "dob": "2004-05-11",
  "preciseAge": 21.60831495,
  "metrics": {
    "years": 21,
    "months": 7,
    "days": 25,
    "hours": 14,
    "minutes": 35,
    "seconds": 42
  },
  "accumulatives": {
    "daysLived": 7902,
    "hoursLived": 189650,
    "minutesLived": 11379030,
    "secondsLived": 682741842
  },
  "nextBirthday": {
    "date": "2027-05-11T00:00:00.000Z",
    "daysRemaining": 132
  }
}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(`curl -X GET "https://api.harshrb.in/age?dob=2004-05-11"`);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col gap-6 pb-12 text-left">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold tracking-tight font-display bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
          API Documentation
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          Integrate high-precision temporal calculations directly into your apps and scripts with our public API.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left column: Endpoint details */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          {/* Endpoint Card */}
          <div className="glass-card rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-emerald-500 font-bold border-b border-[var(--border-card)] pb-3">
              <Server size={16} />
              <span className="text-xs uppercase tracking-wider">Public Endpoint</span>
            </div>
            
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="bg-emerald-500/20 text-emerald-500 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase">GET</span>
                <code className="text-xs text-[var(--text-primary)] font-mono">/api/age</code>
              </div>
              <span className="text-xs text-[var(--text-secondary)] leading-relaxed mt-1">
                Retrieve accurate decimal age breakdown and countdown metrics.
              </span>
            </div>

            <div className="flex flex-col gap-3 mt-2">
              <span className="text-[10px] font-bold text-[var(--text-muted)] tracking-wider uppercase">Query Parameters</span>
              <div className="flex flex-col gap-2.5">
                <div className="flex justify-between items-start text-xs border-b border-[var(--border-card)]/50 pb-2">
                  <div className="flex flex-col">
                    <span className="font-mono text-emerald-500 font-bold">dob</span>
                    <span className="text-[9px] text-[var(--text-muted)]">Required • String</span>
                  </div>
                  <span className="text-[var(--text-secondary)]">Birthdate in YYYY-MM-DD</span>
                </div>
                <div className="flex justify-between items-start text-xs">
                  <div className="flex flex-col">
                    <span className="font-mono text-[var(--text-secondary)]">lifespan</span>
                    <span className="text-[9px] text-[var(--text-muted)]">Optional • Number</span>
                  </div>
                  <span className="text-[var(--text-secondary)]">Lifespan estimation (default 79)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats Card */}
          <div className="glass-card rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-emerald-500 font-bold border-b border-[var(--border-card)] pb-3">
              <ShieldCheck size={16} />
              <span className="text-xs uppercase tracking-wider">API Policies</span>
            </div>
            <div className="flex flex-col gap-3 text-xs text-[var(--text-secondary)]">
              <div className="flex justify-between">
                <span>Rate Limit</span>
                <span className="font-bold text-[var(--text-primary)]">100 req/min</span>
              </div>
              <div className="flex justify-between">
                <span>Authentication</span>
                <span className="font-bold text-emerald-500">None (Open)</span>
              </div>
              <div className="flex justify-between">
                <span>CORS Headers</span>
                <span className="font-bold text-emerald-500">Enabled (*)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Code blocks and response */}
        <div className="lg:col-span-2 flex flex-col gap-6 w-full">
          {/* Request Code Block */}
          <div className="glass-card rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[var(--border-card)] pb-3">
              <div className="flex items-center gap-2">
                <Terminal size={16} className="text-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">Example Curl Request</span>
              </div>
              <button
                onClick={handleCopyCode}
                className="py-1 px-2.5 rounded-lg bg-[var(--bg-secondary)] hover:bg-emerald-500/10 border border-[var(--border-card)] hover:border-emerald-500/20 text-[10px] text-[var(--text-secondary)] hover:text-emerald-500 font-bold transition-all cursor-pointer"
              >
                {copiedCode ? 'Copied!' : 'Copy curl'}
              </button>
            </div>
            <pre className="bg-[var(--bg-secondary)] p-3.5 rounded-xl border border-[var(--border-card)] text-xs text-emerald-400 font-mono overflow-x-auto whitespace-pre-wrap select-all">
              curl -X GET "https://api.harshrb.in/age?dob=2004-05-11"
            </pre>
          </div>

          {/* Response Code Block */}
          <div className="glass-card rounded-2xl p-5 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] border-b border-[var(--border-card)] pb-3">
              Sample JSON Response (200 OK)
            </span>
            <pre className="bg-[var(--bg-secondary)] p-4 rounded-xl border border-[var(--border-card)] text-[11px] text-emerald-400 font-mono overflow-x-auto whitespace-pre select-all leading-relaxed max-h-[360px] overflow-y-auto">
              {sampleResponse}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
