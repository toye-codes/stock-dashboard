import React from "react";
import Link from "next/link";
import { Card } from "@/shared/ui/Card";
import { Badge } from "@/shared/ui/Badge";
import { portfolioHoldings, PortfolioHolding } from "@/data/portfolio";
import {
  DataTable,
  TableHead,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
} from "@/shared/ui/Table";

export function PortfolioTable() {
  return (
    <Card padding="none" className="overflow-hidden">
      <div className="px-4 pt-4 pb-2">
        <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
          Holdings
        </h3>
      </div>

      <DataTable>
        <TableHead>
          <TableHeader sortable>Stock</TableHeader>
          <TableHeader align="right" sortable>Qty</TableHeader>
          <TableHeader align="right" sortable>Avg Buy</TableHeader>
          <TableHeader align="right" sortable>Current</TableHeader>
          <TableHeader align="right" sortable>P/L</TableHeader>
          <TableHeader align="right" sortable>P/L %</TableHeader>
        </TableHead>
        <TableBody>
          {portfolioHoldings.map((holding) => {
            const pl = (holding.currentPrice - holding.buyPrice) * holding.quantity;
            const plPercent =
              ((holding.currentPrice - holding.buyPrice) / holding.buyPrice) * 100;
            const isPositive = pl >= 0;

            return (
              <TableRow key={holding.symbol}>
                <TableCell>
                  <Link
                    href={`/stock/${holding.symbol}`}
                    className="hover:text-accent transition-colors"
                  >
                    <span className="font-semibold text-text-primary">
                      {holding.symbol}
                    </span>
                    <span className="block text-xs text-text-muted">
                      {holding.name}
                    </span>
                  </Link>
                </TableCell>
                <TableCell align="right" className="font-mono text-text-secondary">
                  {holding.quantity}
                </TableCell>
                <TableCell align="right" className="font-mono text-text-secondary">
                  ${holding.buyPrice.toFixed(2)}
                </TableCell>
                <TableCell align="right" className="font-mono font-medium">
                  ${holding.currentPrice.toFixed(2)}
                </TableCell>
                <TableCell
                  align="right"
                  className={`font-mono font-medium ${isPositive ? "text-positive" : "text-negative"}`}
                >
                  {isPositive ? "+" : ""}${pl.toFixed(2)}
                </TableCell>
                <TableCell align="right">
                  <Badge value={plPercent} size="sm" />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </DataTable>
    </Card>
  );
}
