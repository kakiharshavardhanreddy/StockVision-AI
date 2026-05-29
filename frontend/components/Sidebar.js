import Button3D from "./Button3D";

export default function Sidebar({ quote, watchlist, onSave }) {
  return (
    <aside className="space-y-4">
      <div className="cosmic-panel p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-orbitron text-lg font-bold">Watchlist</h3>
          <Button3D onClick={onSave} className="px-3 py-2 text-xs">Save</Button3D>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {watchlist?.length ? watchlist.map(item => (
            <span key={item.ticker} className="rounded-md border border-cyan/25 bg-cyan/10 px-3 py-2 font-orbitron text-xs text-cyan">
              {item.ticker}
            </span>
          )) : <p className="text-sm text-slate-400">No saved tickers yet.</p>}
        </div>
      </div>
      <List title="Top Gainers" items={quote?.top_gainers} positive />
      <List title="Top Losers" items={quote?.top_losers} />
    </aside>
  );
}

function List({ title, items = [], positive = false }) {
  return (
    <div className="cosmic-panel p-5">
      <h3 className="font-orbitron text-lg font-bold">{title}</h3>
      <div className="mt-4 space-y-3">
        {items.map(item => (
          <div key={item.ticker} className="flex items-center justify-between border-b border-white/10 pb-2 text-sm">
            <span className="font-orbitron">{item.ticker}</span>
            <span className={positive ? "text-cyan" : "text-nebula"}>{item.change_percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
