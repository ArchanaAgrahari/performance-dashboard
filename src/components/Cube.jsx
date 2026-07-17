import { STATUS_COLORS, darken, lighten } from "../utils/color";

export default function Cube({ label, status = "normal" }) {
  const base = STATUS_COLORS[status] || STATUS_COLORS.normal;
  const top = lighten(base, 40);
  const left = darken(base, 20);
  const right = darken(base, 50);

  return (
    <div className={`iso-cube status-${status}`} title={label}>
      <div className="cube-top" style={{ background: top }} />
      <div className="cube-left" style={{ background: left }} />
      <div className="cube-right" style={{ background: right }} />
      <span className="cube-label">{label}</span>
    </div>
  );
}