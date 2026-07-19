export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-3xl border border-line bg-panel/80 p-6 shadow-soft backdrop-blur ${className}`}
    >
      {children}
    </div>
  );
}
