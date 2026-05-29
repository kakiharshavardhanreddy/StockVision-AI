export default function MetricCard({ label, value }) {
  return (
    <div className="cosmic-panel p-4">
      <p className="text-xs uppercase text-slate-400">{label}</p>
      <p className="mt-2 break-words font-orbitron text-xl font-bold text-starlight">{value ?? "--"}</p>
    </div>
  );
}
