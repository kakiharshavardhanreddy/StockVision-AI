import { Search } from "lucide-react";
import Button3D from "./Button3D";

export default function StockSearch({ ticker, setTicker, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="cosmic-panel flex flex-col gap-3 p-3 sm:flex-row">
      <label className="relative flex-1">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cyan" />
        <input
          value={ticker}
          onChange={event => setTicker(event.target.value.toUpperCase())}
          placeholder="AAPL, MSFT, TSLA, GOOGL"
          className="w-full rounded-md border border-cyan/25 bg-black/40 py-3 pl-12 pr-4 font-orbitron text-starlight outline-none transition focus:border-cyan focus:shadow-neon"
        />
      </label>
      <Button3D type="submit">Analyze</Button3D>
    </form>
  );
}
