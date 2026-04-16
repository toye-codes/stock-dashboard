import { Stock, stocks } from "./stocks";

export const watchlistSymbols = ["AAPL", "TSLA", "NVDA", "AMD", "COIN", "PLTR"];

export const watchlistStocks: Stock[] = stocks.filter((s) =>
  watchlistSymbols.includes(s.symbol)
);
