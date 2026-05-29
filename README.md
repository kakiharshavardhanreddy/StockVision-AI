# StockVision AI

Full-stack real-time stock market analysis and prediction dashboard with a galaxy themed Next.js frontend, FastAPI backend, PostgreSQL watchlist storage, Yahoo Finance data, news sentiment, and an LSTM prediction pipeline.

## Stack

- Frontend: Next.js, React, Tailwind CSS, Three.js, Framer Motion, Recharts
- Backend: FastAPI, SQLAlchemy, PostgreSQL, yfinance, TensorFlow/Keras, VADER/TextBlob sentiment
- Infra: Docker Compose for frontend, backend, and database

## Quick Start

```bash
cd stockvision-ai
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
docker compose up --build
```

Open:

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/docs

## Local Development

Backend:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

## Environment

Frontend variables:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Backend variables:

```bash
DATABASE_URL=postgresql+psycopg2://stockvision:stockvision@localhost:5432/stockvision
FRONTEND_ORIGIN=http://localhost:3000
NEWS_API_KEY=
JWT_SECRET=change-me-in-production
```

If `NEWS_API_KEY` is empty, the sentiment route uses Yahoo Finance headlines where available.

## API

- `GET /health` - service and database readiness
- `GET /stock/{ticker}` - quote, metrics, top gainers, top losers
- `GET /stock/{ticker}/history?range=1M` - OHLC and volume data for `1W`, `1M`, `3M`, or `1Y`
- `GET /stock/{ticker}/predict` - 7-day LSTM prediction, confidence, MAE, RMSE
- `GET /stock/{ticker}/sentiment` - headline sentiment score and mood
- `POST /watchlist` - save ticker, body: `{ "ticker": "AAPL" }`
- `GET /watchlist` - retrieve saved tickers
- `POST /auth/register` - JWT-ready user registration structure
- `POST /auth/login` - JWT login

## Screenshots

Add screenshots of:

- Landing page galaxy background
- Dashboard with candlestick, trend, volume, sentiment gauge, and prediction chart
- Mobile dashboard layout

## Notes

The LSTM endpoint trains a compact model per request for demonstration. For production, move model training to a background job, cache models by ticker, and serve predictions from persisted model artifacts.
