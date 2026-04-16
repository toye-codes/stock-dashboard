import React from "react";
import { Button } from "@/shared/ui/Button";
import { Card } from "@/shared/ui/Card";
import { ShoppingCart, ArrowDownToLine, Star } from "lucide-react";

interface StockActionsProps {
  symbol: string;
}

export function StockActions({ symbol }: StockActionsProps) {
  return (
    <Card padding="lg">
      <h3 className="text-sm font-semibold text-text-secondary mb-4 uppercase tracking-wider">
        Trade
      </h3>
      <div className="space-y-2.5">
        <Button
          variant="success"
          fullWidth
          size="lg"
          icon={<ShoppingCart className="w-4 h-4" />}
        >
          Buy {symbol}
        </Button>
        <Button
          variant="danger"
          fullWidth
          size="lg"
          icon={<ArrowDownToLine className="w-4 h-4" />}
        >
          Sell {symbol}
        </Button>
        <Button
          variant="outline"
          fullWidth
          size="lg"
          icon={<Star className="w-4 h-4" />}
        >
          Add to Watchlist
        </Button>
      </div>
    </Card>
  );
}
