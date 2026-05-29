import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import StockSearch from "../components/StockSearch";
import MetricCard from "../components/MetricCard";
import LoadingScreen from "../components/LoadingScreen";
import SentimentGauge from "../components/SentimentGauge";
import Sidebar from "../components/Sidebar";
import { CandlestickChart, PredictionChart, TrendChart, VolumeChart } from "../components/Charts";
import { api } from "../lib/api";

const ranges = ["1W", "1M", "3M", "1Y"];
const GalaxyScene = dynamic(() => import("../three/GalaxyScene"), { ssr: false });

export default function Dashboard() {
  const [ticker, setTicker] = useState("AAPL");
  const [activeTicker, setActiveTicker] = useState("AAPL");
  const [range, setRange] = useState("1M");
  const [state, setState] = useState({ loading: true, error: "" });
  const [quote, setQuote] = useState(null);
  const [history, setHistory] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [sentiment, setSentiment] = useState(null);
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    load(activeTicker, range);
  }, [activeTicker, range]);

  useEffect(() => {
    const timer = setInterval(() => load(activeTicker, range, true), 30000);
    return () => clearInterval(timer);
  }, [activeTicker]);

  async function load(symbol, selectedRange, background = false) {
    if (!background) setState({ loading: true, error: "" });
    try {
      if (background) {
        const stockData = await api.stock(symbol);
        setQuote(stockData);
        return;
      }

      const [stockData, historyData, predictionData, sentimentData, watchlistData] = await Promise.all([
        api.stock(symbol),
        api.history(symbol, selectedRange),
        api.predict(symbol),
        api.sentiment(symbol),
        api.watchlist()
      ]);
      setQuote(stockData);
      setHistory(historyData.data || []);
      setPrediction(predictionData);
      setSentiment(sentimentData);
      setWatchlist(watchlistData.items || []);
      setState({ loading: false, error: "" });
    } catch (error) {
      setState({ loading: false, error: error.message });
    }
  }

  async function saveTicker() {
    const saved = await api.addWatchlist(activeTicker);
    setWatchlist(saved.items || []);
  }

  const metrics = useMemo(() => [
    ["Current Price", money(quote?.current_price)],
    ["% Change", pct(quote?.change_percent)],
    ["Market Cap", compact(quote?.market_cap)],
    ["52W High/Low", `${money(quote?.fifty_two_week_high)} / ${money(quote?.fifty_two_week_low)}`],
    ["P/E Ratio", quote?.pe_ratio?.toFixed?.(2) ?? "--"],
    ["Volume", compact(quote?.volume)]
  ], [quote]);

  return (
    <>
      <GalaxyScene />
      <Navbar />
      <main className="mx-auto max-w-7xl px-5 pb-10">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
          <StockSearch
            ticker={ticker}
            setTicker={setTicker}
            onSubmit={event => {
              event.preventDefault();
              setActiveTicker(ticker.trim() || "AAPL");
            }}
          />
          {state.error && <div className="cosmic-panel border-nebula/50 p-4 text-nebula">{state.error}</div>}
          <AnimatePresence mode="wait">
            {state.loading ? (
              <motion.div key="loading" exit={{ opacity: 0 }}><LoadingScreen /></motion.div>
            ) : (
              <motion.div key="dashboard" initial={{ opacity: 0, scale: .985 }} animate={{ opacity: 1, scale: 1 }} className="grid gap-5 lg:grid-cols-[1fr_320px]">
                <section className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {metrics.map(([label, value]) => <MetricCard key={label} label={label} value={value} />)}
                  </div>
                  <Panel title={`${activeTicker} OHLC Candles`}>
                    <CandlestickChart data={history} />
                  </Panel>
                  <Panel title="Historical Price Trend" action={<RangePicker range={range} setRange={setRange} />}>
                    <TrendChart data={history} />
                  </Panel>
                  <Panel title="Volume">
                    <VolumeChart data={history} />
                  </Panel>
                  <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
                    <Panel title="7-Day LSTM Forecast">
                      <PredictionChart data={prediction?.predictions || []} />
                      <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        <MetricCard label="Confidence" value={pct(prediction?.confidence)} />
                        <MetricCard label="MAE" value={prediction?.mae?.toFixed?.(3)} />
                        <MetricCard label="RMSE" value={prediction?.rmse?.toFixed?.(3)} />
                      </div>
                    </Panel>
                    <SentimentGauge sentiment={sentiment} />
                  </div>
                </section>
                <Sidebar quote={quote} watchlist={watchlist} onSave={saveTicker} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>
    </>
  );
}

function Panel({ title, action, children }) {
  return (
    <section className="cosmic-panel p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-orbitron text-xl font-bold text-starlight">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function RangePicker({ range, setRange }) {
  return (
    <div className="flex rounded-md border border-cyan/30 bg-black/30 p-1">
      {ranges.map(item => (
        <button
          key={item}
          onClick={() => setRange(item)}
          className={`rounded px-3 py-2 font-orbitron text-xs ${range === item ? "bg-cyan text-void" : "text-slate-300 hover:text-cyan"}`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function money(value) {
  if (typeof value !== "number") return "--";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function pct(value) {
  if (typeof value !== "number") return "--";
  return `${value.toFixed(2)}%`;
}

function compact(value) {
  if (typeof value !== "number") return "--";
  return new Intl.NumberFormat("en-US", { notation: "compact" }).format(value);
}
