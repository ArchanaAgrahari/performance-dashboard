export function darken(hex, amount = 30) {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max((num >> 16) - amount, 0);
  const g = Math.max(((num >> 8) & 0x00ff) - amount, 0);
  const b = Math.max((num & 0x0000ff) - amount, 0);
  return `rgb(${r}, ${g}, ${b})`;
}

export function lighten(hex, amount = 30) {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.min((num >> 16) + amount, 255);
  const g = Math.min(((num >> 8) & 0x00ff) + amount, 255);
  const b = Math.min((num & 0x0000ff) + amount, 255);
  return `rgb(${r}, ${g}, ${b})`;
}

export const STATUS_COLORS = {
  normal: "#10b981",
  warning: "#f59e0b",
  critical: "#ef4444",
};

export function getStatus(value, avg) {
  if (value > avg * 1.5) return "critical";
  if (value > avg * 1.1) return "warning";
  return "normal";
}