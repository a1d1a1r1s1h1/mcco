// src/components/RecommendationsTable.jsx
import { useMemo } from "react";

const rowsMock = [
  { id: "A", resource: "aws/ec2/i-0ab", type: "Rightsizing",   current: 220, projected: 100, action: "Expand" },
  { id: "B", resource: "azure/disk/vol-12", type: "Idle",       current:  50, projected:   0, action: "Apply"  },
  { id: "C", resource: "gcp/sql/instance-c", type: "Rightsizing", current: 150, projected:  95, action: "Apply"  },
  { id: "D", resource: "aws/ecs/svc-d",      type: "Scheduling", current:  50, projected:  50, action: "Apply"  },
];

export default function RecommendationsTable({ rows = rowsMock }) {
  const data = useMemo(() => rows.map(r => ({
    ...r,
    savings: Math.max(0, r.current - r.projected),
  })), [rows]);

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-slate-200 font-semibold">Recommendations</h3>
        <select className="btn">
          <option value="">All Types</option>
          <option>Rightsizing</option>
          <option>Idle</option>
          <option>Scheduling</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Resource</th>
              <th>Type</th>
              <th>Current</th>
              <th>Projected</th>
              <th>Savings</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map(r => (
              <tr key={r.id}>
                <td className="whitespace-nowrap">{r.resource}</td>
                <td>{r.type}</td>
                <td>${r.current}</td>
                <td>${r.projected}</td>
                <td className="text-cyan-300 font-semibold">${r.savings}</td>
                <td>
                  <button className="btn-primary px-3 py-1 rounded-xl">{r.action}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
