import { useState } from 'react';
import { generatePassword, type PasswordResponse } from '../api/entropy';

export default function GeneratePassword() {
  const [length, setLength] = useState(16);
  const [result, setResult] = useState<PasswordResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setCopied(false);
    try {
      const data = await generatePassword(length);
      setResult(data);
    } catch {
      setError('Connection refused — is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result.password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const entropyPercent = result ? Math.min(100, (result.entropy_bits / 420) * 100) : 0;

  return (
    <div className="card">
      <div className="card-header">
        <h3>Generate Password</h3>
        <span className="chip">POST /generate/password</span>
      </div>
      <div className="card-body space-y-4">
        {/* Length control */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-surface-600">Password Length</label>
            <input
              type="number" min={8} max={64} value={length}
              onChange={e => setLength(Math.max(8, Math.min(64, Number(e.target.value))))}
              className="input-number"
            />
          </div>
          <input
            type="range" min={8} max={64} value={length}
            onChange={e => setLength(Number(e.target.value))}
          />
          <div className="flex justify-between text-xs text-surface-400">
            <span>8</span>
            <span>64</span>
          </div>
        </div>

        {/* Action row */}
        <div className="flex items-center gap-3">
          <button onClick={handleGenerate} disabled={loading} className="btn-primary">
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.3" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
                </svg>
                Generate
              </>
            )}
          </button>
          {result && (
            <button onClick={handleCopy} className="btn-secondary">
              {copied ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  Copy
                </>
              )}
            </button>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="error-box animate-fade-in">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            {error}
          </div>
        )}

        {/* Output */}
        {result && (
          <div className="space-y-3 animate-slide-up">
            {/* Password */}
            <div className="code-block text-primary-700 text-sm font-semibold tracking-wide select-all">
              {result.password}
            </div>

            {/* Metadata */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-surface-400">Length</span>
                <span className="badge-info">{result.length}</span>
              </div>
              <div className="flex items-center gap-2 flex-1">
                <span className="text-xs text-surface-400">Entropy</span>
                <span className="badge-info">{result.entropy_bits} bits</span>
                <div className="flex-1 progress-bar">
                  <div className="progress-fill" style={{ width: `${entropyPercent}%` }} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
