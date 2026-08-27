import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import RevenueLedger from '../components/RevenueLedger';

export default function Coop() {
  const [ledger, setLedger] = useState(null);

  useEffect(() => {
    api.ledger().then(setLedger);
  }, []);

  const maxHistory = ledger ? Math.max(...ledger.history.map((h) => h.totalRevenue)) : 1;

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-3xl font-semibold">The cooperative</h1>
        <p className="text-white/55 text-sm mt-1 max-w-2xl">
          Shilpi is structured as a multi-stakeholder worker cooperative.
          Staff, verified creators, and paying viewers are all member
          classes with a vote. Here's exactly where the money goes, updated
          monthly.
        </p>
      </div>

      {ledger ? <RevenueLedger ledger={ledger} /> : <div className="glass h-40 animate-pulse" />}

      {ledger && (
        <div className="glass p-8">
          <h3 className="text-lg font-semibold mb-4">Monthly revenue trend</h3>
          <div className="flex items-end gap-4 h-40">
            {ledger.history.map((h) => (
              <div key={h.month} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-2xl bg-gradient-to-t from-violet-500/60 to-cyan-300/60"
                  style={{ height: `${(h.totalRevenue / maxHistory) * 100}%` }}
                />
                <span className="text-[11px] text-white/40">{h.month}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {ledger && (
        <div>
          <h3 className="text-lg font-semibold mb-4">Membership classes</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {ledger.membershipClasses.map((m) => (
              <div key={m.class} className="glass p-6">
                <p className="font-semibold">{m.class}</p>
                <p className="text-2xl font-semibold mt-2">{m.count.toLocaleString()}</p>
                <p className="text-xs text-white/50 mt-1">{m.votingWeight}</p>
                <p className="text-xs text-white/40 mt-3 leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
