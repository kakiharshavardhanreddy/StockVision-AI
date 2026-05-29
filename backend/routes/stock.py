from fastapi import APIRouter, HTTPException, Query
import math
import yfinance as yf

router = APIRouter(prefix="/stock", tags=["stock"])

RANGE_CONFIG = {
    "1W": ("7d", "1d"),
    "1M": ("1mo", "1d"),
    "3M": ("3mo", "1d"),
    "1Y": ("1y", "1wk"),
}


@router.get("/{ticker}")
def get_stock(ticker: str):
    symbol = ticker.upper()
    ticker_obj = yf.Ticker(symbol)
    history = ticker_obj.history(period="2d")
    if history.empty:
        return _demo_quote(symbol)

    fast_info = _safe_fast_info(ticker_obj)
    one_year = ticker_obj.history(period="1y")
    current = float(history["Close"].iloc[-1])
    previous = float(history["Close"].iloc[-2]) if len(history) > 1 else current
    change_percent = ((current - previous) / previous * 100) if previous else 0

    return {
        "ticker": symbol,
        "current_price": current,
        "change_percent": change_percent,
        "market_cap": _fast_value(fast_info, "market_cap"),
        "fifty_two_week_high": _fast_value(fast_info, "year_high") or _series_value(one_year, "High", "max"),
        "fifty_two_week_low": _fast_value(fast_info, "year_low") or _series_value(one_year, "Low", "min"),
        "pe_ratio": None,
        "volume": int(history["Volume"].iloc[-1]),
        "top_gainers": _market_movers(["NVDA", "AMD", "META", "MSFT", "AMZN"], reverse=True),
        "top_losers": _market_movers(["TSLA", "NFLX", "INTC", "PYPL", "BABA"], reverse=False),
    }


@router.get("/{ticker}/history")
def get_history(ticker: str, range: str = Query("1M")):
    selected = range.upper()
    period, interval = RANGE_CONFIG.get(selected, RANGE_CONFIG["1M"])
    history = yf.Ticker(ticker.upper()).history(period=period, interval=interval)
    if history.empty:
        return {"ticker": ticker.upper(), "range": selected, "data": _demo_history(ticker.upper(), selected)}

    data = []
    for index, row in history.reset_index().iterrows():
        data.append({
            "date": row["Date"].strftime("%Y-%m-%d") if "Date" in row else str(row.iloc[0])[:10],
            "open": round(float(row["Open"]), 2),
            "high": round(float(row["High"]), 2),
            "low": round(float(row["Low"]), 2),
            "close": round(float(row["Close"]), 2),
            "volume": int(row["Volume"]),
            "range": [round(float(row["Low"]), 2), round(float(row["High"]), 2)],
        })
    return {"ticker": ticker.upper(), "range": selected, "data": data}


def _market_movers(symbols: list[str], reverse: bool):
    movers = []
    for symbol in symbols:
        try:
            history = yf.Ticker(symbol).history(period="2d")
            if len(history) < 2:
                continue
            previous = float(history["Close"].iloc[-2])
            current = float(history["Close"].iloc[-1])
            change = ((current - previous) / previous * 100) if previous else 0
            movers.append({"ticker": symbol, "change_percent": round(change, 2)})
        except Exception:
            continue
    return sorted(movers, key=lambda item: item["change_percent"], reverse=reverse)[:5]


def _safe_fast_info(ticker_obj):
    try:
        return ticker_obj.fast_info
    except Exception:
        return {}


def _fast_value(fast_info, key: str):
    try:
        value = fast_info.get(key) if hasattr(fast_info, "get") else fast_info[key]
        return float(value) if value is not None else None
    except Exception:
        return None


def _series_value(history, column: str, method: str):
    if history.empty or column not in history:
        return None
    value = getattr(history[column], method)()
    return float(value) if value == value else None


def _demo_quote(symbol: str):
    data = _demo_history(symbol, "1M")
    current = data[-1]["close"]
    previous = data[-2]["close"]
    high = max(item["high"] for item in data)
    low = min(item["low"] for item in data)
    return {
        "ticker": symbol,
        "current_price": current,
        "change_percent": round((current - previous) / previous * 100, 2),
        "market_cap": 2_800_000_000_000,
        "fifty_two_week_high": high,
        "fifty_two_week_low": low,
        "pe_ratio": 28.4,
        "volume": data[-1]["volume"],
        "top_gainers": [
            {"ticker": "NVDA", "change_percent": 3.42},
            {"ticker": "AMD", "change_percent": 2.11},
            {"ticker": "MSFT", "change_percent": 1.36},
        ],
        "top_losers": [
            {"ticker": "TSLA", "change_percent": -2.27},
            {"ticker": "INTC", "change_percent": -1.68},
            {"ticker": "PYPL", "change_percent": -1.21},
        ],
    }


def _demo_history(symbol: str, selected: str):
    lengths = {"1W": 7, "1M": 30, "3M": 90, "1Y": 52}
    count = lengths.get(selected, 30)
    seed = sum(ord(char) for char in symbol)
    base = 90 + seed % 180
    data = []
    for index in range(count):
        drift = index * .38
        wave = math.sin(index / 3 + seed) * 4.2
        close = base + drift + wave
        open_price = close + math.sin(index + seed) * 1.6
        high = max(open_price, close) + 2.4 + (index % 4) * .35
        low = min(open_price, close) - 2.1 - (index % 3) * .28
        date = f"2026-05-{max(1, 29 - count + index + 1):02d}" if count <= 30 else f"Day {index + 1}"
        data.append({
            "date": date,
            "open": round(open_price, 2),
            "high": round(high, 2),
            "low": round(low, 2),
            "close": round(close, 2),
            "volume": int(45_000_000 + (math.sin(index / 2) + 1) * 15_000_000),
            "range": [round(low, 2), round(high, 2)],
        })
    return data
