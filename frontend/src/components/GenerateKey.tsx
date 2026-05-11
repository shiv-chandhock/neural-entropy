import { useState } from 'react';
import { generateKey, type KeyResponse } from '../api/entropy';

export default function GenerateKey() {
  const [result, setResult] = useState<KeyResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setCopied(false);
    try {
      const data = await generateKey();
      setResult(data);
    } catch {
      setError('Connection refused — is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result.key);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatHexDump = (hex: string) => {
    const bytes = hex.match(/.{1,2}/g) || [];
    const lines: string[] = [];
    for (let i = 0; i < bytes.length; i += 16) {
      const offset = i.toString(16).padStart(4, '0');
      const chunk = bytes.slice(i, i + 16);
      const hexPart = chunk.join(' ').padEnd(47, ' ');
      const asciiPart = chunk.map(b => {
        const code = parseInt(b, 16);
        return code >= 32 && code <= 126 ? String.fromCharCode(code) : '.';
      }).join('');
      lines.push(`${offset}  ${hexPart}  |${asciiPart}|`);
    }
    return lines.join('\n');
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3>Generate Key</h3>
        <span className="chip">POST /generate/key</span>
      </div>
      <div className="card-body space-y-4">
        {/* Key specs */}
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Algorithm', value: 'AES-256', color: 'bg-primary-50 text-primary-700' },
            { label: 'Size', value: '256-bit', color: 'bg-cyan-50 text-cyan-700' },
            { label: 'Bytes', value: '32', color: 'bg-emerald-50 text-emerald-700' },
          ].map(spec => (
            <div key={spec.label} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${spec.color}`}>
              <span className="opacity-60">{spec.label}:</span>
              <span className="font-semibold">{spec.value}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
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
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Generate Key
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
            <div className="code-block text-surface-600 text-2xs leading-5">
              {formatHexDump(result.key)}
            </div>

            {/* Metadata */}
            <div className="flex flex-wrap gap-2">
              <div className="badge-info">
                <span className="opacity-60">Type:</span> {result.type}
              </div>
              <div className="badge-info">
                <span className="opacity-60">Bits:</span> {result.bits}
              </div>
              <div className="badge-neutral">
                <span className="opacity-60">Source:</span> {result.source}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
