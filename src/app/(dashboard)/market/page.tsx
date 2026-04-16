import React from "react";
import { stocks } from "@/data/stocks";
import { MarketFilters } from "@/features/market/components/MarketFilters";
import { MarketTable } from "@/features/market/components/MarketTable";
import { MarketPagination } from "@/features/market/components/MarketPagination";

export default function MarketPage() {
  return (
    <div className="space-y-4 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-2">
        <div>
          <h1 className="text-2xl font-bold text-text-primary mb-1">Market</h1>
          <p className="text-sm text-text-muted">
            Track and analyze stocks across different sectors.
          </p>
        </div>
      </div>

      <MarketFilters />
      
      <MarketTable stocks={stocks} />
      
      <MarketPagination />
    </div>
  );
}
