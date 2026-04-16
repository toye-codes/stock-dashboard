import React from "react";
import { Card } from "@/shared/ui/Card";
import { Badge } from "@/shared/ui/Badge";
import { Stock } from "@/data/stocks";
import { Activity, BarChart2, DollarSign, Building2, Hash } from "lucide-react";

interface StockInfoPanelProps {
  stock: Stock;
}

export function StockInfoPanel({ stock }: StockInfoPanelProps) {
  const infoItems = [
    {
      label: "Price",
      value: `$${stock.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
    },
    {
      label: "Market Cap",
      value: stock.marketCap,
      icon: Building2,
    },
    {
      label: "Volume",
      value: stock.volume.toLocaleString("en-US"),
      icon: BarChart2,
    },
    {
      label: "Sector",
      value: stock.sector,
      icon: Hash,
    },
  ];

  return (
    <Card padding="lg">
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-bold text-text-primary">{stock.symbol}</h2>
            <Badge value={stock.changePercent} />
          </div>
          <p className="text-sm text-text-secondary">{stock.name}</p>
        </div>
        <div className="p-2 rounded-lg bg-accent/10">
          <Activity className="w-5 h-5 text-accent" />
        </div>
      </div>

      <div className="space-y-3">
        {infoItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center justify-between py-2 border-b border-border last:border-0"
            >
              <div className="flex items-center gap-2.5 text-text-secondary">
                <Icon className="w-4 h-4 text-text-muted" />
                <span className="text-sm">{item.label}</span>
              </div>
              <span className="text-sm font-medium text-text-primary font-mono">
                {item.value}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
