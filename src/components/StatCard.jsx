import { useCountUp } from "../hooks/useCountUp";

export default function StatCard({ label, value }) {
  // value agar number hai tabhi animate karo, string (jaise "₹22,84,78,717") ho toh direct dikhao
  const isNumeric = typeof value === "number";
  const animated = useCountUp(isNumeric ? value : 0);

  const displayValue = isNumeric
    ? Math.round(animated).toLocaleString("en-IN")
    : value;

  return (
    <div className="stat-card fade-in-up">
      <p className="stat-label">{label}</p>
      <h3 className="stat-value">{displayValue}</h3>
    </div>
  );
}