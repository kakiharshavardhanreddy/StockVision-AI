from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from config import get_settings
from database import Base, engine
from routes import auth, predict, sentiment, stock, watchlist

settings = get_settings()
Base.metadata.create_all(bind=engine)

app = FastAPI(title="StockVision AI API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(stock.router)
app.include_router(predict.router)
app.include_router(sentiment.router)
app.include_router(watchlist.router)
app.include_router(auth.router)


@app.get("/health")
def health():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))
    return {"status": "ok", "database": "ready"}
