from fastapi import APIRouter, HTTPException

from ml.lstm_model import predict_next_week

router = APIRouter(prefix="/stock", tags=["prediction"])


@router.get("/{ticker}/predict")
def predict(ticker: str):
    try:
        return predict_next_week(ticker.upper())
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
