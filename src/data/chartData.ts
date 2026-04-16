export interface ChartDataPoint {
  time: string;
  price: number;
}

function generateChartData(
  basePrice: number,
  points: number,
  volatility: number,
  labels: string[]
): ChartDataPoint[] {
  const data: ChartDataPoint[] = [];
  let currentPrice = basePrice * (1 - volatility * 2);

  for (let i = 0; i < points; i++) {
    const change = (Math.random() - 0.48) * volatility * basePrice;
    currentPrice = Math.max(currentPrice + change, basePrice * 0.85);
    currentPrice = Math.min(currentPrice, basePrice * 1.15);

    data.push({
      time: labels[i] || `${i}`,
      price: parseFloat(currentPrice.toFixed(2)),
    });
  }

  // Ensure last point is near the actual price
  data[data.length - 1].price = basePrice;
  return data;
}

const hourLabels = Array.from({ length: 78 }, (_, i) => {
  const hour = 9 + Math.floor((i * 5) / 60);
  const min = (i * 5) % 60;
  return `${hour}:${min.toString().padStart(2, "0")}`;
});

const weekDayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const weekLabels = weekDayLabels.flatMap((day) =>
  ["9AM", "11AM", "1PM", "3PM"].map((time) => `${day} ${time}`)
);

const monthLabels = Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`);

const yearLabels = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
].flatMap((month) => [`Early ${month}`, `Mid ${month}`, `Late ${month}`]);

export function getChartDataForSymbol(
  symbol: string,
  timeframe: "1D" | "1W" | "1M" | "1Y",
  basePrice: number
): ChartDataPoint[] {
  // Use symbol to seed some variation
  const seed = symbol.charCodeAt(0) + symbol.charCodeAt(symbol.length - 1);
  const volatilityBase = (seed % 5 + 1) / 100;

  switch (timeframe) {
    case "1D":
      return generateChartData(basePrice, 78, volatilityBase * 0.3, hourLabels);
    case "1W":
      return generateChartData(basePrice, 20, volatilityBase * 0.6, weekLabels);
    case "1M":
      return generateChartData(basePrice, 30, volatilityBase * 1.0, monthLabels);
    case "1Y":
      return generateChartData(basePrice, 36, volatilityBase * 2.0, yearLabels);
  }
}
