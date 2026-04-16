"use client";

import React from "react";
import Link from "next/link";
import { Star, X } from "lucide-react";
import { Stock } from "@/data/stocks";
import { Badge } from "@/shared/ui/Badge";
import { Card } from "@/shared/ui/Card";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Button } from "@/shared/ui/Button";
import {
  DataTable,
  TableHead,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
} from "@/shared/ui/Table";

interface WatchlistTableProps {
  stocks: Stock[];
}

export function WatchlistTable({ stocks }: WatchlistTableProps) {
  if (stocks.length === 0) {
    return (
      <Card>
        <EmptyState
          icon={<Star className="w-12 h-12 mx-auto opacity-40" />}
          title="Your watchlist is empty"
          subtitle="Add stocks from the market page to start tracking them here."
          action={
            <Link href="/market">
              <Button variant="primary" size="md">
                Browse Market
              </Button>
            </Link>
          }
        />
      </Card>
    );
  }

  return (
    <Card padding="none" className="overflow-hidden">
      <DataTable>
        <TableHead>
          <TableHeader sortable>Symbol</TableHeader>
          <TableHeader sortable>Company</TableHeader>
          <TableHeader align="right" sortable>Price</TableHeader>
          <TableHeader align="right" sortable>Change</TableHeader>
          <TableHeader align="right" sortable>Volume</TableHeader>
          <TableHeader align="right">Actions</TableHeader>
        </TableHead>
        <TableBody>
          {stocks.map((stock) => (
            <TableRow key={stock.symbol}>
              <TableCell>
                <Link
                  href={`/stock/${stock.symbol}`}
                  className="font-semibold text-text-primary hover:text-accent transition-colors"
                >
                  {stock.symbol}
                </Link>
              </TableCell>
              <TableCell className="text-text-secondary">
                {stock.name}
              </TableCell>
              <TableCell align="right" className="font-mono font-medium">
                ${stock.price.toFixed(2)}
              </TableCell>
              <TableCell align="right">
                <Badge value={stock.changePercent} size="sm" />
              </TableCell>
              <TableCell align="right" className="text-text-secondary font-mono text-xs">
                {(stock.volume / 1_000_000).toFixed(1)}M
              </TableCell>
              <TableCell align="right">
                <button
                  className="p-1.5 rounded-lg text-text-muted hover:text-negative hover:bg-negative-muted transition-colors"
                  title="Remove from watchlist"
                >
                  <X className="w-4 h-4" />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </DataTable>
    </Card>
  );
}
