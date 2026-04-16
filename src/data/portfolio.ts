export interface PortfolioHolding {
  symbol: string;
  name: string;
  quantity: number;
  buyPrice: number;
  currentPrice: number;
}

export const portfolioHoldings: PortfolioHolding[] = [
  { symbol: "AAPL", name: "Apple Inc.", quantity: 50, buyPrice: 178.23, currentPrice: 198.11 },
  { symbol: "MSFT", name: "Microsoft Corp.", quantity: 25, buyPrice: 412.56, currentPrice: 452.37 },
  { symbol: "NVDA", name: "NVIDIA Corp.", quantity: 15, buyPrice: 745.00, currentPrice: 924.79 },
  { symbol: "GOOGL", name: "Alphabet Inc.", quantity: 40, buyPrice: 152.34, currentPrice: 176.88 },
  { symbol: "AMZN", name: "Amazon.com Inc.", quantity: 30, buyPrice: 185.67, currentPrice: 213.44 },
  { symbol: "META", name: "Meta Platforms Inc.", quantity: 20, buyPrice: 478.90, currentPrice: 523.15 },
  { symbol: "JPM", name: "JPMorgan Chase", quantity: 35, buyPrice: 182.45, currentPrice: 205.31 },
  { symbol: "AMD", name: "Advanced Micro Devices", quantity: 45, buyPrice: 148.90, currentPrice: 178.34 },
  { symbol: "NFLX", name: "Netflix Inc.", quantity: 10, buyPrice: 612.34, currentPrice: 689.12 },
  { symbol: "CRM", name: "Salesforce Inc.", quantity: 22, buyPrice: 267.89, currentPrice: 301.45 },
  { symbol: "COIN", name: "Coinbase Global", quantity: 18, buyPrice: 198.45, currentPrice: 234.56 },
  { symbol: "PLTR", name: "Palantir Technologies", quantity: 200, buyPrice: 18.34, currentPrice: 24.56 },
];

export function getTotalPortfolioValue(): number {
  return portfolioHoldings.reduce((sum, h) => sum + h.currentPrice * h.quantity, 0);
}

export function getTotalCost(): number {
  return portfolioHoldings.reduce((sum, h) => sum + h.buyPrice * h.quantity, 0);
}

export function getTotalGainLoss(): number {
  return getTotalPortfolioValue() - getTotalCost();
}

export function getDailyPnL(): number {
  return 2847.32; // Dummy static value
}
