export default function KpiCard({ title, value, sub, tone = "blue" }) {
  const toneMap = {
    blue: "from-cyan-400/30 to-slate-900",
    teal: "from-teal-300/30 to-slate-900",
    purple: "from-violet-400/30 to-slate-900",
    amber: "from-amber-400/30 to-slate-900",
  };

  return (
    <div className={`rounded-2xl border border-slate-800 p-4 bg-gradient-to-br ${toneMap[tone]}`}>
      <div className="text-sm text-slate-400">{title}</div>
      <div className="mt-1 text-3xl font-semibold text-white">{value}</div>
      {sub && <div className="mt-1 text-xs text-slate-400">{sub}</div>}
    </div>
  );
}
