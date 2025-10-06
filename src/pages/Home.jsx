import Navbar from "../components/Navbar.jsx";
import KpiCard from "../components/KpiCard.jsx";
import { SpendTrend, ProviderSplit } from "../components/Charts.jsx";

const trendData = [
  { d: "Mar 24", actual: 320, forecast: 340 },
  { d: "Apr 01", actual: 360, forecast: 370 },
  { d: "Apr 08", actual: 420, forecast: 430 },
  { d: "Apr 15", actual: 480, forecast: 500 },
  { d: "Apr 22", actual: 540, forecast: 560 },
  { d: "Apr 29", actual: 600, forecast: 620 },
];

const splitData = [
  { name: "AWS", value: 58.2 },
  { name: "Azure", value: 26.4 },
  { name: "GCP", value: 10.4 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Filters */}
        <div className="grid md:grid-cols-5 gap-3">
          <select className="btn"><option>All Providers</option><option>AWS</option><option>Azure</option><option>GCP</option></select>
          <select className="btn"><option>Last 30 days</option><option>Last 90 days</option><option>YTD</option></select>
          <select className="btn"><option>All Services</option><option>Compute</option><option>Storage</option><option>Database</option></select>
          <input className="btn" placeholder="Filter by tag (e.g., cost_center=fin)" />
          <button className="btn-primary rounded-xl">Apply</button>
        </div>

        {/* KPIs */}
        <div className="grid md:grid-cols-4 gap-4">
          <KpiCard title="Total Spend (30d)" value="$128,420" sub="Across AWS/Azure/GCP" tone="blue" />
          <KpiCard title="Forecast (next 30d)" value="$133,900" sub="±$4.2k (95% band)" tone="teal" />
          <KpiCard title="Potential Savings" value="$26,870" sub="From 64 recommendations" tone="purple" />
          <KpiCard title="Tagged Coverage" value="82%" sub="of cost with required tags" tone="amber" />
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2"><SpendTrend data={trendData} /></div>
          <div><ProviderSplit data={splitData} /></div>
        </div>
      </main>
    </div>
  );
}
