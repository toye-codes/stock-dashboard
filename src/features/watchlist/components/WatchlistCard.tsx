
import Link from "next/link";
import { X } from "lucide-react";
import { Card } from "@/shared/ui/Card";
import { Badge } from "@/shared/ui/Badge";
import { Stock } from "@/data/stocks";

import { Button } from "@/shared/ui/Button";

interface WatchlistCardProps {
  stocks: Stock[];
}

export function WatchlistCard({ stocks }: WatchlistCardProps) {
  if (stocks.length === 0) {
    return (
      <Card padding="md">
        <h3 className="text-sm font-semibold text-text-secondary mb-4 uppercase tracking-wider">
          Watchlist
        </h3>
        <div className="py-8 text-center">
          <p className="text-sm text-text-muted">No stocks added</p>
          <p className="text-xs text-text-muted mt-1">
            Add stocks from the market page
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card padding="none">
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
          Watchlist
        </h3>
        <Link
          href="/watchlist"
          className="text-xs text-accent hover:text-accent-hover transition-colors"
        >
          View All
        </Link>
      </div>

      <div className="divide-y divide-border">
        {stocks.map((stock) => (
          <Link
            key={stock.symbol}
            href={`/stock/${stock.symbol}`}
            className="flex items-center justify-between px-4 py-3 hover:bg-card-hover transition-colors group"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-text-primary group-hover:text-accent transition-colors">
                {stock.symbol}
              </p>
              <p className="text-xs text-text-muted truncate">{stock.name}</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-mono font-medium text-text-primary">
                  ${stock.price.toFixed(2)}
                </p>
                <Badge value={stock.changePercent} size="sm" showIcon={false} />
              </div>
              <Button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="p-1 rounded text-text-muted hover:text-negative hover:bg-negative-muted transition-colors opacity-0 group-hover:opacity-100"
              >
                <X className="w-3.5 h-3.5" />
              </Button>
            </div>
          </Link>
        ))}
      </div>
    </Card>
  );
}
