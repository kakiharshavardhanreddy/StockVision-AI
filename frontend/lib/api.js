const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function getJson(path, options) {
  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail || `Request failed: ${response.status}`);
  }
  return response.json();
}

export const api = {
  stock: ticker => getJson(`/stock/${ticker}`),
  history: (ticker, range) => getJson(`/stock/${ticker}/history?range=${range}`),
  predict: ticker => getJson(`/stock/${ticker}/predict`),
  sentiment: ticker => getJson(`/stock/${ticker}/sentiment`),
  watchlist: () => getJson("/watchlist"),
  addWatchlist: ticker =>
    getJson("/watchlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticker })
    })
};
