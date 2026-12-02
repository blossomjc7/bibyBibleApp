import React, { useState, useEffect } from 'react';
import { KeyRound, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function MembershipModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'gumroad' | 'magic'>('gumroad');
  const [email, setEmail] = useState('');
  const [licenseKey, setLicenseKey] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isMember, setIsMember] = useState(false);

  useEffect(() => {
    const handler = () => setIsOpen(true);
    window.addEventListener('open-biby-signin', handler);
    return () => window.removeEventListener('open-biby-signin', handler);
  }, []);

  const handleVerifyGumroad = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setStatus(null);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify_gumroad', licenseKey }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('bibyBible Pass verified! Unlimited Bible storybooks unlocked.');
        setIsMember(true);
      } else {
        setError(data.error || 'Invalid Gumroad license key.');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setStatus(null);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'magic_link', email }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus(`Instant pass granted for ${email}! Code: ${data.code}`);
        setIsMember(true);
      } else {
        setError(data.error || 'Failed to sign in.');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 rounded-full border border-amber-300 text-amber-900 bg-amber-50 hover:bg-amber-100 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
      >
        <KeyRound className="w-3.5 h-3.5 text-amber-600" />
        <span>{isMember ? '👑 Pass Active' : 'Sign In / Gumroad Pass'}</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-amber-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-extrabold font-fredoka text-amber-950">
                {isMember ? 'Your bibyBible Access' : 'Frictionless Sign In'}
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-amber-800/80 mb-5">
              No passwords to remember. Use your Gumroad purchase license key or email magic code.
            </p>

            <div className="flex gap-2 p-1 bg-amber-100/50 rounded-2xl mb-5">
              <button
                type="button"
                onClick={() => setMode('gumroad')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  mode === 'gumroad' ? 'bg-white text-amber-950 shadow-xs' : 'text-amber-800'
                }`}
              >
                Gumroad License
              </button>
              <button
                type="button"
                onClick={() => setMode('magic')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  mode === 'magic' ? 'bg-white text-amber-950 shadow-xs' : 'text-amber-800'
                }`}
              >
                Magic Email Code
              </button>
            </div>

            {mode === 'gumroad' ? (
              <form onSubmit={handleVerifyGumroad} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-amber-900 mb-1">
                    Gumroad License Key
                  </label>
                  <input
                    type="text"
                    placeholder="XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX"
                    value={licenseKey}
                    onChange={(e) => setLicenseKey(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 bg-amber-50/30 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || !licenseKey.trim()}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Verify License</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleMagicLink} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-amber-900 mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    placeholder="parent@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 bg-amber-50/30 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || !email.trim()}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Sign In with Magic Code</span>
                </button>
              </form>
            )}

            {status && (
              <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{status}</span>
              </div>
            )}

            {error && (
              <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-amber-100">
              <div className="text-center mb-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100/70 px-2.5 py-0.5 rounded-full">
                  Don't have a pass yet? Get instant access:
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3">
                <a
                  href="https://csaonlineshop.gumroad.com/l/omwhyo?wanted=true"
                  target="_blank"
                  rel="noreferrer"
                  className="gumroad-button p-2.5 rounded-xl border border-amber-200 bg-amber-50/60 hover:bg-amber-100/80 text-left transition-all"
                >
                  <div className="text-[11px] font-black text-amber-950">Starter Pack ($5)</div>
                  <div className="text-[10px] text-amber-700">3 Bible Books + 15 Art</div>
                </a>

                <a
                  href="https://csaonlineshop.gumroad.com/l/eabtq?wanted=true"
                  target="_blank"
                  rel="noreferrer"
                  className="gumroad-button p-2.5 rounded-xl border border-orange-200 bg-orange-50/60 hover:bg-orange-100/80 text-left transition-all"
                >
                  <div className="text-[11px] font-black text-orange-950">Family Pack ($12)</div>
                  <div className="text-[10px] text-orange-700">10 Bible Books + 60 Art</div>
                </a>
              </div>

              <a
                href="#pricing"
                onClick={() => setIsOpen(false)}
                className="w-full py-2.5 px-3 rounded-xl bg-stone-900 hover:bg-black text-amber-300 font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <span>✨ Compare All 6 Plans & Printed Hardcovers</span>
              </a>

              <p className="text-[10px] text-stone-500 text-center mt-2.5 leading-tight">
                After checkout, copy your License Key from your receipt and paste it above to unlock immediately.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
