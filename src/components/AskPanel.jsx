import { useState } from "react";
import { calculateStats, formatCurrency } from "../utils/performance";

function answerQuery(query, data) {
  const q = query.toLowerCase();
  if (!data.length) return "No data available for the current filters.";

  const stats = calculateStats(data);

  if (q.includes("total revenue") || q.includes("total sales")) {
    return `Total revenue for the current filter is ${formatCurrency(stats.totalRevenue)}.`;
  }
  if (q.includes("average") || q.includes("avg")) {
    return `The average order value is ${formatCurrency(stats.avgOrderValue)}.`;
  }
  if (q.includes("orders") || q.includes("count")) {
    return `There are ${stats.totalOrders.toLocaleString()} orders matching the current filters.`;
  }
  if (q.includes("top category") || q.includes("best category") || q.includes("highest category")) {
    const totals = {};
    data.forEach((r) => (totals[r.category] = (totals[r.category] || 0) + r.amount));
    const top = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];
    return top ? `Top category is ${top[0]}, with ${formatCurrency(top[1])} in revenue.` : "No category data found.";
  }
  if (q.includes("region")) {
    const totals = {};
    data.forEach((r) => (totals[r.region] = (totals[r.region] || 0) + r.amount));
    const top = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];
    return top ? `Best-performing region is ${top[0]}, with ${formatCurrency(top[1])} in revenue.` : "No region data found.";
  }
  return "I can answer about total revenue, average order value, order count, top category, or top region. Try asking one of those.";
}

export default function AskPanel({ data }) {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState(null);

  const handleAsk = () => {
    if (!query.trim()) return;
    setAnswer(answerQuery(query, data));
  };

  return (
    <div className="chart-box fade-in-up delay-3">
      <h4>Ask the Dashboard</h4>
      <p className="twin-subtitle">Simple natural-language questions over the current data</p>

      <div className="ask-row">
        <input
          type="text"
          placeholder="e.g. What's the top category?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAsk()}
        />
        <button onClick={handleAsk}>Ask</button>
      </div>

      {answer && <div className="ask-answer">{answer}</div>}
    </div>
  );
}