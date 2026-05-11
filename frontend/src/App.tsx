import { useState, useEffect } from 'react';
import Header from './components/Header';
import EntropyMeter from './components/EntropyMeter';
import GeneratePassword from './components/GeneratePassword';
import GenerateKey from './components/GenerateKey';
import GenerateBytes from './components/GenerateBytes';
import SourceStatusPanel from './components/SourceStatusPanel';

export default function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Header ── */}
      <Header />

      {/* ── Main Content ── */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Left Sidebar: Monitoring */}
          <div className="lg:col-span-4 xl:col-span-4 space-y-6">
            <EntropyMeter />
            <SourceStatusPanel />

            {/* Activity Log */}
            <div className="card">
              <div className="card-header">
                <h3>Activity Log</h3>
                <span className="badge-neutral text-2xs">Live</span>
              </div>
              <div className="card-body">
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {[
                    { time: '19:01:42', msg: 'Entropy pool initialized (256B)', type: 'info' },
                    { time: '19:01:42', msg: 'Camera source cam0 attached', type: 'info' },
                    { time: '19:01:43', msg: 'Audio source mic0 attached', type: 'info' },
                    { time: '19:01:43', msg: 'Human timing hid0 attached', type: 'info' },
                    { time: '19:01:44', msg: 'Conditioner SHA-256 ready', type: 'info' },
                    { time: '19:01:44', msg: 'NIST SP 800-90B tests: PASS', type: 'success' },
                    { time: '19:01:45', msg: 'API server listening on 0.0.0.0:8000', type: 'info' },
                    { time: '19:01:45', msg: 'System ready — accepting requests', type: 'success' },
                  ].map((log, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs group">
                      <span className="font-mono text-surface-400 flex-shrink-0 pt-0.5">
                        {log.time}
                      </span>
                      <span className={`leading-relaxed ${
                        log.type === 'success' ? 'text-emerald-600 font-medium' : 'text-surface-500'
                      }`}>
                        {log.msg}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center gap-1 pt-1">
                    <span className="w-1.5 h-4 bg-primary-500 rounded-full animate-pulse-soft" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content: Generators */}
          <div className="lg:col-span-8 xl:col-span-8 space-y-6">
            <GeneratePassword />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GenerateKey />
              <GenerateBytes />
            </div>
          </div>

        </div>
      </main>

      {/* ── Bottom Status Bar ── */}
      <footer className="sticky bottom-0 z-30 bg-white/70 backdrop-blur-xl border-t border-surface-200/60">
        <div className="max-w-[1600px] mx-auto px-6 h-10 flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="status-dot-online" />
              <span className="font-medium text-surface-600">Ready</span>
            </div>
            <div className="w-px h-4 bg-surface-200" />
            <span className="text-surface-400">
              Pool: <span className="text-surface-600 font-medium">256B</span>
            </span>
            <div className="w-px h-4 bg-surface-200" />
            <span className="text-surface-400">
              Sources: <span className="text-emerald-600 font-medium">3 active</span>
            </span>
            <div className="hidden sm:block w-px h-4 bg-surface-200" />
            <span className="hidden sm:inline text-surface-400">
              Conditioning: <span className="text-primary-600 font-medium">SHA-256</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline badge-neutral text-2xs">NIST SP 800-90B</span>
            <span className="font-mono text-surface-500">{time.toLocaleTimeString('en-GB')}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
