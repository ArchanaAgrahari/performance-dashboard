import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "sec-overview", label: "Overview", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { id: "sec-twin", label: "Digital Twin", icon: "M12 2 3 7v10l9 5 9-5V7l-9-5zM3 7l9 5 9-5M12 12v10" },
  { id: "sec-charts", label: "Charts", icon: "M4 20V10M10 20V4M16 20v-7M22 20H2" },
  { id: "sec-ask", label: "Ask", icon: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" },
  { id: "sec-table", label: "Records", icon: "M3 6h18M3 12h18M3 18h18" },
];

export default function SideNav() {
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="side-nav">
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          className={`side-nav-btn ${active === s.id ? "active" : ""}`}
          onClick={() => scrollTo(s.id)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d={s.icon} />
          </svg>
          <span className="side-nav-tooltip">{s.label}</span>
        </button>
      ))}

      <button
        className="side-nav-btn side-nav-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
        <span className="side-nav-tooltip">Top</span>
      </button>
    </nav>
  );
}