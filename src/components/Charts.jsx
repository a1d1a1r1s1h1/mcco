import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";

export function SpendTrend({ data }) {
  return (
    <div className="card p-4">
      <div className="text-sm text-slate-400 mb-2">Spend Trend — Actual vs Forecast</div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="d" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{ background: "#0f172a", border: "1px solid #1f2937", color: "#e5e7eb" }}
            />
            <Line type="monotone" dataKey="actual" stroke="#22d3ee" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="forecast" stroke="#a78bfa" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function ProviderSplit({ data }) {
  const colors = ["#38bdf8", "#2dd4bf", "#a78bfa"];
  return (
    <div className="card p-4">
      <div className="text-sm text-slate-400 mb-2">Cloud Provider Breakdown</div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
              {data.map((_, i) => (
                <Cell key={i} fill={colors[i % colors.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
