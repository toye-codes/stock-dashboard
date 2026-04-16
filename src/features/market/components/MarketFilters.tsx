"use client";

import React from "react";
import { Filter, SlidersHorizontal } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { sectors } from "@/data/stocks";

export function MarketFilters() {
  const changeFilters = ["All", "Gainers", "Losers"];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
      {/* Change Filter */}
      <div className="flex items-center gap-1.5 bg-card border border-border rounded-lg p-1">
        {changeFilters.map((filter) => (
          <button
            key={filter}
            className={`
              px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150
              ${
                filter === "All"
                  ? "bg-accent/15 text-accent"
                  : "text-text-muted hover:text-text-secondary hover:bg-card-hover"
              }
            `}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Sector Filter */}
      <div className="relative">
        <select
          className="
            appearance-none bg-card border border-border rounded-lg
            px-3 py-2 pr-8 text-xs font-medium text-text-secondary
            focus:outline-none focus:ring-1 focus:ring-accent
            cursor-pointer hover:bg-card-hover transition-colors
          "
          defaultValue=""
        >
          <option value="">All Sectors</option>
          {sectors.map((sector) => (
            <option key={sector} value={sector}>
              {sector}
            </option>
          ))}
        </select>
        <Filter className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-text-muted pointer-events-none" />
      </div>

      {/* Filter Button */}
      <Button variant="ghost" size="sm" icon={<SlidersHorizontal className="w-3.5 h-3.5" />}>
        More Filters
      </Button>
    </div>
  );
}
