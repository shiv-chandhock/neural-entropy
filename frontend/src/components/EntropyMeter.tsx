import { useState, useEffect, useCallback } from 'react';

export default function EntropyMeter() {
  const [score, setScore] = useState(78);
  const [history, setHistory] = useState<number[]>(Array(30).fill(50));

  useEffect(() => {
    const interval = setInterval(() => {
      setScore(prev => {
        const delta = (Math.random() - 0.5) * 8;
        const next = Math.min(100, Math.max(40, prev + delta));
        setHistory(h => [...h.slice(1), next]);
        return next;
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const getQuality = useCallback((v: number) => {
    if (v >= 80) return { label: 'Excellent', bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-200' };
    if (v >= 60) return { label: 'Good', bg: 'bg-blue-50', text: 'text-blue-700', ring: 'ring-blue-200' };
    if (v >= 40) return { label: 'Moderate', bg: 'bg-amber-50', text: 'text-amber-700', ring: 'ring-amber-200' };
    return { label: 'Low', bg: 'bg-rose-50', text: 'text-rose-700', ring: 'ring-rose-200' };
  }, []);

  const q = getQuality(score);
  const rounded = Math.round(score);

  // SVG circular gauge
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const gaugeColor = score >= 80 ? '#10b981' : score >= 60 ? '#6366f1' : score >= 40 ? '#f59e0b' : '#ef4444';

  // SVG sparkline
  const sparkW = 260;
  const sparkH = 40;
  const hMin = Math.min(...history);
  const hMax = Math.max(...history);
  const hRange = hMax - hMin || 1;
  const points = history.map((v, i) => {
    const x = (i / (history.length - 1)) * sparkW;
    const y = sparkH - ((v - hMin) / hRange) * (sparkH - 4) - 2;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="card">
      <div className="card-header">
        <h3>Entropy Quality</h3>
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full ring-1 ${q.bg} ${q.text} ${q.ring}`}>
          {q.label}
        </span>
      </div>
      <div className="card-body space-y-5">
        {/* Gauge + Score */}
        <div className="flex items-center gap-6">
          {/* Circular Gauge */}
          <div className="relative flex-shrink-0">
            <svg width="130" height="130" viewBox="0 0 130 130" className="-rotate-90">
              {/* Background track */}
              <circle
                cx="65" cy="65" r={radius}
                fill="none" stroke="#e2e8f0" strokeWidth="10"
                strokeLinecap="round"
              />
              {/* Progress arc */}
              <circle
                cx="65" cy="65" r={radius}
                fill="none" stroke={gaugeColor} strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - progress}
                style={{ transition: 'stroke-dashoffset 0.6s ease-out, stroke 0.4s ease' }}
              />
            </svg>
            {/* Center label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-surface-800" style={{ transition: 'color 0.3s' }}>
                {rounded}
              </span>
              <span className="text-xs text-surface-400 font-medium -mt-0.5">/100</span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex-1 grid grid-cols-2 gap-2.5">
            {[
              { label: 'Samples/sec', value: '2,418', icon: '⚡' },
              { label: 'Pool Size', value: '256 B', icon: '💾' },
              { label: 'Conditioning', value: 'SHA-256', icon: '🔒' },
              { label: 'NIST Tests', value: 'PASS', icon: '✅' },
            ].map(stat => (
              <div key={stat.label} className="stat-item">
                <span className="stat-label">{stat.label}</span>
                <span className="stat-value">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sparkline */}
        <div>
          <span className="text-xs text-surface-400 font-medium uppercase tracking-wider">History</span>
          <div className="mt-1.5 bg-surface-50 rounded-xl p-3 border border-surface-100">
            <svg width="100%" height={sparkH} viewBox={`0 0 ${sparkW} ${sparkH}`} preserveAspectRatio="none">
              {/* Area fill */}
              <polygon
                points={`0,${sparkH} ${points} ${sparkW},${sparkH}`}
                fill="url(#sparkGrad)"
                opacity="0.3"
              />
              {/* Line */}
              <polyline
                points={points}
                fill="none"
                stroke="#6366f1"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                style={{ transition: 'all 0.3s ease' }}
              />
              <defs>
                <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
