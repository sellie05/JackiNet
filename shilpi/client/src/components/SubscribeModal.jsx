import { useState } from 'react';
import { api } from '../lib/api';

export default function SubscribeModal({ open, onClose }) {
  const [plan, setPlan] = useState('monthly');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  async function handleSubscribe() {
    setLoading(true);
    try {
      const res = await api.subscribe(plan);
      setResult(res);
    } finally {
      setLoading(false);
    }
  }

  function handleClose() {
    setResult(null);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(3, 4, 8, 0.55)', backdropFilter: 'blur(6px)' }}
      onClick={handleClose}
    >
      <div
        className="glass glass-tinted-violet w-full max-w-md p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full liquid-btn-ghost flex items-center justify-center text-sm"
        >
          ✕
        </button>

        {!result ? (
          <>
            <h2 className="text-xl font-semibold mb-1">Become a member</h2>
            <p className="text-sm text-white/60 mb-6">
              One membership. Every curated creator. Real revenue share, no ads.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { id: 'monthly', label: 'Monthly', price: '$12/mo' },
                { id: 'annual', label: 'Annual', price: '$108/yr' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPlan(p.id)}
                  className={`glass p-4 text-left transition-all ${
                    plan === p.id ? 'border-white/50 ring-1 ring-white/40' : ''
                  }`}
                >
                  <p className="font-medium">{p.label}</p>
                  <p className="text-sm text-white/60">{p.price}</p>
                </button>
              ))}
            </div>

            <button
              onClick={handleSubscribe}
              disabled={loading}
              className="liquid-btn w-full py-3 disabled:opacity-60"
            >
              {loading ? 'Joining…' : 'Join the cooperative'}
            </button>
            <p className="text-[11px] text-white/40 mt-3 text-center">
              70% of every membership dollar goes directly into the creator pool.
            </p>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="w-14 h-14 rounded-full bg-emerald-400/20 border border-emerald-300/40 mx-auto mb-4 flex items-center justify-center text-2xl">
              ✓
            </div>
            <h2 className="text-xl font-semibold mb-2">Welcome to Shilpi</h2>
            <p className="text-sm text-white/70">{result.message}</p>
            <button onClick={handleClose} className="liquid-btn mt-6 px-6 py-2">
              Start watching
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
