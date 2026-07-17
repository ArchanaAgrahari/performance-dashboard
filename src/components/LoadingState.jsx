export default function LoadingState({ type = "loading" }) {
  if (type === "loading") {
    return <div className="state-box">⏳ Data load ho raha hai...</div>;
  }
  if (type === "empty") {
    return <div className="state-box">🔍 Koi result nahi mila. Filter change karo.</div>;
  }
  return null;
}
