import { useMemo, useState } from "react";
import Cube from "./Cube";
import { getStatus } from "../utils/color";

export default function DigitalTwin({ data }) {
  const [hovered, setHovered] = useState(null);

  const categoryStats = useMemo(() => {
    const totals = {};
    data.forEach((row) => {
      totals[row.category] = (totals[row.category] || 0) + row.amount;
    });
    const entries = Object.entries(totals).map(([name, value]) => ({ name, value }));
    const avg = entries.reduce((s, e) => s + e.value, 0) / (entries.length || 1);
    return entries.map((e) => ({ ...e, status: getStatus(e.value, avg) }));
  }, [data]);

  return (
    <div className="chart-box fade-in-up">
      <h4>Digital Twin — Category Load</h4>
      <p className="twin-subtitle">Hover a block to inspect. Color reflects revenue load.</p>

      <div className="iso-scene">
        <div className="iso-floor" />
        <div className="iso-grid">
          {categoryStats.map((c, i) => (
            <div
              key={c.name}
              className="iso-slot"
              style={{ "--i": i }}
              onMouseEnter={() => setHovered(c)}
              onMouseLeave={() => setHovered(null)}
            >
              <Cube label={c.name} status={c.status} />
            </div>
          ))}
        </div>
      </div>

      <div className="twin-legend">
        <span><i className="dot normal" /> Normal</span>
        <span><i className="dot warning" /> Warning</span>
        <span><i className="dot critical" /> Critical</span>
      </div>

      {hovered && (
        <div className="twin-tooltip">
          <strong>{hovered.name}</strong> — ₹{hovered.value.toLocaleString("en-IN")} revenue ({hovered.status})
        </div>
      )}
    </div>
  );
}