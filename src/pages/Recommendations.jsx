import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import RecommendationsTable from "../components/RecommendationsTable.jsx";
import mockRows from "../mock/recs.json"; // fallback if API not available

// Utility to compute totals safely
function computeSummary(rows) {
  const withSavings = rows.map(r => ({ ...r, savings: Math.max(0, (r.current ?? 0) - (r.projected ?? 0)) }));
  const totals = withSavings.reduce(
    (acc, r) => {
      acc.current += r.current ?? 0;
      acc.projected += r.projected ?? 0;
      acc.savings += r.savings ?? 0;
      return acc;
    },
    { current: 0, projected: 0, savings: 0 }
  );
  return { rows: withSavings, totals, count: withSavings.length };
}

export default function Recommendations() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState("loading"); // 'api' | 'mock' | 'loading' | 'none'
  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  // Try API first, fall back to mock JSON
  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        if (!API_BASE) throw new Error("No API base configured");
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        const res = await fetch(`${API_BASE}/recommendations`, { signal: controller.signal });
        clearTimeout(timeout);

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled) {
          setRows(Array.isArray(data) ? data : []);
          setSource("api");
        }
      } catch (_) {
        // Fallback to mock JSON that bundles with the app
        if (!cancelled) {
          setRows(mockRows);
          setSource("mock");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [API_BASE]);

  const { totals, count } = useMemo(() => computeSummary(rows), [rows]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="container section space-y-6">
        {/* Header + KPI strip */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-cyan-300">Recommendations</h1>
            <p className="text-slate-400">
              Rightsizing, idle cleanup, and scheduling opportunities across AWS, Azure, and GCP.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Source: {source === "api" ? "Live API" : source === "mock" ? "Local mock (fallback)" : "Loading…"}
            </p>
          </div>

          {/* KPI cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full md:w-auto">
            <div className="card p-3">
              <div className="text-xs text-slate-400">Items</div>
              <div className="text-xl font-semibold">{count}</div>
            </div>
            <div className="card p-3">
              <div className="text-xs text-slate-400">Current Monthly</div>
              <div className="text-xl font-semibold">${totals.current.toLocaleString()}</div>
            </div>
            <div className="card p-3">
              <div className="text-xs text-slate-400">Projected Monthly</div>
              <div className="text-xl font-semibold">${totals.projected.toLocaleString()}</div>
            </div>
          </div>
        </div>

        {/* Savings highlight */}
        <div className="card p-4 bg-gradient-to-br from-cyan-400/10 via-violet-400/5 to-slate-900 border-cyan-700/40">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-300">Potential Savings (monthly)</div>
              <div className="text-3xl font-semibold text-cyan-300">
                ${totals.savings.toLocaleString()}
              </div>
            </div>
            <a className="btn-primary rounded-xl px-4 py-2" href="/tags">
              Improve tag hygiene →
            </a>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Savings are computed as <code>current - projected</code>. Rightsizing often uses p95 CPU/RAM baselines
            to suggest smaller instance shapes without breaching headroom.
          </p>
        </div>

        {/* Table */}
        {loading ? (
          <div className="card p-6 text-slate-400">Loading recommendations…</div>
        ) : rows.length ? (
          <RecommendationsTable rows={rows} />
        ) : (
          <div className="card p-6 text-slate-400">
            No recommendations found. Try adjusting filters or check your data source.
          </div>
        )}
      </main>
    </div>
  );
}
