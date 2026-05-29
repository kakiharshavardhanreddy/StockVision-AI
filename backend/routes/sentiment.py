from fastapi import APIRouter
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
import requests
import yfinance as yf

from config import get_settings

router = APIRouter(prefix="/stock", tags=["sentiment"])
settings = get_settings()
analyzer = SentimentIntensityAnalyzer()


@router.get("/{ticker}/sentiment")
def sentiment(ticker: str):
    headlines = _newsapi_headlines(ticker.upper()) if settings.news_api_key else _yahoo_headlines(ticker.upper())
    scores = [analyzer.polarity_scores(headline)["compound"] for headline in headlines]
    score = sum(scores) / len(scores) if scores else 0
    mood = "Bullish" if score > .12 else "Bearish" if score < -.12 else "Neutral"
    return {
        "ticker": ticker.upper(),
        "score": round(score, 3),
        "mood": mood,
        "headline_count": len(headlines),
        "headlines": headlines[:8],
    }


def _newsapi_headlines(ticker: str):
    response = requests.get(
        "https://newsapi.org/v2/everything",
        params={"q": ticker, "language": "en", "sortBy": "publishedAt", "pageSize": 12, "apiKey": settings.news_api_key},
        timeout=10,
    )
    response.raise_for_status()
    return [article["title"] for article in response.json().get("articles", []) if article.get("title")]


def _yahoo_headlines(ticker: str):
    try:
        news = yf.Ticker(ticker).news or []
        return [item.get("title", "") for item in news if item.get("title")]
    except Exception:
        return []
