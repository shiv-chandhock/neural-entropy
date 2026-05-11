import { useState, useEffect } from 'react';

interface Source {
  name: string;
  id: string;
  icon: string;
  color: string;
  borderColor: string;
}

const sources: Source[] = [
  { name: 'Camera Feed', id: 'cam0', icon: '📷', color: 'text-primary-600', borderColor: 'border-l-primary-500' },
  { name: 'Audio Input', id: 'mic0', icon: '🎙️', color: 'text-accent-cyan', borderColor: 'border-l-cyan-500' },
  { name: 'Human Timing', id: 'hid0', icon: '⌨️', color: 'text-accent-emerald', borderColor: 'border-l-emerald-500' },
];

export default function SourceStatusPanel() {
  const [rates, setRates] = useState([1247, 892, 279]);
  const [qualities, setQualities] = useState([87, 72, 65]);

  useEffect(() => {
    const interval = setInterval(() => {
      setQualities(prev => prev.map(q => {
        const d = (Math.random() - 0.5) * 6;
        return Math.min(100, Math.max(30, Math.round(q + d)));
      }));
      setRates(prev => prev.map(r => {
        const d = Math.round((Math.random() - 0.5) * 100);
        return Math.max(100, r + d);
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const avg = Math.round(qualities.reduce((a, b) => a + b, 0) / qualities.length);

  return (
    <div className="card">
      <div className="card-header">
        <h3>Entropy Sources</h3>
        <span className="badge-success">
          <span className="status-dot-online" />
          {sources.length} Active
        </span>
      </div>
      <div className="card-body space-y-3">
        {sources.map((src, i) => {
          const qualColor = qualities[i] >= 80 ? 'bg-emerald-500' :
                           qualities[i] >= 60 ? 'bg-primary-500' :
                           'bg-amber-500';
          return (
            <div
              key={src.id}
              className={`flex items-center gap-4 p-3.5 bg-surface-50/80 rounded-xl
                         border-l-[3px] ${src.borderColor}
                         hover:bg-surface-100 transition-all duration-200`}
            >
              {/* Icon */}
              <span className="text-xl flex-shrink-0">{src.icon}</span>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-sm font-semibold text-surface-700">{src.name}</span>
                    <span className="ml-2 text-xs text-surface-400 font-mono">{src.id}</span>
                  </div>
                  <span className="text-sm font-mono font-semibold text-surface-600">
                    {rates[i].toLocaleString()}<span className="text-surface-400 text-xs">/s</span>
                  </span>
                </div>

                {/* Quality bar */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 progress-bar">
                    <div
                      className={`progress-fill ${qualColor}`}
                      style={{
                        width: `${qualities[i]}%`,
                        background: undefined,
                        backgroundColor: qualities[i] >= 80 ? '#10b981' :
                                        qualities[i] >= 60 ? '#6366f1' : '#f59e0b',
                      }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-surface-500 w-10 text-right">
                    {qualities[i]}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Summary */}
        <div className="flex items-center justify-between pt-2 border-t border-surface-100">
          <span className="text-xs text-surface-400 font-medium">Combined Quality</span>
          <div className="flex items-center gap-2">
            <div className="w-20 progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${avg}%` }}
              />
            </div>
            <span className="text-sm font-bold text-surface-700">{avg}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
