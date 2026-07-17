import { useState, useEffect } from "react";

export default function LiveHeader({ data = [] }) {
  const [time, setTime] = useState(new Date());
  const [reqPerSec, setReqPerSec] = useState(142);
  const [devices, setDevices] = useState(318);
  const [pulseTick, setPulseTick] = useState(false);

  useEffect(() => {
    const clockTimer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    const liveTimer = setInterval(() => {
      setReqPerSec((prev) => {
        const next = prev + Math.floor(Math.random() * 17) - 8;
        return Math.max(90, Math.min(210, next));
      });
      setDevices((prev) => {
        const next = prev + Math.floor(Math.random() * 5) - 2;
        return Math.max(250, Math.min(400, next));
      });
      setPulseTick((p) => !p);
    }, 1800);
    return () => clearInterval(liveTimer);
  }, []);

  const formattedTime = time.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const formattedDate = time.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  // Real CSV export — data ko actual file me convert karke download karta hai
  const handleExport = () => {
    if (!data || data.length === 0) {
      alert("Export karne ke liye koi data nahi hai — pehle filter check karo");
      return;
    }

    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(","),
      ...data.map((row) =>
        headers
          .map((h) => {
            const val = row[h] ?? "";
            const escaped = String(val).replace(/"/g, '""');
            return `"${escaped}"`;
          })
          .join(",")
      ),
    ];
    const csvContent = csvRows.join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const fileName = `dashboard-export-${Date.now()}.csv`;

    link.setAttribute("href", url);
    link.setAttribute("download", fileName);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="live-header">
      <div className="live-header-left">
        <div className="brand-icon">
          <svg viewBox="0 0 40 40" className="brand-svg">
            <polygon
              points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5"
              className="brand-hex"
            />
            <path
              d="M22 10 L13 22 L19 22 L17 30 L28 16 L21 16 Z"
              className="brand-bolt"
            />
          </svg>
        </div>
        <div>
          <h1 className="live-title">Insight<span className="title-accent">Flow</span></h1>
          <p className="live-subtitle">Live Performance Intelligence</p>
        </div>
      </div>

      <div className="live-header-center">
        <div className="live-status-pill">
          <span className="live-dot"></span>
          <span className="live-status-text">STREAM ACTIVE</span>
        </div>
        <div className={`live-metric-chip ${pulseTick ? "chip-pulse" : ""}`}>
          <span className="metric-value">{reqPerSec}</span>
          <span className="metric-label">req/s</span>
        </div>
        <div className={`live-metric-chip ${pulseTick ? "chip-pulse" : ""}`}>
          <span className="metric-value">{devices}</span>
          <span className="metric-label">devices</span>
        </div>
      </div>

      <div className="live-header-right">
        <div className="live-clock">
          <div className="live-time">{formattedTime}</div>
          <div className="live-date">{formattedDate}</div>
        </div>
        <button className="export-btn" onClick={handleExport}>
          ⭳ Export CSV
        </button>
      </div>
    </div>
  );
}