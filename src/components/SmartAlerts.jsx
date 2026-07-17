import { useMemo } from "react";
import { formatCurrency } from "../utils/performance";

export default function SmartAlerts({ data }) {
  const alerts = useMemo(() => {
    if (!data.length) return [];

    const totals = {};
    data.forEach((row) => {
      totals[row.category] = (totals[row.category] || 0) + row.amount;
    });

    const entries = Object.entries(totals).map(([name, value]) => ({ name, value }));

    if (entries.length < 2) {
      return [{
        type: "normal",
        text: `Only "${entries[0]?.name}" is in view — add more categories to compare performance.`,
      }];
    }

    const avg = entries.reduce((s, e) => s + e.value, 0) / entries.length;
    const sorted = [...entries].sort((a, b) => b.value - a.value);
    const top = sorted[0];
    const bottom = sorted[sorted.length - 1];

    const topDeviation = ((top.value - avg) / avg) * 100;
    const bottomDeviation = ((avg - bottom.value) / avg) * 100;

    const list = [];

    list.push({
      type: topDeviation > 30 ? "critical" : topDeviation > 10 ? "warning" : "normal",
      text: `${top.name} is the top performer at ${formatCurrency(top.value)} — ${topDeviation.toFixed(0)}% above average.`,
    });

    if (bottom.name !== top.name) {
      list.push({
        type: bottomDeviation > 30 ? "critical" : bottomDeviation > 10 ? "warning" : "normal",
        text: `${bottom.name} is underperforming at ${formatCurrency(bottom.value)} — ${bottomDeviation.toFixed(0)}% below average.`,
      });
    }

    return list;
  }, [data]);

  return (
    <div className="chart-box fade-in-up delay-2">
      <h4>Smart Alerts</h4>
      <p className="twin-subtitle">Auto-generated from live filtered data</p>
      <div className="alerts-list">
        {alerts.map((a, i) => (
          <div key={i} className={`alert-box alert-${a.type}`}>
            <span className="alert-icon">{a.type === "critical" ? "⚠" : a.type === "warning" ? "●" : "✓"}</span>
            <p>{a.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}