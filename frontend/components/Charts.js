import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const grid = "rgba(34,211,238,.16)";
const tick = { fill: "#94a3b8", fontSize: 11 };

function tooltipProps() {
  return { contentStyle: { background: "rgba(3,4,11,.94)", border: "1px solid rgba(34,211,238,.3)", borderRadius: 8 } };
}

export function CandlestickChart({ data }) {
  const values = data.flatMap(item => [item.high, item.low]);
  const min = Math.min(...values);
  const max = Math.max(...values);

  return (
    <ResponsiveContainer width="100%" height={330}>
      <ComposedChart data={data}>
        <CartesianGrid stroke={grid} />
        <XAxis dataKey="date" tick={tick} minTickGap={24} />
        <YAxis domain={[min * .98, max * 1.02]} tick={tick} width={54} />
        <Tooltip {...tooltipProps()} />
        <Bar dataKey="range" shape={<Candle />} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

function Candle(props) {
  const { x, y, width, height, payload } = props;
  const candleHeight = Math.max(height, 1);
  const scale = value => y + ((payload.high - value) / Math.max(payload.high - payload.low, .01)) * candleHeight;
  const openY = scale(payload.open);
  const closeY = scale(payload.close);
  const highY = scale(payload.high);
  const lowY = scale(payload.low);
  const up = payload.close >= payload.open;
  const color = up ? "#22d3ee" : "#ec4899";
  const bodyTop = Math.min(openY, closeY);
  const bodyHeight = Math.max(Math.abs(closeY - openY), 3);
  const center = x + width / 2;

  return (
    <g>
      <line x1={center} x2={center} y1={highY} y2={lowY} stroke={color} strokeWidth={2} />
      <rect x={x + width * .26} y={bodyTop} width={width * .48} height={bodyHeight} fill={color} rx={2} />
    </g>
  );
}

export function TrendChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="priceGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#22d3ee" stopOpacity={.55} />
            <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={grid} />
        <XAxis dataKey="date" tick={tick} minTickGap={24} />
        <YAxis tick={tick} width={54} />
        <Tooltip {...tooltipProps()} />
        <Area type="monotone" dataKey="close" stroke="#22d3ee" strokeWidth={3} fill="url(#priceGlow)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function VolumeChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data}>
        <CartesianGrid stroke={grid} />
        <XAxis dataKey="date" tick={tick} minTickGap={28} />
        <YAxis tick={tick} width={54} />
        <Tooltip {...tooltipProps()} />
        <Bar dataKey="volume" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => <Cell key={entry.date + index} fill={index % 2 ? "#8b5cf6" : "#22d3ee"} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PredictionChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data}>
        <CartesianGrid stroke={grid} />
        <XAxis dataKey="date" tick={tick} />
        <YAxis tick={tick} width={54} />
        <Tooltip {...tooltipProps()} />
        <Line type="monotone" dataKey="predicted_close" stroke="#ec4899" strokeWidth={3} dot={{ r: 4, fill: "#ec4899" }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
