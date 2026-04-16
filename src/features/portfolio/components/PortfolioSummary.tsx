import React from "react";
import { Card } from "@/shared/ui/Card";
import { DollarSign, TrendingUp, TrendingDown } from "lucide-react";
import {
  getTotalPortfolioValue,
  getTotalGainLoss,
  getDailyPnL,
} from "@/data/portfolio";

export function PortfolioSummary() {
  const totalValue = getTotalPortfolioValue();
  const totalGainLoss = getTotalGainLoss();
  const dailyPnL = getDailyPnL();
  const totalGainPercent = (totalGainLoss / (totalValue - totalGainLoss)) * 100;

  const cards = [
    {
      label: "Total Balance",
      value: `$${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: "text-accent",
      bgColor: "bg-accent/10",
      subtext: null,
    },
    {
      label: "Daily P/L",
      value: `${dailyPnL >= 0 ? "+" : ""}$${dailyPnL.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: dailyPnL >= 0 ? TrendingUp : TrendingDown,
      color: dailyPnL >= 0 ? "text-positive" : "text-negative",
      bgColor: dailyPnL >= 0 ? "bg-positive/10" : "bg-negative/10",
      subtext: "+1.24% today",
    },
    {
      label: "Total Gain/Loss",
      value: `${totalGainLoss >= 0 ? "+" : ""}$${totalGainLoss.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: totalGainLoss >= 0 ? TrendingUp : TrendingDown,
      color: totalGainLoss >= 0 ? "text-positive" : "text-negative",
      bgColor: totalGainLoss >= 0 ? "bg-positive/10" : "bg-negative/10",
      subtext: `${totalGainPercent >= 0 ? "+" : ""}${totalGainPercent.toFixed(2)}% all time`,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.label} padding="lg">
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs font-medium text-text-muted uppercase tracking-wider">
                {card.label}
              </p>
              <div className={`p-2 rounded-lg ${card.bgColor}`}>
                <Icon className={`w-4 h-4 ${card.color}`} />
              </div>
            </div>
            <p className={`text-2xl font-bold font-mono ${card.color}`}>
              {card.value}
            </p>
            {card.subtext && (
              <p className={`text-xs mt-1 ${card.color} opacity-70`}>
                {card.subtext}
              </p>
            )}
          </Card>
        );
      })}
    </div>
  );
}
