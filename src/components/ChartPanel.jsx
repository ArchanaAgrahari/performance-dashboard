import { useMemo, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, CartesianGrid,
} from "recharts";

const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#3b82f6"];

// Har color ka darker shade banata hai (3D "side" effect ke liye)
const darken = (hex, amount = 30) => {
  const num = parseInt(hex.slice(1), 16);
  const r = Math.max((num >> 16) - amount, 0);
  const g = Math.max(((num >> 8) & 0x00ff) - amount, 0);
  const b = Math.max((num & 0x0000ff) - amount, 0);
  return `rgb(${r}, ${g}, ${b})`;
};

export default function ChartPanel({ data }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const categoryTotals = useMemo(() => {
    const totals = {};
    data.forEach((row) => {
      totals[row.category] = (totals[row.category] || 0) + row.amount;
    });
    return Object.entries(totals).map(([name, value]) => ({ name, value }));
  }, [data]);

  return (
    <div className="chart-grid">
      <div className="chart-box fade-in-up">
        <h4>Category-wise Revenue (Bar)</h4>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={categoryTotals} barCategoryGap="25%">
            <defs>
              {COLORS.map((color, i) => (
                <linearGradient key={i} id={`barGrad${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={1} />
                  <stop offset="100%" stopColor={darken(color, 40)} stopOpacity={1} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              cursor={{ fill: "rgba(99,102,241,0.08)" }}
              contentStyle={{ borderRadius: 10, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }}
            />
            <Bar
              dataKey="value"
              radius={[8, 8, 0, 0]}
              animationDuration={900}
              animationEasing="ease-out"
            >
              {categoryTotals.map((_, i) => (
                <Cell key={i} fill={`url(#barGrad${i % COLORS.length})`} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-box fade-in-up delay-1">
        <h4>Category Distribution (Pie)</h4>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <defs>
              {COLORS.map((color, i) => (
                <radialGradient key={i} id={`pieGrad${i}`} cx="35%" cy="35%" r="70%">
                  <stop offset="0%" stopColor={color} stopOpacity={1} />
                  <stop offset="100%" stopColor={darken(color, 50)} stopOpacity={1} />
                </radialGradient>
              ))}
            </defs>
            <Pie
              data={categoryTotals}
              dataKey="value"
              nameKey="name"
              innerRadius={0}
              outerRadius={90}
              paddingAngle={2}
              animationDuration={900}
              animationEasing="ease-out"
              onMouseEnter={(_, i) => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
              label={({ value }) => value.toLocaleString()}
            >
              {categoryTotals.map((entry, i) => (
                <Cell
                  key={i}
                  fill={`url(#pieGrad${i % COLORS.length})`}
                  stroke="#fff"
                  strokeWidth={2}
                  style={{
                    filter: activeIndex === i
                      ? "drop-shadow(0 8px 12px rgba(0,0,0,0.35))"
                      : "drop-shadow(0 3px 6px rgba(0,0,0,0.2))",
                    transform: activeIndex === i ? "scale(1.05)" : "scale(1)",
                    transformOrigin: "center",
                    transition: "transform 0.25s ease, filter 0.25s ease",
                    cursor: "pointer",
                  }}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ borderRadius: 10, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}