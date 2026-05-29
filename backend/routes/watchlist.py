from fastapi import APIRouter, Depends
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from database import get_db
from models import WatchlistItem
from schemas import WatchlistCreate

router = APIRouter(prefix="/watchlist", tags=["watchlist"])


@router.get("")
def get_watchlist(db: Session = Depends(get_db)):
    items = db.query(WatchlistItem).order_by(WatchlistItem.created_at.desc()).all()
    return {"items": [{"id": item.id, "ticker": item.ticker, "created_at": item.created_at} for item in items]}


@router.post("")
def add_watchlist(payload: WatchlistCreate, db: Session = Depends(get_db)):
    ticker = payload.ticker.upper().strip()
    item = WatchlistItem(ticker=ticker)
    db.add(item)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
    return get_watchlist(db)
