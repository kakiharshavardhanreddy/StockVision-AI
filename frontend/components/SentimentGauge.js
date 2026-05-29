export default function SentimentGauge({ sentiment }) {
  const score = sentiment?.score ?? 0;
  const mood = sentiment?.mood ?? "Neutral";
  const rotation = Math.max(-80, Math.min(80, score * 80));

  return (
    <div className="cosmic-panel p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-orbitron text-lg font-bold">Market Mood</h3>
        <span className="aurora-text font-orbitron text-sm font-bold">{mood}</span>
      </div>
      <div className="relative mx-auto mt-6 h-32 max-w-xs overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-64 rounded-full bg-[conic-gradient(from_225deg,#ec4899,#f8fafc,#22d3ee)] opacity-85" />
        <div className="absolute inset-x-8 bottom-0 h-48 rounded-full bg-void" />
        <div
          className="absolute bottom-2 left-1/2 h-24 w-1 origin-bottom rounded-full bg-starlight shadow-neon transition-transform"
          style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
        />
      </div>
      <p className="mt-4 text-sm text-slate-300">{sentiment?.headline_count ?? 0} headlines analyzed</p>
    </div>
  );
}
