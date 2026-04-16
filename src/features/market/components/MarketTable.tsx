"use client";

import React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Stock } from "@/data/stocks";
import { Input } from "@/shared/ui/Input";
import { Badge } from "@/shared/ui/Badge";
import { Card } from "@/shared/ui/Card";
import {
  DataTable,
  TableHead,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
} from "@/shared/ui/Table";

interface MarketTableProps {
  stocks: Stock[];
  showSearch?: boolean;
  compact?: boolean;
}

function formatVolume(vol: number): string {
  if (vol >= 1_000_000) return `${(vol / 1_000_000).toFixed(1)}M`;
  if (vol >= 1_000) return `${(vol / 1_000).toFixed(1)}K`;
  return vol.toString();
}

export function MarketTable({
  stocks,
  showSearch = true,
  compact = false,
}: MarketTableProps) {
  return (
    <Card padding="none" className="overflow-hidden">
      {showSearch && (
        <div className="p-4 border-b border-border">
          <Input
            placeholder="Search by symbol or name..."
            icon={<Search className="w-4 h-4" />}
            containerClassName="max-w-sm"
          />
        </div>
      )}

      <DataTable>
        <TableHead>
          <TableHeader sortable>Symbol</TableHeader>
          <TableHeader sortable>Company</TableHeader>
          <TableHeader align="right" sortable>Price</TableHeader>
          <TableHeader align="right" sortable>Change</TableHeader>
          {!compact && <TableHeader align="right" sortable>Volume</TableHeader>}
          {!compact && <TableHeader align="right">Market Cap</TableHeader>}
        </TableHead>
        <TableBody>
          {stocks.map((stock, i) => (
            <TableRow key={stock.symbol}>
              <TableCell>
                <Link
                  href={`/stock/${stock.symbol}`}
                  className="font-semibold text-text-primary hover:text-accent transition-colors"
                >
                  {stock.symbol}
                </Link>
              </TableCell>
              <TableCell className="text-text-secondary max-w-[200px] truncate">
                {stock.name}
              </TableCell>
              <TableCell align="right" className="font-mono font-medium">
                ${stock.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </TableCell>
              <TableCell align="right">
                <Badge value={stock.changePercent} size="sm" />
              </TableCell>
              {!compact && (
                <TableCell align="right" className="text-text-secondary font-mono text-xs">
                  {formatVolume(stock.volume)}
                </TableCell>
              )}
              {!compact && (
                <TableCell align="right" className="text-text-secondary text-xs">
                  {stock.marketCap}
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </DataTable>
    </Card>
  );
}
