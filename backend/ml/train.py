from argparse import ArgumentParser

from ml.lstm_model import predict_next_week


def main():
    parser = ArgumentParser(description="Train a compact LSTM forecast for a ticker.")
    parser.add_argument("ticker", help="Ticker symbol, for example AAPL")
    args = parser.parse_args()
    result = predict_next_week(args.ticker.upper())
    print(result)


if __name__ == "__main__":
    main()
