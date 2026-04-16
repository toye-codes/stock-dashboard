export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: string;
  sector: string;
}

export const stocks: Stock[] = [
  { symbol: "AAPL", name: "Apple Inc.", price: 198.11, change: 3.24, changePercent: 1.66, volume: 58423100, marketCap: "3.09T", sector: "Technology" },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 452.37, change: -2.18, changePercent: -0.48, volume: 22156700, marketCap: "3.36T", sector: "Technology" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 176.88, change: 4.52, changePercent: 2.62, volume: 31204500, marketCap: "2.18T", sector: "Technology" },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 213.44, change: 5.67, changePercent: 2.73, volume: 47832100, marketCap: "2.21T", sector: "Consumer Cyclical" },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: 924.79, change: 18.32, changePercent: 2.02, volume: 41567200, marketCap: "2.28T", sector: "Technology" },
  { symbol: "META", name: "Meta Platforms Inc.", price: 523.15, change: -8.43, changePercent: -1.59, volume: 18923400, marketCap: "1.33T", sector: "Technology" },
  { symbol: "TSLA", name: "Tesla Inc.", price: 248.42, change: -12.56, changePercent: -4.82, volume: 98712300, marketCap: "790B", sector: "Consumer Cyclical" },
  { symbol: "BRK.B", name: "Berkshire Hathaway", price: 441.22, change: 1.87, changePercent: 0.43, volume: 3421500, marketCap: "965B", sector: "Financial" },
  { symbol: "JPM", name: "JPMorgan Chase", price: 205.31, change: 3.12, changePercent: 1.54, volume: 9182300, marketCap: "590B", sector: "Financial" },
  { symbol: "V", name: "Visa Inc.", price: 289.67, change: 1.23, changePercent: 0.43, volume: 6523100, marketCap: "583B", sector: "Financial" },
  { symbol: "JNJ", name: "Johnson & Johnson", price: 156.89, change: -0.67, changePercent: -0.43, volume: 7234500, marketCap: "378B", sector: "Healthcare" },
  { symbol: "WMT", name: "Walmart Inc.", price: 67.82, change: 0.94, changePercent: 1.40, volume: 12456700, marketCap: "545B", sector: "Consumer Defensive" },
  { symbol: "PG", name: "Procter & Gamble", price: 171.34, change: 0.56, changePercent: 0.33, volume: 5234100, marketCap: "404B", sector: "Consumer Defensive" },
  { symbol: "MA", name: "Mastercard Inc.", price: 478.92, change: 6.78, changePercent: 1.44, volume: 3124500, marketCap: "449B", sector: "Financial" },
  { symbol: "HD", name: "Home Depot", price: 383.56, change: -4.23, changePercent: -1.09, volume: 4523100, marketCap: "381B", sector: "Consumer Cyclical" },
  { symbol: "UNH", name: "UnitedHealth Group", price: 527.14, change: 8.92, changePercent: 1.72, volume: 3891200, marketCap: "486B", sector: "Healthcare" },
  { symbol: "XOM", name: "Exxon Mobil", price: 118.23, change: -1.34, changePercent: -1.12, volume: 15234600, marketCap: "471B", sector: "Energy" },
  { symbol: "LLY", name: "Eli Lilly & Co.", price: 789.45, change: 15.67, changePercent: 2.03, volume: 4512300, marketCap: "750B", sector: "Healthcare" },
  { symbol: "BAC", name: "Bank of America", price: 37.89, change: 0.45, changePercent: 1.20, volume: 32567800, marketCap: "298B", sector: "Financial" },
  { symbol: "AVGO", name: "Broadcom Inc.", price: 1342.67, change: 23.45, changePercent: 1.78, volume: 2345600, marketCap: "626B", sector: "Technology" },
  { symbol: "KO", name: "Coca-Cola Co.", price: 62.34, change: 0.28, changePercent: 0.45, volume: 11234500, marketCap: "269B", sector: "Consumer Defensive" },
  { symbol: "PEP", name: "PepsiCo Inc.", price: 172.56, change: -1.23, changePercent: -0.71, volume: 5234100, marketCap: "237B", sector: "Consumer Defensive" },
  { symbol: "COST", name: "Costco Wholesale", price: 734.89, change: 9.12, changePercent: 1.26, volume: 2456700, marketCap: "326B", sector: "Consumer Defensive" },
  { symbol: "TMO", name: "Thermo Fisher", price: 578.34, change: -3.45, changePercent: -0.59, volume: 1523400, marketCap: "224B", sector: "Healthcare" },
  { symbol: "ABBV", name: "AbbVie Inc.", price: 178.92, change: 2.34, changePercent: 1.32, volume: 6789100, marketCap: "316B", sector: "Healthcare" },
  { symbol: "CRM", name: "Salesforce Inc.", price: 301.45, change: 7.89, changePercent: 2.69, volume: 5671200, marketCap: "291B", sector: "Technology" },
  { symbol: "MRK", name: "Merck & Co.", price: 127.56, change: -0.89, changePercent: -0.69, volume: 8923400, marketCap: "323B", sector: "Healthcare" },
  { symbol: "AMD", name: "Advanced Micro Devices", price: 178.34, change: 6.78, changePercent: 3.95, volume: 52341200, marketCap: "288B", sector: "Technology" },
  { symbol: "NFLX", name: "Netflix Inc.", price: 689.12, change: 12.34, changePercent: 1.82, volume: 4567800, marketCap: "298B", sector: "Communication" },
  { symbol: "ADBE", name: "Adobe Inc.", price: 512.78, change: -5.67, changePercent: -1.09, volume: 3412300, marketCap: "227B", sector: "Technology" },
  { symbol: "INTC", name: "Intel Corp.", price: 42.67, change: -1.23, changePercent: -2.80, volume: 34567800, marketCap: "180B", sector: "Technology" },
  { symbol: "CSCO", name: "Cisco Systems", price: 51.23, change: 0.67, changePercent: 1.32, volume: 18234500, marketCap: "209B", sector: "Technology" },
  { symbol: "ORCL", name: "Oracle Corp.", price: 145.67, change: 3.45, changePercent: 2.43, volume: 8912300, marketCap: "398B", sector: "Technology" },
  { symbol: "ACN", name: "Accenture PLC", price: 367.89, change: -2.12, changePercent: -0.57, volume: 2134500, marketCap: "231B", sector: "Technology" },
  { symbol: "QCOM", name: "Qualcomm Inc.", price: 171.23, change: 4.56, changePercent: 2.74, volume: 7234500, marketCap: "190B", sector: "Technology" },
  { symbol: "TXN", name: "Texas Instruments", price: 178.45, change: 1.23, changePercent: 0.69, volume: 4567800, marketCap: "162B", sector: "Technology" },
  { symbol: "AMAT", name: "Applied Materials", price: 214.56, change: 5.67, changePercent: 2.71, volume: 6234500, marketCap: "178B", sector: "Technology" },
  { symbol: "NOW", name: "ServiceNow Inc.", price: 812.34, change: 14.56, changePercent: 1.82, volume: 1834500, marketCap: "167B", sector: "Technology" },
  { symbol: "IBM", name: "IBM Corp.", price: 189.78, change: 2.34, changePercent: 1.25, volume: 4123400, marketCap: "174B", sector: "Technology" },
  { symbol: "GS", name: "Goldman Sachs", price: 478.92, change: 8.23, changePercent: 1.75, volume: 2345600, marketCap: "161B", sector: "Financial" },
  { symbol: "MS", name: "Morgan Stanley", price: 97.34, change: 1.45, changePercent: 1.51, volume: 7891200, marketCap: "157B", sector: "Financial" },
  { symbol: "DIS", name: "Walt Disney", price: 112.45, change: -2.34, changePercent: -2.04, volume: 9234500, marketCap: "206B", sector: "Communication" },
  { symbol: "NKE", name: "Nike Inc.", price: 97.89, change: -1.56, changePercent: -1.57, volume: 6234500, marketCap: "148B", sector: "Consumer Cyclical" },
  { symbol: "PYPL", name: "PayPal Holdings", price: 67.45, change: 2.34, changePercent: 3.59, volume: 12345600, marketCap: "72B", sector: "Financial" },
  { symbol: "SQ", name: "Block Inc.", price: 78.92, change: 3.12, changePercent: 4.12, volume: 8912300, marketCap: "46B", sector: "Financial" },
  { symbol: "SHOP", name: "Shopify Inc.", price: 89.34, change: 4.56, changePercent: 5.38, volume: 7234500, marketCap: "113B", sector: "Technology" },
  { symbol: "SPOT", name: "Spotify Technology", price: 312.45, change: -7.89, changePercent: -2.46, volume: 3456700, marketCap: "62B", sector: "Communication" },
  { symbol: "UBER", name: "Uber Technologies", price: 78.23, change: 1.89, changePercent: 2.48, volume: 15678900, marketCap: "162B", sector: "Technology" },
  { symbol: "SNAP", name: "Snap Inc.", price: 17.89, change: -0.67, changePercent: -3.61, volume: 21345600, marketCap: "29B", sector: "Communication" },
  { symbol: "PLTR", name: "Palantir Technologies", price: 24.56, change: 1.23, changePercent: 5.27, volume: 45678900, marketCap: "54B", sector: "Technology" },
  { symbol: "COIN", name: "Coinbase Global", price: 234.56, change: 12.34, changePercent: 5.55, volume: 8912300, marketCap: "58B", sector: "Financial" },
  { symbol: "RIVN", name: "Rivian Automotive", price: 18.45, change: -0.89, changePercent: -4.60, volume: 23456700, marketCap: "17B", sector: "Consumer Cyclical" },
  { symbol: "SOFI", name: "SoFi Technologies", price: 9.67, change: 0.34, changePercent: 3.64, volume: 34567800, marketCap: "10B", sector: "Financial" },
  { symbol: "ABNB", name: "Airbnb Inc.", price: 156.78, change: 3.45, changePercent: 2.25, volume: 5678900, marketCap: "99B", sector: "Consumer Cyclical" },
  { symbol: "PANW", name: "Palo Alto Networks", price: 312.34, change: 5.67, changePercent: 1.85, volume: 3234500, marketCap: "99B", sector: "Technology" },
  { symbol: "SNOW", name: "Snowflake Inc.", price: 178.56, change: -4.23, changePercent: -2.31, volume: 4567800, marketCap: "59B", sector: "Technology" },
  { symbol: "CRWD", name: "CrowdStrike", price: 334.78, change: 8.92, changePercent: 2.74, volume: 3456700, marketCap: "80B", sector: "Technology" },
  { symbol: "DDOG", name: "Datadog Inc.", price: 128.45, change: 3.67, changePercent: 2.94, volume: 4234500, marketCap: "42B", sector: "Technology" },
  { symbol: "ZS", name: "Zscaler Inc.", price: 223.67, change: -5.34, changePercent: -2.33, volume: 2345600, marketCap: "33B", sector: "Technology" },
  { symbol: "NET", name: "Cloudflare Inc.", price: 89.12, change: 2.45, changePercent: 2.83, volume: 6789100, marketCap: "30B", sector: "Technology" },
];

export function getStockBySymbol(symbol: string): Stock | undefined {
  return stocks.find((s) => s.symbol === symbol.toUpperCase());
}

export const sectors = [...new Set(stocks.map((s) => s.sector))];
