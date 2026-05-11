import { useState, useEffect } from 'react';
import { getHealth } from '../api/entropy';

export default function Header() {
  const [isOnline, setIsOnline] = useState(false);
  const [checking, setChecking] = useState(true);
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const data = await getHealth();
        setIsOnline(data.status === 'running');
      } catch {
        setIsOnline(false);
      } finally {
        setChecking(false);
      }
    };
    checkHealth();
    const interval = setInterval(checkHealth, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setUptime(p => p + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const fmtTime = (s: number) => {
    const h = String(Math.floor(s / 3600)).padStart(2, '0');
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    return `${h}:${m}:${sec}`;
  };

  return (
    <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-surface-200/60">
      <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo & Nav */}
        <div className="flex items-center gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-md shadow-primary-500/20">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-primary-700 to-primary-500 bg-clip-text text-transparent">
              NeuralEntropy
            </span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {['Dashboard', 'Sources', 'Analytics', 'Settings'].map(item => (
              <button
                key={item}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors duration-150 ${
                  item === 'Dashboard'
                    ? 'bg-primary-50 text-primary-700 font-medium'
                    : 'text-surface-500 hover:text-surface-700 hover:bg-surface-100'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        {/* Right side: status info */}
        <div className="flex items-center gap-4">
          {/* API Status */}
          <div className="flex items-center gap-2">
            <span className={
              checking ? 'status-dot-warning' :
              isOnline ? 'status-dot-online' :
              'status-dot-error'
            } />
            <span className="text-sm font-medium text-surface-600">
              {checking ? 'Connecting' : isOnline ? 'Online' : 'Offline'}
            </span>
          </div>

          {/* Divider */}
          <div className="w-px h-6 bg-surface-200" />

          {/* Uptime */}
          <div className="hidden sm:flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-surface-400">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span className="text-sm font-mono text-surface-500">{fmtTime(uptime)}</span>
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px h-6 bg-surface-200" />

          {/* API endpoint badge */}
          <div className="hidden lg:block badge-neutral font-mono text-2xs">
            127.0.0.1:8000
          </div>
        </div>
      </div>
    </header>
  );
}
