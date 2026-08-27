const tintFor = {
  creatorPool: 'glass-tinted-violet',
  workerWages: 'glass-tinted-amber',
  platformOps: '',
  viewerDividend: 'glass-tinted-emerald',
  reserve: '',
};

export default function RevenueLedger({ ledger }) {
  if (!ledger) return null;
  const entries = Object.entries(ledger.split);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-baseline justify-between flex-wrap gap-2">
        <h3 className="text-lg font-semibold">
          {ledger.month} revenue — ${ledger.totalRevenue.toLocaleString()}
        </h3>
      </div>

      <div className="w-full h-4 rounded-full overflow-hidden flex glass p-1">
        {entries.map(([key, val]) => (
          <div
            key={key}
            style={{ width: `${val.percent}%` }}
            className="h-full first:rounded-l-full last:rounded-r-full"
            title={`${val.label}: ${val.percent}%`}
          >
            <div
              className="w-full h-full"
              style={{
                background:
                  key === 'creatorPool'
                    ? 'linear-gradient(90deg,#a78bfa,#818cf8)'
                    : key === 'workerWages'
                    ? 'linear-gradient(90deg,#fbbf24,#f59e0b)'
                    : key === 'viewerDividend'
                    ? 'linear-gradient(90deg,#34d399,#10b981)'
                    : key === 'platformOps'
                    ? 'linear-gradient(90deg,#94a3b8,#64748b)'
                    : 'linear-gradient(90deg,#f472b6,#ec4899)',
              }}
            />
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {entries.map(([key, val]) => (
          <div key={key} className={`glass p-5 ${tintFor[key]}`}>
            <p className="text-xs uppercase tracking-wide text-white/50">{val.percent}%</p>
            <p className="font-semibold mt-1">{val.label}</p>
            <p className="text-sm text-white/60 mt-1">${val.amount.toLocaleString()}</p>
            <p className="text-xs text-white/40 mt-2 leading-relaxed">{val.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
